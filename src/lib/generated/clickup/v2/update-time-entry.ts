// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult, JSONValue } from '../../../shared.ts';

export type UpdateTimeEntryInput = {
	/**
	 * The ID of the Workspace.
	 */
	team_id: string;
	/**
	 * The ID of the time entry. Get it from the listTimeEntries endpoint.
	 */
	timer_id: string;
	/**
	 * Set to `true` to reference the task in `tid` by its custom task ID. `team_id` is then also sent as the Workspace of the custom task ID.
	 */
	custom_task_ids?: boolean;
	/**
	 * The description of the time entry.
	 */
	description?: string;
	/**
	 * The time tracking tags of the time entry. Unlimited tags are available on the Business Plus and Enterprise plans.
	 *
	 * Items: A time tracking tag.
	 */
	tags?: {
		/**
		 * The name of the tag. Required for each tag.
		 */
		name?: string;
		/**
		 * The text color of the tag as a hex code, for example `#ffffff`.
		 */
		tag_fg?: string;
		/**
		 * The background color of the tag as a hex code, for example `#7c4dff`.
		 */
		tag_bg?: string;
	}[];
	/**
	 * What to do with `tags`. One tag action per request.
	 */
	tag_action?: '' | 'replace' | 'add' | 'remove';
	/**
	 * The new start, in Unix time in milliseconds. Send it together with `end`.
	 */
	start?: number;
	/**
	 * The new end, in Unix time in milliseconds. Send it together with `start`.
	 */
	end?: number;
	/**
	 * The new duration in milliseconds.
	 */
	duration?: number;
	/**
	 * The ID of the task to associate the time entry with. Unlimited time entries without a task are available on the Business Plus and Enterprise plans.
	 */
	tid?: string;
	/**
	 * Set to `true` to mark the time entry as billable.
	 */
	billable?: boolean;
};

export type UpdateTimeEntryOutput = {
	/**
	 * The updated time entry, as a one-item array.
	 *
	 * Items: A time entry.
	 */
	data?: {
		/**
		 * The ID of the time entry.
		 */
		id?: string;
		/**
		 * The task the time entry is associated with, or `null`.
		 */
		task?: {
			/**
			 * The ID of the task.
			 */
			id?: string;
			/**
			 * The custom task ID, or `null`.
			 */
			custom_id?: string;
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
				 * The position of the status.
				 */
				orderindex?: number;
				/**
				 * The type of the status, for example `open`, `custom`, or `closed`.
				 */
				type?: string;
			};
			/**
			 * The custom task type, or `null`.
			 */
			custom_type?: Record<string, JSONValue>;
		};
		/**
		 * The ID of the Workspace.
		 */
		wid?: string;
		/**
		 * The user the time entry belongs to.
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
			/**
			 * The time zone of the user.
			 */
			timezone?: string;
		};
		/**
		 * Whether the time entry is billable.
		 */
		billable?: boolean;
		/**
		 * The start of the time entry in Unix time in milliseconds. Returned as a number when sent in the request, otherwise as a numeric string.
		 */
		start?: Record<string, JSONValue>;
		/**
		 * The end of the time entry in Unix time in milliseconds. Returned as a number when sent in the request, otherwise as a numeric string.
		 */
		end?: Record<string, JSONValue>;
		/**
		 * The duration of the time entry in milliseconds. Returned as a number when duration is sent in the request, otherwise as a numeric string. A negative value means the timer is running.
		 */
		duration?: Record<string, JSONValue>;
		/**
		 * The description of the time entry.
		 */
		description?: string;
		/**
		 * The time tracking tags of the time entry.
		 *
		 * Items: A time tracking tag.
		 */
		tags?: {
			/**
			 * The name of the tag.
			 */
			name?: string;
			/**
			 * The text color of the tag as a hex code.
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
		 * Where the time entry was created, for example `clickup`.
		 */
		source?: string;
		/**
		 * The date the time entry was last changed, in Unix time in milliseconds, returned as a numeric string.
		 */
		at?: string;
		/**
		 * Whether the time entry is locked, for example by an approved timesheet.
		 */
		is_locked?: boolean;
		/**
		 * The ID of the associated approval, or `null`.
		 */
		approval_id?: string;
		/**
		 * The approval of the time entry. Returned with `include_approval_details` or `include_approval_history`.
		 */
		approval?: {
			/**
			 * The ID of the approval.
			 */
			id?: string;
			/**
			 * The ID of the Workspace of the approval.
			 */
			workspace_id?: number;
			/**
			 * The status of the approval, for example `approved` or `pending`.
			 */
			status?: string;
			/**
			 * The week the approval covers.
			 */
			data?: {
				/**
				 * The start of the week, in Unix time in milliseconds.
				 */
				start_of_week?: number;
				/**
				 * The end of the week, in Unix time in milliseconds.
				 */
				end_of_week?: number;
			};
			/**
			 * The user the approval is for.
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
			/**
			 * The users who can approve.
			 *
			 * Items: A user who can approve.
			 */
			approvers?: {
				/**
				 * The ID of the approver.
				 */
				id?: number;
			}[];
			/**
			 * The ID of the user who approved.
			 */
			approver_id?: number;
			/**
			 * The date of the approval, in Unix time in milliseconds.
			 */
			approved_at?: number;
			/**
			 * The changes of the approval.
			 *
			 * Items: A change of the approval.
			 */
			history?: {
				/**
				 * The ID of the change.
				 */
				id?: string;
				/**
				 * The changed field.
				 */
				field?: string;
				/**
				 * The previous value.
				 */
				before?: string;
				/**
				 * The new value.
				 */
				after?: string;
				/**
				 * The date of the change, in Unix time in milliseconds.
				 */
				created_at?: number;
				/**
				 * The user who made the change.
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
		};
		/**
		 * The list, folder, and Space of the task. The names are returned with `include_location_names`.
		 */
		task_location?: {
			/**
			 * The ID of the list.
			 */
			list_id?: string;
			/**
			 * The ID of the folder.
			 */
			folder_id?: string;
			/**
			 * The ID of the Space.
			 */
			space_id?: string;
			/**
			 * The name of the list.
			 */
			list_name?: string;
			/**
			 * The name of the folder.
			 */
			folder_name?: string;
			/**
			 * The name of the Space.
			 */
			space_name?: string;
		};
		/**
		 * The tags of the task. Returned with `include_task_tags`.
		 *
		 * Items: A task tag.
		 */
		task_tags?: {
			/**
			 * The name of the tag.
			 */
			name?: string;
			/**
			 * The text color of the tag as a hex code.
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
		 * The URL of the task.
		 */
		task_url?: string;
	}[];
};

/**
 * Update a time entry
 * Updates the details of a time entry.
 */
export async function updateTimeEntry(
	this: EndpointFunctionThis,
	payload: {
		input: UpdateTimeEntryInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<UpdateTimeEntryOutput>> {
	const response = await this.endpointCaller<UpdateTimeEntryOutput>(
		{
			appName: 'clickup',
			appVersion: 2,
			endpointName: 'updateTimeEntry',
		},
		payload,
	);
	return response;
}
