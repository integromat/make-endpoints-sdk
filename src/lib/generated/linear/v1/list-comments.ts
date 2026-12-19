// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult, JSONValue } from '../../../shared.ts';

export type ListCommentsInput = {
	/**
	 * Number of comments to return in this call. Must be from 1 to 50. Defaults to 50.
	 */
	first?: number;
	/**
	 * Pagination cursor returned as `endCursor` by a previous call to this endpoint. Omit it to fetch the first page.
	 */
	after?: string;
};

export type ListCommentsOutput = {
	/**
	 * Result of the operation. Empty or partial when `errors` is present.
	 */
	data?: {
		/**
		 * One page of comments. Empty when Linear returns an error.
		 */
		comments?: {
			/**
			 * Comments returned in this page.
			 *
			 * Items: One comment.
			 */
			nodes?: {
				/**
				 * Unique identifier of the comment.
				 */
				id?: string;
				/**
				 * Comment content in markdown.
				 */
				body?: string;
				/**
				 * Date and time the comment was created.
				 */
				createdAt?: string;
				/**
				 * Date and time the comment was last updated.
				 */
				updatedAt?: string;
				/**
				 * Date and time the comment was archived. Empty when the comment is not archived.
				 */
				archivedAt?: string;
				/**
				 * Date and time the comment body was last edited. Empty when the comment was never edited.
				 */
				editedAt?: string;
				/**
				 * URL of the comment in Linear.
				 */
				url?: string;
				/**
				 * User who wrote the comment.
				 */
				user?: {
					/**
					 * Unique identifier of the user who wrote the comment.
					 */
					id?: string;
					/**
					 * Name of the user who wrote the comment.
					 */
					name?: string;
				};
				/**
				 * Issue the comment belongs to.
				 */
				issue?: {
					/**
					 * Unique identifier of the issue.
					 */
					id?: string;
					/**
					 * Date and time the issue was created.
					 */
					createdAt?: string;
					/**
					 * Workflow state of the issue.
					 */
					state?: {
						/**
						 * Unique identifier of the workflow state.
						 */
						id?: string;
						/**
						 * Name of the workflow state.
						 */
						name?: string;
					};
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
				 * Whether another page of comments exists. When true, pass `endCursor` back as `after`.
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
 * List comments
 * Retrieves one page of comments.
 */
export async function listComments(
	this: EndpointFunctionThis,
	payload: {
		input: ListCommentsInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<ListCommentsOutput>> {
	const response = await this.endpointCaller<ListCommentsOutput>(
		{
			appName: 'linear',
			appVersion: 1,
			endpointName: 'listComments',
		},
		payload,
	);
	return response;
}
