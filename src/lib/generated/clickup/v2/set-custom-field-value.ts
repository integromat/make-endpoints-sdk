// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult, JSONValue } from '../../../shared.ts';

export type SetCustomFieldValueInput = {
	/**
	 * The ID of the task. When `custom_task_ids` is `true`, enter the custom task ID instead.
	 */
	task_id: string;
	/**
	 * The ID (UUID) of the Custom Field. The field must apply to the task type of the task.
	 */
	field_id: string;
	/**
	 * The new value. Its type depends on the Custom Field type: a URL, email, phone number (with country code), or text as a string; the option UUID for a dropdown; a number for number, money, and rating fields; Unix time in milliseconds for a date; an array of label UUIDs for labels; `{"add": [...], "rem": [...]}` for people (user IDs), task relationships (task IDs), and files (attachment IDs); `{"current": 20}` for manual progress; `{"location": {"lat": 0, "lng": 0}, "formatted_address": "..."}` for a location; `true` to click a button.
	 */
	value: Record<string, JSONValue>;
	/**
	 * Options for the value.
	 */
	value_options?: {
		/**
		 * For a date Custom Field, set to `true` to show the time of the date in ClickUp.
		 */
		time?: boolean;
	};
	/**
	 * Set to `true` to reference the task by its custom task ID in `task_id`. `team_id` is then required.
	 */
	custom_task_ids?: boolean;
	/**
	 * The ID of the Workspace. Required when `custom_task_ids` is `true`.
	 */
	team_id?: string;
};

export type SetCustomFieldValueOutput = Record<string, never>;

/**
 * Set a custom field value
 * Sets the value of a custom field on a task.
 */
export async function setCustomFieldValue(
	this: EndpointFunctionThis,
	payload: {
		input: SetCustomFieldValueInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<SetCustomFieldValueOutput>> {
	const response = await this.endpointCaller<SetCustomFieldValueOutput>(
		{
			appName: 'clickup',
			appVersion: 2,
			endpointName: 'setCustomFieldValue',
		},
		payload,
	);
	return response;
}
