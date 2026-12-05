// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult, JSONValue } from '../../../shared.ts';

export type ListFilteredTasksInput = {
	/**
	 * The ID of the Workspace.
	 */
	team_id: string;
	/**
	 * Return only tasks in these Spaces.
	 *
	 * Items: The ID of a Space.
	 */
	space_ids?: string[];
	/**
	 * Return only tasks in these Folders. Sent as `project_ids[]`.
	 *
	 * Items: The ID of a Folder.
	 */
	project_ids?: string[];
	/**
	 * Return only tasks in these Lists.
	 *
	 * Items: The ID of a List.
	 */
	list_ids?: string[];
	/**
	 * Return only tasks with these statuses, for example `to do` or `in progress`. To include closed tasks, set `include_closed` to `true`.
	 *
	 * Items: The name of a status.
	 */
	statuses?: string[];
	/**
	 * Set to `true` to include closed tasks. By default, they are excluded.
	 */
	include_closed?: boolean;
	/**
	 * Return only tasks assigned to these users.
	 *
	 * Items: The ID of a user.
	 */
	assignees?: string[];
	/**
	 * Return only tasks with these tags.
	 *
	 * Items: The name of a tag.
	 */
	tags?: string[];
	/**
	 * Return only tasks with a due date later than this value, in Unix time in milliseconds.
	 */
	due_date_gt?: number;
	/**
	 * Return only tasks with a due date earlier than this value, in Unix time in milliseconds.
	 */
	due_date_lt?: number;
	/**
	 * Return only tasks with a creation date later than this value, in Unix time in milliseconds.
	 */
	date_created_gt?: number;
	/**
	 * Return only tasks with a creation date earlier than this value, in Unix time in milliseconds.
	 */
	date_created_lt?: number;
	/**
	 * Return only tasks with a last update date later than this value, in Unix time in milliseconds.
	 */
	date_updated_gt?: number;
	/**
	 * Return only tasks with a last update date earlier than this value, in Unix time in milliseconds.
	 */
	date_updated_lt?: number;
	/**
	 * Return only tasks with a done date later than this value, in Unix time in milliseconds.
	 */
	date_done_gt?: number;
	/**
	 * Return only tasks with a done date earlier than this value, in Unix time in milliseconds.
	 */
	date_done_lt?: number;
	/**
	 * Return only tasks whose Custom Fields match all these filters. Sent as a JSON array in the `custom_fields` query parameter. See [Filter tasks using Custom Fields](https://developer.clickup.com/docs/taskfilters).
	 *
	 * Items: A filter on one Custom Field.
	 */
	custom_fields?: {
		/**
		 * The ID (UUID) of the Custom Field to filter by.
		 */
		field_id: string;
		/**
		 * The comparison operator.
		 */
		operator:
			| '='
			| '=='
			| '<'
			| '<='
			| '>'
			| '>='
			| '!='
			| '!=='
			| 'IS NULL'
			| 'IS NOT NULL'
			| 'RANGE'
			| 'ANY'
			| 'ALL'
			| 'NOT ANY'
			| 'NOT ALL';
		/**
		 * The value to compare with. Its type depends on the Custom Field type. `RANGE` takes an array of two numbers, and `ANY`, `ALL`, `NOT ANY`, `NOT ALL` take an array of values. Leave empty for `IS NULL` and `IS NOT NULL`.
		 */
		value?: Record<string, JSONValue>;
	}[];
	/**
	 * Return only the subtasks of this task.
	 */
	parent?: string;
	/**
	 * Set to `true` to include subtasks. By default, subtasks are excluded.
	 */
	subtasks?: boolean;
	/**
	 * Set to `true` to return task descriptions in Markdown in `markdown_description`.
	 */
	include_markdown_description?: boolean;
	/**
	 * Return only tasks of these custom task types. `0` is a standard task, `1` is a Milestone, and any other number is a custom task type defined in the Workspace.
	 *
	 * Items: The ID of a custom task type.
	 */
	custom_items?: number[];
	/**
	 * The field to order the tasks by. Default: `created`.
	 */
	order_by?: '' | 'id' | 'created' | 'updated' | 'due_date';
	/**
	 * Set to `true` to return the tasks in reverse order.
	 */
	reverse?: boolean;
	/**
	 * The page to return, starting at `0`. Each page holds up to 100 tasks. Check `last_page` in the output to know whether to request the next page.
	 */
	page?: number;
};

export type ListFilteredTasksOutput = {
	/**
	 * The tasks on this page, up to 100.
	 *
	 * Items: A task.
	 */
	tasks?: {
		/**
		 * The ID of the task.
		 */
		id?: string;
		/**
		 * The custom task ID, when Custom Task IDs are enabled in the Workspace. Otherwise `null`.
		 */
		custom_id?: string;
		/**
		 * The custom task type ID of the task. `0` is the standard task type "Task".
		 */
		custom_item_id?: number;
		/**
		 * The name of the task.
		 */
		name?: string;
		/**
		 * The task description as plain text.
		 */
		text_content?: string;
		/**
		 * The task description.
		 */
		description?: string;
		/**
		 * The task description in Markdown. Returned only when `include_markdown_description` is `true`.
		 */
		markdown_description?: string;
		/**
		 * The status of the task.
		 */
		status?: {
			/**
			 * The ID of the status.
			 */
			id?: string;
			/**
			 * The name of the status.
			 */
			status?: string;
			/**
			 * The color of the status as a hex code.
			 */
			color?: string;
			/**
			 * The position of the status in the status list.
			 */
			orderindex?: number;
			/**
			 * The status type, for example `open`, `custom`, `done`, or `closed`.
			 */
			type?: string;
		};
		/**
		 * The position of the task in the List.
		 */
		orderindex?: string;
		/**
		 * The date the task was created. Unix time in milliseconds, returned as a string.
		 */
		date_created?: string;
		/**
		 * The date the task was last updated. Unix time in milliseconds, returned as a string.
		 */
		date_updated?: string;
		/**
		 * The date the task was closed, or `null`. Unix time in milliseconds, returned as a string.
		 */
		date_closed?: string;
		/**
		 * The date the task was marked done, or `null`. Unix time in milliseconds, returned as a string.
		 */
		date_done?: string;
		/**
		 * Whether the task is archived.
		 */
		archived?: boolean;
		/**
		 * The user who created the task.
		 */
		creator?: {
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
			 * The email address of the user.
			 */
			email?: string;
			/**
			 * The URL of the profile picture of the user, or `null`.
			 */
			profilePicture?: string;
		};
		/**
		 * The users assigned to the task.
		 *
		 * Items: A user assigned to the task.
		 */
		assignees?: {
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
		}[];
		/**
		 * The user groups assigned to the task.
		 *
		 * Items: A user group assigned to the task.
		 */
		group_assignees?: Record<string, JSONValue>[];
		/**
		 * The users watching the task.
		 *
		 * Items: A user watching the task.
		 */
		watchers?: {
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
		}[];
		/**
		 * The checklists of the task.
		 *
		 * Items: A checklist of the task.
		 */
		checklists?: {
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
				 * The IDs of the nested checklist items.
				 *
				 * Items: The ID of a nested checklist item.
				 */
				children?: string[];
			}[];
		}[];
		/**
		 * The tags of the task.
		 *
		 * Items: A tag of the task.
		 */
		tags?: {
			/**
			 * The name of the tag.
			 */
			name?: string;
			/**
			 * The foreground color of the tag as a hex code.
			 */
			tag_fg?: string;
			/**
			 * The background color of the tag as a hex code.
			 */
			tag_bg?: string;
			/**
			 * The user ID of the tag creator.
			 */
			creator?: number;
		}[];
		/**
		 * The ID of the parent task when the task is a subtask. Otherwise `null`.
		 */
		parent?: string;
		/**
		 * The ID of the top-level parent task when the task is a nested subtask. Otherwise `null`.
		 */
		top_level_parent?: string;
		/**
		 * The priority of the task, or `null` when no priority is set.
		 */
		priority?: {
			/**
			 * The priority ID: `1` urgent, `2` high, `3` normal, `4` low.
			 */
			id?: string;
			/**
			 * The name of the priority.
			 */
			priority?: string;
			/**
			 * The color of the priority as a hex code.
			 */
			color?: string;
			/**
			 * The position of the priority.
			 */
			orderindex?: string;
		};
		/**
		 * The due date of the task, or `null`. Unix time in milliseconds, returned as a string.
		 */
		due_date?: string;
		/**
		 * The start date of the task, or `null`. Unix time in milliseconds, returned as a string.
		 */
		start_date?: string;
		/**
		 * The Sprint Points of the task, or `null`.
		 */
		points?: number;
		/**
		 * The time estimate of the task in milliseconds, or `null`.
		 */
		time_estimate?: number;
		/**
		 * The time tracked on the task in milliseconds. Returned only for tasks with time entries.
		 */
		time_spent?: number;
		/**
		 * The Custom Fields that apply to the task type (`custom_item_id`) of the task.
		 *
		 * Items: A Custom Field of the task.
		 */
		custom_fields?: {
			/**
			 * The ID (UUID) of the Custom Field.
			 */
			id?: string;
			/**
			 * The name of the Custom Field.
			 */
			name?: string;
			/**
			 * The Custom Field type, for example `drop_down`, `text`, `number`, `date`, `labels`, or `users`.
			 */
			type?: string;
			/**
			 * The configuration of the Custom Field. The structure depends on the Custom Field type.
			 */
			type_config?: Record<string, JSONValue>;
			/**
			 * The date the Custom Field was created. Unix time in milliseconds, returned as a string.
			 */
			date_created?: string;
			/**
			 * Whether the Custom Field is hidden from guests.
			 */
			hide_from_guests?: boolean;
			/**
			 * The value of the Custom Field. The structure depends on the Custom Field type. Missing when the field has no value.
			 */
			value?: Record<string, JSONValue>;
			/**
			 * The value of a text Custom Field in rich text format.
			 */
			value_richtext?: string;
			/**
			 * The value of a text Custom Field in Markdown format.
			 */
			value_markdown?: string;
			/**
			 * Whether the Custom Field is required.
			 */
			required?: boolean;
		}[];
		/**
		 * The dependencies of the task.
		 *
		 * Items: A dependency between two tasks.
		 */
		dependencies?: {
			/**
			 * The ID of the task that waits on the other task.
			 */
			task_id?: string;
			/**
			 * The ID of the task that blocks the other task.
			 */
			depends_on?: string;
			/**
			 * The dependency type.
			 */
			type?: number;
			/**
			 * The date the dependency was created. Unix time in milliseconds, returned as a string.
			 */
			date_created?: string;
			/**
			 * The ID of the user who created the dependency.
			 */
			userid?: string;
			/**
			 * The ID of the Workspace.
			 */
			workspace_id?: string;
			/**
			 * The ID of the dependency chain, or `null`.
			 */
			chain_id?: string;
		}[];
		/**
		 * The tasks linked to the task.
		 *
		 * Items: A link between the task and another task.
		 */
		linked_tasks?: Record<string, JSONValue>[];
		/**
		 * The Lists the task has been added to, other than its home List.
		 *
		 * Items: A List the task has been added to.
		 */
		locations?: {
			/**
			 * The ID of the List.
			 */
			id?: string;
			/**
			 * The name of the List.
			 */
			name?: string;
		}[];
		/**
		 * The ID of the Workspace the task belongs to.
		 */
		team_id?: string;
		/**
		 * The URL of the task in ClickUp.
		 */
		url?: string;
		/**
		 * The public sharing settings of the task.
		 */
		sharing?: {
			/**
			 * Whether the task is shared publicly.
			 */
			public?: boolean;
			/**
			 * The date the public share expires, or `null`.
			 */
			public_share_expires_on?: string;
			/**
			 * The task fields visible in the public share.
			 *
			 * Items: The name of a task field visible in the public share.
			 */
			public_fields?: string[];
			/**
			 * The token of the public share link, or `null`.
			 */
			token?: string;
			/**
			 * Whether the public share is optimized for search engines.
			 */
			seo_optimized?: boolean;
		};
		/**
		 * The permission level of the authorized user on the task, for example `create`, `edit`, `comment`, or `read`.
		 */
		permission_level?: string;
		/**
		 * The home List of the task.
		 */
		list?: {
			/**
			 * The ID of the list.
			 */
			id?: string;
			/**
			 * The name of the list.
			 */
			name?: string;
			/**
			 * Whether the user has access to the list.
			 */
			access?: boolean;
		};
		/**
		 * The Folder of the task. ClickUp returns the Folder as `project` and as `folder`.
		 */
		project?: {
			/**
			 * The ID of the folder (project).
			 */
			id?: string;
			/**
			 * The name of the folder (project).
			 */
			name?: string;
			/**
			 * Whether the folder (project) is hidden.
			 */
			hidden?: boolean;
			/**
			 * Whether the user has access to the folder (project).
			 */
			access?: boolean;
		};
		/**
		 * The Folder of the task.
		 */
		folder?: {
			/**
			 * The ID of the folder.
			 */
			id?: string;
			/**
			 * The name of the folder.
			 */
			name?: string;
			/**
			 * Whether the folder is hidden.
			 */
			hidden?: boolean;
			/**
			 * Whether the user has access to the folder.
			 */
			access?: boolean;
		};
		/**
		 * The Space of the task.
		 */
		space?: {
			/**
			 * The ID of the Space.
			 */
			id?: string;
		};
	}[];
	/**
	 * Whether this page is the last one. When `false`, call again with `page` increased by 1.
	 */
	last_page?: boolean;
};

/**
 * List filtered tasks
 * Returns one page of tasks from a workspace that match the filters.
 */
export async function listFilteredTasks(
	this: EndpointFunctionThis,
	payload: {
		input: ListFilteredTasksInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<ListFilteredTasksOutput>> {
	const response = await this.endpointCaller<ListFilteredTasksOutput>(
		{
			appName: 'clickup',
			appVersion: 2,
			endpointName: 'listFilteredTasks',
		},
		payload,
	);
	return response;
}
