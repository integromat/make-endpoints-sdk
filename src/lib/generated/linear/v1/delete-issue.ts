// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult, JSONValue } from '../../../shared.ts';

export type DeleteIssueInput = {
	/**
	 * Identifier of the issue to delete. Accepts a UUID or an issue key such as `ENG-123`.
	 */
	issueId: string;
};

export type DeleteIssueOutput = {
	/**
	 * Result of the operation. Empty or partial when `errors` is present.
	 */
	data?: {
		/**
		 * Result of the issueDelete mutation.
		 */
		issueDelete?: {
			/**
			 * Whether Linear deleted the issue.
			 */
			success?: boolean;
		};
	};
	/**
	 * GraphQL errors. Present only when the query or mutation failed fully or partly; Linear answers such a request with HTTP 200. Check it before reading `data`.
	 *
	 * Items: One GraphQL error.
	 */
	errors?: {
		/**
		 * Description of what went wrong.
		 */
		message?: string;
		/**
		 * Where in the query the error occurred, as a list of field names and list indexes.
		 */
		path?: Record<string, JSONValue>;
		/**
		 * Positions in the GraphQL document that the error refers to.
		 *
		 * Items: One position in the GraphQL document.
		 */
		locations?: {
			/**
			 * Line number in the GraphQL document, starting at 1.
			 */
			line?: number;
			/**
			 * Column number in the GraphQL document, starting at 1.
			 */
			column?: number;
		}[];
		/**
		 * Additional context from Linear. Usually `type`, `code` (such as `INPUT_ERROR` or `INVALID_INPUT`), `userError`, `userPresentableMessage` (a readable explanation), `statusCode`, and `validationErrors` on validation failures. `statusCode` can be `400` although the HTTP status of the response is 200.
		 */
		extensions?: Record<string, JSONValue>;
	}[];
};

/**
 * Delete an issue
 * Deletes an existing issue.
 */
export async function deleteIssue(
	this: EndpointFunctionThis,
	payload: {
		input: DeleteIssueInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<DeleteIssueOutput>> {
	const response = await this.endpointCaller<DeleteIssueOutput>(
		{
			appName: 'linear',
			appVersion: 1,
			endpointName: 'deleteIssue',
		},
		payload,
	);
	return response;
}
