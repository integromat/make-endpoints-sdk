// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult, JSONValue } from '../../../shared.ts';

export type EditGoalInput = {
	/**
	 * The ID of the Goal (a UUID).
	 */
	goal_id: string;
	/**
	 * The new name of the Goal.
	 */
	name?: string;
	/**
	 * The new due date of the Goal. Unix time in milliseconds.
	 */
	due_date?: number;
	/**
	 * The new description of the Goal. Replaces the current description.
	 */
	description?: string;
	/**
	 * The IDs of the users to add as owners.
	 *
	 * Items: The ID of a ClickUp user.
	 */
	add_owners?: number[];
	/**
	 * The IDs of the users to remove from the owners.
	 *
	 * Items: The ID of a ClickUp user.
	 */
	rem_owners?: number[];
	/**
	 * The new color of the Goal as a hex code, for example `#32a852`.
	 */
	color?: string;
};

export type EditGoalOutput = {
	/**
	 * The Goal.
	 */
	goal?: {
		/**
		 * The ID of the Goal (a UUID).
		 */
		id?: string;
		/**
		 * The name of the Goal.
		 */
		name?: string;
		/**
		 * The ID of the Workspace.
		 */
		team_id?: string;
		/**
		 * The date the Goal was created. Unix time in milliseconds, returned as a string.
		 */
		date_created?: string;
		/**
		 * The start date of the Goal, or `null`. Unix time in milliseconds, returned as a string.
		 */
		start_date?: string;
		/**
		 * The due date of the Goal. Unix time in milliseconds, returned as a string.
		 */
		due_date?: string;
		/**
		 * The date the Goal was last updated. Unix time in milliseconds, returned as a string.
		 */
		date_updated?: string;
		/**
		 * The description of the Goal.
		 */
		description?: string;
		/**
		 * Whether the Goal is private.
		 */
		private?: boolean;
		/**
		 * Whether the Goal is archived.
		 */
		archived?: boolean;
		/**
		 * The ID of the user who created the Goal.
		 */
		creator?: number;
		/**
		 * The color of the Goal as a hex code.
		 */
		color?: string;
		/**
		 * The short sequential number of the Goal in the Workspace.
		 */
		pretty_id?: string;
		/**
		 * Whether the Goal can have more than one owner.
		 */
		multiple_owners?: boolean;
		/**
		 * The editor token of the Goal.
		 */
		editor_token?: string;
		/**
		 * The ID of the Goal folder that contains the Goal, or `null`.
		 */
		folder_id?: string;
		/**
		 * The name of the Goal folder that contains the Goal, or `null`.
		 */
		folder_name?: string;
		/**
		 * The role subtype of the Goal as a number.
		 */
		role_subtype?: number;
		/**
		 * The users who have access to the Goal.
		 *
		 * Items: A user who has access to the Goal.
		 */
		members?: {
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
			 * The permission level of the user on the Goal, for example `edit`.
			 */
			permission_level?: string;
			/**
			 * The URL of the profile picture of the user, or `null`.
			 */
			profilePicture?: string;
			/**
			 * The initials of the user.
			 */
			initials?: string;
			/**
			 * Whether the user created the Goal.
			 */
			isCreator?: boolean;
		}[];
		/**
		 * The user groups that have access to the Goal.
		 *
		 * Items: The ID of a user group.
		 */
		group_members?: string[];
		/**
		 * The owners of the Goal.
		 *
		 * Items: An owner of the Goal.
		 */
		owners?: {
			/**
			 * The ID of the user.
			 */
			id?: number;
			/**
			 * The name of the user, or `null`.
			 */
			username?: string;
			/**
			 * The initials of the user.
			 */
			initials?: string;
			/**
			 * The email address of the user.
			 */
			email?: string;
			/**
			 * The color of the user avatar as a hex code, or `null`.
			 */
			color?: string;
			/**
			 * The URL of the profile picture of the user, or `null`.
			 */
			profilePicture?: string;
		}[];
		/**
		 * The Targets (key results) of the Goal.
		 *
		 * Items: A Target (key result) of the Goal.
		 */
		key_results?: {
			/**
			 * The ID of the Target (key result), a UUID.
			 */
			id?: string;
			/**
			 * The ID of the Goal the Target belongs to.
			 */
			goal_id?: string;
			/**
			 * The name of the Target.
			 */
			name?: string;
			/**
			 * The type of the Target: `number`, `currency`, `boolean`, `percentage`, or `automatic`.
			 */
			type?: string;
			/**
			 * The unit of the Target, for example a currency code, `%`, or `tasks`.
			 */
			unit?: string;
			/**
			 * The ID of the user who created the Target.
			 */
			creator?: number;
			/**
			 * The date the Target was created. Unix time in milliseconds, returned as a string.
			 */
			date_created?: string;
			/**
			 * The short sequential number of the Goal in the Workspace.
			 */
			goal_pretty_id?: string;
			/**
			 * The progress of the Target as a fraction between `0` and `1`, or `null`.
			 */
			percent_completed?: number;
			/**
			 * The ID of the Workspace.
			 */
			workspace_id?: string;
			/**
			 * The end (goal) value of the Target.
			 */
			steps_end?: number;
			/**
			 * The current value (progress) of the Target.
			 */
			steps_current?: number;
			/**
			 * Whether the Target is completed.
			 */
			completed?: boolean;
			/**
			 * The IDs of the tasks linked to the Target.
			 *
			 * Items: The ID of a linked task.
			 */
			task_ids?: string[];
			/**
			 * The IDs of the Lists linked to the Target.
			 *
			 * Items: The ID of a linked List.
			 */
			subcategory_ids?: string[];
			/**
			 * The owners of the Target.
			 *
			 * Items: An owner of the Target.
			 */
			owners?: {
				/**
				 * The ID of the user.
				 */
				id?: number;
				/**
				 * The name of the user, or `null`.
				 */
				username?: string;
				/**
				 * The initials of the user.
				 */
				initials?: string;
				/**
				 * The email address of the user.
				 */
				email?: string;
				/**
				 * The color of the user avatar as a hex code, or `null`.
				 */
				color?: string;
				/**
				 * The URL of the profile picture of the user, or `null`.
				 */
				profilePicture?: string;
			}[];
			/**
			 * The last progress update of the Target.
			 */
			last_action?: {
				/**
				 * The ID of the progress update.
				 */
				id?: string;
				/**
				 * The ID of the Target (key result).
				 */
				key_result_id?: string;
				/**
				 * The ID of the user who made the update.
				 */
				userid?: number;
				/**
				 * The date of the update. Unix time in milliseconds.
				 */
				date_modified?: number;
				/**
				 * The change in progress made by the update, or `null`.
				 */
				steps_taken?: string;
				/**
				 * The note added to the update.
				 */
				note?: string;
				/**
				 * The progress before the update, or `null`.
				 */
				steps_before?: string;
				/**
				 * The progress after the update, or `null`.
				 */
				steps_current?: string;
				/**
				 * The progress before the update as a number.
				 */
				steps_before_float?: number;
				/**
				 * The change in progress made by the update as a number.
				 */
				steps_taken_float?: number;
				/**
				 * The progress after the update as a number, or `null`.
				 */
				steps_current_float?: number;
				/**
				 * The ID of the Workspace.
				 */
				workspace_id?: number;
			};
			/**
			 * The start value of the Target.
			 */
			steps_start?: number;
			/**
			 * The owner of the Target, or `null`.
			 */
			owner?: {
				/**
				 * The ID of the user.
				 */
				id?: number;
				/**
				 * The name of the user, or `null`.
				 */
				username?: string;
				/**
				 * The initials of the user.
				 */
				initials?: string;
				/**
				 * The email address of the user.
				 */
				email?: string;
				/**
				 * The color of the user avatar as a hex code, or `null`.
				 */
				color?: string;
				/**
				 * The URL of the profile picture of the user, or `null`.
				 */
				profilePicture?: string;
			};
		}[];
		/**
		 * The number of Targets (key results) of the Goal.
		 */
		key_result_count?: number;
		/**
		 * The progress of the Goal in percent.
		 */
		percent_completed?: number;
		/**
		 * The progress history of the Goal.
		 *
		 * Items: An entry of the progress history.
		 */
		history?: Record<string, JSONValue>[];
		/**
		 * The URL of the Goal in ClickUp.
		 */
		pretty_url?: string;
	};
};

/**
 * Edit a goal
 * Updates a goal.
 */
export async function editGoal(
	this: EndpointFunctionThis,
	payload: {
		input: EditGoalInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<EditGoalOutput>> {
	const response = await this.endpointCaller<EditGoalOutput>(
		{
			appName: 'clickup',
			appVersion: 2,
			endpointName: 'editGoal',
		},
		payload,
	);
	return response;
}
