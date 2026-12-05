// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult, JSONValue } from '../../../shared.ts';

export type ListTaskCommentsInput = {
	/**
	 * The ID of the task. When `custom_task_ids` is `true`, enter the custom task ID instead.
	 */
	task_id: string;
	/**
	 * Set to `true` to reference the task by its custom task ID in `task_id`. `team_id` is then required.
	 */
	custom_task_ids?: boolean;
	/**
	 * The ID of the Workspace. Required when `custom_task_ids` is `true`.
	 */
	team_id?: string;
	/**
	 * The `date` of the last task comment from the previous page, in Unix time in milliseconds. Send it together with `start_id` to get the next 25 older comments.
	 */
	start?: number;
	/**
	 * The `id` of the last task comment from the previous page. Send it together with `start`.
	 */
	start_id?: string;
};

export type ListTaskCommentsOutput = {
	/**
	 * Up to 25 comments on the task, newest first.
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
 * List task comments
 * Returns one page of comments on a task, newest first.
 */
export async function listTaskComments(
	this: EndpointFunctionThis,
	payload: {
		input: ListTaskCommentsInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<ListTaskCommentsOutput>> {
	const response = await this.endpointCaller<ListTaskCommentsOutput>(
		{
			appName: 'clickup',
			appVersion: 2,
			endpointName: 'listTaskComments',
		},
		payload,
	);
	return response;
}
