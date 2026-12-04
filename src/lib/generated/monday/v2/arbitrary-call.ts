// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult, JSONValue } from '../../../shared.ts';

export type ArbitraryCallInput = {
	/**
	 * The GraphQL query or mutation document. For example, `query { me { id name email } }`. Use `$variables` in the document and pass their values in the Variables parameter.
	 */
	query: string;
	/**
	 * The GraphQL variables as a JSON object keyed by variable name (without the leading `$`), e.g. `{"board_id": 1234567890, "limit": 10}`. Omit it when the document declares no variables.
	 */
	variables?: Record<string, JSONValue>;
	/**
	 * The name of the operation to execute when the document contains multiple named operations.
	 */
	operationName?: string;
	/**
	 * The monday.com API version sent in the `API-Version` header, e.g. `2026-04`. Defaults to `2025-10`. See [API versioning](https://developer.monday.com/api-reference/docs/api-versioning).
	 */
	apiVersion?: string;
};

export type ArbitraryCallOutput = {
	/**
	 * The HTTP response body — the GraphQL envelope with `data`, optional `errors` and `extensions.request_id`.
	 */
	body?: Record<string, JSONValue>;
	/**
	 * The HTTP response headers.
	 */
	headers?: Record<string, JSONValue>;
	/**
	 * The HTTP response status code.
	 */
	statusCode?: number;
};

/**
 * Arbitrary call
 * Performs an arbitrary authorized API call.
 */
export async function arbitraryCall(
	this: EndpointFunctionThis,
	payload: {
		input: ArbitraryCallInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<ArbitraryCallOutput>> {
	const response = await this.endpointCaller<ArbitraryCallOutput>(
		{
			appName: 'monday',
			appVersion: 2,
			endpointName: 'arbitraryCall',
		},
		payload,
	);
	return response;
}
