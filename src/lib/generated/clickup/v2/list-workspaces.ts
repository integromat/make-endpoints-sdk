// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type ListWorkspacesInput = Record<string, never>;

export type ListWorkspacesOutput = {
	/**
	 * The Workspaces available to the authenticated user.
	 *
	 * Items: A Workspace.
	 */
	teams?: {
		/**
		 * The ID of the Workspace. Use it as `team_id` in other endpoints.
		 */
		id?: string;
		/**
		 * The name of the Workspace.
		 */
		name?: string;
		/**
		 * The color of the Workspace as a hex code.
		 */
		color?: string;
		/**
		 * The URL of the Workspace avatar, or `null`.
		 */
		avatar?: string;
		/**
		 * The members of the Workspace.
		 *
		 * Items: A member of the Workspace.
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
				/**
				 * The role of the member: `1` owner, `2` admin, `3` member, `4` guest.
				 */
				role?: number;
				/**
				 * The subtype of the role.
				 */
				role_subtype?: number;
				/**
				 * The name of the role, for example `owner` or `member`.
				 */
				role_key?: string;
				/**
				 * The custom role of the member, or `null`.
				 */
				custom_role?: {
					/**
					 * The ID of the custom role.
					 */
					id?: number;
					/**
					 * The name of the custom role.
					 */
					name?: string;
				};
				/**
				 * The date the member was last active. Unix time in milliseconds, returned as a string, or `null`.
				 */
				last_active?: string;
				/**
				 * The date the member joined. Unix time in milliseconds, returned as a string, or `null`.
				 */
				date_joined?: string;
				/**
				 * The date the member was invited. Unix time in milliseconds, returned as a string.
				 */
				date_invited?: string;
				/**
				 * The first day of the week of the user: `0` Sunday, `1` Monday, or `null`.
				 */
				week_start_day?: number;
				/**
				 * Whether the user enabled global font support.
				 */
				global_font_support?: boolean;
				/**
				 * The time zone of the user.
				 */
				timezone?: string;
			};
			/**
			 * The user who invited the member.
			 */
			invited_by?: {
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
				 * The date the user was banned, or `null`.
				 */
				banned_date?: string;
				/**
				 * The membership status of the user, for example `invited`.
				 */
				status?: string;
			};
		}[];
	}[];
};

/**
 * List workspaces
 * Returns the workspaces available to the authenticated user.
 */
export async function listWorkspaces(
	this: EndpointFunctionThis,
	payload: {
		input: ListWorkspacesInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<ListWorkspacesOutput>> {
	const response = await this.endpointCaller<ListWorkspacesOutput>(
		{
			appName: 'clickup',
			appVersion: 2,
			endpointName: 'listWorkspaces',
		},
		payload,
	);
	return response;
}
