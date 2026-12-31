import type { MakeFileRef } from './shared.ts';
import { errorCodeSuffix } from './transport/error-code.ts';
import type { Transport } from './transport/transport.ts';

const FILES_PATH = '/endpoints/v1/files';

/** Where to `PUT` the bytes of a new file. The headers are signed, so they're sent as given. */
type UploadLink = {
	method: 'PUT';
	url: string;
	headers: Record<string, string>;
	expiresAt: string;
};

type FileMetadata = Pick<MakeFileRef, 'name' | 'mimeType'>;

type UploadContext = {
	transport: Transport;
	teamId: number;
};

/**
 * The calls that move file bytes. Endpoint calls never upload or download anything: their inputs and
 * outputs only hold refs.
 */
export type EndpointFiles = {
	/** Creates a file in the team and sends its bytes. Needs the `endpoint-files:write` scope. */
	upload: (bytes: Blob | Uint8Array, file: FileMetadata) => Promise<MakeFileRef>;
	/** The ref of a file. Needs the `endpoint-files:read` scope. */
	get: (id: string) => Promise<MakeFileRef>;
	/** The bytes of a file. Needs the `endpoint-files:read` scope. */
	download: (file: Pick<MakeFileRef, 'id'>) => Promise<Uint8Array>;
};

/**
 * A plain-text error reply leaves `Make.fetch` only the reason phrase, and HTTP/2 has none. A rate
 * limit in front of the API answers that way.
 */
const _withMessage = (error: unknown): unknown => {
	if (error instanceof Error && 'statusCode' in error && !error.message) {
		error.message =
			error.statusCode === 429 ? 'Too many requests. Try again later.' : `HTTP ${error.statusCode}`;
	}
	return error;
};

/**
 * Sends the bytes to the upload link with plain `fetch`: the link authorizes itself, so it must not
 * get the headers of an API call, least of all the token. The link is a secret, so errors carry
 * neither it nor what `fetch` or the storage said, not even as `cause`.
 */
const _putBytes = async (
	{ method, url, headers }: UploadLink,
	bytes: Blob | Uint8Array,
	fileId: string,
): Promise<void> => {
	const failed = `Upload of file ${fileId} failed`;
	const advice =
		"Upload links last 5 minutes and can't be renewed: upload again, which creates a new file.";
	let response: Response;
	try {
		response = await fetch(url, { method, headers, body: bytes });
	} catch (error) {
		throw new Error(
			`${failed}: the upload link couldn't be reached${errorCodeSuffix(error)}. ${advice}`,
		);
	}
	if (!response.ok) {
		const { status, statusText } = response;
		const answer = statusText ? `${status} ${statusText}` : `HTTP ${status}`;
		throw new Error(`${failed}: the upload link answered ${answer}. ${advice}`);
	}
};

/** Creates a file in the team, sends its bytes and resolves to its ref. */
export const uploadFile = async (
	{ transport, teamId }: UploadContext,
	bytes: Blob | Uint8Array,
	{ name, mimeType }: FileMetadata,
): Promise<MakeFileRef> => {
	const size = ArrayBuffer.isView(bytes) ? bytes.byteLength : bytes.size;
	// Sent once: a refusal for a paused organization isn't one to retry, and repeating a create that
	// failed on the server could leave a second file.
	const { body } = await transport
		.send<{ file: MakeFileRef; upload: UploadLink }>({
			method: 'POST',
			path: FILES_PATH,
			body: { teamId, name, mimeType, size },
			retry: false,
		})
		.catch((error: unknown) => {
			// The reply holds the upload link, and errors of `fetch` and of parsing can quote it.
			const kind = (error as Error | undefined)?.name;
			if (kind === 'SyntaxError' || kind === 'TypeError') {
				throw new Error(`Could not create the file: the request failed${errorCodeSuffix(error)}.`);
			}
			throw _withMessage(error);
		});
	await _putBytes(body.upload, bytes, body.file.id);
	return body.file;
};

/** Resolves to the ref of a file. */
export const getFile = async (transport: Transport, id: string): Promise<MakeFileRef> => {
	const { body } = await transport
		.send<MakeFileRef>({ path: `${FILES_PATH}/${encodeURIComponent(id)}` })
		.catch((error: unknown) => {
			throw _withMessage(error);
		});
	return body;
};

/** Resolves to the bytes of a file. */
export const downloadFile = async (
	transport: Transport,
	{ id }: Pick<MakeFileRef, 'id'>,
): Promise<Uint8Array> => {
	if (!transport.sendRaw) {
		throw new Error('This transport cannot download files, as it has no "sendRaw" method.');
	}
	try {
		const { body } = await transport.sendRaw({
			path: `${FILES_PATH}/${encodeURIComponent(id)}/content`,
		});
		return body;
	} catch (error) {
		_withMessage(error);
		// The API and the file storage can both answer 403 or 404, and only the status tells. The
		// error stays the same object, so it keeps its class and `statusCode`. The one 404 that isn't
		// about this file says that there are no files at all.
		if (
			error instanceof Error &&
			'statusCode' in error &&
			(error.statusCode === 403 || error.statusCode === 404) &&
			!error.message.startsWith('Endpoint files are not available')
		) {
			error.message = `Could not download file ${id}: ${error.message.replace(/\.$/, '')}. It may have expired (files live 72 hours, and a replayed execution can return refs to expired files), its bytes may never have been uploaded, or you may have no access to its team.`;
		}
		throw error;
	}
};

/** `files` of a client. The methods are bound, so they can be destructured like endpoint methods. */
export const createFiles = (transport: Transport, teamId: number): EndpointFiles => ({
	upload: (bytes, file) => uploadFile({ transport, teamId }, bytes, file),
	get: (id) => getFile(transport, id),
	download: (file) => downloadFile(transport, file),
});
