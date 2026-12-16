// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult, JSONValue } from '../../../shared.ts';

export type ArbitraryCallInput = {
	/**
	 * GraphQL query or mutation sent to `https://api.buffer.com`. For example, `query { account { id email organizations { id name } } }`.
	 */
	query: string;
	/**
	 * Values for the variables declared in **Query**, as a JSON object. For example, `{"input": {"organizationId": "65f1a2b3c4d5e6f7a8b9c0a1"}}`.
	 */
	variables?: Record<string, JSONValue>;
	/**
	 * Name of the operation to run when **Query** contains more than one operation.
	 */
	operationName?: string;
};

export type ArbitraryCallOutput = {
	/**
	 * The HTTP response body: the GraphQL `data` object and, for partial failures, an `errors` array.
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
			appName: 'buffer',
			appVersion: 3,
			endpointName: 'arbitraryCall',
		},
		payload,
	);
	return response;
}
