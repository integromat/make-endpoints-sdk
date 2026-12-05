// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type RemoveTagFromTaskInput = {
	/**
	 * The ID of the task. When `custom_task_ids` is `true`, enter the custom task ID instead.
	 */
	task_id: string;
	/**
	 * The name of the tag to remove. A tag with a slash (`/`) in its name can't be removed through the API.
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

export type RemoveTagFromTaskOutput = Record<string, never>;

/**
 * Remove a tag from a task
 * Removes a tag from a task.
 */
export async function removeTagFromTask(
	this: EndpointFunctionThis,
	payload: {
		input: RemoveTagFromTaskInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<RemoveTagFromTaskOutput>> {
	const response = await this.endpointCaller<RemoveTagFromTaskOutput>(
		{
			appName: 'clickup',
			appVersion: 2,
			endpointName: 'removeTagFromTask',
		},
		payload,
	);
	return response;
}
