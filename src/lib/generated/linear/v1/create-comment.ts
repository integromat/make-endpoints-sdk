// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult, JSONValue } from '../../../shared.ts';

export type CreateCommentInput = {
	/**
	 * Identifier of the issue to comment on. Accepts a UUID or an issue key such as `ENG-123`.
	 */
	issueId: string;
	/**
	 * Comment content in markdown.
	 */
	body: string;
	/**
	 * UUID to assign to the new comment. Omit it and Linear generates one.
	 */
	id?: string;
};

export type CreateCommentOutput = {
	/**
	 * Result of the operation. Empty or partial when `errors` is present.
	 */
	data?: {
		/**
		 * Result of the commentCreate mutation.
		 */
		commentCreate?: {
			/**
			 * Whether Linear created the comment.
			 */
			success?: boolean;
			/**
			 * The created comment. Empty when Linear returns an error.
			 */
			comment?: {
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
 * Create a comment
 * Creates a new comment.
 */
export async function createComment(
	this: EndpointFunctionThis,
	payload: {
		input: CreateCommentInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<CreateCommentOutput>> {
	const response = await this.endpointCaller<CreateCommentOutput>(
		{
			appName: 'linear',
			appVersion: 1,
			endpointName: 'createComment',
		},
		payload,
	);
	return response;
}
