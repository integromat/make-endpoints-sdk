import type { FetchOptions, Make } from '@makehq/sdk';

import type { EndpointExecution, EndpointOptions, EndpointPointer } from '../shared.ts';

import { errorCodeSuffix } from './error-code.ts';
import type {
	Transport,
	TransportContext,
	TransportRequest,
	TransportResponse,
} from './transport.ts';

const _toFetchOptions = (request: TransportRequest): FetchOptions => ({
	method: request.method ?? 'GET',
	...(request.headers ? { headers: request.headers } : {}),
	...(request.body ? { body: request.body } : {}),
	...(request.query ? { query: Object.fromEntries(request.query) } : {}),
	...(request.retry === false ? { retry: false } : {}),
});

const NO_RESPONSE_HOOK = 'Downloading files needs @makehq/sdk 1.8.1 or later.';

type HttpError = Error & { statusCode: number; apiError?: unknown };

const _isHttpError = (error: unknown): error is HttpError => {
	return error instanceof Error && 'statusCode' in error && typeof error.statusCode === 'number';
};

/**
 * `MakeError` keeps what an error reply says, in `message` and `apiError`. After a redirect that
 * reply is the file storage's, or a proxy's, and could quote the signed link, so then all of it goes.
 */
const _withoutLink = (error: HttpError): HttpError => {
	if (/x-amz-|https?:\/\//i.test(`${error.message}${JSON.stringify(error.apiError)}`)) {
		const message = `HTTP ${error.statusCode}`;
		// The stack repeats the message it was created with.
		const stack = `${error.name}: ${message}`;
		Object.assign(error, { message, stack, apiError: undefined, subErrors: undefined });
	}
	return error;
};

/** Never the error itself, nor as `cause`: it can quote the signed link. */
const _downloadFailed = (error: unknown): Error => {
	return new Error(`Could not download the file: the request failed${errorCodeSuffix(error)}.`);
};

export class SdkTransport implements Transport {
	readonly #sdk: Make;

	constructor(sdk: Make) {
		this.#sdk = sdk;
	}

	public async send<BODY>(request: TransportRequest): Promise<TransportResponse<BODY>> {
		const body = await this.#sdk.fetch<BODY>(request.path, _toFetchOptions(request));
		return { body };
	}

	/**
	 * `Make.fetch` decodes bodies by content type, but reports the response before it does
	 * (`@makehq/sdk` 1.8.1 and later), so a clone taken there keeps the bytes. A redirect is
	 * followed by `fetch` itself, which drops the token when it leads to another origin.
	 *
	 * Each request is billed for the file's size, so it's sent once: a retry, also one after the
	 * storage failed, would ask the API for another link.
	 */
	public async sendRaw(request: TransportRequest): Promise<TransportResponse<Uint8Array>> {
		await this.#requireResponseHook();
		let response: Response | undefined;
		// Declared apart from the call, as older versions' options have no `onResponse`.
		const options = {
			..._toFetchOptions({ ...request, retry: false }),
			onResponse: (received: Response): void => {
				response = received.clone();
			},
		};
		try {
			await this.#sdk.fetch(request.path, options);
		} catch (error) {
			if (_isHttpError(error)) throw _withoutLink(error);
			// Past an error reply, a body that can't be decoded, such as a malformed JSON file, still
			// has its bytes. Only a successful reply gets decoded, so a `SyntaxError` without
			// `onResponse` having run comes from an older version.
			if (!response && (error as Error | undefined)?.name !== 'SyntaxError') {
				throw _downloadFailed(error);
			}
		}
		if (!response) {
			throw new Error(NO_RESPONSE_HOOK);
		}
		try {
			return { body: new Uint8Array(await response.arrayBuffer()) };
		} catch (error) {
			throw _downloadFailed(error);
		}
	}

	/**
	 * Throws for a `@makehq/sdk` without `onResponse` before the file is requested, as that request
	 * is billed and its bytes couldn't be returned. A `data:` URL is answered inside the process, so
	 * this sends nothing.
	 */
	async #requireResponseHook(): Promise<void> {
		let reported = false;
		const options = {
			onResponse: (): void => {
				reported = true;
			},
		};
		try {
			await this.#sdk.fetch('data:,', options);
		} catch {
			// A `fetch` that takes no `data:` URL tells nothing about the version.
			return;
		}
		if (!reported) throw new Error(NO_RESPONSE_HOOK);
	}

	public async callEndpoint<OUTPUT>(
		context: TransportContext,
		pointer: EndpointPointer,
		options: EndpointOptions,
	): Promise<{ output: OUTPUT; execution?: EndpointExecution }> {
		const response = await this.send<{ output: OUTPUT; execution?: EndpointExecution }>({
			method: 'POST',
			path: `/endpoints/v1/execute`,
			body: {
				...pointer,
				...options,
				teamId: context.teamId,
			},
		});
		const { body } = response;
		const { output, execution } = body;
		return { output, ...(execution === undefined ? {} : { execution }) };
	}
}
