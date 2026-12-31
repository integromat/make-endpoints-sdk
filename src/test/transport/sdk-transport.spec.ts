import { once } from 'node:events';
import type { IncomingHttpHeaders, RequestListener, Server } from 'node:http';
import { createServer } from 'node:http';
import type { AddressInfo } from 'node:net';

import { Make } from '@makehq/sdk';
import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';

import { EndpointsSdk } from '../../lib/endpoints-sdk.ts';
import { SdkTransport } from '../../lib/transport/sdk-transport.ts';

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
	let servers: Server[] = [];
	let sdk: EndpointsSdk;

	const listen = async (handler: RequestListener): Promise<string> => {
		const server = createServer(handler).listen(0, '127.0.0.1');
		servers.push(server);
		await once(server, 'listening');
		return `127.0.0.1:${(server.address() as AddressInfo).port}`;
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
			if (request.method === 'PUT') return void response.end();
			response.writeHead(stored.status, { 'content-type': stored.contentType });
			response.end(stored.body);
		});
		const link = `http://${storage}/file-1?signature=secret`;
		const api = await listen((request, response) => {
			apiAuthorizations.push(request.headers.authorization);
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
		const make = new Make('api-key', api);
		make.protocol = 'http';
		sdk = new EndpointsSdk({ transport: new SdkTransport(make), teamId: 77 });
	});

	afterAll(() => {
		for (const server of servers) {
			server.closeAllConnections();
			server.close();
		}
		servers = [];
	});

	beforeEach(() => {
		storageRequests = [];
		apiAuthorizations = [];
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
});
