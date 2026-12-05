// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type ListFolderlessListsInput = {
	/**
	 * The ID of the Space.
	 */
	space_id: string;
	/**
	 * Set to `true` to return archived Lists instead of active ones.
	 */
	archived?: boolean;
};

export type ListFolderlessListsOutput = {
	/**
	 * The Lists of the Space that are not in a Folder.
	 *
	 * Items: A List.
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
		 * The Folder that contains the List. For a folderless List, `hidden` is `true` and the name is `hidden`.
		 */
		folder?: {
			/**
			 * The ID of the Folder.
			 */
			id?: string;
			/**
			 * The name of the Folder.
			 */
			name?: string;
			/**
			 * Whether the Folder is hidden. `true` for the placeholder Folder of a folderless List.
			 */
			hidden?: boolean;
			/**
			 * Whether the Folder is archived.
			 */
			archived?: boolean;
			/**
			 * Whether the user has access to the Folder.
			 */
			access?: boolean;
		};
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
		 * The permission level of the user on the List: `read`, `comment`, `edit`, or `create`.
		 */
		permission_level?: string;
	}[];
};

/**
 * List folderless lists
 * Returns the lists of a space that are not in a folder.
 */
export async function listFolderlessLists(
	this: EndpointFunctionThis,
	payload: {
		input: ListFolderlessListsInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<ListFolderlessListsOutput>> {
	const response = await this.endpointCaller<ListFolderlessListsOutput>(
		{
			appName: 'clickup',
			appVersion: 2,
			endpointName: 'listFolderlessLists',
		},
		payload,
	);
	return response;
}
