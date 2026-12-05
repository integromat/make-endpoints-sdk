// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult, JSONValue } from '../../../shared.ts';

export type GetTaskInput = {
	/**
	 * The ID of the task. When `custom_task_ids` is `true`, enter the custom task ID instead.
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
	 * Set to `true` to return the subtasks of the task in `subtasks`.
	 */
	include_subtasks?: boolean;
	/**
	 * Set to `true` to return the description in Markdown in `markdown_description`.
	 */
	include_markdown_description?: boolean;
};

export type GetTaskOutput = {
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
	/**
	 * The subtasks of the task. Returned only when `include_subtasks` is `true`.
	 *
	 * Items: A subtask of the task.
	 */
	subtasks?: {
		/**
		 * The ID of the task.
		 */
		id?: string;
		/**
		 * The custom task type ID of the task. `0` is the standard task type "Task".
		 */
		custom_item_id?: number;
		/**
		 * The name of the task.
		 */
		name?: string;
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
		 * The URL of the task in ClickUp.
		 */
		url?: string;
	}[];
	/**
	 * The files attached to the task.
	 *
	 * Items: A file attached to the task.
	 */
	attachments?: {
		/**
		 * The ID of the attachment.
		 */
		id?: string;
		/**
		 * The date the attachment was uploaded, in Unix time in milliseconds.
		 */
		date?: number;
		/**
		 * The attachment type.
		 */
		type?: number;
		/**
		 * The source of the attachment.
		 */
		source?: number;
		/**
		 * The version of the attachment.
		 */
		version?: number;
		/**
		 * The file extension of the attachment.
		 */
		extension?: string;
		/**
		 * The URL of the small thumbnail.
		 */
		thumbnail_small?: string;
		/**
		 * The URL of the medium thumbnail.
		 */
		thumbnail_medium?: string;
		/**
		 * The URL of the large thumbnail.
		 */
		thumbnail_large?: string;
		/**
		 * Whether the attachment is a folder.
		 */
		is_folder?: boolean;
		/**
		 * The MIME type of the attachment.
		 */
		mimetype?: string;
		/**
		 * Whether the attachment is hidden.
		 */
		hidden?: boolean;
		/**
		 * The ID of the task the attachment belongs to.
		 */
		parent_id?: string;
		/**
		 * The size of the attachment in bytes.
		 */
		size?: number;
		/**
		 * The number of comments on the attachment.
		 */
		total_comments?: number;
		/**
		 * The number of resolved comments on the attachment.
		 */
		resolved_comments?: number;
		/**
		 * The user who uploaded the attachment.
		 */
		user?: {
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
		 * Whether the attachment is deleted.
		 */
		deleted?: boolean;
		/**
		 * The orientation of an image attachment.
		 */
		orientation?: string;
		/**
		 * The URL of the attachment.
		 */
		url?: string;
		/**
		 * The email data of an attachment that came from an email.
		 */
		email_data?: Record<string, JSONValue>;
		/**
		 * The URL of the attachment with query parameters.
		 */
		url_w_query?: string;
		/**
		 * The URL of the attachment with the host.
		 */
		url_w_host?: string;
	}[];
};

/**
 * Get a task
 * Returns the details of a task or subtask.
 */
export async function getTask(
	this: EndpointFunctionThis,
	payload: {
		input: GetTaskInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<GetTaskOutput>> {
	const response = await this.endpointCaller<GetTaskOutput>(
		{
			appName: 'clickup',
			appVersion: 2,
			endpointName: 'getTask',
		},
		payload,
	);
	return response;
}
