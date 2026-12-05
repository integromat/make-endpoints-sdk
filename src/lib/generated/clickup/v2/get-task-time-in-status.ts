// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type GetTaskTimeInStatusInput = {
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

export type GetTaskTimeInStatusOutput = {
	/**
	 * The current status of the task.
	 */
	current_status?: {
		/**
		 * The name of the status.
		 */
		status?: string;
		/**
		 * The color of the status as a hex code.
		 */
		color?: string;
		/**
		 * The time spent in the status.
		 */
		total_time?: {
			/**
			 * The time spent in the status, in minutes.
			 */
			by_minute?: number;
			/**
			 * The date the task entered the status. Unix time in milliseconds, returned as a string.
			 */
			since?: string;
		};
	};
	/**
	 * The statuses the task has been in.
	 *
	 * Items: A status the task has been in.
	 */
	status_history?: {
		/**
		 * The name of the status.
		 */
		status?: string;
		/**
		 * The color of the status as a hex code.
		 */
		color?: string;
		/**
		 * The status type, for example `open`, `custom`, or `closed`.
		 */
		type?: string;
		/**
		 * The time spent in the status.
		 */
		total_time?: {
			/**
			 * The time spent in the status, in minutes.
			 */
			by_minute?: number;
			/**
			 * The date the task entered the status. Unix time in milliseconds, returned as a string.
			 */
			since?: string;
		};
		/**
		 * The position of the status in the status list.
		 */
		orderindex?: number;
	}[];
};

/**
 * Get time in status of a task
 * Returns how long a task has been in each status.
 */
export async function getTaskTimeInStatus(
	this: EndpointFunctionThis,
	payload: {
		input: GetTaskTimeInStatusInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<GetTaskTimeInStatusOutput>> {
	const response = await this.endpointCaller<GetTaskTimeInStatusOutput>(
		{
			appName: 'clickup',
			appVersion: 2,
			endpointName: 'getTaskTimeInStatus',
		},
		payload,
	);
	return response;
}
