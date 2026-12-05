// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type EditTrackedTimeInput = {
	/**
	 * The ID of the task. When `custom_task_ids` is `true`, enter the custom task ID instead.
	 */
	task_id: string;
	/**
	 * The ID of the time interval. Get it from the listTrackedTime endpoint.
	 */
	interval_id: string;
	/**
	 * Set to `true` to reference the task by its custom task ID in `task_id`. `team_id` is then required.
	 */
	custom_task_ids?: boolean;
	/**
	 * The ID of the Workspace. Required when `custom_task_ids` is `true`.
	 */
	team_id?: string;
	/**
	 * The new start of the time interval, in Unix time in milliseconds.
	 */
	start?: number;
	/**
	 * The new end of the time interval, in Unix time in milliseconds.
	 */
	end?: number;
	/**
	 * The new duration of the time interval, in milliseconds.
	 */
	time?: number;
};

export type EditTrackedTimeOutput = Record<string, never>;

/**
 * Edit tracked time
 * Edits a tracked time interval of a task with the legacy time tracking API.
 */
export async function editTrackedTime(
	this: EndpointFunctionThis,
	payload: {
		input: EditTrackedTimeInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<EditTrackedTimeOutput>> {
	const response = await this.endpointCaller<EditTrackedTimeOutput>(
		{
			appName: 'clickup',
			appVersion: 2,
			endpointName: 'editTrackedTime',
		},
		payload,
	);
	return response;
}
