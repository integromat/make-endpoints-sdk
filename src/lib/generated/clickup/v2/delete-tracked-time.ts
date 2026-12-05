// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type DeleteTrackedTimeInput = {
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
};

export type DeleteTrackedTimeOutput = Record<string, never>;

/**
 * Delete tracked time
 * Deletes a tracked time interval from a task with the legacy time tracking API.
 */
export async function deleteTrackedTime(
	this: EndpointFunctionThis,
	payload: {
		input: DeleteTrackedTimeInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<DeleteTrackedTimeOutput>> {
	const response = await this.endpointCaller<DeleteTrackedTimeOutput>(
		{
			appName: 'clickup',
			appVersion: 2,
			endpointName: 'deleteTrackedTime',
		},
		payload,
	);
	return response;
}
