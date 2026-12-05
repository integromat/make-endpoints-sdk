// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult, JSONValue } from '../../../shared.ts';

export type PostTaskCommentInput = {
	/**
	 * The ID of the task. When `custom_task_ids` is `true`, enter the custom task ID instead.
	 */
	task_id: string;
	/**
	 * The text of the comment in plain text.
	 */
	comment_text: string;
	/**
	 * Set to `true` to reference the task by its custom task ID in `task_id`. `team_id` is then required.
	 */
	custom_task_ids?: boolean;
	/**
	 * The ID of the Workspace. Required when `custom_task_ids` is `true`.
	 */
	team_id?: string;
	/**
	 * The ID of the user to assign the comment to.
	 */
	assignee?: number;
	/**
	 * The ID of the user group to assign the comment to.
	 */
	group_assignee?: string;
	/**
	 * Set to `true` to notify the comment creator too. Assignees and watchers of the task are always notified.
	 */
	notify_all?: boolean;
};

export type PostTaskCommentOutput = {
	/**
	 * The ID of the new comment.
	 */
	id?: number;
	/**
	 * The ID of the history entry of the comment.
	 */
	hist_id?: string;
	/**
	 * The date the comment was created, in Unix time in milliseconds.
	 */
	date?: number;
	/**
	 * The change record ClickUp created for the new comment.
	 */
	version?: {
		/**
		 * The type of the changed object, `comment`.
		 */
		object_type?: string;
		/**
		 * The ID of the comment.
		 */
		object_id?: string;
		/**
		 * The ID of the Workspace.
		 */
		workspace_id?: number;
		/**
		 * The operation of the change, `c` for create.
		 */
		operation?: string;
		/**
		 * The details of the change: the `context`, the `relationships` of the comment, and the changed fields in `changes`.
		 */
		data?: Record<string, JSONValue>;
		/**
		 * An internal ClickUp ID of the change record.
		 */
		master_id?: number;
		/**
		 * The version number of the comment.
		 */
		version?: number;
		/**
		 * Whether the comment is deleted.
		 */
		deleted?: boolean;
		/**
		 * An internal ClickUp trace ID.
		 */
		traceparent?: string;
		/**
		 * The date the change record was created, in Unix time in milliseconds.
		 */
		date_created?: number;
		/**
		 * The date the change record was updated, in Unix time in milliseconds.
		 */
		date_updated?: number;
		/**
		 * The date the change event was published, in Unix time in milliseconds.
		 */
		event_publish_time?: number;
	};
	/**
	 * Whether the comment is private.
	 */
	is_private?: boolean;
	/**
	 * The recipients of a private comment. Empty for a public comment.
	 *
	 * Items: A recipient of the private comment.
	 */
	private_recipients?: Record<string, JSONValue>[];
};

/**
 * Post a task comment
 * Adds a comment to a task.
 */
export async function postTaskComment(
	this: EndpointFunctionThis,
	payload: {
		input: PostTaskCommentInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<PostTaskCommentOutput>> {
	const response = await this.endpointCaller<PostTaskCommentOutput>(
		{
			appName: 'clickup',
			appVersion: 2,
			endpointName: 'postTaskComment',
		},
		payload,
	);
	return response;
}
