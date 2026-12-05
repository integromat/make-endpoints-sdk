// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type ListGoalsInput = {
	/**
	 * The ID of the Workspace.
	 */
	team_id: string;
	/**
	 * Whether to include completed Goals.
	 */
	include_completed?: boolean;
};

export type ListGoalsOutput = {
	/**
	 * The Goals that are not in a Goal folder.
	 *
	 * Items: A Goal.
	 */
	goals?: {
		/**
		 * The ID of the Goal (a UUID).
		 */
		id?: string;
		/**
		 * The short sequential number of the Goal in the Workspace.
		 */
		pretty_id?: string;
		/**
		 * The name of the Goal.
		 */
		name?: string;
		/**
		 * The ID of the Workspace.
		 */
		team_id?: string;
		/**
		 * The ID of the user who created the Goal.
		 */
		creator?: number;
		/**
		 * The owner of the Goal, or `null`.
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
		 * The color of the Goal as a hex code.
		 */
		color?: string;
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
		 * Whether the Goal can have more than one owner.
		 */
		multiple_owners?: boolean;
		/**
		 * The editor token of the Goal.
		 */
		editor_token?: string;
		/**
		 * The date the Goal was last updated. Unix time in milliseconds, returned as a string.
		 */
		date_updated?: string;
		/**
		 * The date of the last progress update of the Goal. Unix time in milliseconds, returned as a string.
		 */
		last_update?: string;
		/**
		 * The ID of the Goal folder that contains the Goal, or `null`.
		 */
		folder_id?: string;
		/**
		 * The role subtype of the Goal as a number.
		 */
		role_subtype?: number;
		/**
		 * Whether the Goal is pinned.
		 */
		pinned?: boolean;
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
		 * The number of Targets (key results) of the Goal.
		 */
		key_result_count?: number;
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
		 * The progress of the Goal in percent.
		 */
		percent_completed?: number;
	}[];
	/**
	 * The Goal folders with their Goals.
	 *
	 * Items: A Goal folder.
	 */
	folders?: {
		/**
		 * The ID of the Goal folder.
		 */
		id?: string;
		/**
		 * The name of the Goal folder.
		 */
		name?: string;
		/**
		 * The ID of the Workspace.
		 */
		team_id?: string;
		/**
		 * Whether the Goal folder is private.
		 */
		private?: boolean;
		/**
		 * The date the Goal folder was created. Unix time in milliseconds, returned as a string.
		 */
		date_created?: string;
		/**
		 * The ID of the user who created the Goal folder.
		 */
		creator?: number;
		/**
		 * The number of Goals in the Goal folder.
		 */
		goal_count?: number;
		/**
		 * The users who have access to the Goal folder.
		 *
		 * Items: A user who has access to the Goal folder.
		 */
		members?: {
			/**
			 * The ID of the user.
			 */
			id?: number;
			/**
			 * The email address of the user.
			 */
			email?: string;
			/**
			 * The name of the user, or `null`.
			 */
			username?: string;
			/**
			 * The color of the user avatar as a hex code, or `null`.
			 */
			color?: string;
			/**
			 * The permission level of the user on the Goal folder.
			 */
			permission_level?: string;
			/**
			 * The date the user was added to the Goal folder. Unix time in milliseconds.
			 */
			date_added?: number;
			/**
			 * The ID of the user who added this user to the Goal folder.
			 */
			added_by?: number;
			/**
			 * The initials of the user.
			 */
			initials?: string;
			/**
			 * The URL of the profile picture of the user, or `null`.
			 */
			profilePicture?: string;
		}[];
		/**
		 * The user groups that have access to the Goal folder.
		 *
		 * Items: The ID of a user group.
		 */
		group_members?: string[];
		/**
		 * The Goals in the Goal folder.
		 *
		 * Items: A Goal.
		 */
		goals?: {
			/**
			 * The ID of the Goal (a UUID).
			 */
			id?: string;
			/**
			 * The short sequential number of the Goal in the Workspace.
			 */
			pretty_id?: string;
			/**
			 * The name of the Goal.
			 */
			name?: string;
			/**
			 * The ID of the Workspace.
			 */
			team_id?: string;
			/**
			 * The ID of the user who created the Goal.
			 */
			creator?: number;
			/**
			 * The owner of the Goal, or `null`.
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
			 * The color of the Goal as a hex code.
			 */
			color?: string;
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
			 * Whether the Goal can have more than one owner.
			 */
			multiple_owners?: boolean;
			/**
			 * The editor token of the Goal.
			 */
			editor_token?: string;
			/**
			 * The date the Goal was last updated. Unix time in milliseconds, returned as a string.
			 */
			date_updated?: string;
			/**
			 * The date of the last progress update of the Goal. Unix time in milliseconds, returned as a string.
			 */
			last_update?: string;
			/**
			 * The ID of the Goal folder that contains the Goal, or `null`.
			 */
			folder_id?: string;
			/**
			 * Whether the user has access to the Goal folder.
			 */
			folder_access?: boolean;
			/**
			 * The role subtype of the Goal as a number.
			 */
			role_subtype?: number;
			/**
			 * Whether the Goal is pinned.
			 */
			pinned?: boolean;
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
			 * The number of Targets (key results) of the Goal.
			 */
			key_result_count?: number;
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
			 * The progress of the Goal in percent.
			 */
			percent_completed?: number;
		}[];
	}[];
};

/**
 * List goals
 * Returns the goals and goal folders of a workspace.
 */
export async function listGoals(
	this: EndpointFunctionThis,
	payload: {
		input: ListGoalsInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<ListGoalsOutput>> {
	const response = await this.endpointCaller<ListGoalsOutput>(
		{
			appName: 'clickup',
			appVersion: 2,
			endpointName: 'listGoals',
		},
		payload,
	);
	return response;
}
