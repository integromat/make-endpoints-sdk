import { execFileSync } from 'node:child_process';
import { chmod, mkdir, mkdtemp, readdir, readFile, rm, symlink, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { createProgram } from '../../cli/program.ts';
import { buildEndpointTools } from '../../lib/tools.ts';
import { DEFINITIONS } from '../fixtures/endpoint-definitions.ts';
import { expectNoLink, signedLink } from '../fixtures/signed-link.ts';

class ExitError extends Error {
	constructor(readonly code: number | string | null | undefined) {
		super(`process.exit(${code})`);
	}
}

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
let stdout: string;
let stderr: string;
let directory: string;

const json = (body: unknown, status = 200): Response => {
	return new Response(JSON.stringify(body), {
		status,
		headers: { 'content-type': 'application/json' },
	});
};

const run = (args: string[]): Promise<unknown> => {
	const program = createProgram({ version: '0.0.0', tools: buildEndpointTools(DEFINITIONS) });
	return program.parseAsync(args, { from: 'user' });
};

const upload = async (fileName: string, ...flags: string[]): Promise<Record<string, unknown>> => {
	const path = join(directory, fileName);
	await writeFile(path, BYTES);
	fetchMock.mockResolvedValueOnce(json({ file: REF, upload: UPLOAD }));
	fetchMock.mockResolvedValueOnce(new Response(null));
	await run(['files', 'upload', path, '--team-id', '77', ...flags]);
	return JSON.parse(String(fetchMock.mock.calls[0]?.[1]?.body)) as Record<string, unknown>;
};

beforeEach(async () => {
	stdout = '';
	stderr = '';
	directory = await mkdtemp(join(tmpdir(), 'files-command-'));
	fetchMock.mockReset();
	vi.stubGlobal('fetch', fetchMock);
	vi.stubEnv('MAKE_API_KEY', 'api-key');
	vi.stubEnv('MAKE_ZONE', 'eu1.make.com');
	vi.spyOn(process.stdout, 'write').mockImplementation((chunk) => {
		stdout += String(chunk);
		return true;
	});
	vi.spyOn(process.stderr, 'write').mockImplementation((chunk) => {
		stderr += String(chunk);
		return true;
	});
	vi.spyOn(process, 'exit').mockImplementation((code) => {
		throw new ExitError(code);
	});
});

afterEach(async () => {
	vi.restoreAllMocks();
	vi.unstubAllEnvs();
	vi.unstubAllGlobals();
	await rm(directory, { recursive: true, force: true });
});

describe('files upload', () => {
	it('uploads the file under its own name and prints the ref', async () => {
		const body = await upload('invoice.pdf');

		expect(body).toEqual({
			teamId: 77,
			name: 'invoice.pdf',
			mimeType: 'application/pdf',
			size: 4,
		});
		expect(fetchMock.mock.calls[1]?.[0]).toBe(UPLOAD.url);
		expect(JSON.parse(stdout)).toEqual(REF);
	});

	it.each([
		['photo.JPG', [], 'image/jpeg'],
		['data.bin', [], 'application/octet-stream'],
		['Makefile', [], 'application/octet-stream'],
		['data.bin', ['--mime-type', 'text/csv'], 'text/csv'],
	])('sends %s %j as %s', async (fileName, flags, mimeType) => {
		await expect(upload(fileName, ...flags)).resolves.toHaveProperty('mimeType', mimeType);
	});

	it('exits with 1 when the bytes cannot be put', async () => {
		const path = join(directory, 'invoice.pdf');
		await writeFile(path, BYTES);
		fetchMock.mockResolvedValueOnce(json({ file: REF, upload: UPLOAD }));
		fetchMock.mockResolvedValueOnce(new Response(null, { status: 403 }));

		await expect(run(['files', 'upload', path, '--team-id', '77'])).rejects.toMatchObject({
			code: 1,
		});

		expect(stderr).toContain('Upload of file file-1 failed');
		expect(stdout).toBe('');
		expectNoLink(stderr);
	});

	it.each([
		[413, 'Your plan takes files up to 5242880 bytes.'],
		[429, 'A file cannot be created because its organization is paused.'],
	])('prints the message of HTTP %i, not the name, and puts nothing', async (status, message) => {
		const path = join(directory, 'invoice.pdf');
		await writeFile(path, BYTES);
		fetchMock.mockResolvedValueOnce(json({ code: 'XX000', name: 'Internal title', message }, status));

		await expect(run(['files', 'upload', path, '--team-id', '77'])).rejects.toMatchObject({
			code: 2,
		});

		expect(stderr).toBe(`Error [${status}]: ${message}\n`);
		expect(fetchMock).toHaveBeenCalledTimes(1);
	});

	it.each([
		['a file that does not exist', ['missing.pdf', '--team-id', '77'], 'ENOENT'],
		['a team id that is no integer', ['missing.pdf', '--team-id', 'x'], 'Invalid team ID "x"'],
		['no team id', ['missing.pdf'], "required option '--team-id <id>' not specified"],
	])('exits with 1 for %s, calling nothing', async (_label, args, message) => {
		await expect(run(['files', 'upload', ...args])).rejects.toMatchObject({ code: 1 });

		expect(stderr).toContain(message);
		expect(fetchMock).not.toHaveBeenCalled();
	});
});

describe('files get', () => {
	it('prints the ref', async () => {
		fetchMock.mockResolvedValueOnce(json(REF));

		await run(['files', 'get', REF.id]);

		expect(fetchMock.mock.calls[0]?.[0]).toBe(`${FILES_URL}/file-1`);
		expect(JSON.parse(stdout)).toEqual(REF);
	});

	it('exits with 2 on an API error', async () => {
		fetchMock.mockResolvedValueOnce(json({ message: 'File not found or expired.' }, 404));

		await expect(run(['files', 'get', REF.id])).rejects.toMatchObject({ code: 2 });

		expect(stderr).toContain('Error [404]: File not found or expired.');
	});

	it.each([
		['with its reason phrase', 'Gateway Timeout', 'Error [504]: Gateway Timeout'],
		['without one, as on HTTP/2', '', 'Error [504]: HTTP 504'],
	])('reports a plain-text error %s', async (_label, statusText, message) => {
		fetchMock.mockResolvedValueOnce(
			new Response('upstream unavailable', {
				status: 504,
				statusText,
				headers: { 'content-type': 'text/plain' },
			}),
		);

		await expect(run(['files', 'get', REF.id])).rejects.toMatchObject({ code: 2 });

		expect(stderr).toBe(`${message}\n`);
	});
});

describe('files download', () => {
	it('writes the bytes to --out and says so', async () => {
		const out = join(directory, 'report.pdf');
		await writeFile(out, 'an earlier, longer file');
		fetchMock.mockResolvedValueOnce(
			new Response(BYTES, { headers: { 'content-type': 'application/pdf' } }),
		);

		await run(['files', 'download', REF.id, '--out', out]);

		expect(fetchMock).toHaveBeenCalledTimes(1);
		expect(fetchMock.mock.calls[0]?.[0]).toBe(`${FILES_URL}/file-1/content`);
		expect(new Uint8Array(await readFile(out))).toEqual(BYTES);
		expect(JSON.parse(stdout)).toEqual({ id: REF.id, out, size: 4 });
	});

	it('exits with 2 and writes nothing when the download fails', async () => {
		const out = join(directory, 'report.pdf');
		fetchMock.mockResolvedValueOnce(json({ message: 'File not found or expired.' }, 404));

		await expect(run(['files', 'download', REF.id, '--out', out])).rejects.toMatchObject({
			code: 2,
		});

		expect(stderr).toContain('Error [404]: Could not download file file-1');
		await expect(readFile(out)).rejects.toThrow('ENOENT');
	});

	it.each([
		[429, 'A file cannot be downloaded because its team is paused.'],
		[503, 'Service unavailable.'],
	])('prints the message of HTTP %i, not the name, and asks once', async (status, message) => {
		fetchMock.mockResolvedValueOnce(json({ code: 'XX000', name: 'Internal title', message }, status));

		await expect(
			run(['files', 'download', REF.id, '--out', join(directory, 'report.pdf')]),
		).rejects.toMatchObject({ code: 2 });

		expect(stderr).toBe(`Error [${status}]: ${message}\n`);
		expect(fetchMock).toHaveBeenCalledTimes(1);
	});

	it('prints a rate limit answered in plain text so that it reads', async () => {
		// HTTP/2 has no reason phrases, so only the status is left.
		fetchMock.mockResolvedValueOnce(
			new Response('slow down', { status: 429, headers: { 'content-type': 'text/plain' } }),
		);

		await expect(
			run(['files', 'download', REF.id, '--out', join(directory, 'report.pdf')]),
		).rejects.toMatchObject({ code: 2 });

		expect(stderr).toBe('Error [429]: Too many requests. Try again later.\n');
		expect(fetchMock).toHaveBeenCalledTimes(1);
	});

	/** The file is billed when it's asked for, so a target that can't take it has to fail first. */
	describe('to a target that cannot be written', () => {
		const asksNothing = async (out: string, code: string): Promise<void> => {
			await expect(run(['files', 'download', REF.id, '--out', out])).rejects.toMatchObject({
				code: 1,
			});

			expect(stderr).toContain(code);
			expect(fetchMock).not.toHaveBeenCalled();
		};

		it('asks nothing when the directory does not exist', async () => {
			await asksNothing(join(directory, 'missing', 'report.pdf'), 'ENOENT');
		});

		it('asks nothing when the target is a directory', async () => {
			const out = join(directory, 'folder');
			await mkdir(out);

			await asksNothing(out, 'EISDIR');
		});

		// Permissions don't stop root.
		it.skipIf(process.getuid?.() === 0)('asks nothing when the file is read-only', async () => {
			const out = join(directory, 'report.pdf');
			await writeFile(out, 'kept');
			await chmod(out, 0o444);

			await asksNothing(out, 'EACCES');

			await expect(readFile(out, 'utf8')).resolves.toBe('kept');
		});

		it('asks nothing when the target links into a directory that does not exist', async () => {
			const out = join(directory, 'link');
			await symlink(join(directory, 'missing', 'report.pdf'), out);

			await asksNothing(out, 'ENOENT');
		});
	});

	it('keeps an existing file as it was when the download fails', async () => {
		const out = join(directory, 'report.pdf');
		await writeFile(out, 'an earlier file');
		fetchMock.mockResolvedValueOnce(json({ message: 'File not found or expired.' }, 404));

		await expect(run(['files', 'download', REF.id, '--out', out])).rejects.toMatchObject({
			code: 2,
		});

		await expect(readFile(out, 'utf8')).resolves.toBe('an earlier file');
	});

	it('has made no file yet while the download runs', async () => {
		let files: string[] | undefined;
		fetchMock.mockImplementationOnce(async () => {
			files = await readdir(directory);
			return new Response(BYTES, { headers: { 'content-type': 'application/pdf' } });
		});

		await run(['files', 'download', REF.id, '--out', join(directory, 'report.pdf')]);

		expect(files).toEqual([]);
	});

	it.skipIf(process.platform === 'win32')('writes to a named pipe a reader waits on', async () => {
		const out = join(directory, 'pipe');
		execFileSync('mkfifo', [out]);
		fetchMock.mockResolvedValueOnce(
			new Response(BYTES, { headers: { 'content-type': 'application/pdf' } }),
		);
		const read = readFile(out);

		await run(['files', 'download', REF.id, '--out', out]);

		expect(new Uint8Array(await read)).toEqual(BYTES);
	});

	it('needs --out', async () => {
		await expect(run(['files', 'download', REF.id])).rejects.toMatchObject({ code: 1 });

		expect(stderr).toContain("required option '--out <file>' not specified");
		expect(fetchMock).not.toHaveBeenCalled();
	});
});

/** Signed links are secrets: the CLI shows none, on either stream, whether a command works or not. */
describe('files commands and signed links', () => {
	// The shape of `fetch`'s errors, which can quote the URL they were for.
	const fetchError = (): TypeError => {
		const cause = Object.assign(new TypeError('Invalid URL'), {
			code: 'ERR_INVALID_URL',
			input: UPLOAD.url,
		});
		return new TypeError(`Failed to parse URL from ${UPLOAD.url}`, { cause });
	};
	const brokenOff = (): Response => {
		const body = new ReadableStream({
			start: (controller) => controller.error(fetchError()),
		});
		return new Response(body, { headers: { 'content-type': 'application/pdf' } });
	};
	const refusal = (): Response => {
		return new Response(`<Error><StringToSign>${UPLOAD.url}</StringToSign></Error>`, {
			status: 403,
			statusText: 'Forbidden',
			headers: { 'content-type': 'application/xml' },
		});
	};

	const fails = async (args: string[]): Promise<void> => {
		await expect(run(args)).rejects.toBeInstanceOf(ExitError);
		expect(stderr).not.toBe('');
		expectNoLink(stdout + stderr);
	};

	it.each([
		['cannot be reached', () => Promise.reject(fetchError())],
		['is refused', () => Promise.resolve(refusal())],
	])('shows no link when the upload link %s', async (_label, put) => {
		const path = join(directory, 'invoice.pdf');
		await writeFile(path, BYTES);
		fetchMock.mockResolvedValueOnce(json({ file: REF, upload: UPLOAD }));
		fetchMock.mockImplementationOnce(put);

		await fails(['files', 'upload', path, '--team-id', '77']);
	});

	it.each([
		['cannot be reached', () => Promise.reject(fetchError())],
		['breaks off', () => Promise.resolve(brokenOff())],
		['is refused', () => Promise.resolve(refusal())],
	])('shows no link and writes nothing when the download %s', async (_label, download) => {
		fetchMock.mockImplementationOnce(download);

		await fails(['files', 'download', REF.id, '--out', join(directory, 'report.pdf')]);

		await expect(readdir(directory)).resolves.toEqual([]);
	});

	it('prints the ref only after an upload', async () => {
		await upload('invoice.pdf');

		expect(stdout).toBe(`${JSON.stringify(REF, null, 2)}\n`);
		expect(stderr).toBe('');
		await expect(readdir(directory)).resolves.toEqual(['invoice.pdf']);
	});
});
