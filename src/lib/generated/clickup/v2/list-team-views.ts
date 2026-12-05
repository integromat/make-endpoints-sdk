// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult, JSONValue } from '../../../shared.ts';

export type ListTeamViewsInput = {
	/**
	 * The ID of the Workspace.
	 */
	team_id: string;
};

export type ListTeamViewsOutput = {
	/**
	 * The views at the Everything level of the Workspace.
	 *
	 * Items: A view.
	 */
	views?: {
		/**
		 * The ID of the view.
		 */
		id?: string;
		/**
		 * The name of the view.
		 */
		name?: string;
		/**
		 * The type of the view, for example `list`, `board`, `calendar`, `table`, `timeline`, `workload`, `activity`, `map`, `gantt`, `conversation`, or `doc`.
		 */
		type?: string;
		/**
		 * Where the view is in the ClickUp hierarchy.
		 */
		parent?: {
			/**
			 * The ID of the Workspace, Space, Folder, or List that contains the view.
			 */
			id?: string;
			/**
			 * The hierarchy level of the parent: `7` Workspace (Everything level), `4` Space, `5` Folder, `6` List.
			 */
			type?: number;
		};
		/**
		 * How tasks are grouped in the view.
		 */
		grouping?: {
			/**
			 * The field tasks are grouped by: `none`, `status`, `priority`, `assignee`, `tag`, or `dueDate`.
			 */
			field?: string;
			/**
			 * The group sort order: `1` or `-1`, or `null`.
			 */
			dir?: number;
			/**
			 * The groups that are collapsed.
			 *
			 * Items: A collapsed group.
			 */
			collapsed?: string[];
			/**
			 * Whether grouping is turned off.
			 */
			ignore?: boolean;
			/**
			 * Whether tasks are shown in a single group.
			 */
			single?: boolean;
			/**
			 * The date period tasks are grouped by, or `null`.
			 */
			period?: Record<string, JSONValue>;
		};
		/**
		 * How the view is divided into sections.
		 */
		divide?: {
			/**
			 * The field the view is divided by, or `null`.
			 */
			field?: string;
			/**
			 * The sort order of the sections, or `null`.
			 */
			dir?: number;
			/**
			 * Whether the view is divided by subcategory, or `null`.
			 */
			by_subcategory?: boolean;
			/**
			 * The sections that are collapsed.
			 *
			 * Items: A collapsed section.
			 */
			collapsed?: string[];
			/**
			 * The date period the view is divided by, or `null`.
			 */
			period?: Record<string, JSONValue>;
		};
		/**
		 * How tasks are sorted in the view.
		 */
		sorting?: {
			/**
			 * The fields tasks are sorted by.
			 *
			 * Items: A sort field.
			 */
			fields?: Record<string, JSONValue>[];
		};
		/**
		 * The task filters of the view.
		 */
		filters?: {
			/**
			 * How the filters are combined: `AND` or `OR`, or `null`.
			 */
			op?: string;
			/**
			 * The filter rules.
			 *
			 * Items: A filter rule.
			 */
			fields?: Record<string, JSONValue>[];
			/**
			 * The search text of the view, or `null`.
			 */
			search?: string;
			/**
			 * Whether the search also matches Custom Field values.
			 */
			search_custom_fields?: boolean;
			/**
			 * Whether the search also matches task descriptions.
			 */
			search_description?: boolean;
			/**
			 * Whether the search matches task names.
			 */
			search_name?: boolean;
			/**
			 * Whether closed tasks are shown.
			 */
			show_closed?: boolean;
		};
		/**
		 * The columns shown in the view.
		 */
		columns?: {
			/**
			 * The columns of the view.
			 *
			 * Items: A column.
			 */
			fields?: Record<string, JSONValue>[];
		};
		/**
		 * The sidebar settings of the view.
		 */
		team_sidebar?: {
			/**
			 * The users shown in the sidebar.
			 *
			 * Items: A user shown in the sidebar.
			 */
			assignees?: Record<string, JSONValue>[];
			/**
			 * The user groups shown in the sidebar.
			 *
			 * Items: A user group shown in the sidebar.
			 */
			group_assignees?: Record<string, JSONValue>[];
			/**
			 * Whether assigned comments are shown.
			 */
			assigned_comments?: boolean;
			/**
			 * Whether unassigned tasks are shown.
			 */
			unassigned_tasks?: boolean;
		};
		/**
		 * The display settings of the view.
		 */
		settings?: {
			/**
			 * Whether the location of each task is shown.
			 */
			show_task_locations?: boolean;
			/**
			 * How subtasks are shown: `1` collapsed, `2` expanded, `3` as separate tasks.
			 */
			show_subtasks?: number;
			/**
			 * Whether the parent task name of subtasks is shown.
			 */
			show_subtask_parent_names?: boolean;
			/**
			 * Whether closed subtasks are shown.
			 */
			show_closed_subtasks?: boolean;
			/**
			 * Whether assignees are shown.
			 */
			show_assignees?: boolean;
			/**
			 * Whether images are shown.
			 */
			show_images?: boolean;
			/**
			 * Whether empty columns are collapsed, or `null`.
			 */
			collapse_empty_columns?: boolean;
			/**
			 * Whether only comments assigned to the user are shown.
			 */
			me_comments?: boolean;
			/**
			 * Whether only subtasks assigned to the user are shown.
			 */
			me_subtasks?: boolean;
			/**
			 * Whether only checklist items assigned to the user are shown.
			 */
			me_checklists?: boolean;
			/**
			 * Whether the time tracking timer is shown, or `null`.
			 */
			show_timer?: boolean;
			/**
			 * Whether statuses without tasks are shown.
			 */
			show_empty_statuses?: boolean;
			/**
			 * Whether long text wraps in the view.
			 */
			auto_wrap?: boolean;
			/**
			 * How time in status is displayed.
			 */
			time_in_status_view?: number;
			/**
			 * Whether the view description is pinned.
			 */
			is_description_pinned?: boolean;
			/**
			 * Whether the view ignores the location filter of its parent.
			 */
			override_parent_hierarchy_filter?: boolean;
			/**
			 * Whether fast load mode is turned on.
			 */
			fast_load_mode?: boolean;
			/**
			 * Whether task properties are shown.
			 */
			show_task_properties?: boolean;
			/**
			 * Which sprint card actions are shown.
			 */
			show_sprint_cards?: {
				/**
				 * Whether the add tasks action is shown.
				 */
				show_add_tasks?: boolean;
				/**
				 * Whether the add assignees action is shown.
				 */
				show_add_assignees?: boolean;
				/**
				 * Whether the add estimates action is shown.
				 */
				show_add_estimates?: boolean;
			};
			/**
			 * Whether tags are hidden next to task names.
			 */
			hide_tags_in_task_name?: boolean;
			/**
			 * Whether cell borders are hidden.
			 */
			hide_cell_borders?: boolean;
			/**
			 * Whether one header is shown for all groups.
			 */
			single_header?: boolean;
		};
		/**
		 * The date the view was created, in Unix time in milliseconds.
		 */
		date_created?: string;
		/**
		 * The ID of the user who created the view.
		 */
		creator?: number;
		/**
		 * The visibility of the view, for example `public` or `private`.
		 */
		visibility?: string;
		/**
		 * Whether the view is protected from changes.
		 */
		protected?: boolean;
		/**
		 * The note shown on a protected view, or `null`.
		 */
		protected_note?: string;
		/**
		 * The user who protected the view, or `null`.
		 */
		protected_by?: {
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
		 * The date the view was protected, in Unix time in milliseconds, or `null`.
		 */
		date_protected?: string;
		/**
		 * The position of the view.
		 */
		orderindex?: number;
		/**
		 * Whether the view is shared publicly, or `null`.
		 */
		public?: boolean;
	}[];
	/**
	 * The required views of the location, keyed by view type. A view is `null` when the location has none of that type.
	 */
	required_views?: {
		/**
		 * The required `list` view, with the same fields as an item of `views`, or `null`.
		 */
		list?: {
			/**
			 * The ID of the view.
			 */
			id?: string;
			/**
			 * The name of the view.
			 */
			name?: string;
			/**
			 * The type of the view, for example `list`, `board`, `calendar`, `table`, `timeline`, `workload`, `activity`, `map`, `gantt`, `conversation`, or `doc`.
			 */
			type?: string;
			/**
			 * Where the view is in the ClickUp hierarchy.
			 */
			parent?: {
				/**
				 * The ID of the Workspace, Space, Folder, or List that contains the view.
				 */
				id?: string;
				/**
				 * The hierarchy level of the parent: `7` Workspace (Everything level), `4` Space, `5` Folder, `6` List.
				 */
				type?: number;
			};
			/**
			 * How tasks are grouped in the view.
			 */
			grouping?: {
				/**
				 * The field tasks are grouped by: `none`, `status`, `priority`, `assignee`, `tag`, or `dueDate`.
				 */
				field?: string;
				/**
				 * The group sort order: `1` or `-1`, or `null`.
				 */
				dir?: number;
				/**
				 * The groups that are collapsed.
				 *
				 * Items: A collapsed group.
				 */
				collapsed?: string[];
				/**
				 * Whether grouping is turned off.
				 */
				ignore?: boolean;
				/**
				 * Whether tasks are shown in a single group.
				 */
				single?: boolean;
				/**
				 * The date period tasks are grouped by, or `null`.
				 */
				period?: Record<string, JSONValue>;
			};
			/**
			 * How the view is divided into sections.
			 */
			divide?: {
				/**
				 * The field the view is divided by, or `null`.
				 */
				field?: string;
				/**
				 * The sort order of the sections, or `null`.
				 */
				dir?: number;
				/**
				 * Whether the view is divided by subcategory, or `null`.
				 */
				by_subcategory?: boolean;
				/**
				 * The sections that are collapsed.
				 *
				 * Items: A collapsed section.
				 */
				collapsed?: string[];
				/**
				 * The date period the view is divided by, or `null`.
				 */
				period?: Record<string, JSONValue>;
			};
			/**
			 * How tasks are sorted in the view.
			 */
			sorting?: {
				/**
				 * The fields tasks are sorted by.
				 *
				 * Items: A sort field.
				 */
				fields?: Record<string, JSONValue>[];
			};
			/**
			 * The task filters of the view.
			 */
			filters?: {
				/**
				 * How the filters are combined: `AND` or `OR`, or `null`.
				 */
				op?: string;
				/**
				 * The filter rules.
				 *
				 * Items: A filter rule.
				 */
				fields?: Record<string, JSONValue>[];
				/**
				 * The search text of the view, or `null`.
				 */
				search?: string;
				/**
				 * Whether the search also matches Custom Field values.
				 */
				search_custom_fields?: boolean;
				/**
				 * Whether the search also matches task descriptions.
				 */
				search_description?: boolean;
				/**
				 * Whether the search matches task names.
				 */
				search_name?: boolean;
				/**
				 * Whether closed tasks are shown.
				 */
				show_closed?: boolean;
			};
			/**
			 * The columns shown in the view.
			 */
			columns?: {
				/**
				 * The columns of the view.
				 *
				 * Items: A column.
				 */
				fields?: Record<string, JSONValue>[];
			};
			/**
			 * The sidebar settings of the view.
			 */
			team_sidebar?: {
				/**
				 * The users shown in the sidebar.
				 *
				 * Items: A user shown in the sidebar.
				 */
				assignees?: Record<string, JSONValue>[];
				/**
				 * The user groups shown in the sidebar.
				 *
				 * Items: A user group shown in the sidebar.
				 */
				group_assignees?: Record<string, JSONValue>[];
				/**
				 * Whether assigned comments are shown.
				 */
				assigned_comments?: boolean;
				/**
				 * Whether unassigned tasks are shown.
				 */
				unassigned_tasks?: boolean;
			};
			/**
			 * The display settings of the view.
			 */
			settings?: {
				/**
				 * Whether the location of each task is shown.
				 */
				show_task_locations?: boolean;
				/**
				 * How subtasks are shown: `1` collapsed, `2` expanded, `3` as separate tasks.
				 */
				show_subtasks?: number;
				/**
				 * Whether the parent task name of subtasks is shown.
				 */
				show_subtask_parent_names?: boolean;
				/**
				 * Whether closed subtasks are shown.
				 */
				show_closed_subtasks?: boolean;
				/**
				 * Whether assignees are shown.
				 */
				show_assignees?: boolean;
				/**
				 * Whether images are shown.
				 */
				show_images?: boolean;
				/**
				 * Whether empty columns are collapsed, or `null`.
				 */
				collapse_empty_columns?: boolean;
				/**
				 * Whether only comments assigned to the user are shown.
				 */
				me_comments?: boolean;
				/**
				 * Whether only subtasks assigned to the user are shown.
				 */
				me_subtasks?: boolean;
				/**
				 * Whether only checklist items assigned to the user are shown.
				 */
				me_checklists?: boolean;
				/**
				 * Whether the time tracking timer is shown, or `null`.
				 */
				show_timer?: boolean;
				/**
				 * Whether statuses without tasks are shown.
				 */
				show_empty_statuses?: boolean;
				/**
				 * Whether long text wraps in the view.
				 */
				auto_wrap?: boolean;
				/**
				 * How time in status is displayed.
				 */
				time_in_status_view?: number;
				/**
				 * Whether the view description is pinned.
				 */
				is_description_pinned?: boolean;
				/**
				 * Whether the view ignores the location filter of its parent.
				 */
				override_parent_hierarchy_filter?: boolean;
				/**
				 * Whether fast load mode is turned on.
				 */
				fast_load_mode?: boolean;
				/**
				 * Whether task properties are shown.
				 */
				show_task_properties?: boolean;
				/**
				 * Which sprint card actions are shown.
				 */
				show_sprint_cards?: {
					/**
					 * Whether the add tasks action is shown.
					 */
					show_add_tasks?: boolean;
					/**
					 * Whether the add assignees action is shown.
					 */
					show_add_assignees?: boolean;
					/**
					 * Whether the add estimates action is shown.
					 */
					show_add_estimates?: boolean;
				};
				/**
				 * Whether tags are hidden next to task names.
				 */
				hide_tags_in_task_name?: boolean;
				/**
				 * Whether cell borders are hidden.
				 */
				hide_cell_borders?: boolean;
				/**
				 * Whether one header is shown for all groups.
				 */
				single_header?: boolean;
			};
			/**
			 * The date the view was created, in Unix time in milliseconds.
			 */
			date_created?: string;
			/**
			 * The ID of the user who created the view.
			 */
			creator?: number;
			/**
			 * The visibility of the view, for example `public` or `private`.
			 */
			visibility?: string;
			/**
			 * Whether the view is protected from changes.
			 */
			protected?: boolean;
			/**
			 * The note shown on a protected view, or `null`.
			 */
			protected_note?: string;
			/**
			 * The user who protected the view, or `null`.
			 */
			protected_by?: {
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
			 * The date the view was protected, in Unix time in milliseconds, or `null`.
			 */
			date_protected?: string;
			/**
			 * The position of the view.
			 */
			orderindex?: number;
			/**
			 * Whether the view is shared publicly, or `null`.
			 */
			public?: boolean;
		};
		/**
		 * The required `board` view, with the same fields as an item of `views`, or `null`.
		 */
		board?: {
			/**
			 * The ID of the view.
			 */
			id?: string;
			/**
			 * The name of the view.
			 */
			name?: string;
			/**
			 * The type of the view, for example `list`, `board`, `calendar`, `table`, `timeline`, `workload`, `activity`, `map`, `gantt`, `conversation`, or `doc`.
			 */
			type?: string;
			/**
			 * Where the view is in the ClickUp hierarchy.
			 */
			parent?: {
				/**
				 * The ID of the Workspace, Space, Folder, or List that contains the view.
				 */
				id?: string;
				/**
				 * The hierarchy level of the parent: `7` Workspace (Everything level), `4` Space, `5` Folder, `6` List.
				 */
				type?: number;
			};
			/**
			 * How tasks are grouped in the view.
			 */
			grouping?: {
				/**
				 * The field tasks are grouped by: `none`, `status`, `priority`, `assignee`, `tag`, or `dueDate`.
				 */
				field?: string;
				/**
				 * The group sort order: `1` or `-1`, or `null`.
				 */
				dir?: number;
				/**
				 * The groups that are collapsed.
				 *
				 * Items: A collapsed group.
				 */
				collapsed?: string[];
				/**
				 * Whether grouping is turned off.
				 */
				ignore?: boolean;
				/**
				 * Whether tasks are shown in a single group.
				 */
				single?: boolean;
				/**
				 * The date period tasks are grouped by, or `null`.
				 */
				period?: Record<string, JSONValue>;
			};
			/**
			 * How the view is divided into sections.
			 */
			divide?: {
				/**
				 * The field the view is divided by, or `null`.
				 */
				field?: string;
				/**
				 * The sort order of the sections, or `null`.
				 */
				dir?: number;
				/**
				 * Whether the view is divided by subcategory, or `null`.
				 */
				by_subcategory?: boolean;
				/**
				 * The sections that are collapsed.
				 *
				 * Items: A collapsed section.
				 */
				collapsed?: string[];
				/**
				 * The date period the view is divided by, or `null`.
				 */
				period?: Record<string, JSONValue>;
			};
			/**
			 * How tasks are sorted in the view.
			 */
			sorting?: {
				/**
				 * The fields tasks are sorted by.
				 *
				 * Items: A sort field.
				 */
				fields?: Record<string, JSONValue>[];
			};
			/**
			 * The task filters of the view.
			 */
			filters?: {
				/**
				 * How the filters are combined: `AND` or `OR`, or `null`.
				 */
				op?: string;
				/**
				 * The filter rules.
				 *
				 * Items: A filter rule.
				 */
				fields?: Record<string, JSONValue>[];
				/**
				 * The search text of the view, or `null`.
				 */
				search?: string;
				/**
				 * Whether the search also matches Custom Field values.
				 */
				search_custom_fields?: boolean;
				/**
				 * Whether the search also matches task descriptions.
				 */
				search_description?: boolean;
				/**
				 * Whether the search matches task names.
				 */
				search_name?: boolean;
				/**
				 * Whether closed tasks are shown.
				 */
				show_closed?: boolean;
			};
			/**
			 * The columns shown in the view.
			 */
			columns?: {
				/**
				 * The columns of the view.
				 *
				 * Items: A column.
				 */
				fields?: Record<string, JSONValue>[];
			};
			/**
			 * The sidebar settings of the view.
			 */
			team_sidebar?: {
				/**
				 * The users shown in the sidebar.
				 *
				 * Items: A user shown in the sidebar.
				 */
				assignees?: Record<string, JSONValue>[];
				/**
				 * The user groups shown in the sidebar.
				 *
				 * Items: A user group shown in the sidebar.
				 */
				group_assignees?: Record<string, JSONValue>[];
				/**
				 * Whether assigned comments are shown.
				 */
				assigned_comments?: boolean;
				/**
				 * Whether unassigned tasks are shown.
				 */
				unassigned_tasks?: boolean;
			};
			/**
			 * The display settings of the view.
			 */
			settings?: {
				/**
				 * Whether the location of each task is shown.
				 */
				show_task_locations?: boolean;
				/**
				 * How subtasks are shown: `1` collapsed, `2` expanded, `3` as separate tasks.
				 */
				show_subtasks?: number;
				/**
				 * Whether the parent task name of subtasks is shown.
				 */
				show_subtask_parent_names?: boolean;
				/**
				 * Whether closed subtasks are shown.
				 */
				show_closed_subtasks?: boolean;
				/**
				 * Whether assignees are shown.
				 */
				show_assignees?: boolean;
				/**
				 * Whether images are shown.
				 */
				show_images?: boolean;
				/**
				 * Whether empty columns are collapsed, or `null`.
				 */
				collapse_empty_columns?: boolean;
				/**
				 * Whether only comments assigned to the user are shown.
				 */
				me_comments?: boolean;
				/**
				 * Whether only subtasks assigned to the user are shown.
				 */
				me_subtasks?: boolean;
				/**
				 * Whether only checklist items assigned to the user are shown.
				 */
				me_checklists?: boolean;
				/**
				 * Whether the time tracking timer is shown, or `null`.
				 */
				show_timer?: boolean;
				/**
				 * Whether statuses without tasks are shown.
				 */
				show_empty_statuses?: boolean;
				/**
				 * Whether long text wraps in the view.
				 */
				auto_wrap?: boolean;
				/**
				 * How time in status is displayed.
				 */
				time_in_status_view?: number;
				/**
				 * Whether the view description is pinned.
				 */
				is_description_pinned?: boolean;
				/**
				 * Whether the view ignores the location filter of its parent.
				 */
				override_parent_hierarchy_filter?: boolean;
				/**
				 * Whether fast load mode is turned on.
				 */
				fast_load_mode?: boolean;
				/**
				 * Whether task properties are shown.
				 */
				show_task_properties?: boolean;
				/**
				 * Which sprint card actions are shown.
				 */
				show_sprint_cards?: {
					/**
					 * Whether the add tasks action is shown.
					 */
					show_add_tasks?: boolean;
					/**
					 * Whether the add assignees action is shown.
					 */
					show_add_assignees?: boolean;
					/**
					 * Whether the add estimates action is shown.
					 */
					show_add_estimates?: boolean;
				};
				/**
				 * Whether tags are hidden next to task names.
				 */
				hide_tags_in_task_name?: boolean;
				/**
				 * Whether cell borders are hidden.
				 */
				hide_cell_borders?: boolean;
				/**
				 * Whether one header is shown for all groups.
				 */
				single_header?: boolean;
			};
			/**
			 * The date the view was created, in Unix time in milliseconds.
			 */
			date_created?: string;
			/**
			 * The ID of the user who created the view.
			 */
			creator?: number;
			/**
			 * The visibility of the view, for example `public` or `private`.
			 */
			visibility?: string;
			/**
			 * Whether the view is protected from changes.
			 */
			protected?: boolean;
			/**
			 * The note shown on a protected view, or `null`.
			 */
			protected_note?: string;
			/**
			 * The user who protected the view, or `null`.
			 */
			protected_by?: {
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
			 * The date the view was protected, in Unix time in milliseconds, or `null`.
			 */
			date_protected?: string;
			/**
			 * The position of the view.
			 */
			orderindex?: number;
			/**
			 * Whether the view is shared publicly, or `null`.
			 */
			public?: boolean;
		};
		/**
		 * The required `calendar` view, with the same fields as an item of `views`, or `null`.
		 */
		calendar?: {
			/**
			 * The ID of the view.
			 */
			id?: string;
			/**
			 * The name of the view.
			 */
			name?: string;
			/**
			 * The type of the view, for example `list`, `board`, `calendar`, `table`, `timeline`, `workload`, `activity`, `map`, `gantt`, `conversation`, or `doc`.
			 */
			type?: string;
			/**
			 * Where the view is in the ClickUp hierarchy.
			 */
			parent?: {
				/**
				 * The ID of the Workspace, Space, Folder, or List that contains the view.
				 */
				id?: string;
				/**
				 * The hierarchy level of the parent: `7` Workspace (Everything level), `4` Space, `5` Folder, `6` List.
				 */
				type?: number;
			};
			/**
			 * How tasks are grouped in the view.
			 */
			grouping?: {
				/**
				 * The field tasks are grouped by: `none`, `status`, `priority`, `assignee`, `tag`, or `dueDate`.
				 */
				field?: string;
				/**
				 * The group sort order: `1` or `-1`, or `null`.
				 */
				dir?: number;
				/**
				 * The groups that are collapsed.
				 *
				 * Items: A collapsed group.
				 */
				collapsed?: string[];
				/**
				 * Whether grouping is turned off.
				 */
				ignore?: boolean;
				/**
				 * Whether tasks are shown in a single group.
				 */
				single?: boolean;
				/**
				 * The date period tasks are grouped by, or `null`.
				 */
				period?: Record<string, JSONValue>;
			};
			/**
			 * How the view is divided into sections.
			 */
			divide?: {
				/**
				 * The field the view is divided by, or `null`.
				 */
				field?: string;
				/**
				 * The sort order of the sections, or `null`.
				 */
				dir?: number;
				/**
				 * Whether the view is divided by subcategory, or `null`.
				 */
				by_subcategory?: boolean;
				/**
				 * The sections that are collapsed.
				 *
				 * Items: A collapsed section.
				 */
				collapsed?: string[];
				/**
				 * The date period the view is divided by, or `null`.
				 */
				period?: Record<string, JSONValue>;
			};
			/**
			 * How tasks are sorted in the view.
			 */
			sorting?: {
				/**
				 * The fields tasks are sorted by.
				 *
				 * Items: A sort field.
				 */
				fields?: Record<string, JSONValue>[];
			};
			/**
			 * The task filters of the view.
			 */
			filters?: {
				/**
				 * How the filters are combined: `AND` or `OR`, or `null`.
				 */
				op?: string;
				/**
				 * The filter rules.
				 *
				 * Items: A filter rule.
				 */
				fields?: Record<string, JSONValue>[];
				/**
				 * The search text of the view, or `null`.
				 */
				search?: string;
				/**
				 * Whether the search also matches Custom Field values.
				 */
				search_custom_fields?: boolean;
				/**
				 * Whether the search also matches task descriptions.
				 */
				search_description?: boolean;
				/**
				 * Whether the search matches task names.
				 */
				search_name?: boolean;
				/**
				 * Whether closed tasks are shown.
				 */
				show_closed?: boolean;
			};
			/**
			 * The columns shown in the view.
			 */
			columns?: {
				/**
				 * The columns of the view.
				 *
				 * Items: A column.
				 */
				fields?: Record<string, JSONValue>[];
			};
			/**
			 * The sidebar settings of the view.
			 */
			team_sidebar?: {
				/**
				 * The users shown in the sidebar.
				 *
				 * Items: A user shown in the sidebar.
				 */
				assignees?: Record<string, JSONValue>[];
				/**
				 * The user groups shown in the sidebar.
				 *
				 * Items: A user group shown in the sidebar.
				 */
				group_assignees?: Record<string, JSONValue>[];
				/**
				 * Whether assigned comments are shown.
				 */
				assigned_comments?: boolean;
				/**
				 * Whether unassigned tasks are shown.
				 */
				unassigned_tasks?: boolean;
			};
			/**
			 * The display settings of the view.
			 */
			settings?: {
				/**
				 * Whether the location of each task is shown.
				 */
				show_task_locations?: boolean;
				/**
				 * How subtasks are shown: `1` collapsed, `2` expanded, `3` as separate tasks.
				 */
				show_subtasks?: number;
				/**
				 * Whether the parent task name of subtasks is shown.
				 */
				show_subtask_parent_names?: boolean;
				/**
				 * Whether closed subtasks are shown.
				 */
				show_closed_subtasks?: boolean;
				/**
				 * Whether assignees are shown.
				 */
				show_assignees?: boolean;
				/**
				 * Whether images are shown.
				 */
				show_images?: boolean;
				/**
				 * Whether empty columns are collapsed, or `null`.
				 */
				collapse_empty_columns?: boolean;
				/**
				 * Whether only comments assigned to the user are shown.
				 */
				me_comments?: boolean;
				/**
				 * Whether only subtasks assigned to the user are shown.
				 */
				me_subtasks?: boolean;
				/**
				 * Whether only checklist items assigned to the user are shown.
				 */
				me_checklists?: boolean;
				/**
				 * Whether the time tracking timer is shown, or `null`.
				 */
				show_timer?: boolean;
				/**
				 * Whether statuses without tasks are shown.
				 */
				show_empty_statuses?: boolean;
				/**
				 * Whether long text wraps in the view.
				 */
				auto_wrap?: boolean;
				/**
				 * How time in status is displayed.
				 */
				time_in_status_view?: number;
				/**
				 * Whether the view description is pinned.
				 */
				is_description_pinned?: boolean;
				/**
				 * Whether the view ignores the location filter of its parent.
				 */
				override_parent_hierarchy_filter?: boolean;
				/**
				 * Whether fast load mode is turned on.
				 */
				fast_load_mode?: boolean;
				/**
				 * Whether task properties are shown.
				 */
				show_task_properties?: boolean;
				/**
				 * Which sprint card actions are shown.
				 */
				show_sprint_cards?: {
					/**
					 * Whether the add tasks action is shown.
					 */
					show_add_tasks?: boolean;
					/**
					 * Whether the add assignees action is shown.
					 */
					show_add_assignees?: boolean;
					/**
					 * Whether the add estimates action is shown.
					 */
					show_add_estimates?: boolean;
				};
				/**
				 * Whether tags are hidden next to task names.
				 */
				hide_tags_in_task_name?: boolean;
				/**
				 * Whether cell borders are hidden.
				 */
				hide_cell_borders?: boolean;
				/**
				 * Whether one header is shown for all groups.
				 */
				single_header?: boolean;
			};
			/**
			 * The date the view was created, in Unix time in milliseconds.
			 */
			date_created?: string;
			/**
			 * The ID of the user who created the view.
			 */
			creator?: number;
			/**
			 * The visibility of the view, for example `public` or `private`.
			 */
			visibility?: string;
			/**
			 * Whether the view is protected from changes.
			 */
			protected?: boolean;
			/**
			 * The note shown on a protected view, or `null`.
			 */
			protected_note?: string;
			/**
			 * The user who protected the view, or `null`.
			 */
			protected_by?: {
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
			 * The date the view was protected, in Unix time in milliseconds, or `null`.
			 */
			date_protected?: string;
			/**
			 * The position of the view.
			 */
			orderindex?: number;
			/**
			 * Whether the view is shared publicly, or `null`.
			 */
			public?: boolean;
		};
		/**
		 * The required `gantt_type` view, with the same fields as an item of `views`, or `null`.
		 */
		gantt_type?: {
			/**
			 * The ID of the view.
			 */
			id?: string;
			/**
			 * The name of the view.
			 */
			name?: string;
			/**
			 * The type of the view, for example `list`, `board`, `calendar`, `table`, `timeline`, `workload`, `activity`, `map`, `gantt`, `conversation`, or `doc`.
			 */
			type?: string;
			/**
			 * Where the view is in the ClickUp hierarchy.
			 */
			parent?: {
				/**
				 * The ID of the Workspace, Space, Folder, or List that contains the view.
				 */
				id?: string;
				/**
				 * The hierarchy level of the parent: `7` Workspace (Everything level), `4` Space, `5` Folder, `6` List.
				 */
				type?: number;
			};
			/**
			 * How tasks are grouped in the view.
			 */
			grouping?: {
				/**
				 * The field tasks are grouped by: `none`, `status`, `priority`, `assignee`, `tag`, or `dueDate`.
				 */
				field?: string;
				/**
				 * The group sort order: `1` or `-1`, or `null`.
				 */
				dir?: number;
				/**
				 * The groups that are collapsed.
				 *
				 * Items: A collapsed group.
				 */
				collapsed?: string[];
				/**
				 * Whether grouping is turned off.
				 */
				ignore?: boolean;
				/**
				 * Whether tasks are shown in a single group.
				 */
				single?: boolean;
				/**
				 * The date period tasks are grouped by, or `null`.
				 */
				period?: Record<string, JSONValue>;
			};
			/**
			 * How the view is divided into sections.
			 */
			divide?: {
				/**
				 * The field the view is divided by, or `null`.
				 */
				field?: string;
				/**
				 * The sort order of the sections, or `null`.
				 */
				dir?: number;
				/**
				 * Whether the view is divided by subcategory, or `null`.
				 */
				by_subcategory?: boolean;
				/**
				 * The sections that are collapsed.
				 *
				 * Items: A collapsed section.
				 */
				collapsed?: string[];
				/**
				 * The date period the view is divided by, or `null`.
				 */
				period?: Record<string, JSONValue>;
			};
			/**
			 * How tasks are sorted in the view.
			 */
			sorting?: {
				/**
				 * The fields tasks are sorted by.
				 *
				 * Items: A sort field.
				 */
				fields?: Record<string, JSONValue>[];
			};
			/**
			 * The task filters of the view.
			 */
			filters?: {
				/**
				 * How the filters are combined: `AND` or `OR`, or `null`.
				 */
				op?: string;
				/**
				 * The filter rules.
				 *
				 * Items: A filter rule.
				 */
				fields?: Record<string, JSONValue>[];
				/**
				 * The search text of the view, or `null`.
				 */
				search?: string;
				/**
				 * Whether the search also matches Custom Field values.
				 */
				search_custom_fields?: boolean;
				/**
				 * Whether the search also matches task descriptions.
				 */
				search_description?: boolean;
				/**
				 * Whether the search matches task names.
				 */
				search_name?: boolean;
				/**
				 * Whether closed tasks are shown.
				 */
				show_closed?: boolean;
			};
			/**
			 * The columns shown in the view.
			 */
			columns?: {
				/**
				 * The columns of the view.
				 *
				 * Items: A column.
				 */
				fields?: Record<string, JSONValue>[];
			};
			/**
			 * The sidebar settings of the view.
			 */
			team_sidebar?: {
				/**
				 * The users shown in the sidebar.
				 *
				 * Items: A user shown in the sidebar.
				 */
				assignees?: Record<string, JSONValue>[];
				/**
				 * The user groups shown in the sidebar.
				 *
				 * Items: A user group shown in the sidebar.
				 */
				group_assignees?: Record<string, JSONValue>[];
				/**
				 * Whether assigned comments are shown.
				 */
				assigned_comments?: boolean;
				/**
				 * Whether unassigned tasks are shown.
				 */
				unassigned_tasks?: boolean;
			};
			/**
			 * The display settings of the view.
			 */
			settings?: {
				/**
				 * Whether the location of each task is shown.
				 */
				show_task_locations?: boolean;
				/**
				 * How subtasks are shown: `1` collapsed, `2` expanded, `3` as separate tasks.
				 */
				show_subtasks?: number;
				/**
				 * Whether the parent task name of subtasks is shown.
				 */
				show_subtask_parent_names?: boolean;
				/**
				 * Whether closed subtasks are shown.
				 */
				show_closed_subtasks?: boolean;
				/**
				 * Whether assignees are shown.
				 */
				show_assignees?: boolean;
				/**
				 * Whether images are shown.
				 */
				show_images?: boolean;
				/**
				 * Whether empty columns are collapsed, or `null`.
				 */
				collapse_empty_columns?: boolean;
				/**
				 * Whether only comments assigned to the user are shown.
				 */
				me_comments?: boolean;
				/**
				 * Whether only subtasks assigned to the user are shown.
				 */
				me_subtasks?: boolean;
				/**
				 * Whether only checklist items assigned to the user are shown.
				 */
				me_checklists?: boolean;
				/**
				 * Whether the time tracking timer is shown, or `null`.
				 */
				show_timer?: boolean;
				/**
				 * Whether statuses without tasks are shown.
				 */
				show_empty_statuses?: boolean;
				/**
				 * Whether long text wraps in the view.
				 */
				auto_wrap?: boolean;
				/**
				 * How time in status is displayed.
				 */
				time_in_status_view?: number;
				/**
				 * Whether the view description is pinned.
				 */
				is_description_pinned?: boolean;
				/**
				 * Whether the view ignores the location filter of its parent.
				 */
				override_parent_hierarchy_filter?: boolean;
				/**
				 * Whether fast load mode is turned on.
				 */
				fast_load_mode?: boolean;
				/**
				 * Whether task properties are shown.
				 */
				show_task_properties?: boolean;
				/**
				 * Which sprint card actions are shown.
				 */
				show_sprint_cards?: {
					/**
					 * Whether the add tasks action is shown.
					 */
					show_add_tasks?: boolean;
					/**
					 * Whether the add assignees action is shown.
					 */
					show_add_assignees?: boolean;
					/**
					 * Whether the add estimates action is shown.
					 */
					show_add_estimates?: boolean;
				};
				/**
				 * Whether tags are hidden next to task names.
				 */
				hide_tags_in_task_name?: boolean;
				/**
				 * Whether cell borders are hidden.
				 */
				hide_cell_borders?: boolean;
				/**
				 * Whether one header is shown for all groups.
				 */
				single_header?: boolean;
			};
			/**
			 * The date the view was created, in Unix time in milliseconds.
			 */
			date_created?: string;
			/**
			 * The ID of the user who created the view.
			 */
			creator?: number;
			/**
			 * The visibility of the view, for example `public` or `private`.
			 */
			visibility?: string;
			/**
			 * Whether the view is protected from changes.
			 */
			protected?: boolean;
			/**
			 * The note shown on a protected view, or `null`.
			 */
			protected_note?: string;
			/**
			 * The user who protected the view, or `null`.
			 */
			protected_by?: {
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
			 * The date the view was protected, in Unix time in milliseconds, or `null`.
			 */
			date_protected?: string;
			/**
			 * The position of the view.
			 */
			orderindex?: number;
			/**
			 * Whether the view is shared publicly, or `null`.
			 */
			public?: boolean;
		};
		/**
		 * The required `box` view, with the same fields as an item of `views`, or `null`.
		 */
		box?: {
			/**
			 * The ID of the view.
			 */
			id?: string;
			/**
			 * The name of the view.
			 */
			name?: string;
			/**
			 * The type of the view, for example `list`, `board`, `calendar`, `table`, `timeline`, `workload`, `activity`, `map`, `gantt`, `conversation`, or `doc`.
			 */
			type?: string;
			/**
			 * Where the view is in the ClickUp hierarchy.
			 */
			parent?: {
				/**
				 * The ID of the Workspace, Space, Folder, or List that contains the view.
				 */
				id?: string;
				/**
				 * The hierarchy level of the parent: `7` Workspace (Everything level), `4` Space, `5` Folder, `6` List.
				 */
				type?: number;
			};
			/**
			 * How tasks are grouped in the view.
			 */
			grouping?: {
				/**
				 * The field tasks are grouped by: `none`, `status`, `priority`, `assignee`, `tag`, or `dueDate`.
				 */
				field?: string;
				/**
				 * The group sort order: `1` or `-1`, or `null`.
				 */
				dir?: number;
				/**
				 * The groups that are collapsed.
				 *
				 * Items: A collapsed group.
				 */
				collapsed?: string[];
				/**
				 * Whether grouping is turned off.
				 */
				ignore?: boolean;
				/**
				 * Whether tasks are shown in a single group.
				 */
				single?: boolean;
				/**
				 * The date period tasks are grouped by, or `null`.
				 */
				period?: Record<string, JSONValue>;
			};
			/**
			 * How the view is divided into sections.
			 */
			divide?: {
				/**
				 * The field the view is divided by, or `null`.
				 */
				field?: string;
				/**
				 * The sort order of the sections, or `null`.
				 */
				dir?: number;
				/**
				 * Whether the view is divided by subcategory, or `null`.
				 */
				by_subcategory?: boolean;
				/**
				 * The sections that are collapsed.
				 *
				 * Items: A collapsed section.
				 */
				collapsed?: string[];
				/**
				 * The date period the view is divided by, or `null`.
				 */
				period?: Record<string, JSONValue>;
			};
			/**
			 * How tasks are sorted in the view.
			 */
			sorting?: {
				/**
				 * The fields tasks are sorted by.
				 *
				 * Items: A sort field.
				 */
				fields?: Record<string, JSONValue>[];
			};
			/**
			 * The task filters of the view.
			 */
			filters?: {
				/**
				 * How the filters are combined: `AND` or `OR`, or `null`.
				 */
				op?: string;
				/**
				 * The filter rules.
				 *
				 * Items: A filter rule.
				 */
				fields?: Record<string, JSONValue>[];
				/**
				 * The search text of the view, or `null`.
				 */
				search?: string;
				/**
				 * Whether the search also matches Custom Field values.
				 */
				search_custom_fields?: boolean;
				/**
				 * Whether the search also matches task descriptions.
				 */
				search_description?: boolean;
				/**
				 * Whether the search matches task names.
				 */
				search_name?: boolean;
				/**
				 * Whether closed tasks are shown.
				 */
				show_closed?: boolean;
			};
			/**
			 * The columns shown in the view.
			 */
			columns?: {
				/**
				 * The columns of the view.
				 *
				 * Items: A column.
				 */
				fields?: Record<string, JSONValue>[];
			};
			/**
			 * The sidebar settings of the view.
			 */
			team_sidebar?: {
				/**
				 * The users shown in the sidebar.
				 *
				 * Items: A user shown in the sidebar.
				 */
				assignees?: Record<string, JSONValue>[];
				/**
				 * The user groups shown in the sidebar.
				 *
				 * Items: A user group shown in the sidebar.
				 */
				group_assignees?: Record<string, JSONValue>[];
				/**
				 * Whether assigned comments are shown.
				 */
				assigned_comments?: boolean;
				/**
				 * Whether unassigned tasks are shown.
				 */
				unassigned_tasks?: boolean;
			};
			/**
			 * The display settings of the view.
			 */
			settings?: {
				/**
				 * Whether the location of each task is shown.
				 */
				show_task_locations?: boolean;
				/**
				 * How subtasks are shown: `1` collapsed, `2` expanded, `3` as separate tasks.
				 */
				show_subtasks?: number;
				/**
				 * Whether the parent task name of subtasks is shown.
				 */
				show_subtask_parent_names?: boolean;
				/**
				 * Whether closed subtasks are shown.
				 */
				show_closed_subtasks?: boolean;
				/**
				 * Whether assignees are shown.
				 */
				show_assignees?: boolean;
				/**
				 * Whether images are shown.
				 */
				show_images?: boolean;
				/**
				 * Whether empty columns are collapsed, or `null`.
				 */
				collapse_empty_columns?: boolean;
				/**
				 * Whether only comments assigned to the user are shown.
				 */
				me_comments?: boolean;
				/**
				 * Whether only subtasks assigned to the user are shown.
				 */
				me_subtasks?: boolean;
				/**
				 * Whether only checklist items assigned to the user are shown.
				 */
				me_checklists?: boolean;
				/**
				 * Whether the time tracking timer is shown, or `null`.
				 */
				show_timer?: boolean;
				/**
				 * Whether statuses without tasks are shown.
				 */
				show_empty_statuses?: boolean;
				/**
				 * Whether long text wraps in the view.
				 */
				auto_wrap?: boolean;
				/**
				 * How time in status is displayed.
				 */
				time_in_status_view?: number;
				/**
				 * Whether the view description is pinned.
				 */
				is_description_pinned?: boolean;
				/**
				 * Whether the view ignores the location filter of its parent.
				 */
				override_parent_hierarchy_filter?: boolean;
				/**
				 * Whether fast load mode is turned on.
				 */
				fast_load_mode?: boolean;
				/**
				 * Whether task properties are shown.
				 */
				show_task_properties?: boolean;
				/**
				 * Which sprint card actions are shown.
				 */
				show_sprint_cards?: {
					/**
					 * Whether the add tasks action is shown.
					 */
					show_add_tasks?: boolean;
					/**
					 * Whether the add assignees action is shown.
					 */
					show_add_assignees?: boolean;
					/**
					 * Whether the add estimates action is shown.
					 */
					show_add_estimates?: boolean;
				};
				/**
				 * Whether tags are hidden next to task names.
				 */
				hide_tags_in_task_name?: boolean;
				/**
				 * Whether cell borders are hidden.
				 */
				hide_cell_borders?: boolean;
				/**
				 * Whether one header is shown for all groups.
				 */
				single_header?: boolean;
			};
			/**
			 * The date the view was created, in Unix time in milliseconds.
			 */
			date_created?: string;
			/**
			 * The ID of the user who created the view.
			 */
			creator?: number;
			/**
			 * The visibility of the view, for example `public` or `private`.
			 */
			visibility?: string;
			/**
			 * Whether the view is protected from changes.
			 */
			protected?: boolean;
			/**
			 * The note shown on a protected view, or `null`.
			 */
			protected_note?: string;
			/**
			 * The user who protected the view, or `null`.
			 */
			protected_by?: {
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
			 * The date the view was protected, in Unix time in milliseconds, or `null`.
			 */
			date_protected?: string;
			/**
			 * The position of the view.
			 */
			orderindex?: number;
			/**
			 * Whether the view is shared publicly, or `null`.
			 */
			public?: boolean;
		};
		/**
		 * The required `activity` view, with the same fields as an item of `views`, or `null`.
		 */
		activity?: {
			/**
			 * The ID of the view.
			 */
			id?: string;
			/**
			 * The name of the view.
			 */
			name?: string;
			/**
			 * The type of the view, for example `list`, `board`, `calendar`, `table`, `timeline`, `workload`, `activity`, `map`, `gantt`, `conversation`, or `doc`.
			 */
			type?: string;
			/**
			 * Where the view is in the ClickUp hierarchy.
			 */
			parent?: {
				/**
				 * The ID of the Workspace, Space, Folder, or List that contains the view.
				 */
				id?: string;
				/**
				 * The hierarchy level of the parent: `7` Workspace (Everything level), `4` Space, `5` Folder, `6` List.
				 */
				type?: number;
			};
			/**
			 * How tasks are grouped in the view.
			 */
			grouping?: {
				/**
				 * The field tasks are grouped by: `none`, `status`, `priority`, `assignee`, `tag`, or `dueDate`.
				 */
				field?: string;
				/**
				 * The group sort order: `1` or `-1`, or `null`.
				 */
				dir?: number;
				/**
				 * The groups that are collapsed.
				 *
				 * Items: A collapsed group.
				 */
				collapsed?: string[];
				/**
				 * Whether grouping is turned off.
				 */
				ignore?: boolean;
				/**
				 * Whether tasks are shown in a single group.
				 */
				single?: boolean;
				/**
				 * The date period tasks are grouped by, or `null`.
				 */
				period?: Record<string, JSONValue>;
			};
			/**
			 * How the view is divided into sections.
			 */
			divide?: {
				/**
				 * The field the view is divided by, or `null`.
				 */
				field?: string;
				/**
				 * The sort order of the sections, or `null`.
				 */
				dir?: number;
				/**
				 * Whether the view is divided by subcategory, or `null`.
				 */
				by_subcategory?: boolean;
				/**
				 * The sections that are collapsed.
				 *
				 * Items: A collapsed section.
				 */
				collapsed?: string[];
				/**
				 * The date period the view is divided by, or `null`.
				 */
				period?: Record<string, JSONValue>;
			};
			/**
			 * How tasks are sorted in the view.
			 */
			sorting?: {
				/**
				 * The fields tasks are sorted by.
				 *
				 * Items: A sort field.
				 */
				fields?: Record<string, JSONValue>[];
			};
			/**
			 * The task filters of the view.
			 */
			filters?: {
				/**
				 * How the filters are combined: `AND` or `OR`, or `null`.
				 */
				op?: string;
				/**
				 * The filter rules.
				 *
				 * Items: A filter rule.
				 */
				fields?: Record<string, JSONValue>[];
				/**
				 * The search text of the view, or `null`.
				 */
				search?: string;
				/**
				 * Whether the search also matches Custom Field values.
				 */
				search_custom_fields?: boolean;
				/**
				 * Whether the search also matches task descriptions.
				 */
				search_description?: boolean;
				/**
				 * Whether the search matches task names.
				 */
				search_name?: boolean;
				/**
				 * Whether closed tasks are shown.
				 */
				show_closed?: boolean;
			};
			/**
			 * The columns shown in the view.
			 */
			columns?: {
				/**
				 * The columns of the view.
				 *
				 * Items: A column.
				 */
				fields?: Record<string, JSONValue>[];
			};
			/**
			 * The sidebar settings of the view.
			 */
			team_sidebar?: {
				/**
				 * The users shown in the sidebar.
				 *
				 * Items: A user shown in the sidebar.
				 */
				assignees?: Record<string, JSONValue>[];
				/**
				 * The user groups shown in the sidebar.
				 *
				 * Items: A user group shown in the sidebar.
				 */
				group_assignees?: Record<string, JSONValue>[];
				/**
				 * Whether assigned comments are shown.
				 */
				assigned_comments?: boolean;
				/**
				 * Whether unassigned tasks are shown.
				 */
				unassigned_tasks?: boolean;
			};
			/**
			 * The display settings of the view.
			 */
			settings?: {
				/**
				 * Whether the location of each task is shown.
				 */
				show_task_locations?: boolean;
				/**
				 * How subtasks are shown: `1` collapsed, `2` expanded, `3` as separate tasks.
				 */
				show_subtasks?: number;
				/**
				 * Whether the parent task name of subtasks is shown.
				 */
				show_subtask_parent_names?: boolean;
				/**
				 * Whether closed subtasks are shown.
				 */
				show_closed_subtasks?: boolean;
				/**
				 * Whether assignees are shown.
				 */
				show_assignees?: boolean;
				/**
				 * Whether images are shown.
				 */
				show_images?: boolean;
				/**
				 * Whether empty columns are collapsed, or `null`.
				 */
				collapse_empty_columns?: boolean;
				/**
				 * Whether only comments assigned to the user are shown.
				 */
				me_comments?: boolean;
				/**
				 * Whether only subtasks assigned to the user are shown.
				 */
				me_subtasks?: boolean;
				/**
				 * Whether only checklist items assigned to the user are shown.
				 */
				me_checklists?: boolean;
				/**
				 * Whether the time tracking timer is shown, or `null`.
				 */
				show_timer?: boolean;
				/**
				 * Whether statuses without tasks are shown.
				 */
				show_empty_statuses?: boolean;
				/**
				 * Whether long text wraps in the view.
				 */
				auto_wrap?: boolean;
				/**
				 * How time in status is displayed.
				 */
				time_in_status_view?: number;
				/**
				 * Whether the view description is pinned.
				 */
				is_description_pinned?: boolean;
				/**
				 * Whether the view ignores the location filter of its parent.
				 */
				override_parent_hierarchy_filter?: boolean;
				/**
				 * Whether fast load mode is turned on.
				 */
				fast_load_mode?: boolean;
				/**
				 * Whether task properties are shown.
				 */
				show_task_properties?: boolean;
				/**
				 * Which sprint card actions are shown.
				 */
				show_sprint_cards?: {
					/**
					 * Whether the add tasks action is shown.
					 */
					show_add_tasks?: boolean;
					/**
					 * Whether the add assignees action is shown.
					 */
					show_add_assignees?: boolean;
					/**
					 * Whether the add estimates action is shown.
					 */
					show_add_estimates?: boolean;
				};
				/**
				 * Whether tags are hidden next to task names.
				 */
				hide_tags_in_task_name?: boolean;
				/**
				 * Whether cell borders are hidden.
				 */
				hide_cell_borders?: boolean;
				/**
				 * Whether one header is shown for all groups.
				 */
				single_header?: boolean;
			};
			/**
			 * The date the view was created, in Unix time in milliseconds.
			 */
			date_created?: string;
			/**
			 * The ID of the user who created the view.
			 */
			creator?: number;
			/**
			 * The visibility of the view, for example `public` or `private`.
			 */
			visibility?: string;
			/**
			 * Whether the view is protected from changes.
			 */
			protected?: boolean;
			/**
			 * The note shown on a protected view, or `null`.
			 */
			protected_note?: string;
			/**
			 * The user who protected the view, or `null`.
			 */
			protected_by?: {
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
			 * The date the view was protected, in Unix time in milliseconds, or `null`.
			 */
			date_protected?: string;
			/**
			 * The position of the view.
			 */
			orderindex?: number;
			/**
			 * Whether the view is shared publicly, or `null`.
			 */
			public?: boolean;
		};
		/**
		 * The required `timeline` view, with the same fields as an item of `views`, or `null`.
		 */
		timeline?: {
			/**
			 * The ID of the view.
			 */
			id?: string;
			/**
			 * The name of the view.
			 */
			name?: string;
			/**
			 * The type of the view, for example `list`, `board`, `calendar`, `table`, `timeline`, `workload`, `activity`, `map`, `gantt`, `conversation`, or `doc`.
			 */
			type?: string;
			/**
			 * Where the view is in the ClickUp hierarchy.
			 */
			parent?: {
				/**
				 * The ID of the Workspace, Space, Folder, or List that contains the view.
				 */
				id?: string;
				/**
				 * The hierarchy level of the parent: `7` Workspace (Everything level), `4` Space, `5` Folder, `6` List.
				 */
				type?: number;
			};
			/**
			 * How tasks are grouped in the view.
			 */
			grouping?: {
				/**
				 * The field tasks are grouped by: `none`, `status`, `priority`, `assignee`, `tag`, or `dueDate`.
				 */
				field?: string;
				/**
				 * The group sort order: `1` or `-1`, or `null`.
				 */
				dir?: number;
				/**
				 * The groups that are collapsed.
				 *
				 * Items: A collapsed group.
				 */
				collapsed?: string[];
				/**
				 * Whether grouping is turned off.
				 */
				ignore?: boolean;
				/**
				 * Whether tasks are shown in a single group.
				 */
				single?: boolean;
				/**
				 * The date period tasks are grouped by, or `null`.
				 */
				period?: Record<string, JSONValue>;
			};
			/**
			 * How the view is divided into sections.
			 */
			divide?: {
				/**
				 * The field the view is divided by, or `null`.
				 */
				field?: string;
				/**
				 * The sort order of the sections, or `null`.
				 */
				dir?: number;
				/**
				 * Whether the view is divided by subcategory, or `null`.
				 */
				by_subcategory?: boolean;
				/**
				 * The sections that are collapsed.
				 *
				 * Items: A collapsed section.
				 */
				collapsed?: string[];
				/**
				 * The date period the view is divided by, or `null`.
				 */
				period?: Record<string, JSONValue>;
			};
			/**
			 * How tasks are sorted in the view.
			 */
			sorting?: {
				/**
				 * The fields tasks are sorted by.
				 *
				 * Items: A sort field.
				 */
				fields?: Record<string, JSONValue>[];
			};
			/**
			 * The task filters of the view.
			 */
			filters?: {
				/**
				 * How the filters are combined: `AND` or `OR`, or `null`.
				 */
				op?: string;
				/**
				 * The filter rules.
				 *
				 * Items: A filter rule.
				 */
				fields?: Record<string, JSONValue>[];
				/**
				 * The search text of the view, or `null`.
				 */
				search?: string;
				/**
				 * Whether the search also matches Custom Field values.
				 */
				search_custom_fields?: boolean;
				/**
				 * Whether the search also matches task descriptions.
				 */
				search_description?: boolean;
				/**
				 * Whether the search matches task names.
				 */
				search_name?: boolean;
				/**
				 * Whether closed tasks are shown.
				 */
				show_closed?: boolean;
			};
			/**
			 * The columns shown in the view.
			 */
			columns?: {
				/**
				 * The columns of the view.
				 *
				 * Items: A column.
				 */
				fields?: Record<string, JSONValue>[];
			};
			/**
			 * The sidebar settings of the view.
			 */
			team_sidebar?: {
				/**
				 * The users shown in the sidebar.
				 *
				 * Items: A user shown in the sidebar.
				 */
				assignees?: Record<string, JSONValue>[];
				/**
				 * The user groups shown in the sidebar.
				 *
				 * Items: A user group shown in the sidebar.
				 */
				group_assignees?: Record<string, JSONValue>[];
				/**
				 * Whether assigned comments are shown.
				 */
				assigned_comments?: boolean;
				/**
				 * Whether unassigned tasks are shown.
				 */
				unassigned_tasks?: boolean;
			};
			/**
			 * The display settings of the view.
			 */
			settings?: {
				/**
				 * Whether the location of each task is shown.
				 */
				show_task_locations?: boolean;
				/**
				 * How subtasks are shown: `1` collapsed, `2` expanded, `3` as separate tasks.
				 */
				show_subtasks?: number;
				/**
				 * Whether the parent task name of subtasks is shown.
				 */
				show_subtask_parent_names?: boolean;
				/**
				 * Whether closed subtasks are shown.
				 */
				show_closed_subtasks?: boolean;
				/**
				 * Whether assignees are shown.
				 */
				show_assignees?: boolean;
				/**
				 * Whether images are shown.
				 */
				show_images?: boolean;
				/**
				 * Whether empty columns are collapsed, or `null`.
				 */
				collapse_empty_columns?: boolean;
				/**
				 * Whether only comments assigned to the user are shown.
				 */
				me_comments?: boolean;
				/**
				 * Whether only subtasks assigned to the user are shown.
				 */
				me_subtasks?: boolean;
				/**
				 * Whether only checklist items assigned to the user are shown.
				 */
				me_checklists?: boolean;
				/**
				 * Whether the time tracking timer is shown, or `null`.
				 */
				show_timer?: boolean;
				/**
				 * Whether statuses without tasks are shown.
				 */
				show_empty_statuses?: boolean;
				/**
				 * Whether long text wraps in the view.
				 */
				auto_wrap?: boolean;
				/**
				 * How time in status is displayed.
				 */
				time_in_status_view?: number;
				/**
				 * Whether the view description is pinned.
				 */
				is_description_pinned?: boolean;
				/**
				 * Whether the view ignores the location filter of its parent.
				 */
				override_parent_hierarchy_filter?: boolean;
				/**
				 * Whether fast load mode is turned on.
				 */
				fast_load_mode?: boolean;
				/**
				 * Whether task properties are shown.
				 */
				show_task_properties?: boolean;
				/**
				 * Which sprint card actions are shown.
				 */
				show_sprint_cards?: {
					/**
					 * Whether the add tasks action is shown.
					 */
					show_add_tasks?: boolean;
					/**
					 * Whether the add assignees action is shown.
					 */
					show_add_assignees?: boolean;
					/**
					 * Whether the add estimates action is shown.
					 */
					show_add_estimates?: boolean;
				};
				/**
				 * Whether tags are hidden next to task names.
				 */
				hide_tags_in_task_name?: boolean;
				/**
				 * Whether cell borders are hidden.
				 */
				hide_cell_borders?: boolean;
				/**
				 * Whether one header is shown for all groups.
				 */
				single_header?: boolean;
			};
			/**
			 * The date the view was created, in Unix time in milliseconds.
			 */
			date_created?: string;
			/**
			 * The ID of the user who created the view.
			 */
			creator?: number;
			/**
			 * The visibility of the view, for example `public` or `private`.
			 */
			visibility?: string;
			/**
			 * Whether the view is protected from changes.
			 */
			protected?: boolean;
			/**
			 * The note shown on a protected view, or `null`.
			 */
			protected_note?: string;
			/**
			 * The user who protected the view, or `null`.
			 */
			protected_by?: {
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
			 * The date the view was protected, in Unix time in milliseconds, or `null`.
			 */
			date_protected?: string;
			/**
			 * The position of the view.
			 */
			orderindex?: number;
			/**
			 * Whether the view is shared publicly, or `null`.
			 */
			public?: boolean;
		};
		/**
		 * The required `workload` view, with the same fields as an item of `views`, or `null`.
		 */
		workload?: {
			/**
			 * The ID of the view.
			 */
			id?: string;
			/**
			 * The name of the view.
			 */
			name?: string;
			/**
			 * The type of the view, for example `list`, `board`, `calendar`, `table`, `timeline`, `workload`, `activity`, `map`, `gantt`, `conversation`, or `doc`.
			 */
			type?: string;
			/**
			 * Where the view is in the ClickUp hierarchy.
			 */
			parent?: {
				/**
				 * The ID of the Workspace, Space, Folder, or List that contains the view.
				 */
				id?: string;
				/**
				 * The hierarchy level of the parent: `7` Workspace (Everything level), `4` Space, `5` Folder, `6` List.
				 */
				type?: number;
			};
			/**
			 * How tasks are grouped in the view.
			 */
			grouping?: {
				/**
				 * The field tasks are grouped by: `none`, `status`, `priority`, `assignee`, `tag`, or `dueDate`.
				 */
				field?: string;
				/**
				 * The group sort order: `1` or `-1`, or `null`.
				 */
				dir?: number;
				/**
				 * The groups that are collapsed.
				 *
				 * Items: A collapsed group.
				 */
				collapsed?: string[];
				/**
				 * Whether grouping is turned off.
				 */
				ignore?: boolean;
				/**
				 * Whether tasks are shown in a single group.
				 */
				single?: boolean;
				/**
				 * The date period tasks are grouped by, or `null`.
				 */
				period?: Record<string, JSONValue>;
			};
			/**
			 * How the view is divided into sections.
			 */
			divide?: {
				/**
				 * The field the view is divided by, or `null`.
				 */
				field?: string;
				/**
				 * The sort order of the sections, or `null`.
				 */
				dir?: number;
				/**
				 * Whether the view is divided by subcategory, or `null`.
				 */
				by_subcategory?: boolean;
				/**
				 * The sections that are collapsed.
				 *
				 * Items: A collapsed section.
				 */
				collapsed?: string[];
				/**
				 * The date period the view is divided by, or `null`.
				 */
				period?: Record<string, JSONValue>;
			};
			/**
			 * How tasks are sorted in the view.
			 */
			sorting?: {
				/**
				 * The fields tasks are sorted by.
				 *
				 * Items: A sort field.
				 */
				fields?: Record<string, JSONValue>[];
			};
			/**
			 * The task filters of the view.
			 */
			filters?: {
				/**
				 * How the filters are combined: `AND` or `OR`, or `null`.
				 */
				op?: string;
				/**
				 * The filter rules.
				 *
				 * Items: A filter rule.
				 */
				fields?: Record<string, JSONValue>[];
				/**
				 * The search text of the view, or `null`.
				 */
				search?: string;
				/**
				 * Whether the search also matches Custom Field values.
				 */
				search_custom_fields?: boolean;
				/**
				 * Whether the search also matches task descriptions.
				 */
				search_description?: boolean;
				/**
				 * Whether the search matches task names.
				 */
				search_name?: boolean;
				/**
				 * Whether closed tasks are shown.
				 */
				show_closed?: boolean;
			};
			/**
			 * The columns shown in the view.
			 */
			columns?: {
				/**
				 * The columns of the view.
				 *
				 * Items: A column.
				 */
				fields?: Record<string, JSONValue>[];
			};
			/**
			 * The sidebar settings of the view.
			 */
			team_sidebar?: {
				/**
				 * The users shown in the sidebar.
				 *
				 * Items: A user shown in the sidebar.
				 */
				assignees?: Record<string, JSONValue>[];
				/**
				 * The user groups shown in the sidebar.
				 *
				 * Items: A user group shown in the sidebar.
				 */
				group_assignees?: Record<string, JSONValue>[];
				/**
				 * Whether assigned comments are shown.
				 */
				assigned_comments?: boolean;
				/**
				 * Whether unassigned tasks are shown.
				 */
				unassigned_tasks?: boolean;
			};
			/**
			 * The display settings of the view.
			 */
			settings?: {
				/**
				 * Whether the location of each task is shown.
				 */
				show_task_locations?: boolean;
				/**
				 * How subtasks are shown: `1` collapsed, `2` expanded, `3` as separate tasks.
				 */
				show_subtasks?: number;
				/**
				 * Whether the parent task name of subtasks is shown.
				 */
				show_subtask_parent_names?: boolean;
				/**
				 * Whether closed subtasks are shown.
				 */
				show_closed_subtasks?: boolean;
				/**
				 * Whether assignees are shown.
				 */
				show_assignees?: boolean;
				/**
				 * Whether images are shown.
				 */
				show_images?: boolean;
				/**
				 * Whether empty columns are collapsed, or `null`.
				 */
				collapse_empty_columns?: boolean;
				/**
				 * Whether only comments assigned to the user are shown.
				 */
				me_comments?: boolean;
				/**
				 * Whether only subtasks assigned to the user are shown.
				 */
				me_subtasks?: boolean;
				/**
				 * Whether only checklist items assigned to the user are shown.
				 */
				me_checklists?: boolean;
				/**
				 * Whether the time tracking timer is shown, or `null`.
				 */
				show_timer?: boolean;
				/**
				 * Whether statuses without tasks are shown.
				 */
				show_empty_statuses?: boolean;
				/**
				 * Whether long text wraps in the view.
				 */
				auto_wrap?: boolean;
				/**
				 * How time in status is displayed.
				 */
				time_in_status_view?: number;
				/**
				 * Whether the view description is pinned.
				 */
				is_description_pinned?: boolean;
				/**
				 * Whether the view ignores the location filter of its parent.
				 */
				override_parent_hierarchy_filter?: boolean;
				/**
				 * Whether fast load mode is turned on.
				 */
				fast_load_mode?: boolean;
				/**
				 * Whether task properties are shown.
				 */
				show_task_properties?: boolean;
				/**
				 * Which sprint card actions are shown.
				 */
				show_sprint_cards?: {
					/**
					 * Whether the add tasks action is shown.
					 */
					show_add_tasks?: boolean;
					/**
					 * Whether the add assignees action is shown.
					 */
					show_add_assignees?: boolean;
					/**
					 * Whether the add estimates action is shown.
					 */
					show_add_estimates?: boolean;
				};
				/**
				 * Whether tags are hidden next to task names.
				 */
				hide_tags_in_task_name?: boolean;
				/**
				 * Whether cell borders are hidden.
				 */
				hide_cell_borders?: boolean;
				/**
				 * Whether one header is shown for all groups.
				 */
				single_header?: boolean;
			};
			/**
			 * The date the view was created, in Unix time in milliseconds.
			 */
			date_created?: string;
			/**
			 * The ID of the user who created the view.
			 */
			creator?: number;
			/**
			 * The visibility of the view, for example `public` or `private`.
			 */
			visibility?: string;
			/**
			 * Whether the view is protected from changes.
			 */
			protected?: boolean;
			/**
			 * The note shown on a protected view, or `null`.
			 */
			protected_note?: string;
			/**
			 * The user who protected the view, or `null`.
			 */
			protected_by?: {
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
			 * The date the view was protected, in Unix time in milliseconds, or `null`.
			 */
			date_protected?: string;
			/**
			 * The position of the view.
			 */
			orderindex?: number;
			/**
			 * Whether the view is shared publicly, or `null`.
			 */
			public?: boolean;
		};
		/**
		 * The required `mind_map` view, with the same fields as an item of `views`, or `null`.
		 */
		mind_map?: {
			/**
			 * The ID of the view.
			 */
			id?: string;
			/**
			 * The name of the view.
			 */
			name?: string;
			/**
			 * The type of the view, for example `list`, `board`, `calendar`, `table`, `timeline`, `workload`, `activity`, `map`, `gantt`, `conversation`, or `doc`.
			 */
			type?: string;
			/**
			 * Where the view is in the ClickUp hierarchy.
			 */
			parent?: {
				/**
				 * The ID of the Workspace, Space, Folder, or List that contains the view.
				 */
				id?: string;
				/**
				 * The hierarchy level of the parent: `7` Workspace (Everything level), `4` Space, `5` Folder, `6` List.
				 */
				type?: number;
			};
			/**
			 * How tasks are grouped in the view.
			 */
			grouping?: {
				/**
				 * The field tasks are grouped by: `none`, `status`, `priority`, `assignee`, `tag`, or `dueDate`.
				 */
				field?: string;
				/**
				 * The group sort order: `1` or `-1`, or `null`.
				 */
				dir?: number;
				/**
				 * The groups that are collapsed.
				 *
				 * Items: A collapsed group.
				 */
				collapsed?: string[];
				/**
				 * Whether grouping is turned off.
				 */
				ignore?: boolean;
				/**
				 * Whether tasks are shown in a single group.
				 */
				single?: boolean;
				/**
				 * The date period tasks are grouped by, or `null`.
				 */
				period?: Record<string, JSONValue>;
			};
			/**
			 * How the view is divided into sections.
			 */
			divide?: {
				/**
				 * The field the view is divided by, or `null`.
				 */
				field?: string;
				/**
				 * The sort order of the sections, or `null`.
				 */
				dir?: number;
				/**
				 * Whether the view is divided by subcategory, or `null`.
				 */
				by_subcategory?: boolean;
				/**
				 * The sections that are collapsed.
				 *
				 * Items: A collapsed section.
				 */
				collapsed?: string[];
				/**
				 * The date period the view is divided by, or `null`.
				 */
				period?: Record<string, JSONValue>;
			};
			/**
			 * How tasks are sorted in the view.
			 */
			sorting?: {
				/**
				 * The fields tasks are sorted by.
				 *
				 * Items: A sort field.
				 */
				fields?: Record<string, JSONValue>[];
			};
			/**
			 * The task filters of the view.
			 */
			filters?: {
				/**
				 * How the filters are combined: `AND` or `OR`, or `null`.
				 */
				op?: string;
				/**
				 * The filter rules.
				 *
				 * Items: A filter rule.
				 */
				fields?: Record<string, JSONValue>[];
				/**
				 * The search text of the view, or `null`.
				 */
				search?: string;
				/**
				 * Whether the search also matches Custom Field values.
				 */
				search_custom_fields?: boolean;
				/**
				 * Whether the search also matches task descriptions.
				 */
				search_description?: boolean;
				/**
				 * Whether the search matches task names.
				 */
				search_name?: boolean;
				/**
				 * Whether closed tasks are shown.
				 */
				show_closed?: boolean;
			};
			/**
			 * The columns shown in the view.
			 */
			columns?: {
				/**
				 * The columns of the view.
				 *
				 * Items: A column.
				 */
				fields?: Record<string, JSONValue>[];
			};
			/**
			 * The sidebar settings of the view.
			 */
			team_sidebar?: {
				/**
				 * The users shown in the sidebar.
				 *
				 * Items: A user shown in the sidebar.
				 */
				assignees?: Record<string, JSONValue>[];
				/**
				 * The user groups shown in the sidebar.
				 *
				 * Items: A user group shown in the sidebar.
				 */
				group_assignees?: Record<string, JSONValue>[];
				/**
				 * Whether assigned comments are shown.
				 */
				assigned_comments?: boolean;
				/**
				 * Whether unassigned tasks are shown.
				 */
				unassigned_tasks?: boolean;
			};
			/**
			 * The display settings of the view.
			 */
			settings?: {
				/**
				 * Whether the location of each task is shown.
				 */
				show_task_locations?: boolean;
				/**
				 * How subtasks are shown: `1` collapsed, `2` expanded, `3` as separate tasks.
				 */
				show_subtasks?: number;
				/**
				 * Whether the parent task name of subtasks is shown.
				 */
				show_subtask_parent_names?: boolean;
				/**
				 * Whether closed subtasks are shown.
				 */
				show_closed_subtasks?: boolean;
				/**
				 * Whether assignees are shown.
				 */
				show_assignees?: boolean;
				/**
				 * Whether images are shown.
				 */
				show_images?: boolean;
				/**
				 * Whether empty columns are collapsed, or `null`.
				 */
				collapse_empty_columns?: boolean;
				/**
				 * Whether only comments assigned to the user are shown.
				 */
				me_comments?: boolean;
				/**
				 * Whether only subtasks assigned to the user are shown.
				 */
				me_subtasks?: boolean;
				/**
				 * Whether only checklist items assigned to the user are shown.
				 */
				me_checklists?: boolean;
				/**
				 * Whether the time tracking timer is shown, or `null`.
				 */
				show_timer?: boolean;
				/**
				 * Whether statuses without tasks are shown.
				 */
				show_empty_statuses?: boolean;
				/**
				 * Whether long text wraps in the view.
				 */
				auto_wrap?: boolean;
				/**
				 * How time in status is displayed.
				 */
				time_in_status_view?: number;
				/**
				 * Whether the view description is pinned.
				 */
				is_description_pinned?: boolean;
				/**
				 * Whether the view ignores the location filter of its parent.
				 */
				override_parent_hierarchy_filter?: boolean;
				/**
				 * Whether fast load mode is turned on.
				 */
				fast_load_mode?: boolean;
				/**
				 * Whether task properties are shown.
				 */
				show_task_properties?: boolean;
				/**
				 * Which sprint card actions are shown.
				 */
				show_sprint_cards?: {
					/**
					 * Whether the add tasks action is shown.
					 */
					show_add_tasks?: boolean;
					/**
					 * Whether the add assignees action is shown.
					 */
					show_add_assignees?: boolean;
					/**
					 * Whether the add estimates action is shown.
					 */
					show_add_estimates?: boolean;
				};
				/**
				 * Whether tags are hidden next to task names.
				 */
				hide_tags_in_task_name?: boolean;
				/**
				 * Whether cell borders are hidden.
				 */
				hide_cell_borders?: boolean;
				/**
				 * Whether one header is shown for all groups.
				 */
				single_header?: boolean;
			};
			/**
			 * The date the view was created, in Unix time in milliseconds.
			 */
			date_created?: string;
			/**
			 * The ID of the user who created the view.
			 */
			creator?: number;
			/**
			 * The visibility of the view, for example `public` or `private`.
			 */
			visibility?: string;
			/**
			 * Whether the view is protected from changes.
			 */
			protected?: boolean;
			/**
			 * The note shown on a protected view, or `null`.
			 */
			protected_note?: string;
			/**
			 * The user who protected the view, or `null`.
			 */
			protected_by?: {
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
			 * The date the view was protected, in Unix time in milliseconds, or `null`.
			 */
			date_protected?: string;
			/**
			 * The position of the view.
			 */
			orderindex?: number;
			/**
			 * Whether the view is shared publicly, or `null`.
			 */
			public?: boolean;
		};
		/**
		 * The required `table` view, with the same fields as an item of `views`, or `null`.
		 */
		table?: {
			/**
			 * The ID of the view.
			 */
			id?: string;
			/**
			 * The name of the view.
			 */
			name?: string;
			/**
			 * The type of the view, for example `list`, `board`, `calendar`, `table`, `timeline`, `workload`, `activity`, `map`, `gantt`, `conversation`, or `doc`.
			 */
			type?: string;
			/**
			 * Where the view is in the ClickUp hierarchy.
			 */
			parent?: {
				/**
				 * The ID of the Workspace, Space, Folder, or List that contains the view.
				 */
				id?: string;
				/**
				 * The hierarchy level of the parent: `7` Workspace (Everything level), `4` Space, `5` Folder, `6` List.
				 */
				type?: number;
			};
			/**
			 * How tasks are grouped in the view.
			 */
			grouping?: {
				/**
				 * The field tasks are grouped by: `none`, `status`, `priority`, `assignee`, `tag`, or `dueDate`.
				 */
				field?: string;
				/**
				 * The group sort order: `1` or `-1`, or `null`.
				 */
				dir?: number;
				/**
				 * The groups that are collapsed.
				 *
				 * Items: A collapsed group.
				 */
				collapsed?: string[];
				/**
				 * Whether grouping is turned off.
				 */
				ignore?: boolean;
				/**
				 * Whether tasks are shown in a single group.
				 */
				single?: boolean;
				/**
				 * The date period tasks are grouped by, or `null`.
				 */
				period?: Record<string, JSONValue>;
			};
			/**
			 * How the view is divided into sections.
			 */
			divide?: {
				/**
				 * The field the view is divided by, or `null`.
				 */
				field?: string;
				/**
				 * The sort order of the sections, or `null`.
				 */
				dir?: number;
				/**
				 * Whether the view is divided by subcategory, or `null`.
				 */
				by_subcategory?: boolean;
				/**
				 * The sections that are collapsed.
				 *
				 * Items: A collapsed section.
				 */
				collapsed?: string[];
				/**
				 * The date period the view is divided by, or `null`.
				 */
				period?: Record<string, JSONValue>;
			};
			/**
			 * How tasks are sorted in the view.
			 */
			sorting?: {
				/**
				 * The fields tasks are sorted by.
				 *
				 * Items: A sort field.
				 */
				fields?: Record<string, JSONValue>[];
			};
			/**
			 * The task filters of the view.
			 */
			filters?: {
				/**
				 * How the filters are combined: `AND` or `OR`, or `null`.
				 */
				op?: string;
				/**
				 * The filter rules.
				 *
				 * Items: A filter rule.
				 */
				fields?: Record<string, JSONValue>[];
				/**
				 * The search text of the view, or `null`.
				 */
				search?: string;
				/**
				 * Whether the search also matches Custom Field values.
				 */
				search_custom_fields?: boolean;
				/**
				 * Whether the search also matches task descriptions.
				 */
				search_description?: boolean;
				/**
				 * Whether the search matches task names.
				 */
				search_name?: boolean;
				/**
				 * Whether closed tasks are shown.
				 */
				show_closed?: boolean;
			};
			/**
			 * The columns shown in the view.
			 */
			columns?: {
				/**
				 * The columns of the view.
				 *
				 * Items: A column.
				 */
				fields?: Record<string, JSONValue>[];
			};
			/**
			 * The sidebar settings of the view.
			 */
			team_sidebar?: {
				/**
				 * The users shown in the sidebar.
				 *
				 * Items: A user shown in the sidebar.
				 */
				assignees?: Record<string, JSONValue>[];
				/**
				 * The user groups shown in the sidebar.
				 *
				 * Items: A user group shown in the sidebar.
				 */
				group_assignees?: Record<string, JSONValue>[];
				/**
				 * Whether assigned comments are shown.
				 */
				assigned_comments?: boolean;
				/**
				 * Whether unassigned tasks are shown.
				 */
				unassigned_tasks?: boolean;
			};
			/**
			 * The display settings of the view.
			 */
			settings?: {
				/**
				 * Whether the location of each task is shown.
				 */
				show_task_locations?: boolean;
				/**
				 * How subtasks are shown: `1` collapsed, `2` expanded, `3` as separate tasks.
				 */
				show_subtasks?: number;
				/**
				 * Whether the parent task name of subtasks is shown.
				 */
				show_subtask_parent_names?: boolean;
				/**
				 * Whether closed subtasks are shown.
				 */
				show_closed_subtasks?: boolean;
				/**
				 * Whether assignees are shown.
				 */
				show_assignees?: boolean;
				/**
				 * Whether images are shown.
				 */
				show_images?: boolean;
				/**
				 * Whether empty columns are collapsed, or `null`.
				 */
				collapse_empty_columns?: boolean;
				/**
				 * Whether only comments assigned to the user are shown.
				 */
				me_comments?: boolean;
				/**
				 * Whether only subtasks assigned to the user are shown.
				 */
				me_subtasks?: boolean;
				/**
				 * Whether only checklist items assigned to the user are shown.
				 */
				me_checklists?: boolean;
				/**
				 * Whether the time tracking timer is shown, or `null`.
				 */
				show_timer?: boolean;
				/**
				 * Whether statuses without tasks are shown.
				 */
				show_empty_statuses?: boolean;
				/**
				 * Whether long text wraps in the view.
				 */
				auto_wrap?: boolean;
				/**
				 * How time in status is displayed.
				 */
				time_in_status_view?: number;
				/**
				 * Whether the view description is pinned.
				 */
				is_description_pinned?: boolean;
				/**
				 * Whether the view ignores the location filter of its parent.
				 */
				override_parent_hierarchy_filter?: boolean;
				/**
				 * Whether fast load mode is turned on.
				 */
				fast_load_mode?: boolean;
				/**
				 * Whether task properties are shown.
				 */
				show_task_properties?: boolean;
				/**
				 * Which sprint card actions are shown.
				 */
				show_sprint_cards?: {
					/**
					 * Whether the add tasks action is shown.
					 */
					show_add_tasks?: boolean;
					/**
					 * Whether the add assignees action is shown.
					 */
					show_add_assignees?: boolean;
					/**
					 * Whether the add estimates action is shown.
					 */
					show_add_estimates?: boolean;
				};
				/**
				 * Whether tags are hidden next to task names.
				 */
				hide_tags_in_task_name?: boolean;
				/**
				 * Whether cell borders are hidden.
				 */
				hide_cell_borders?: boolean;
				/**
				 * Whether one header is shown for all groups.
				 */
				single_header?: boolean;
			};
			/**
			 * The date the view was created, in Unix time in milliseconds.
			 */
			date_created?: string;
			/**
			 * The ID of the user who created the view.
			 */
			creator?: number;
			/**
			 * The visibility of the view, for example `public` or `private`.
			 */
			visibility?: string;
			/**
			 * Whether the view is protected from changes.
			 */
			protected?: boolean;
			/**
			 * The note shown on a protected view, or `null`.
			 */
			protected_note?: string;
			/**
			 * The user who protected the view, or `null`.
			 */
			protected_by?: {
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
			 * The date the view was protected, in Unix time in milliseconds, or `null`.
			 */
			date_protected?: string;
			/**
			 * The position of the view.
			 */
			orderindex?: number;
			/**
			 * Whether the view is shared publicly, or `null`.
			 */
			public?: boolean;
		};
		/**
		 * The required `map` view, with the same fields as an item of `views`, or `null`.
		 */
		map?: {
			/**
			 * The ID of the view.
			 */
			id?: string;
			/**
			 * The name of the view.
			 */
			name?: string;
			/**
			 * The type of the view, for example `list`, `board`, `calendar`, `table`, `timeline`, `workload`, `activity`, `map`, `gantt`, `conversation`, or `doc`.
			 */
			type?: string;
			/**
			 * Where the view is in the ClickUp hierarchy.
			 */
			parent?: {
				/**
				 * The ID of the Workspace, Space, Folder, or List that contains the view.
				 */
				id?: string;
				/**
				 * The hierarchy level of the parent: `7` Workspace (Everything level), `4` Space, `5` Folder, `6` List.
				 */
				type?: number;
			};
			/**
			 * How tasks are grouped in the view.
			 */
			grouping?: {
				/**
				 * The field tasks are grouped by: `none`, `status`, `priority`, `assignee`, `tag`, or `dueDate`.
				 */
				field?: string;
				/**
				 * The group sort order: `1` or `-1`, or `null`.
				 */
				dir?: number;
				/**
				 * The groups that are collapsed.
				 *
				 * Items: A collapsed group.
				 */
				collapsed?: string[];
				/**
				 * Whether grouping is turned off.
				 */
				ignore?: boolean;
				/**
				 * Whether tasks are shown in a single group.
				 */
				single?: boolean;
				/**
				 * The date period tasks are grouped by, or `null`.
				 */
				period?: Record<string, JSONValue>;
			};
			/**
			 * How the view is divided into sections.
			 */
			divide?: {
				/**
				 * The field the view is divided by, or `null`.
				 */
				field?: string;
				/**
				 * The sort order of the sections, or `null`.
				 */
				dir?: number;
				/**
				 * Whether the view is divided by subcategory, or `null`.
				 */
				by_subcategory?: boolean;
				/**
				 * The sections that are collapsed.
				 *
				 * Items: A collapsed section.
				 */
				collapsed?: string[];
				/**
				 * The date period the view is divided by, or `null`.
				 */
				period?: Record<string, JSONValue>;
			};
			/**
			 * How tasks are sorted in the view.
			 */
			sorting?: {
				/**
				 * The fields tasks are sorted by.
				 *
				 * Items: A sort field.
				 */
				fields?: Record<string, JSONValue>[];
			};
			/**
			 * The task filters of the view.
			 */
			filters?: {
				/**
				 * How the filters are combined: `AND` or `OR`, or `null`.
				 */
				op?: string;
				/**
				 * The filter rules.
				 *
				 * Items: A filter rule.
				 */
				fields?: Record<string, JSONValue>[];
				/**
				 * The search text of the view, or `null`.
				 */
				search?: string;
				/**
				 * Whether the search also matches Custom Field values.
				 */
				search_custom_fields?: boolean;
				/**
				 * Whether the search also matches task descriptions.
				 */
				search_description?: boolean;
				/**
				 * Whether the search matches task names.
				 */
				search_name?: boolean;
				/**
				 * Whether closed tasks are shown.
				 */
				show_closed?: boolean;
			};
			/**
			 * The columns shown in the view.
			 */
			columns?: {
				/**
				 * The columns of the view.
				 *
				 * Items: A column.
				 */
				fields?: Record<string, JSONValue>[];
			};
			/**
			 * The sidebar settings of the view.
			 */
			team_sidebar?: {
				/**
				 * The users shown in the sidebar.
				 *
				 * Items: A user shown in the sidebar.
				 */
				assignees?: Record<string, JSONValue>[];
				/**
				 * The user groups shown in the sidebar.
				 *
				 * Items: A user group shown in the sidebar.
				 */
				group_assignees?: Record<string, JSONValue>[];
				/**
				 * Whether assigned comments are shown.
				 */
				assigned_comments?: boolean;
				/**
				 * Whether unassigned tasks are shown.
				 */
				unassigned_tasks?: boolean;
			};
			/**
			 * The display settings of the view.
			 */
			settings?: {
				/**
				 * Whether the location of each task is shown.
				 */
				show_task_locations?: boolean;
				/**
				 * How subtasks are shown: `1` collapsed, `2` expanded, `3` as separate tasks.
				 */
				show_subtasks?: number;
				/**
				 * Whether the parent task name of subtasks is shown.
				 */
				show_subtask_parent_names?: boolean;
				/**
				 * Whether closed subtasks are shown.
				 */
				show_closed_subtasks?: boolean;
				/**
				 * Whether assignees are shown.
				 */
				show_assignees?: boolean;
				/**
				 * Whether images are shown.
				 */
				show_images?: boolean;
				/**
				 * Whether empty columns are collapsed, or `null`.
				 */
				collapse_empty_columns?: boolean;
				/**
				 * Whether only comments assigned to the user are shown.
				 */
				me_comments?: boolean;
				/**
				 * Whether only subtasks assigned to the user are shown.
				 */
				me_subtasks?: boolean;
				/**
				 * Whether only checklist items assigned to the user are shown.
				 */
				me_checklists?: boolean;
				/**
				 * Whether the time tracking timer is shown, or `null`.
				 */
				show_timer?: boolean;
				/**
				 * Whether statuses without tasks are shown.
				 */
				show_empty_statuses?: boolean;
				/**
				 * Whether long text wraps in the view.
				 */
				auto_wrap?: boolean;
				/**
				 * How time in status is displayed.
				 */
				time_in_status_view?: number;
				/**
				 * Whether the view description is pinned.
				 */
				is_description_pinned?: boolean;
				/**
				 * Whether the view ignores the location filter of its parent.
				 */
				override_parent_hierarchy_filter?: boolean;
				/**
				 * Whether fast load mode is turned on.
				 */
				fast_load_mode?: boolean;
				/**
				 * Whether task properties are shown.
				 */
				show_task_properties?: boolean;
				/**
				 * Which sprint card actions are shown.
				 */
				show_sprint_cards?: {
					/**
					 * Whether the add tasks action is shown.
					 */
					show_add_tasks?: boolean;
					/**
					 * Whether the add assignees action is shown.
					 */
					show_add_assignees?: boolean;
					/**
					 * Whether the add estimates action is shown.
					 */
					show_add_estimates?: boolean;
				};
				/**
				 * Whether tags are hidden next to task names.
				 */
				hide_tags_in_task_name?: boolean;
				/**
				 * Whether cell borders are hidden.
				 */
				hide_cell_borders?: boolean;
				/**
				 * Whether one header is shown for all groups.
				 */
				single_header?: boolean;
			};
			/**
			 * The date the view was created, in Unix time in milliseconds.
			 */
			date_created?: string;
			/**
			 * The ID of the user who created the view.
			 */
			creator?: number;
			/**
			 * The visibility of the view, for example `public` or `private`.
			 */
			visibility?: string;
			/**
			 * Whether the view is protected from changes.
			 */
			protected?: boolean;
			/**
			 * The note shown on a protected view, or `null`.
			 */
			protected_note?: string;
			/**
			 * The user who protected the view, or `null`.
			 */
			protected_by?: {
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
			 * The date the view was protected, in Unix time in milliseconds, or `null`.
			 */
			date_protected?: string;
			/**
			 * The position of the view.
			 */
			orderindex?: number;
			/**
			 * Whether the view is shared publicly, or `null`.
			 */
			public?: boolean;
		};
		/**
		 * The required `dashboard` view, with the same fields as an item of `views`, or `null`.
		 */
		dashboard?: {
			/**
			 * The ID of the view.
			 */
			id?: string;
			/**
			 * The name of the view.
			 */
			name?: string;
			/**
			 * The type of the view, for example `list`, `board`, `calendar`, `table`, `timeline`, `workload`, `activity`, `map`, `gantt`, `conversation`, or `doc`.
			 */
			type?: string;
			/**
			 * Where the view is in the ClickUp hierarchy.
			 */
			parent?: {
				/**
				 * The ID of the Workspace, Space, Folder, or List that contains the view.
				 */
				id?: string;
				/**
				 * The hierarchy level of the parent: `7` Workspace (Everything level), `4` Space, `5` Folder, `6` List.
				 */
				type?: number;
			};
			/**
			 * How tasks are grouped in the view.
			 */
			grouping?: {
				/**
				 * The field tasks are grouped by: `none`, `status`, `priority`, `assignee`, `tag`, or `dueDate`.
				 */
				field?: string;
				/**
				 * The group sort order: `1` or `-1`, or `null`.
				 */
				dir?: number;
				/**
				 * The groups that are collapsed.
				 *
				 * Items: A collapsed group.
				 */
				collapsed?: string[];
				/**
				 * Whether grouping is turned off.
				 */
				ignore?: boolean;
				/**
				 * Whether tasks are shown in a single group.
				 */
				single?: boolean;
				/**
				 * The date period tasks are grouped by, or `null`.
				 */
				period?: Record<string, JSONValue>;
			};
			/**
			 * How the view is divided into sections.
			 */
			divide?: {
				/**
				 * The field the view is divided by, or `null`.
				 */
				field?: string;
				/**
				 * The sort order of the sections, or `null`.
				 */
				dir?: number;
				/**
				 * Whether the view is divided by subcategory, or `null`.
				 */
				by_subcategory?: boolean;
				/**
				 * The sections that are collapsed.
				 *
				 * Items: A collapsed section.
				 */
				collapsed?: string[];
				/**
				 * The date period the view is divided by, or `null`.
				 */
				period?: Record<string, JSONValue>;
			};
			/**
			 * How tasks are sorted in the view.
			 */
			sorting?: {
				/**
				 * The fields tasks are sorted by.
				 *
				 * Items: A sort field.
				 */
				fields?: Record<string, JSONValue>[];
			};
			/**
			 * The task filters of the view.
			 */
			filters?: {
				/**
				 * How the filters are combined: `AND` or `OR`, or `null`.
				 */
				op?: string;
				/**
				 * The filter rules.
				 *
				 * Items: A filter rule.
				 */
				fields?: Record<string, JSONValue>[];
				/**
				 * The search text of the view, or `null`.
				 */
				search?: string;
				/**
				 * Whether the search also matches Custom Field values.
				 */
				search_custom_fields?: boolean;
				/**
				 * Whether the search also matches task descriptions.
				 */
				search_description?: boolean;
				/**
				 * Whether the search matches task names.
				 */
				search_name?: boolean;
				/**
				 * Whether closed tasks are shown.
				 */
				show_closed?: boolean;
			};
			/**
			 * The columns shown in the view.
			 */
			columns?: {
				/**
				 * The columns of the view.
				 *
				 * Items: A column.
				 */
				fields?: Record<string, JSONValue>[];
			};
			/**
			 * The sidebar settings of the view.
			 */
			team_sidebar?: {
				/**
				 * The users shown in the sidebar.
				 *
				 * Items: A user shown in the sidebar.
				 */
				assignees?: Record<string, JSONValue>[];
				/**
				 * The user groups shown in the sidebar.
				 *
				 * Items: A user group shown in the sidebar.
				 */
				group_assignees?: Record<string, JSONValue>[];
				/**
				 * Whether assigned comments are shown.
				 */
				assigned_comments?: boolean;
				/**
				 * Whether unassigned tasks are shown.
				 */
				unassigned_tasks?: boolean;
			};
			/**
			 * The display settings of the view.
			 */
			settings?: {
				/**
				 * Whether the location of each task is shown.
				 */
				show_task_locations?: boolean;
				/**
				 * How subtasks are shown: `1` collapsed, `2` expanded, `3` as separate tasks.
				 */
				show_subtasks?: number;
				/**
				 * Whether the parent task name of subtasks is shown.
				 */
				show_subtask_parent_names?: boolean;
				/**
				 * Whether closed subtasks are shown.
				 */
				show_closed_subtasks?: boolean;
				/**
				 * Whether assignees are shown.
				 */
				show_assignees?: boolean;
				/**
				 * Whether images are shown.
				 */
				show_images?: boolean;
				/**
				 * Whether empty columns are collapsed, or `null`.
				 */
				collapse_empty_columns?: boolean;
				/**
				 * Whether only comments assigned to the user are shown.
				 */
				me_comments?: boolean;
				/**
				 * Whether only subtasks assigned to the user are shown.
				 */
				me_subtasks?: boolean;
				/**
				 * Whether only checklist items assigned to the user are shown.
				 */
				me_checklists?: boolean;
				/**
				 * Whether the time tracking timer is shown, or `null`.
				 */
				show_timer?: boolean;
				/**
				 * Whether statuses without tasks are shown.
				 */
				show_empty_statuses?: boolean;
				/**
				 * Whether long text wraps in the view.
				 */
				auto_wrap?: boolean;
				/**
				 * How time in status is displayed.
				 */
				time_in_status_view?: number;
				/**
				 * Whether the view description is pinned.
				 */
				is_description_pinned?: boolean;
				/**
				 * Whether the view ignores the location filter of its parent.
				 */
				override_parent_hierarchy_filter?: boolean;
				/**
				 * Whether fast load mode is turned on.
				 */
				fast_load_mode?: boolean;
				/**
				 * Whether task properties are shown.
				 */
				show_task_properties?: boolean;
				/**
				 * Which sprint card actions are shown.
				 */
				show_sprint_cards?: {
					/**
					 * Whether the add tasks action is shown.
					 */
					show_add_tasks?: boolean;
					/**
					 * Whether the add assignees action is shown.
					 */
					show_add_assignees?: boolean;
					/**
					 * Whether the add estimates action is shown.
					 */
					show_add_estimates?: boolean;
				};
				/**
				 * Whether tags are hidden next to task names.
				 */
				hide_tags_in_task_name?: boolean;
				/**
				 * Whether cell borders are hidden.
				 */
				hide_cell_borders?: boolean;
				/**
				 * Whether one header is shown for all groups.
				 */
				single_header?: boolean;
			};
			/**
			 * The date the view was created, in Unix time in milliseconds.
			 */
			date_created?: string;
			/**
			 * The ID of the user who created the view.
			 */
			creator?: number;
			/**
			 * The visibility of the view, for example `public` or `private`.
			 */
			visibility?: string;
			/**
			 * Whether the view is protected from changes.
			 */
			protected?: boolean;
			/**
			 * The note shown on a protected view, or `null`.
			 */
			protected_note?: string;
			/**
			 * The user who protected the view, or `null`.
			 */
			protected_by?: {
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
			 * The date the view was protected, in Unix time in milliseconds, or `null`.
			 */
			date_protected?: string;
			/**
			 * The position of the view.
			 */
			orderindex?: number;
			/**
			 * Whether the view is shared publicly, or `null`.
			 */
			public?: boolean;
		};
	};
	/**
	 * The default view of the location, or `null` when none is set.
	 */
	default_view?: Record<string, JSONValue>;
};

/**
 * List workspace views
 * Returns the views at the Everything level of a workspace.
 */
export async function listTeamViews(
	this: EndpointFunctionThis,
	payload: {
		input: ListTeamViewsInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<ListTeamViewsOutput>> {
	const response = await this.endpointCaller<ListTeamViewsOutput>(
		{
			appName: 'clickup',
			appVersion: 2,
			endpointName: 'listTeamViews',
		},
		payload,
	);
	return response;
}
