// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult, JSONValue } from '../../../shared.ts';

export type ListAccessibleCustomFieldsInput = {
	/**
	 * The ID of the List.
	 */
	list_id: string;
	/**
	 * Set to `true` to return `applied_objects` on Custom Fields that are limited to custom task types.
	 */
	include_applied_objects?: boolean;
};

export type ListAccessibleCustomFieldsOutput = {
	/**
	 * The Custom Fields the user can access in the List, Workspace-level fields included.
	 *
	 * Items: A Custom Field.
	 */
	fields?: {
		/**
		 * The ID of the Custom Field.
		 */
		id?: string;
		/**
		 * The name of the Custom Field.
		 */
		name?: string;
		/**
		 * The type of the Custom Field, for example `drop_down`, `labels`, `text`, `short_text`, `number`, `currency`, `date`, `checkbox`, `url`, `email`, `phone`, `users`, `tasks`, `emoji`, `progress`, `location`, or `formula`.
		 */
		type?: string;
		/**
		 * The settings of the Custom Field. The keys depend on `type`.
		 */
		type_config?: {
			/**
			 * The options of a `drop_down` or `labels` field.
			 *
			 * Items: An option of the field.
			 */
			options?: {
				/**
				 * The ID of the option.
				 */
				id?: string;
				/**
				 * The name of a `drop_down` option.
				 */
				name?: string;
				/**
				 * The name of a `labels` option.
				 */
				label?: string;
				/**
				 * The color of the option as a hex code, or `null`.
				 */
				color?: string;
				/**
				 * The position of the option.
				 */
				orderindex?: number;
				/**
				 * The value of the option.
				 */
				value?: number;
				/**
				 * The type of the option.
				 */
				type?: string;
			}[];
			/**
			 * The default value of the field.
			 */
			default?: Record<string, JSONValue>;
			/**
			 * The number of decimal places of a `number` or `currency` field.
			 */
			precision?: number;
			/**
			 * The currency code of a `currency` field, for example `USD`.
			 */
			currency_type?: string;
			/**
			 * The placeholder text of the field, or `null`.
			 */
			placeholder?: string;
			/**
			 * The start value of a manual `progress` field.
			 */
			start?: number;
			/**
			 * The end value of a manual `progress` field.
			 */
			end?: number;
			/**
			 * The number of emojis of an `emoji` (rating) field.
			 */
			count?: number;
			/**
			 * The Unicode code point of the emoji of an `emoji` (rating) field.
			 */
			code_point?: string;
			/**
			 * What an automatic `progress` field tracks.
			 */
			tracking?: {
				/**
				 * Whether subtasks are tracked.
				 */
				subtasks?: boolean;
				/**
				 * Whether checklists are tracked.
				 */
				checklists?: boolean;
				/**
				 * Whether assigned comments are tracked.
				 */
				assigned_comments?: boolean;
			};
			/**
			 * The status type that completes an automatic `progress` field.
			 */
			complete_on?: number;
			/**
			 * How the options of a `drop_down` or `labels` field are sorted, for example `manual`.
			 */
			sorting?: string;
			/**
			 * The locale used to format a `number` or `currency` field, for example `en-US`.
			 */
			number_format?: string;
			/**
			 * Whether digit grouping separators are shown for a `number` or `currency` field.
			 */
			use_grouping?: boolean;
			/**
			 * Whether a `users` field accepts only one user.
			 */
			single_user?: boolean;
			/**
			 * Whether user groups can be selected in a `users` field.
			 */
			include_groups?: boolean;
			/**
			 * Whether guests can be selected in a `users` field.
			 */
			include_guests?: boolean;
			/**
			 * Whether Workspace members can be selected in a `users` field.
			 */
			include_team_members?: boolean;
			/**
			 * Whether the voters of a `votes` field are hidden.
			 */
			hide_voters?: boolean;
			/**
			 * Whether subtask values are rolled up into the parent task.
			 */
			subtask_rollup?: boolean;
			/**
			 * The settings of an AI-filled field.
			 */
			ai?: {
				/**
				 * What the AI fills the field from, for example `summary`, `action_items`, `sentiment`, `translation`, or `custom`.
				 */
				source?: string;
				/**
				 * The output format, for example `bullet`.
				 */
				format?: string;
				/**
				 * The prompt of a `custom` AI field.
				 */
				prompt?: string;
				/**
				 * The task field a `translation` AI field translates, for example `description`.
				 */
				field?: string;
				/**
				 * The target language of a `translation` AI field.
				 */
				language?: string;
				/**
				 * The time window of activity the AI uses, for example `24h`.
				 */
				updateFrom?: string;
			};
			/**
			 * The fields a `formula` field refers to.
			 *
			 * Items: A field the formula refers to.
			 */
			fields?: Record<string, JSONValue>[];
			/**
			 * The version of a `formula` field.
			 */
			version?: string;
			/**
			 * Whether a `formula` field is dynamic.
			 */
			is_dynamic?: boolean;
			/**
			 * The value types a `formula` field can return.
			 *
			 * Items: A value type, for example `number` or `null`.
			 */
			return_types?: string[];
			/**
			 * The calculation state of a `formula` field, for example `ready`.
			 */
			calculation_state?: string;
		};
		/**
		 * The date the Custom Field was created, in Unix time in milliseconds.
		 */
		date_created?: string;
		/**
		 * Whether the Custom Field is hidden from guests.
		 */
		hide_from_guests?: boolean;
		/**
		 * Whether a value is required when a task is created.
		 */
		required?: boolean;
		/**
		 * The custom task types the field is limited to. Returned only when `include_applied_objects` is `true` and the field is limited to task types.
		 *
		 * Items: A custom task type the field applies to.
		 */
		applied_objects?: {
			/**
			 * The type of the object. `19` is a custom task type.
			 */
			object_type?: number;
			/**
			 * The ID of the custom task type. Matches `custom_item_id` on tasks.
			 */
			object_id?: number;
		}[];
	}[];
};

/**
 * List accessible custom fields
 * Returns the custom fields available in a list.
 */
export async function listAccessibleCustomFields(
	this: EndpointFunctionThis,
	payload: {
		input: ListAccessibleCustomFieldsInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<ListAccessibleCustomFieldsOutput>> {
	const response = await this.endpointCaller<ListAccessibleCustomFieldsOutput>(
		{
			appName: 'clickup',
			appVersion: 2,
			endpointName: 'listAccessibleCustomFields',
		},
		payload,
	);
	return response;
}
