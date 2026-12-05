// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type AddDependencyInput = {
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
	 * The ID of the task that `task_id` waits on. Send either `depends_on` or `dependency_of`.
	 */
	depends_on?: string;
	/**
	 * The ID of the task that `task_id` blocks. Send either `depends_on` or `dependency_of`. When both are sent, only `depends_on` is applied.
	 */
	dependency_of?: string;
};

export type AddDependencyOutput = Record<string, never>;

/**
 * Add a dependency
 * Sets a task as waiting on or blocking another task.
 */
export async function addDependency(
	this: EndpointFunctionThis,
	payload: {
		input: AddDependencyInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<AddDependencyOutput>> {
	const response = await this.endpointCaller<AddDependencyOutput>(
		{
			appName: 'clickup',
			appVersion: 2,
			endpointName: 'addDependency',
		},
		payload,
	);
	return response;
}
