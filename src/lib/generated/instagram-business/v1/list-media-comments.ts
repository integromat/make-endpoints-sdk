// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type ListMediaCommentsInput = {
	/**
	 * The ID of a post, reel, or carousel of the connected account.
	 */
	ig_media_id: string;
	/**
	 * The fields to return for each comment. If empty, Instagram returns `id`, `text`, and `timestamp`. The `media` option returns the `id` and `media_product_type` of the media. The `replies` option returns the replies to each comment with all reply fields.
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
		| 'replies{from,hidden,id,legacy_instagram_comment_id,like_count,media{id,media_product_type},parent_id,text,timestamp,user,username}'
		| 'text'
		| 'timestamp'
		| 'user'
		| 'username';
	/**
	 * The maximum number of comments to return in one page, up to 50.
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

export type ListMediaCommentsOutput = {
	/**
	 * The top-level comments on this page, newest first.
	 *
	 * Items: One top-level comment.
	 */
	data?: {
		/**
		 * The Instagram user who wrote the comment.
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
		 * Whether the comment is hidden.
		 */
		hidden?: boolean;
		/**
		 * The ID of the comment. Use it as `ig_comment_id` in listCommentReplies and createReply.
		 */
		id?: string;
		/**
		 * The number of likes on the comment.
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
		 * The ID of the parent comment. Returned only for replies.
		 */
		parent_id?: string;
		/**
		 * The replies to the comment. Returned only when the `replies` field is requested.
		 */
		replies?: {
			/**
			 * The replies to the comment.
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
		 * The text of the comment.
		 */
		text?: string;
		/**
		 * The creation time of the comment (ISO 8601).
		 */
		timestamp?: string;
		/**
		 * The Instagram account that wrote the comment. Returned only when the connected account wrote it; otherwise `username` is returned.
		 */
		user?: {
			/**
			 * The ID of the Instagram account.
			 */
			id?: string;
		};
		/**
		 * The username of the user who wrote the comment.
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
 * List media comments
 * Lists the top-level comments on an Instagram media object.
 */
export async function listMediaComments(
	this: EndpointFunctionThis,
	payload: {
		input: ListMediaCommentsInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<ListMediaCommentsOutput>> {
	const response = await this.endpointCaller<ListMediaCommentsOutput>(
		{
			appName: 'instagram-business',
			appVersion: 1,
			endpointName: 'listMediaComments',
		},
		payload,
	);
	return response;
}
