// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult, JSONValue } from '../../../shared.ts';

export type EditChecklistItemInput = {
	/**
	 * The ID of the checklist.
	 */
	checklist_id: string;
	/**
	 * The ID of the checklist item.
	 */
	checklist_item_id: string;
	/**
	 * The new name of the checklist item. Do not send `null`: ClickUp saves it as the text `null`.
	 */
	name?: string;
	/**
	 * The ID of the user to assign to the item. Send `null` to unassign the item.
	 */
	assignee?: number;
	/**
	 * Set to `true` to resolve the item or `false` to reopen it.
	 */
	resolved?: boolean;
	/**
	 * The `checklist_item_id` of another item in the same checklist to nest this item under. Send `null` to move the item back to the top level. An empty string returns `500 Internal Server Error` (`CHECK_012`).
	 */
	parent?: string;
};

export type EditChecklistItemOutput = {
	/**
	 * The checklist.
	 */
	checklist?: {
		/**
		 * The ID of the checklist.
		 */
		id?: string;
		/**
		 * The ID of the task the checklist belongs to.
		 */
		task_id?: string;
		/**
		 * The name of the checklist.
		 */
		name?: string;
		/**
		 * The date the checklist was created. Unix time in milliseconds, returned as a string.
		 */
		date_created?: string;
		/**
		 * The position of the checklist in the task.
		 */
		orderindex?: number;
		/**
		 * The user ID of the checklist creator.
		 */
		creator?: number;
		/**
		 * The number of resolved checklist items.
		 */
		resolved?: number;
		/**
		 * The number of unresolved checklist items.
		 */
		unresolved?: number;
		/**
		 * The items of the checklist.
		 *
		 * Items: A checklist item.
		 */
		items?: {
			/**
			 * The ID of the checklist item.
			 */
			id?: string;
			/**
			 * The name of the checklist item.
			 */
			name?: string;
			/**
			 * The position of the item in the checklist, or `null`.
			 */
			orderindex?: number;
			/**
			 * The user assigned to the checklist item, or `null`.
			 */
			assignee?: {
				/**
				 * The ID of the user.
				 */
				id?: number;
				/**
				 * The name of the user, or `null`.
				 */
				username?: string;
				/**
				 * The email address of the user.
				 */
				email?: string;
				/**
				 * The color of the user avatar as a hex code, or `null`.
				 */
				color?: string;
				/**
				 * The initials of the user.
				 */
				initials?: string;
				/**
				 * The URL of the profile picture of the user, or `null`.
				 */
				profilePicture?: string;
			};
			/**
			 * The user group assigned to the checklist item, or `null`.
			 */
			group_assignee?: Record<string, JSONValue>;
			/**
			 * Whether the checklist item is resolved.
			 */
			resolved?: boolean;
			/**
			 * The ID of the parent checklist item, or `null`.
			 */
			parent?: string;
			/**
			 * The date the item was created. Unix time in milliseconds, returned as a string.
			 */
			date_created?: string;
			/**
			 * The start date of the item. Unix time in milliseconds, returned as a string, or `null`.
			 */
			start_date?: string;
			/**
			 * Whether `start_date` includes a time.
			 */
			start_date_time?: boolean;
			/**
			 * The due date of the item. Unix time in milliseconds, returned as a string, or `null`.
			 */
			due_date?: string;
			/**
			 * Whether `due_date` includes a time.
			 */
			due_date_time?: boolean;
			/**
			 * Whether the due date notification of the item was sent, or `null`.
			 */
			sent_due_date_notif?: boolean;
			/**
			 * The checklist items nested under this item.
			 *
			 * Items: A nested checklist item.
			 */
			children?: {
				/**
				 * The ID of the checklist item.
				 */
				id?: string;
				/**
				 * The name of the checklist item.
				 */
				name?: string;
				/**
				 * The position of the item in the checklist, or `null`.
				 */
				orderindex?: number;
				/**
				 * The user assigned to the checklist item, or `null`.
				 */
				assignee?: {
					/**
					 * The ID of the user.
					 */
					id?: number;
					/**
					 * The name of the user, or `null`.
					 */
					username?: string;
					/**
					 * The email address of the user.
					 */
					email?: string;
					/**
					 * The color of the user avatar as a hex code, or `null`.
					 */
					color?: string;
					/**
					 * The initials of the user.
					 */
					initials?: string;
					/**
					 * The URL of the profile picture of the user, or `null`.
					 */
					profilePicture?: string;
				};
				/**
				 * The user group assigned to the checklist item, or `null`.
				 */
				group_assignee?: Record<string, JSONValue>;
				/**
				 * Whether the checklist item is resolved.
				 */
				resolved?: boolean;
				/**
				 * The ID of the parent checklist item, or `null`.
				 */
				parent?: string;
				/**
				 * The date the item was created. Unix time in milliseconds, returned as a string.
				 */
				date_created?: string;
				/**
				 * The start date of the item. Unix time in milliseconds, returned as a string, or `null`.
				 */
				start_date?: string;
				/**
				 * Whether `start_date` includes a time.
				 */
				start_date_time?: boolean;
				/**
				 * The due date of the item. Unix time in milliseconds, returned as a string, or `null`.
				 */
				due_date?: string;
				/**
				 * Whether `due_date` includes a time.
				 */
				due_date_time?: boolean;
				/**
				 * Whether the due date notification of the item was sent, or `null`.
				 */
				sent_due_date_notif?: boolean;
				/**
				 * The checklist items nested under this child item.
				 *
				 * Items: A nested checklist item with the same fields.
				 */
				children?: Record<string, JSONValue>[];
			}[];
		}[];
	};
};

/**
 * Edit a checklist item
 * Updates the name, assignee, resolved state, or parent of a checklist item.
 */
export async function editChecklistItem(
	this: EndpointFunctionThis,
	payload: {
		input: EditChecklistItemInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<EditChecklistItemOutput>> {
	const response = await this.endpointCaller<EditChecklistItemOutput>(
		{
			appName: 'clickup',
			appVersion: 2,
			endpointName: 'editChecklistItem',
		},
		payload,
	);
	return response;
}
