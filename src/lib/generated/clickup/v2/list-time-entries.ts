// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult, JSONValue } from '../../../shared.ts';

export type ListTimeEntriesInput = {
	/**
	 * The ID of the Workspace.
	 */
	team_id: string;
	/**
	 * The start of the date range, in Unix time in milliseconds.
	 */
	start_date?: number;
	/**
	 * The end of the date range, in Unix time in milliseconds.
	 */
	end_date?: number;
	/**
	 * Return the time entries of these users. Only Workspace owners and admins can filter by other users. Without it, only the time entries of the authenticated user are returned.
	 *
	 * Items: The ID of a user.
	 */
	assignee?: number[];
	/**
	 * Return only time entries of tasks in this Space. Send only one of `space_id`, `folder_id`, `list_id`, or `task_id`.
	 */
	space_id?: string;
	/**
	 * Return only time entries of tasks in this folder. Send only one of `space_id`, `folder_id`, `list_id`, or `task_id`.
	 */
	folder_id?: string;
	/**
	 * Return only time entries of tasks in this list. Send only one of `space_id`, `folder_id`, `list_id`, or `task_id`.
	 */
	list_id?: string;
	/**
	 * Return only time entries of this task. Send only one of `space_id`, `folder_id`, `list_id`, or `task_id`.
	 */
	task_id?: string;
	/**
	 * Set to `true` to reference the task in `task_id` by its custom task ID.
	 */
	custom_task_ids?: boolean;
	/**
	 * Set to `true` to return only billable time entries, or `false` to return only non-billable time entries.
	 */
	is_billable?: boolean;
	/**
	 * Set to `true` to include `task_tags` for each time entry associated with tasks.
	 */
	include_task_tags?: boolean;
	/**
	 * Set to `true` to include the names of the list, folder, and Space in `task_location`.
	 */
	include_location_names?: boolean;
	/**
	 * Set to `true` to include the approval history (status changes, notes, approvers) of each time entry.
	 */
	include_approval_history?: boolean;
	/**
	 * Set to `true` to include the approval details (approver ID, approval time, approvers, approval status) of each time entry.
	 */
	include_approval_details?: boolean;
};

export type ListTimeEntriesOutput = {
	/**
	 * The time entries.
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
		 * The start of the time entry in Unix time in milliseconds, returned as a numeric string.
		 */
		start?: string;
		/**
		 * The end of the time entry in Unix time in milliseconds, returned as a numeric string.
		 */
		end?: string;
		/**
		 * The duration of the time entry in milliseconds. A negative value means the timer is running, returned as a numeric string.
		 */
		duration?: string;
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
 * List time entries
 * Returns the time entries of a workspace within a date range.
 */
export async function listTimeEntries(
	this: EndpointFunctionThis,
	payload: {
		input: ListTimeEntriesInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<ListTimeEntriesOutput>> {
	const response = await this.endpointCaller<ListTimeEntriesOutput>(
		{
			appName: 'clickup',
			appVersion: 2,
			endpointName: 'listTimeEntries',
		},
		payload,
	);
	return response;
}
