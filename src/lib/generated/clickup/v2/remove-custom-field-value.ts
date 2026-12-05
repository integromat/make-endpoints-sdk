// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type RemoveCustomFieldValueInput = {
	/**
	 * The ID of the task. When `custom_task_ids` is `true`, enter the custom task ID instead.
	 */
	task_id: string;
	/**
	 * The ID (UUID) of the Custom Field to clear.
	 */
	field_id: string;
	/**
	 * Set to `true` to reference the task by its custom task ID in `task_id`. `team_id` is then required.
	 */
	custom_task_ids?: boolean;
	/**
	 * The ID of the Workspace. Required when `custom_task_ids` is `true`.
	 */
	team_id?: string;
};

export type RemoveCustomFieldValueOutput = Record<string, never>;

/**
 * Remove a custom field value
 * Clears the value of a custom field on a task.
 */
export async function removeCustomFieldValue(
	this: EndpointFunctionThis,
	payload: {
		input: RemoveCustomFieldValueInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<RemoveCustomFieldValueOutput>> {
	const response = await this.endpointCaller<RemoveCustomFieldValueOutput>(
		{
			appName: 'clickup',
			appVersion: 2,
			endpointName: 'removeCustomFieldValue',
		},
		payload,
	);
	return response;
}
