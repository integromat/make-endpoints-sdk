// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type DeleteTaskInput = {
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

export type DeleteTaskOutput = Record<string, never>;

/**
 * Delete a task
 * Deletes a task from the workspace.
 */
export async function deleteTask(
	this: EndpointFunctionThis,
	payload: {
		input: DeleteTaskInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<DeleteTaskOutput>> {
	const response = await this.endpointCaller<DeleteTaskOutput>(
		{
			appName: 'clickup',
			appVersion: 2,
			endpointName: 'deleteTask',
		},
		payload,
	);
	return response;
}
