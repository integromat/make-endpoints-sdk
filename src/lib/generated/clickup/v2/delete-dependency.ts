// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type DeleteDependencyInput = {
	/**
	 * The ID of the task that waits on or blocks another task. When `custom_task_ids` is `true`, enter the custom task ID instead.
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
	 * The ID of the task that `task_id` waits on. Send `depends_on`, `dependency_of`, or both.
	 */
	depends_on?: string;
	/**
	 * The ID of the task that `task_id` blocks. Send `depends_on`, `dependency_of`, or both.
	 */
	dependency_of?: string;
};

export type DeleteDependencyOutput = Record<string, never>;

/**
 * Delete a dependency
 * Removes a waiting-on or blocking relationship between two tasks.
 */
export async function deleteDependency(
	this: EndpointFunctionThis,
	payload: {
		input: DeleteDependencyInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<DeleteDependencyOutput>> {
	const response = await this.endpointCaller<DeleteDependencyOutput>(
		{
			appName: 'clickup',
			appVersion: 2,
			endpointName: 'deleteDependency',
		},
		payload,
	);
	return response;
}
