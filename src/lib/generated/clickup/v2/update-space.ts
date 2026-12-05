// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type UpdateSpaceInput = {
	/**
	 * The ID of the Space.
	 */
	space_id: string;
	/**
	 * The new name of the Space.
	 */
	name?: string;
	/**
	 * The color of the Space as a hex code, for example `#7c4dff`. When omitted, ClickUp clears the color.
	 */
	color?: string;
	/**
	 * Set to `true` to make the Space private.
	 */
	private?: boolean;
	/**
	 * Set to `true` to let Workspace admins manage the private Space. Enterprise plan only.
	 */
	admin_can_manage?: boolean;
	/**
	 * Set to `true` to allow more than one assignee on tasks in the Space. When omitted, ClickUp sets it to `false`.
	 */
	multiple_assignees?: boolean;
	/**
	 * The ClickApps of the Space. Each ClickApp is an object with an `enabled` flag.
	 */
	features?: {
		/**
		 * The Due Dates ClickApp.
		 */
		due_dates?: {
			/**
			 * Set to `true` to enable due dates.
			 */
			enabled?: boolean;
			/**
			 * Set to `true` to enable start dates.
			 */
			start_date?: boolean;
			/**
			 * Set to `true` to remap due dates of dependent tasks.
			 */
			remap_due_dates?: boolean;
			/**
			 * Set to `true` to remap due dates of closed tasks.
			 */
			remap_closed_due_date?: boolean;
		};
		/**
		 * The time tracking ClickApp.
		 */
		time_tracking?: {
			/**
			 * Set to `true` to enable time tracking.
			 */
			enabled?: boolean;
		};
		/**
		 * The tags ClickApp.
		 */
		tags?: {
			/**
			 * Set to `true` to enable tags.
			 */
			enabled?: boolean;
		};
		/**
		 * The time estimates ClickApp.
		 */
		time_estimates?: {
			/**
			 * Set to `true` to enable time estimates.
			 */
			enabled?: boolean;
		};
		/**
		 * The checklists ClickApp.
		 */
		checklists?: {
			/**
			 * Set to `true` to enable checklists.
			 */
			enabled?: boolean;
		};
		/**
		 * The Custom Fields ClickApp.
		 */
		custom_fields?: {
			/**
			 * Set to `true` to enable Custom Fields.
			 */
			enabled?: boolean;
		};
		/**
		 * The remapping of dependencies ClickApp.
		 */
		remap_dependencies?: {
			/**
			 * Set to `true` to enable remapping of dependencies.
			 */
			enabled?: boolean;
		};
		/**
		 * The dependency warnings ClickApp.
		 */
		dependency_warning?: {
			/**
			 * Set to `true` to enable dependency warnings.
			 */
			enabled?: boolean;
		};
		/**
		 * The portfolios ClickApp.
		 */
		portfolios?: {
			/**
			 * Set to `true` to enable portfolios.
			 */
			enabled?: boolean;
		};
	};
};

export type UpdateSpaceOutput = {
	/**
	 * The ID of the Space.
	 */
	id?: string;
	/**
	 * The name of the Space.
	 */
	name?: string;
	/**
	 * The color of the Space as a hex code, or `null`.
	 */
	color?: string;
	/**
	 * Whether the Space is private.
	 */
	private?: boolean;
	/**
	 * The URL of the Space avatar, or `null`.
	 */
	avatar?: string;
	/**
	 * Whether Workspace admins can manage the private Space, or `null`.
	 */
	admin_can_manage?: boolean;
	/**
	 * Whether the Space is archived.
	 */
	archived?: boolean;
	/**
	 * The members of a private Space.
	 *
	 * Items: A member of the Space.
	 */
	members?: {
		/**
		 * The member.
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
	}[];
	/**
	 * The task statuses of the Space.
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
		 * The type of the status, for example `open`, `custom`, or `closed`.
		 */
		type?: string;
		/**
		 * The position of the status.
		 */
		orderindex?: number;
		/**
		 * The color of the status as a hex code.
		 */
		color?: string;
	}[];
	/**
	 * Whether tasks in the Space can have more than one assignee.
	 */
	multiple_assignees?: boolean;
	/**
	 * The ClickApps of the Space.
	 */
	features?: {
		/**
		 * The Due Dates ClickApp.
		 */
		due_dates?: {
			/**
			 * Whether due dates are enabled.
			 */
			enabled?: boolean;
			/**
			 * Whether start dates are enabled.
			 */
			start_date?: boolean;
			/**
			 * Whether due dates of dependent tasks are remapped.
			 */
			remap_due_dates?: boolean;
			/**
			 * Whether due dates of closed tasks are remapped.
			 */
			remap_closed_due_date?: boolean;
		};
		/**
		 * The Sprints ClickApp.
		 */
		sprints?: {
			/**
			 * Whether the ClickApp is enabled.
			 */
			enabled?: boolean;
		};
		/**
		 * The Sprint points ClickApp.
		 */
		points?: {
			/**
			 * Whether the ClickApp is enabled.
			 */
			enabled?: boolean;
		};
		/**
		 * The Custom task types ClickApp.
		 */
		custom_items?: {
			/**
			 * Whether the ClickApp is enabled.
			 */
			enabled?: boolean;
		};
		/**
		 * The Time Tracking ClickApp.
		 */
		time_tracking?: {
			/**
			 * Whether time tracking is enabled.
			 */
			enabled?: boolean;
			/**
			 * Whether the Harvest integration is enabled.
			 */
			harvest?: boolean;
			/**
			 * Whether tracked time of subtasks is rolled up to the parent task.
			 */
			rollup?: boolean;
			/**
			 * The default billable setting for new time entries.
			 */
			default_to_billable?: number;
		};
		/**
		 * The Priorities ClickApp.
		 */
		priorities?: {
			/**
			 * Whether priorities are enabled.
			 */
			enabled?: boolean;
			/**
			 * The available task priorities.
			 *
			 * Items: A task priority.
			 */
			priorities?: {
				/**
				 * The ID of the priority.
				 */
				id?: string;
				/**
				 * The name of the priority, for example `urgent`.
				 */
				priority?: string;
				/**
				 * The color of the priority as a hex code.
				 */
				color?: string;
				/**
				 * The position of the priority, returned as a string.
				 */
				orderindex?: string;
			}[];
		};
		/**
		 * The Tags ClickApp.
		 */
		tags?: {
			/**
			 * Whether the ClickApp is enabled.
			 */
			enabled?: boolean;
		};
		/**
		 * The WIP limits ClickApp.
		 */
		wip_limits?: {
			/**
			 * Whether the ClickApp is enabled.
			 */
			enabled?: boolean;
		};
		/**
		 * The Time Estimates ClickApp.
		 */
		time_estimates?: {
			/**
			 * Whether time estimates are enabled.
			 */
			enabled?: boolean;
			/**
			 * Whether time estimates of subtasks are rolled up to the parent task.
			 */
			rollup?: boolean;
			/**
			 * Whether time estimates are set per assignee.
			 */
			per_assignee?: boolean;
		};
		/**
		 * The Checklists ClickApp.
		 */
		checklists?: {
			/**
			 * Whether the ClickApp is enabled.
			 */
			enabled?: boolean;
		};
		/**
		 * The setting that warns about unresolved items when a task is closed.
		 */
		check_unresolved?: {
			/**
			 * Whether the check is enabled.
			 */
			enabled?: boolean;
			/**
			 * Whether unresolved subtasks are checked, or `null`.
			 */
			subtasks?: boolean;
			/**
			 * Whether unresolved checklists are checked, or `null`.
			 */
			checklists?: boolean;
			/**
			 * Whether unresolved comments are checked, or `null`.
			 */
			comments?: boolean;
		};
		/**
		 * The Zoom ClickApp.
		 */
		zoom?: {
			/**
			 * Whether the ClickApp is enabled.
			 */
			enabled?: boolean;
		};
		/**
		 * The Milestones ClickApp.
		 */
		milestones?: {
			/**
			 * Whether the ClickApp is enabled.
			 */
			enabled?: boolean;
		};
		/**
		 * The Custom fields ClickApp.
		 */
		custom_fields?: {
			/**
			 * Whether the ClickApp is enabled.
			 */
			enabled?: boolean;
		};
		/**
		 * The Remap dependencies ClickApp.
		 */
		remap_dependencies?: {
			/**
			 * Whether the ClickApp is enabled.
			 */
			enabled?: boolean;
		};
		/**
		 * The Dependency warning ClickApp.
		 */
		dependency_warning?: {
			/**
			 * Whether the ClickApp is enabled.
			 */
			enabled?: boolean;
		};
		/**
		 * The Status pies ClickApp.
		 */
		status_pies?: {
			/**
			 * Whether the ClickApp is enabled.
			 */
			enabled?: boolean;
		};
		/**
		 * The Multiple assignees ClickApp.
		 */
		multiple_assignees?: {
			/**
			 * Whether the ClickApp is enabled.
			 */
			enabled?: boolean;
		};
		/**
		 * The Portfolios ClickApp.
		 */
		portfolios?: {
			/**
			 * Whether the ClickApp is enabled.
			 */
			enabled?: boolean;
		};
		/**
		 * The Emails ClickApp.
		 */
		emails?: {
			/**
			 * Whether the ClickApp is enabled.
			 */
			enabled?: boolean;
		};
		/**
		 * Whether the scheduler is enabled.
		 */
		scheduler_enabled?: boolean;
		/**
		 * Whether dependency types are enabled.
		 */
		dependency_type_enabled?: boolean;
		/**
		 * The settings for remapping dependent task dates.
		 */
		remap_dependency_settings?: {
			/**
			 * Whether remapping is enabled.
			 */
			enabled?: boolean;
			/**
			 * How strictly dependencies are enforced.
			 */
			enforcement_mode?: number;
			/**
			 * Whether closed dependent tasks are rescheduled.
			 */
			reschedule_closed_dependencies?: boolean;
		};
		/**
		 * The Reschedule closed dependencies ClickApp.
		 */
		reschedule_closed_dependencies?: {
			/**
			 * Whether the ClickApp is enabled.
			 */
			enabled?: boolean;
		};
	};
};

/**
 * Update a space
 * Renames a space, sets its color and privacy, or changes its ClickApps.
 */
export async function updateSpace(
	this: EndpointFunctionThis,
	payload: {
		input: UpdateSpaceInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<UpdateSpaceOutput>> {
	const response = await this.endpointCaller<UpdateSpaceOutput>(
		{
			appName: 'clickup',
			appVersion: 2,
			endpointName: 'updateSpace',
		},
		payload,
	);
	return response;
}
