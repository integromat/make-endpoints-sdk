// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type ListCommentRepliesInput = {
	/**
	 * The ID of a top-level comment on media of the connected account.
	 */
	ig_comment_id: string;
	/**
	 * The fields to return for each reply. If empty, Instagram returns its default fields. The `media` option returns the `id` and `media_product_type` of the media the reply belongs to.
	 */
	fields?:
		| ''
		| 'from'
		| 'hidden'
		| 'id'
		| 'like_count'
		| 'legacy_instagram_comment_id'
		| 'media{id,media_product_type}'
		| 'parent_id'
		| 'text'
		| 'timestamp'
		| 'user'
		| 'username';
	/**
	 * The maximum number of objects to return in one page.
	 */
	limit?: number;
	/**
	 * The cursor that points to the end of the page of data that has been returned. Use `paging.cursors.after` from the previous response to get the next page.
	 */
	after?: string;
	/**
	 * The cursor that points to the start of the page of data that has been returned. Use `paging.cursors.before` from the previous response to get the previous page.
	 */
	before?: string;
};

export type ListCommentRepliesOutput = {
	/**
	 * The replies on this page.
	 *
	 * Items: One reply.
	 */
	data?: {
		/**
		 * The Instagram user who wrote the reply.
		 */
		from?: {
			/**
			 * The Instagram-scoped ID (IGSID) of the user.
			 */
			id?: string;
			/**
			 * The username of the user.
			 */
			username?: string;
		};
		/**
		 * Whether the reply is hidden.
		 */
		hidden?: boolean;
		/**
		 * The ID of the reply.
		 */
		id?: string;
		/**
		 * The number of likes on the reply.
		 */
		like_count?: number;
		/**
		 * The ID of the comment used by Marketing API endpoints in v21.0 and older.
		 */
		legacy_instagram_comment_id?: string;
		/**
		 * The media the comment was made on.
		 */
		media?: {
			/**
			 * The ID of the media.
			 */
			id?: string;
			/**
			 * The surface where the media is published: `AD`, `FEED`, `STORY`, or `REELS`.
			 */
			media_product_type?: string;
		};
		/**
		 * The ID of the comment this reply belongs to.
		 */
		parent_id?: string;
		/**
		 * The text of the reply.
		 */
		text?: string;
		/**
		 * The creation time of the reply (ISO 8601).
		 */
		timestamp?: string;
		/**
		 * The Instagram account that wrote the reply. Returned only when the connected account wrote it; otherwise `username` is returned.
		 */
		user?: {
			/**
			 * The ID of the Instagram account.
			 */
			id?: string;
		};
		/**
		 * The username of the user who wrote the reply.
		 */
		username?: string;
	}[];
	/**
	 * Paging information. Pass `paging.cursors.after` as `after` to get the next page. Missing when there is only one page.
	 */
	paging?: {
		/**
		 * The paging cursors.
		 */
		cursors?: {
			/**
			 * The cursor that points to the start of the page of data that has been returned.
			 */
			before?: string;
			/**
			 * The cursor that points to the end of the page of data that has been returned.
			 */
			after?: string;
		};
		/**
		 * The Graph API URL of the next page. Missing on the last page.
		 */
		next?: string;
		/**
		 * The Graph API URL of the previous page. Missing on the first page.
		 */
		previous?: string;
	};
};

/**
 * List comment replies
 * Lists the replies to an Instagram comment.
 */
export async function listCommentReplies(
	this: EndpointFunctionThis,
	payload: {
		input: ListCommentRepliesInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<ListCommentRepliesOutput>> {
	const response = await this.endpointCaller<ListCommentRepliesOutput>(
		{
			appName: 'instagram-business',
			appVersion: 1,
			endpointName: 'listCommentReplies',
		},
		payload,
	);
	return response;
}
