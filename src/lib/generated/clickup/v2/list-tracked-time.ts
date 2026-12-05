// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult, JSONValue } from '../../../shared.ts';

export type ListTrackedTimeInput = {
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
};

export type ListTrackedTimeOutput = {
	/**
	 * The tracked time of the task, one entry per user.
	 *
	 * Items: The time one user tracked on the task.
	 */
	data?: {
		/**
		 * The user who tracked the time.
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
			/**
			 * The time zone of the user, for example `Europe/Prague`.
			 */
			timezone?: string;
		};
		/**
		 * The total time the user tracked on the task, in milliseconds.
		 */
		time?: number;
		/**
		 * The time intervals the user tracked.
		 *
		 * Items: A tracked time interval.
		 */
		intervals?: {
			/**
			 * The ID of the interval.
			 */
			id?: string;
			/**
			 * The start of the interval. Unix time in milliseconds, returned as a string, or `null`.
			 */
			start?: string;
			/**
			 * The end of the interval. Unix time in milliseconds, returned as a string, or `null`.
			 */
			end?: string;
			/**
			 * The duration of the interval in milliseconds, returned as a string.
			 */
			time?: string;
			/**
			 * Where the interval was tracked, for example `clickup`.
			 */
			source?: string;
			/**
			 * The date the interval was added. Unix time in milliseconds, returned as a string.
			 */
			date_added?: string;
			/**
			 * Whether the interval is billable, or `null`.
			 */
			billable?: boolean;
			/**
			 * The description of the interval, or `null`.
			 */
			description?: string;
			/**
			 * The time tracking tags of the interval, or `null`.
			 *
			 * Items: A time tracking tag.
			 */
			tags?: Record<string, JSONValue>[];
			/**
			 * Whether the interval is locked.
			 */
			is_locked?: boolean;
		}[];
	}[];
};

/**
 * List tracked time
 * Returns the time tracked on a task, grouped by user, with the legacy time tracking API.
 */
export async function listTrackedTime(
	this: EndpointFunctionThis,
	payload: {
		input: ListTrackedTimeInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<ListTrackedTimeOutput>> {
	const response = await this.endpointCaller<ListTrackedTimeOutput>(
		{
			appName: 'clickup',
			appVersion: 2,
			endpointName: 'listTrackedTime',
		},
		payload,
	);
	return response;
}
