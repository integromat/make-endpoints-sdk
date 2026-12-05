// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type AddTagToTaskInput = {
	/**
	 * The ID of the task. When `custom_task_ids` is `true`, enter the custom task ID instead.
	 */
	task_id: string;
	/**
	 * The name of the tag to add. A tag with a slash (`/`) in its name can't be added through the API.
	 */
	tag_name: string;
	/**
	 * Set to `true` to reference the task by its custom task ID in `task_id`. `team_id` is then required.
	 */
	custom_task_ids?: boolean;
	/**
	 * The ID of the Workspace. Required when `custom_task_ids` is `true`.
	 */
	team_id?: string;
};

export type AddTagToTaskOutput = Record<string, never>;

/**
 * Add a tag to a task
 * Adds a tag to a task.
 */
export async function addTagToTask(
	this: EndpointFunctionThis,
	payload: {
		input: AddTagToTaskInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<AddTagToTaskOutput>> {
	const response = await this.endpointCaller<AddTagToTaskOutput>(
		{
			appName: 'clickup',
			appVersion: 2,
			endpointName: 'addTagToTask',
		},
		payload,
	);
	return response;
}
