// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type ListFoldersInput = {
	/**
	 * The ID of the Space.
	 */
	space_id: string;
	/**
	 * Set to `true` to return archived Folders instead of active ones.
	 */
	archived?: boolean;
};

export type ListFoldersOutput = {
	/**
	 * The Folders of the Space. Subfolders are in the same flat list, with `parent_folder` set.
	 *
	 * Items: A Folder.
	 */
	folders?: {
		/**
		 * The ID of the Folder.
		 */
		id?: string;
		/**
		 * The name of the Folder.
		 */
		name?: string;
		/**
		 * The position of the Folder in the Space.
		 */
		orderindex?: number;
		/**
		 * Whether the Folder uses its own task statuses instead of the inherited ones.
		 */
		override_statuses?: boolean;
		/**
		 * Whether the Folder is hidden.
		 */
		hidden?: boolean;
		/**
		 * The Space that contains the item.
		 */
		space?: {
			/**
			 * The ID of the Space.
			 */
			id?: string;
			/**
			 * The name of the Space.
			 */
			name?: string;
			/**
			 * Whether the Space is archived.
			 */
			archived?: boolean;
			/**
			 * Whether the user has access to the Space.
			 */
			access?: boolean;
		};
		/**
		 * The number of tasks in the Folder, as a string.
		 */
		task_count?: string;
		/**
		 * Whether the Folder is archived.
		 */
		archived?: boolean;
		/**
		 * The task statuses defined on the Folder. Empty when the Folder inherits its statuses.
		 *
		 * Items: A task status.
		 */
		statuses?: {
			/**
			 * The ID of the status.
			 */
			id?: string;
			/**
			 * The name of the status.
			 */
			status?: string;
			/**
			 * The type of the status, for example `open`, `custom`, `closed`, or `done`.
			 */
			type?: string;
			/**
			 * The position of the status in its group.
			 */
			orderindex?: number;
			/**
			 * The color of the status as a hex code.
			 */
			color?: string;
			/**
			 * The ID of the status group the status belongs to.
			 */
			status_group?: string;
		}[];
		/**
		 * Whether the Folder is deleted.
		 */
		deleted?: boolean;
		/**
		 * The Lists in the Folder.
		 *
		 * Items: A List in the Folder.
		 */
		lists?: {
			/**
			 * The ID of the List.
			 */
			id?: string;
			/**
			 * The name of the List.
			 */
			name?: string;
			/**
			 * The position of the List.
			 */
			orderindex?: number;
			/**
			 * The description of the List in plain text.
			 */
			content?: string;
			/**
			 * The color of the List (not a task status), or `null` when no color is set.
			 */
			status?: {
				/**
				 * The name of the List color, for example `red`.
				 */
				status?: string;
				/**
				 * The List color as a hex code.
				 */
				color?: string;
				/**
				 * Whether the color label is hidden.
				 */
				hide_label?: boolean;
			};
			/**
			 * The priority of the List, or `null` when no priority is set.
			 */
			priority?: {
				/**
				 * The name of the priority: `urgent`, `high`, `normal`, or `low`.
				 */
				priority?: string;
				/**
				 * The color of the priority as a hex code.
				 */
				color?: string;
			};
			/**
			 * The owner of the List, or `null` when the List has no owner.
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
				 * The color of the user avatar as a hex code, or `null`.
				 */
				color?: string;
				/**
				 * The initials of the user.
				 */
				initials?: string;
				/**
				 * The email address of the user.
				 */
				email?: string;
				/**
				 * The URL of the profile picture of the user, or `null`.
				 */
				profilePicture?: string;
			};
			/**
			 * The number of tasks in the List, or `null`.
			 */
			task_count?: number;
			/**
			 * The due date of the List, in Unix time in milliseconds, or `null`.
			 */
			due_date?: string;
			/**
			 * Whether the time of `due_date` is shown in ClickUp.
			 */
			due_date_time?: boolean;
			/**
			 * The start date of the List, in Unix time in milliseconds, or `null`.
			 */
			start_date?: string;
			/**
			 * Whether the time of `start_date` is shown in ClickUp, or `null`.
			 */
			start_date_time?: boolean;
			/**
			 * The Space that contains the item.
			 */
			space?: {
				/**
				 * The ID of the Space.
				 */
				id?: string;
				/**
				 * The name of the Space.
				 */
				name?: string;
				/**
				 * Whether the Space is archived.
				 */
				archived?: boolean;
				/**
				 * Whether the user has access to the Space.
				 */
				access?: boolean;
			};
			/**
			 * Whether the List is archived.
			 */
			archived?: boolean;
			/**
			 * Whether the List uses its own task statuses instead of the inherited ones.
			 */
			override_statuses?: boolean;
			/**
			 * The task statuses available in the List.
			 *
			 * Items: A task status.
			 */
			statuses?: {
				/**
				 * The ID of the status.
				 */
				id?: string;
				/**
				 * The name of the status.
				 */
				status?: string;
				/**
				 * The type of the status, for example `open`, `custom`, `closed`, or `done`.
				 */
				type?: string;
				/**
				 * The position of the status in its group.
				 */
				orderindex?: number;
				/**
				 * The color of the status as a hex code.
				 */
				color?: string;
				/**
				 * The ID of the status group the status belongs to.
				 */
				status_group?: string;
			}[];
			/**
			 * The permission level of the user on the List: `read`, `comment`, `edit`, or `create`.
			 */
			permission_level?: string;
		}[];
		/**
		 * The ID of the parent Folder. Returned only for a subfolder.
		 */
		parent_folder?: string;
		/**
		 * The permission level of the user on the Folder: `read`, `comment`, `edit`, or `create`.
		 */
		permission_level?: string;
	}[];
};

/**
 * List folders
 * Returns the folders of a space.
 */
export async function listFolders(
	this: EndpointFunctionThis,
	payload: {
		input: ListFoldersInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<ListFoldersOutput>> {
	const response = await this.endpointCaller<ListFoldersOutput>(
		{
			appName: 'clickup',
			appVersion: 2,
			endpointName: 'listFolders',
		},
		payload,
	);
	return response;
}
