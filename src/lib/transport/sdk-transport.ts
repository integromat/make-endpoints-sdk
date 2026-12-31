import type { FetchOptions, Make } from '@makehq/sdk';

import type { EndpointExecution, EndpointOptions, EndpointPointer } from '../shared.ts';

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
});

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
	 * (`@makehq/sdk` 1.17.0 and later), so a clone taken there keeps the bytes. A redirect is
	 * followed by `fetch` itself, which drops the token when it leads to another origin.
	 */
	public async sendRaw(request: TransportRequest): Promise<TransportResponse<Uint8Array>> {
		let response: Response | undefined;
		// Declared apart from the call, as older versions' options have no `onResponse`.
		const options = {
			..._toFetchOptions(request),
			onResponse: (received: Response): void => {
				response = received.clone();
			},
		};
		try {
			await this.#sdk.fetch(request.path, options);
		} catch (error) {
			// A body that can't be decoded, such as a malformed JSON file, still has its bytes.
			if (!response) throw error;
		}
		if (!response) {
			throw new Error('Downloading files needs @makehq/sdk 1.17.0 or later.');
		}
		return { body: new Uint8Array(await response.arrayBuffer()) };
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
