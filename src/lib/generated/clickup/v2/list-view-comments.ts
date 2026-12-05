// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult, JSONValue } from '../../../shared.ts';

export type ListViewCommentsInput = {
	/**
	 * The ID of the Chat view.
	 */
	view_id: string;
	/**
	 * The `date` of the last view comment from the previous page, in Unix time in milliseconds. Send it together with `start_id` to get the next 25 older comments.
	 */
	start?: number;
	/**
	 * The `id` of the last view comment from the previous page. Send it together with `start`.
	 */
	start_id?: string;
};

export type ListViewCommentsOutput = {
	/**
	 * Up to 25 comments on the Chat view, newest first.
	 *
	 * Items: A comment.
	 */
	comments?: {
		/**
		 * The ID of the comment. Use it as `start_id` for the next page.
		 */
		id?: string;
		/**
		 * The rich-text blocks of the comment.
		 *
		 * Items: A rich-text block.
		 */
		comment?: {
			/**
			 * The text of the block.
			 */
			text?: string;
		}[];
		/**
		 * The text of the comment in plain text.
		 */
		comment_text?: string;
		/**
		 * The user who wrote the comment.
		 */
		user?: {
			/**
			 * The ID of the user.
			 */
			id?: number;
			/**
			 * The name of the user, or `null`.
			 */
			username?: string;
			/**
			 * The email address of the user.
			 */
			email?: string;
			/**
			 * The color of the user avatar as a hex code, or `null`.
			 */
			color?: string;
			/**
			 * The initials of the user.
			 */
			initials?: string;
			/**
			 * The URL of the profile picture of the user, or `null`.
			 */
			profilePicture?: string;
		};
		/**
		 * Whether the comment is resolved.
		 */
		resolved?: boolean;
		/**
		 * The user assigned to the comment, or `null`.
		 */
		assignee?: {
			/**
			 * The ID of the user.
			 */
			id?: number;
			/**
			 * The name of the user, or `null`.
			 */
			username?: string;
			/**
			 * The email address of the user.
			 */
			email?: string;
			/**
			 * The color of the user avatar as a hex code, or `null`.
			 */
			color?: string;
			/**
			 * The initials of the user.
			 */
			initials?: string;
			/**
			 * The URL of the profile picture of the user, or `null`.
			 */
			profilePicture?: string;
		};
		/**
		 * The user group assigned to the comment, or `null`.
		 */
		group_assignee?: Record<string, JSONValue>;
		/**
		 * The user who assigned the comment, or `null`.
		 */
		assigned_by?: {
			/**
			 * The ID of the user.
			 */
			id?: number;
			/**
			 * The name of the user, or `null`.
			 */
			username?: string;
			/**
			 * The email address of the user.
			 */
			email?: string;
			/**
			 * The color of the user avatar as a hex code, or `null`.
			 */
			color?: string;
			/**
			 * The initials of the user.
			 */
			initials?: string;
			/**
			 * The URL of the profile picture of the user, or `null`.
			 */
			profilePicture?: string;
		};
		/**
		 * The reactions to the comment.
		 *
		 * Items: A reaction to the comment.
		 */
		reactions?: string[];
		/**
		 * The date the comment was created. Unix time in milliseconds, returned as a string. Use it as `start` for the next page.
		 */
		date?: string;
		/**
		 * The number of replies to the comment.
		 */
		reply_count?: number;
	}[];
};

/**
 * List view comments
 * Returns one page of comments in a Chat view, newest first.
 */
export async function listViewComments(
	this: EndpointFunctionThis,
	payload: {
		input: ListViewCommentsInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<ListViewCommentsOutput>> {
	const response = await this.endpointCaller<ListViewCommentsOutput>(
		{
			appName: 'clickup',
			appVersion: 2,
			endpointName: 'listViewComments',
		},
		payload,
	);
	return response;
}
