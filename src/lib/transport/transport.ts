import type { URLSearchParams } from 'node:url';

import type { EndpointExecution, EndpointOptions, EndpointPointer, JSONValue } from '../shared.ts';

export type { JSONValue } from '../shared.ts';

export type TransportContext = { teamId: number };

export type TransportRequestBody = Record<string, JSONValue> | JSONValue[];

export type TransportRequestMethod =
	| 'GET'
	| 'POST'
	| 'PUT'
	| 'PATCH'
	| 'DELETE'
	| 'HEAD'
	| 'OPTIONS';

export type TransportRequest = {
	path: string;
	method?: TransportRequestMethod;
	query?: URLSearchParams;
	headers?: Record<string, string>;
	body?: TransportRequestBody;
	/**
	 * `false` when the request must be sent only once, whatever retry settings the client has. Left
	 * out, those settings apply.
	 */
	retry?: false;
};

export type TransportResponse<BODY> = {
	body: BODY;
};

export type Transport = {
	send: <BODY>(request: TransportRequest) => Promise<TransportResponse<BODY>>;
	/**
	 * Like `send`, but resolves to the bytes of the response body, undecoded. Optional: only
	 * `files.download` needs it. The request is redirected to a signed link, a secret that its
	 * errors must not carry. It must be sent only once, failed or not: each link the API issues is
	 * billed.
	 */
	sendRaw?: (request: TransportRequest) => Promise<TransportResponse<Uint8Array>>;
	callEndpoint: <OUTPUT>(
		context: TransportContext,
		pointer: EndpointPointer,
		options: EndpointOptions,
	) => Promise<{ output: OUTPUT; execution?: EndpointExecution }>;
};
