// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type AddTrackedTimeInput = {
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
	 * The  start of the time interval, in Unix time in milliseconds.
	 */
	start?: number;
	/**
	 * The  end of the time interval, in Unix time in milliseconds.
	 */
	end?: number;
	/**
	 * The  duration of the time interval, in milliseconds.
	 */
	time?: number;
};

export type AddTrackedTimeOutput = {
	/**
	 * The ID of the new time interval.
	 */
	id?: string;
};

/**
 * Add tracked time
 * Adds a tracked time interval to a task with the legacy time tracking API.
 */
export async function addTrackedTime(
	this: EndpointFunctionThis,
	payload: {
		input: AddTrackedTimeInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<AddTrackedTimeOutput>> {
	const response = await this.endpointCaller<AddTrackedTimeOutput>(
		{
			appName: 'clickup',
			appVersion: 2,
			endpointName: 'addTrackedTime',
		},
		payload,
	);
	return response;
}
