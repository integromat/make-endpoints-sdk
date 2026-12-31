import { once } from 'node:events';
import type { IncomingHttpHeaders, RequestListener } from 'node:http';
import { createServer } from 'node:http';
import type { AddressInfo, Server } from 'node:net';
import { createServer as createSocketServer } from 'node:net';

import { Make } from '@makehq/sdk';
import type { FetchOptions } from '@makehq/sdk';
import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';

import { EndpointsSdk } from '../../lib/endpoints-sdk.ts';
import { SdkTransport } from '../../lib/transport/sdk-transport.ts';
import { expectNoLink, signedLink } from '../fixtures/signed-link.ts';

const POINTER = { appName: 'google-docs', appVersion: 1, endpointName: 'getDocument' } as const;
const INPUT = { documentId: 'doc-1', filter: 'image' };
const OUTPUT = { documentId: 'doc-1', title: 'Notes' };
const EXECUTION = { id: 'exec-1' };

const createSdk = (fetch = vi.fn().mockResolvedValue({ output: OUTPUT, execution: EXECUTION })) => {
	return {
		fetch,
		sdk: new EndpointsSdk({
			transport: new SdkTransport({ fetch } as unknown as Make),
			teamId: 77,
		}),
	};
};

describe('SdkTransport driving execute()', () => {
	it('posts the endpoint pointer, the team context and the input', async () => {
		const { fetch, sdk } = createSdk();

		await sdk.execute(POINTER, { input: INPUT, connectionId: 42 });

		expect(fetch).toHaveBeenCalledTimes(1);
		expect(fetch).toHaveBeenCalledWith('/endpoints/v1/execute', {
			method: 'POST',
			body: {
				...POINTER,
				input: INPUT,
				connectionId: 42,
				teamId: 77,
			},
		});
	});

	it('posts the confidential flag next to the input when set', async () => {
		const { fetch, sdk } = createSdk();

		await sdk.execute(POINTER, { input: INPUT, connectionId: 42, confidential: true });

		expect(fetch).toHaveBeenCalledWith('/endpoints/v1/execute', {
			method: 'POST',
			body: { ...POINTER, input: INPUT, connectionId: 42, confidential: true, teamId: 77 },
		});
	});

	it('posts the idempotency key next to the input, not in a header', async () => {
		const { fetch, sdk } = createSdk();

		await sdk.execute(POINTER, { input: INPUT, connectionId: 42, idempotencyKey: 'order-7:retry' });

		expect(fetch).toHaveBeenCalledWith('/endpoints/v1/execute', {
			method: 'POST',
			body: {
				...POINTER,
				input: INPUT,
				connectionId: 42,
				idempotencyKey: 'order-7:retry',
				teamId: 77,
			},
		});
	});

	it('leaves the idempotency key out of the body when there is none', async () => {
		const { fetch, sdk } = createSdk();

		await sdk.execute(POINTER, { input: INPUT, connectionId: 42 });

		expect(fetch.mock.calls[0]?.[1]).not.toHaveProperty('body.idempotencyKey');
		expect(fetch.mock.calls[0]?.[1]).not.toHaveProperty('headers');
	});

	it('resolves to the wrapped envelope', async () => {
		const { sdk } = createSdk();

		await expect(sdk.execute(POINTER, { input: INPUT, connectionId: 42 })).resolves.toEqual({
			output: OUTPUT,
			execution: EXECUTION,
		});
	});

	it('passes the execution block through', async () => {
		const execution = { id: 'exec-1', replayed: true, confidential: true } as const;
		const { sdk } = createSdk(vi.fn().mockResolvedValue({ output: OUTPUT, execution }));

		await expect(
			sdk.execute(POINTER, { input: INPUT, connectionId: 42, idempotencyKey: 'k' }),
		).resolves.toStrictEqual({ output: OUTPUT, execution });
	});

	it('rejects when the server sends no execution, saying the endpoint already ran', async () => {
		const { sdk } = createSdk(vi.fn().mockResolvedValue({ output: OUTPUT }));

		await expect(sdk.execute(POINTER, { input: INPUT, connectionId: 42 })).rejects.toThrow(
			/google-docs v1 getDocument but returned no execution.*the Endpoint has already run/,
		);
	});

	it('propagates a transport failure to the caller', async () => {
		const { sdk } = createSdk(vi.fn().mockRejectedValue(new Error('gateway exploded')));

		await expect(sdk.execute(POINTER, { input: INPUT, connectionId: 42 })).rejects.toThrow(
			'gateway exploded',
		);
	});
});

/**
 * A real `Make` client and real `fetch` against two local servers, the API and the file storage. They
 * are different origins, as in production, so this shows what reaches the storage.
 */
describe('SdkTransport moving file bytes', () => {
	// Not valid UTF-8, so decoding it as text would corrupt it.
	const bytes = new Uint8Array([0x25, 0xff, 0x00, 0xfe]);
	const ref = { id: 'file-1', name: 'a.pdf', mimeType: 'application/pdf', size: bytes.length };

	const stored = { status: 200, contentType: 'application/pdf', body: bytes };
	let storageRequests: { method: string; headers: IncomingHttpHeaders; body: Buffer }[] = [];
	let apiAuthorizations: (string | undefined)[] = [];
	let apiRequests: string[] = [];
	// How the API answers instead of as usual.
	let apiReply: RequestListener | undefined;
	// What the API hands out, for upload and download alike, and how the storage answers it.
	let link: string;
	let storageLink: string;
	let storageReply: RequestListener | undefined;
	let brokenLinks: Record<'invalid' | 'unreachable' | 'notHttp', string>;
	let servers: Server[] = [];
	let apiHost: string;
	let sdk: EndpointsSdk;

	const hostOf = async (server: Server): Promise<string> => {
		await once(server.listen(0, '127.0.0.1'), 'listening');
		return `127.0.0.1:${(server.address() as AddressInfo).port}`;
	};

	const listen = async (handler: RequestListener): Promise<string> => {
		const server = createServer(handler);
		servers.push(server);
		return hostOf(server);
	};

	const createLocalSdk = (
		Client: typeof Make = Make,
		options?: ConstructorParameters<typeof Make>[2],
	): EndpointsSdk => {
		const make = new Client('api-key', apiHost, options);
		make.protocol = 'http';
		return new EndpointsSdk({ transport: new SdkTransport(make), teamId: 77 });
	};

	beforeAll(async () => {
		const storage = await listen(async (request, response) => {
			const chunks: Buffer[] = [];
			for await (const chunk of request) chunks.push(chunk as Buffer);
			storageRequests.push({
				method: request.method ?? '',
				headers: request.headers,
				body: Buffer.concat(chunks),
			});
			if (storageReply) return void storageReply(request, response);
			if (request.method === 'PUT') return void response.end();
			response.writeHead(stored.status, { 'content-type': stored.contentType });
			response.end(stored.body);
		});
		storageLink = signedLink(`http://${storage}`);
		// Answers in no protocol `fetch` knows, quoting the request line, which holds the signature.
		const notHttp = createSocketServer((socket) => {
			socket.once('data', (data) => socket.end(`NOT ${String(data).split('\r\n')[0]}\r\n\r\n`));
		});
		servers.push(notHttp);
		const closed = createSocketServer();
		const unreachable = await hostOf(closed);
		closed.close();
		brokenLinks = {
			invalid: signedLink('http://[bad'),
			unreachable: signedLink(`http://${unreachable}`),
			notHttp: signedLink(`http://${await hostOf(notHttp)}`),
		};
		apiHost = await listen((request, response) => {
			apiAuthorizations.push(request.headers.authorization);
			apiRequests.push(`${request.method} ${request.url}`);
			if (apiReply) return void apiReply(request, response);
			if (request.method === 'GET') return void response.writeHead(302, { location: link }).end();
			response.writeHead(200, { 'content-type': 'application/json' });
			response.end(
				JSON.stringify({
					file: ref,
					upload: {
						method: 'PUT',
						url: link,
						headers: {
							'Content-Type': ref.mimeType,
							'Content-Length': String(ref.size),
						},
						expiresAt: '2030-01-01T00:00:00.000Z',
					},
				}),
			);
		});
		sdk = createLocalSdk();
	});

	afterAll(() => {
		for (const server of servers) {
			if ('closeAllConnections' in server) (server as ReturnType<typeof createServer>).closeAllConnections();
			server.close();
		}
		servers = [];
	});

	beforeEach(() => {
		storageRequests = [];
		apiAuthorizations = [];
		apiRequests = [];
		apiReply = undefined;
		link = storageLink;
		storageReply = undefined;
		Object.assign(stored, { status: 200, contentType: 'application/pdf', body: bytes });
	});

	it('uploads with the signed headers and without the token', async () => {
		await sdk.files.upload(bytes, ref);

		expect(apiAuthorizations).toEqual([expect.stringContaining('api-key')]);
		expect(storageRequests).toHaveLength(1);
		const [put] = storageRequests;
		expect(put?.method).toBe('PUT');
		expect(put?.headers).not.toHaveProperty('authorization');
		expect(put?.headers).not.toHaveProperty('transfer-encoding');
		expect(put?.headers).toMatchObject({
			'content-type': 'application/pdf',
			'content-length': '4',
		});
		expect(new Uint8Array(put?.body ?? [])).toEqual(bytes);
	});

	it('follows the redirect without the token and returns the bytes as stored', async () => {
		await expect(sdk.files.download(ref)).resolves.toEqual(bytes);

		expect(apiAuthorizations).toEqual([expect.stringContaining('api-key')]);
		expect(storageRequests).toHaveLength(1);
		expect(storageRequests[0]?.headers).not.toHaveProperty('authorization');
	});

	it.each([
		['text/plain', new TextEncoder().encode('caf\u00e9')],
		['application/json', new TextEncoder().encode('{ "a": 1 }\n')],
		['application/json', new TextEncoder().encode('not json')],
	])('returns the bytes of a %s file unchanged', async (contentType, body) => {
		Object.assign(stored, { contentType, body });

		await expect(sdk.files.download(ref)).resolves.toEqual(body);
	});

	it.each([403, 404])('rejects when the storage answers %i', async (status) => {
		Object.assign(stored, { status, contentType: 'application/xml' });

		await expect(sdk.files.download(ref)).rejects.toMatchObject({
			name: 'MakeError',
			statusCode: status,
			message: expect.stringContaining('Could not download file file-1'),
		});
	});

	const failureOf = async (promise: Promise<unknown>): Promise<Error> => {
		return promise.then(
			() => {
				throw new Error('Expected a rejection.');
			},
			(error: Error) => error,
		);
	};

	it.each(['invalid', 'unreachable', 'notHttp'] as const)(
		'keeps the link out of a failed upload: %s link',
		async (kind) => {
			link = brokenLinks[kind];

			const error = await failureOf(sdk.files.upload(bytes, ref));

			expect(error.message).toContain('Upload of file file-1 failed');
			expectNoLink(error);
		},
	);

	it.each(['invalid', 'unreachable', 'notHttp'] as const)(
		'keeps the link out of a failed download: %s link',
		async (kind) => {
			link = brokenLinks[kind];

			const error = await failureOf(sdk.files.download(ref));

			expect(error.message).toContain('the request failed');
			expectNoLink(error);
		},
	);

	it('keeps the link out of a download that breaks off', async () => {
		storageReply = (request, response) => {
			response.writeHead(200, { 'content-type': 'application/pdf', 'content-length': '100' });
			response.write('abc', () => request.socket.destroy());
		};

		const error = await failureOf(sdk.files.download(ref));

		expect(error.message).toContain('the request failed (UND_ERR_SOCKET)');
		expectNoLink(error);
	});

	// S3 quotes the signed request back in the XML of some errors.
	it.each([403, 404])('keeps the link out of a %i of the storage', async (status) => {
		storageReply = (request, response) => {
			response.writeHead(status, { 'content-type': 'application/xml' });
			response.end(`<Error><StringToSign>${request.url}</StringToSign></Error>`);
		};

		expectNoLink(await failureOf(sdk.files.download(ref)));
		expectNoLink(await failureOf(sdk.files.upload(bytes, ref)));
	});

	it('keeps the link out of a JSON error that quotes it, such as a proxy might send', async () => {
		storageReply = (_request, response) => {
			response.writeHead(403, { 'content-type': 'application/json' });
			response.end(JSON.stringify({ message: `Blocked ${link}`, url: link }));
		};

		const error = await failureOf(sdk.files.download(ref));

		expect(error).toMatchObject({ name: 'MakeError', statusCode: 403 });
		expect(error.message).toContain('HTTP 403');
		expectNoLink(error);
	});

	/** `Make` as it was before 1.8.1: no `onResponse`, so bodies only come back decoded. */
	class MakeWithoutOnResponse extends Make {
		public override async fetch<T = unknown>(url: string, options?: FetchOptions): Promise<T> {
			const { onResponse, ...rest } = options ?? {};
			return super.fetch<T>(url, rest);
		}
	}

	it.each([
		['application/pdf', bytes],
		['application/octet-stream', bytes],
		['text/plain', new TextEncoder().encode('plain')],
		['application/json', new TextEncoder().encode('{ "a": 1 }')],
		['application/json', new TextEncoder().encode('not json')],
	])('names the @makehq/sdk version a %s download needs', async (contentType, body) => {
		Object.assign(stored, { contentType, body });

		const error = await failureOf(createLocalSdk(MakeWithoutOnResponse).files.download(ref));

		expect(error.message).toBe('Downloading files needs @makehq/sdk 1.8.1 or later.');
		expectNoLink(error);
		// Nothing was asked of the API, so no link was issued and nothing is billed.
		expect(apiRequests).toEqual([]);
	});

	/**
	 * The client's retries are on here: each request for a file's content is billed for its size, and
	 * a create must not be repeated, whatever the client is set to do.
	 */
	describe('with a client that retries', () => {
		const CONTENT = 'GET /api/v2/endpoints/v1/files/file-1/content';
		const CREATE = 'POST /api/v2/endpoints/v1/files';
		let retrying: EndpointsSdk;

		beforeAll(() => {
			retrying = createLocalSdk(Make, {
				retry: { onRateLimit: true, onServerError: true, baseDelay: 1, maxDelay: 1 },
			});
		});

		const answer = (status: number, message = 'Refused.'): RequestListener => {
			return (_request, response) => {
				response.writeHead(status, { 'content-type': 'application/json' });
				response.end(JSON.stringify({ message }));
			};
		};
		const dropped: RequestListener = (request) => void request.socket.destroy();

		it('asks for the content once when the download works', async () => {
			await expect(retrying.files.download(ref)).resolves.toEqual(bytes);

			expect(apiRequests).toEqual([CONTENT]);
			expect(storageRequests).toHaveLength(1);
		});

		it.each([403, 404, 429, 500, 502, 503, 504])(
			'asks for the content once when the API answers %i',
			async (status) => {
				apiReply = answer(status);

				await expect(retrying.files.download(ref)).rejects.toMatchObject({ statusCode: status });

				expect(apiRequests).toEqual([CONTENT]);
			},
		);

		it.each([403, 404, 429, 500, 503])(
			'asks for no second link when the storage answers %i',
			async (status) => {
				storageReply = answer(status);

				await expect(retrying.files.download(ref)).rejects.toMatchObject({ statusCode: status });

				expect(apiRequests).toEqual([CONTENT]);
				expect(storageRequests).toHaveLength(1);
			},
		);

		it.each([
			['the API drops the connection', () => (apiReply = dropped)],
			['the storage drops the connection', () => (storageReply = dropped)],
			['the storage cannot be reached', () => (link = brokenLinks.unreachable)],
			['the storage answers no HTTP', () => (link = brokenLinks.notHttp)],
			[
				'the bytes break off',
				() =>
					(storageReply = (request, response) => {
						response.writeHead(200, { 'content-length': '100' });
						response.write('abc', () => request.socket.destroy());
					}),
			],
		])('asks for no second link when %s', async (_label, breakIt) => {
			// A first call leaves a connection open, which `fetch` then reuses.
			await retrying.files.download(ref);
			apiRequests = [];
			breakIt();

			await expect(retrying.files.download(ref)).rejects.toThrow('the request failed');

			expect(apiRequests).toEqual([CONTENT]);
		});

		it('asks for the content once when a JSON file does not parse', async () => {
			const body = new TextEncoder().encode('not json');
			Object.assign(stored, { contentType: 'application/json', body });

			await expect(retrying.files.download(ref)).resolves.toEqual(body);

			expect(apiRequests).toEqual([CONTENT]);
		});

		it.each([
			[413, 'The file is larger than your plan allows.'],
			[429, 'The organization is paused.'],
			[503, 'Service unavailable.'],
		])('creates once and puts nothing when the API answers %i', async (status, message) => {
			apiReply = answer(status, message);

			await expect(retrying.files.upload(bytes, ref)).rejects.toMatchObject({
				statusCode: status,
				message,
			});

			expect(apiRequests).toEqual([CREATE]);
			expect(storageRequests).toEqual([]);
		});

		it.each([
			['is refused', answer(403)],
			['answers 503', answer(503)],
			['drops the connection', dropped],
		])('creates and puts once when the upload link %s', async (_label, reply) => {
			storageReply = reply;

			await expect(retrying.files.upload(bytes, ref)).rejects.toThrow(
				'Upload of file file-1 failed',
			);

			expect(apiRequests).toEqual([CREATE]);
			expect(storageRequests).toHaveLength(1);
		});
	});
});
