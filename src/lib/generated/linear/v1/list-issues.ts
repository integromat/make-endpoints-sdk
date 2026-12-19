// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult, JSONValue } from '../../../shared.ts';

export type ListIssuesInput = {
	/**
	 * Number of issues to return in this call. Must be from 1 to 50. Defaults to 50.
	 */
	first?: number;
	/**
	 * Pagination cursor returned as `endCursor` by a previous call to this endpoint. Omit it to fetch the first page.
	 */
	after?: string;
};

export type ListIssuesOutput = {
	/**
	 * Result of the operation. Empty or partial when `errors` is present.
	 */
	data?: {
		/**
		 * One page of issues. Empty when Linear returns an error.
		 */
		issues?: {
			/**
			 * Issues returned in this page.
			 *
			 * Items: One issue.
			 */
			nodes?: {
				/**
				 * Unique identifier of the issue.
				 */
				id?: string;
				/**
				 * Date the issue is due, in `YYYY-MM-DD` format. Empty when no due date is set.
				 */
				dueDate?: string;
				/**
				 * Estimated complexity of the issue. Empty when no estimate is set.
				 */
				estimate?: number;
				/**
				 * Issue description in markdown. Empty when no description is set.
				 */
				description?: string;
				/**
				 * Parent issue, when this issue is a sub-issue.
				 */
				parent?: {
					/**
					 * Unique identifier of the parent issue.
					 */
					id?: string;
				};
				/**
				 * Team the issue belongs to.
				 */
				team?: {
					/**
					 * Unique identifier of the team.
					 */
					id?: string;
					/**
					 * Name of the team.
					 */
					name?: string;
				};
				/**
				 * Users subscribed to the issue.
				 */
				subscribers?: {
					/**
					 * Subscribers returned for this issue.
					 *
					 * Items: A user subscribed to the issue.
					 */
					nodes?: {
						/**
						 * Unique identifier of the subscriber.
						 */
						id?: string;
						/**
						 * Email address of the subscriber.
						 */
						email?: string;
						/**
						 * Name of the subscriber.
						 */
						name?: string;
						/**
						 * Date and time the subscriber was last updated.
						 */
						updatedAt?: string;
					}[];
				};
			}[];
			/**
			 * Cursor information for the next page.
			 */
			pageInfo?: {
				/**
				 * Cursor for the next page. Pass it as `after` on the next call when `hasNextPage` is true.
				 */
				endCursor?: string;
				/**
				 * Whether another page of issues exists. When true, pass `endCursor` back as `after`.
				 */
				hasNextPage?: boolean;
			};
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
 * List issues
 * Retrieves one page of issues.
 */
export async function listIssues(
	this: EndpointFunctionThis,
	payload: {
		input: ListIssuesInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<ListIssuesOutput>> {
	const response = await this.endpointCaller<ListIssuesOutput>(
		{
			appName: 'linear',
			appVersion: 1,
			endpointName: 'listIssues',
		},
		payload,
	);
	return response;
}
