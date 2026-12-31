import { Make, MakeError } from '@makehq/sdk';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { EndpointsSdk } from '../lib/endpoints-sdk.ts';
import { SdkTransport } from '../lib/transport/sdk-transport.ts';
import type { Transport } from '../lib/transport/transport.ts';

import { expectNoLink, signedLink } from './fixtures/signed-link.ts';

const REF = { id: 'file-1', name: 'invoice.pdf', mimeType: 'application/pdf', size: 4 };
// Not valid UTF-8, so decoding it as text would corrupt it.
const BYTES = new Uint8Array([0x25, 0xff, 0x00, 0xfe]);
const UPLOAD = {
	method: 'PUT',
	url: signedLink('https://storage.example.com'),
	headers: { 'Content-Type': 'application/pdf', 'Content-Length': '4' },
	expiresAt: '2030-01-01T00:00:00.000Z',
};
const FILES_URL = 'https://eu1.make.com/api/v2/endpoints/v1/files';

const fetchMock = vi.fn<typeof fetch>();

const json = (body: unknown, status = 200): Response => {
	return new Response(JSON.stringify(body), {
		status,
		headers: { 'content-type': 'application/json' },
	});
};

/** The error envelope of the API. `Make.fetch` reports `detail` when there is one. */
const apiError = (status: number, message: string, detail?: string): Response => {
	return json({ message, ...(detail ? { detail } : {}) }, status);
};

/** A refusal of the API, whose `name` is an internal title that isn't to be shown. */
const refusal = (status: number, message: string): Response => {
	return json({ code: 'XX000', name: 'Internal title', message }, status);
};

/** File storage answers errors with XML. */
const storageError = (status: number, statusText: string): Response => {
	return new Response('<Error><Code>AccessDenied</Code></Error>', {
		status,
		statusText,
		headers: { 'content-type': 'application/xml' },
	});
};

const bytesResponse = (bytes = BYTES, contentType = 'application/pdf'): Response => {
	return new Response(bytes, { headers: { 'content-type': contentType } });
};

const createSdk = (
	transport: Transport = new SdkTransport(new Make('api-key', 'eu1.make.com')),
): EndpointsSdk => new EndpointsSdk({ transport, teamId: 77 });

/** The arguments of the nth `fetch` call, counting from 0. */
const call = (index: number): { url: string; init: RequestInit } => {
	const [url, init] = fetchMock.mock.calls[index] ?? [];
	return { url: String(url), init: init ?? {} };
};

const rejectionOf = async (promise: Promise<unknown>): Promise<Error> => {
	return promise.then(
		() => {
			throw new Error('Expected a rejection.');
		},
		(error: Error) => error,
	);
};

beforeEach(() => {
	fetchMock.mockReset();
	vi.stubGlobal('fetch', fetchMock);
});

afterEach(() => {
	vi.unstubAllGlobals();
});

describe('files.upload', () => {
	const respondToUpload = (put = new Response(null)): void => {
		fetchMock.mockResolvedValueOnce(json({ file: REF, upload: UPLOAD }));
		fetchMock.mockResolvedValueOnce(put);
	};

	it('creates the file, puts the bytes to the link and resolves to the ref', async () => {
		respondToUpload();

		await expect(
			createSdk().files.upload(BYTES, { name: REF.name, mimeType: REF.mimeType }),
		).resolves.toEqual(REF);

		expect(fetchMock).toHaveBeenCalledTimes(2);
		expect(call(0).url).toBe(FILES_URL);
		expect(call(0).init.method).toBe('POST');
		expect(JSON.parse(String(call(0).init.body))).toStrictEqual({
			teamId: 77,
			name: REF.name,
			mimeType: REF.mimeType,
			size: 4,
		});
		expect(call(1).url).toBe(UPLOAD.url);
	});

	it('sends exactly the returned headers with the bytes, and no token', async () => {
		respondToUpload();

		await createSdk().files.upload(BYTES, REF);

		expect(call(1).init).toStrictEqual({ method: 'PUT', headers: UPLOAD.headers, body: BYTES });
		expect(call(0).init.headers).toHaveProperty('authorization');
	});

	it('sends only the fields the API accepts when given a whole ref', async () => {
		respondToUpload();

		await createSdk().files.upload(BYTES, REF);

		expect(Object.keys(JSON.parse(String(call(0).init.body)))).toEqual([
			'teamId',
			'name',
			'mimeType',
			'size',
		]);
	});

	it.each([
		['a Blob', new Blob([BYTES])],
		['a view into a larger buffer', new Uint8Array([1, 2, ...BYTES, 3]).subarray(2, 6)],
	])('takes the size of %s', async (_label, bytes) => {
		respondToUpload();

		await createSdk().files.upload(bytes, REF);

		expect(JSON.parse(String(call(0).init.body))).toHaveProperty('size', 4);
		expect(call(1).init.body).toBe(bytes);
	});

	it('can be destructured', async () => {
		respondToUpload();
		const { upload } = createSdk().files;

		await expect(upload(BYTES, REF)).resolves.toEqual(REF);
	});

	it('rejects a failed PUT without giving away the link', async () => {
		respondToUpload(storageError(403, 'Forbidden'));

		const error = await rejectionOf(createSdk().files.upload(BYTES, REF));

		expect(error.message).toContain('Upload of file file-1 failed');
		expect(error.message).toContain('403 Forbidden');
		expect(error.message).toContain('upload again');
		expect(error.message).not.toContain('AccessDenied');
		expectNoLink(error);
	});

	it('rejects when the link cannot be reached', async () => {
		fetchMock.mockResolvedValueOnce(json({ file: REF, upload: UPLOAD }));
		// The shape of `fetch`'s errors, which can quote the URL they were for.
		const cause = Object.assign(new TypeError('Invalid URL'), {
			code: 'ENOTFOUND',
			input: UPLOAD.url,
		});
		fetchMock.mockRejectedValueOnce(new TypeError(`Failed on ${UPLOAD.url}`, { cause }));

		const error = await rejectionOf(createSdk().files.upload(BYTES, REF));

		expect(error.message).toContain("the upload link couldn't be reached (ENOTFOUND)");
		expect(error.cause).toBeUndefined();
		expectNoLink(error);
	});

	it('names only the status when the storage gives no reason', async () => {
		respondToUpload(new Response(null, { status: 403 }));

		const error = await rejectionOf(createSdk().files.upload(BYTES, REF));

		expect(error.message).toContain('the upload link answered HTTP 403.');
	});

	it('does not quote a create reply it cannot read, as that holds the link', async () => {
		fetchMock.mockResolvedValueOnce(
			new Response(`{"upload":{"url":"${UPLOAD.url}"x}}`, {
				headers: { 'content-type': 'application/json' },
			}),
		);

		const error = await rejectionOf(createSdk().files.upload(BYTES, REF));

		expect(error.message).toBe('Could not create the file: the request failed.');
		expectNoLink(error);
	});

	it.each([
		[413, 'Your plan takes files up to 5242880 bytes.'],
		[429, 'A file cannot be created because its organization is paused.'],
		[429, 'A file cannot be created because its team is paused.'],
	])('shows the message of HTTP %i, not the name: %s', async (status, message) => {
		fetchMock.mockResolvedValueOnce(refusal(status, message));

		const error = await rejectionOf(createSdk().files.upload(BYTES, REF));

		expect(error).toMatchObject({ name: 'MakeError', statusCode: status, message });
		expect(String(error)).not.toContain('Internal title');
		expect(fetchMock).toHaveBeenCalledTimes(1);
	});

	it.each([
		[400, 'Feature flag is disabled', 'Endpoint files are not enabled on this environment.'],
		[401, 'Access denied.', 'Required scope: endpoint-files:write'],
		[403, 'Forbidden.', undefined],
		[404, 'Endpoint files are not available.', undefined],
		[422, 'Team 77 does not exist.', undefined],
	])('reports HTTP %i of the create call and puts nothing', async (status, message, detail) => {
		fetchMock.mockResolvedValueOnce(apiError(status, message, detail));

		const error = await rejectionOf(createSdk().files.upload(BYTES, REF));

		expect(error).toBeInstanceOf(MakeError);
		expect(error).toMatchObject({ statusCode: status, message: detail ?? message });
		expect(fetchMock).toHaveBeenCalledTimes(1);
	});
});

describe('files.get', () => {
	it('resolves to the ref of the file', async () => {
		fetchMock.mockResolvedValueOnce(json(REF));

		await expect(createSdk().files.get('file 1/../x')).resolves.toEqual(REF);

		expect(call(0).url).toBe(`${FILES_URL}/file%201%2F..%2Fx`);
		expect(call(0).init.method).toBe('GET');
	});

	it.each([
		[401, 'Access denied.', 'Required scope: endpoint-files:read'],
		[403, 'Forbidden.', undefined],
		[404, 'File not found or expired.', undefined],
	])('reports HTTP %i', async (status, message, detail) => {
		fetchMock.mockResolvedValueOnce(apiError(status, message, detail));

		const error = await rejectionOf(createSdk().files.get(REF.id));

		expect(error).toMatchObject({ statusCode: status, message: detail ?? message });
	});
});

describe('files.download', () => {
	it('resolves to the undecoded bytes', async () => {
		fetchMock.mockResolvedValueOnce(bytesResponse());

		await expect(createSdk().files.download(REF)).resolves.toEqual(BYTES);

		expect(call(0).url).toBe(`${FILES_URL}/file-1/content`);
		expect(call(0).init.method).toBe('GET');
	});

	it('takes a ref by its id alone and resolves to bytes of a JSON file that does not parse', async () => {
		const bytes = new TextEncoder().encode('{"broken');
		fetchMock.mockResolvedValueOnce(bytesResponse(bytes, 'application/json'));

		await expect(createSdk().files.download({ id: REF.id })).resolves.toEqual(bytes);
	});

	it.each([
		['an expired or unknown file', apiError(404, 'File not found or expired.'), 404],
		['a file of another team', apiError(403, 'Forbidden.'), 403],
		['bytes the storage does not have', storageError(404, 'Not Found'), 404],
		['a link the storage refuses', storageError(403, 'Forbidden'), 403],
	])('says what can be behind %s', async (_label, response, status) => {
		fetchMock.mockResolvedValueOnce(response);

		const error = await rejectionOf(createSdk().files.download(REF));

		expect(error).toBeInstanceOf(MakeError);
		expect(error).toHaveProperty('statusCode', status);
		expect(error.message).toMatch(/^Could not download file file-1: [^.]+\. It may have expired/);
		expect(error.message).toContain('replayed execution');
	});

	it.each([
		'A file cannot be downloaded because its organization is paused.',
		'A file cannot be downloaded because its team is paused.',
	])('shows the message of HTTP 429, not the name: %s', async (message) => {
		fetchMock.mockResolvedValueOnce(refusal(429, message));

		const error = await rejectionOf(createSdk().files.download(REF));

		expect(error).toMatchObject({ name: 'MakeError', statusCode: 429, message });
		expect(String(error)).not.toContain('Internal title');
		expect(fetchMock).toHaveBeenCalledTimes(1);
	});

	it.each([
		[400, 'Feature flag is disabled', 'Endpoint files are not enabled on this environment.'],
		[401, 'Access denied.', 'Required scope: endpoint-files:read'],
		[404, 'Endpoint files are not available.', undefined],
	])('leaves HTTP %i as the API words it', async (status, message, detail) => {
		fetchMock.mockResolvedValueOnce(apiError(status, message, detail));

		const error = await rejectionOf(createSdk().files.download(REF));

		expect(error).toMatchObject({ statusCode: status, message: detail ?? message });
	});

	it('rejects with a transport that cannot return bytes', async () => {
		const transport: Transport = { send: vi.fn(), callEndpoint: vi.fn() };

		await expect(createSdk(transport).files.download(REF)).rejects.toThrow('sendRaw');
	});

	it('rejects, not guessing at bytes, when the client reports no response', async () => {
		const make = { fetch: vi.fn().mockResolvedValue('decoded') } as unknown as Make;

		await expect(createSdk(new SdkTransport(make)).files.download(REF)).rejects.toThrow(
			'Could not download the file: the client reported no response.',
		);
	});
});

/** What web-api answers, in plain text, when it can't get a reply from the service behind it. */
describe('a plain-text error of the API', () => {
	const operations: [string, (sdk: EndpointsSdk) => Promise<unknown>][] = [
		['upload', (sdk) => sdk.files.upload(BYTES, REF)],
		['get', (sdk) => sdk.files.get(REF.id)],
		['download', (sdk) => sdk.files.download(REF)],
	];
	const statuses = [
		[429, 'Too Many Requests'],
		[500, 'Internal Server Error'],
		[501, 'Not Implemented'],
		[502, 'Bad Gateway'],
		[504, 'Gateway Timeout'],
	] as const;

	const plainText = (status: number, statusText: string): Response => {
		return new Response('upstream unavailable', {
			status,
			statusText,
			headers: { 'content-type': 'text/plain' },
		});
	};

	describe.each(operations)('to files.%s', (_name, operation) => {
		it.each(statuses)('reports HTTP %i with its reason phrase', async (status, statusText) => {
			fetchMock.mockResolvedValueOnce(plainText(status, statusText));

			const error = await rejectionOf(operation(createSdk()));

			expect(error).toBeInstanceOf(MakeError);
			expect(error).toMatchObject({ statusCode: status, message: statusText });
		});

		it.each(statuses)('reports HTTP %i without a reason phrase', async (status) => {
			// HTTP/2 has no reason phrases.
			fetchMock.mockResolvedValueOnce(plainText(status, ''));

			const error = await rejectionOf(operation(createSdk()));

			const message = status === 429 ? 'Too many requests. Try again later.' : `HTTP ${status}`;
			expect(error).toMatchObject({ statusCode: status, message });
		});
	});
});
