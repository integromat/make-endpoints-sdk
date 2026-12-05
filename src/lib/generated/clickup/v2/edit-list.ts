// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type EditListInput = {
	/**
	 * The ID of the List.
	 */
	list_id: string;
	/**
	 * The name of the List.
	 */
	name: string;
	/**
	 * The description of the List in plain text.
	 */
	content?: string;
	/**
	 * The description of the List in Markdown. Use instead of `content` to format the description. When both are sent, `markdown_content` is used.
	 */
	markdown_content?: string;
	/**
	 * The due date of the List, in Unix time in milliseconds.
	 */
	due_date?: number;
	/**
	 * Set to `true` to show the time of `due_date` in ClickUp. Otherwise only the date is shown.
	 */
	due_date_time?: boolean;
	/**
	 * The priority of the List. ClickUp currently ignores this value on update: the call succeeds and the priority stays unchanged.
	 */
	priority?: '' | 1 | 2 | 3 | 4;
	/**
	 * The ID of the user who owns the List, or `none` to remove the owner. ClickUp currently ignores the removal: the call succeeds and the owner stays.
	 */
	assignee?: string;
	/**
	 * The color of the List (not a task status), for example `red`, `plum`, `royal blue`, `turquoise`, `yellow`, `green`, `orange`, or `gray`.
	 */
	status?: string;
	/**
	 * Set to `true` to remove the color of the List.
	 */
	unset_status?: boolean;
};

export type EditListOutput = {
	/**
	 * The ID of the List.
	 */
	id?: string;
	/**
	 * The name of the List.
	 */
	name?: string;
	/**
	 * Whether the List is deleted.
	 */
	deleted?: boolean;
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
	 * The email address that creates tasks in the List.
	 */
	inbound_address?: string;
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
};

/**
 * Edit a list
 * Renames a list or changes its description, due date, priority, owner, or color.
 */
export async function editList(
	this: EndpointFunctionThis,
	payload: {
		input: EditListInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<EditListOutput>> {
	const response = await this.endpointCaller<EditListOutput>(
		{
			appName: 'clickup',
			appVersion: 2,
			endpointName: 'editList',
		},
		payload,
	);
	return response;
}
