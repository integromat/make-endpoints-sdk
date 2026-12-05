// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type InviteUserToWorkspaceInput = {
	/**
	 * The ID of the Workspace.
	 */
	team_id: string;
	/**
	 * The email address of the person to invite.
	 */
	email: string;
	/**
	 * Set to `true` to invite the person as an admin, or `false` as a member.
	 */
	admin: boolean;
	/**
	 * The ID of a custom role to give the new member.
	 */
	custom_role_id?: number;
};

export type InviteUserToWorkspaceOutput = {
	/**
	 * The Workspace with the invited member.
	 */
	team?: {
		/**
		 * The ID of the Workspace.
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
		/**
		 * The roles available in the Workspace.
		 *
		 * Items: A role.
		 */
		roles?: {
			/**
			 * The ID of the role.
			 */
			id?: number;
			/**
			 * The name of the role.
			 */
			name?: string;
			/**
			 * Whether the role is a custom role.
			 */
			custom?: boolean;
			/**
			 * The ID of the role a custom role is based on.
			 */
			inherited_role?: number;
		}[];
	};
};

/**
 * Invite a user to a workspace
 * Invites a person to join a workspace as a member.
 */
export async function inviteUserToWorkspace(
	this: EndpointFunctionThis,
	payload: {
		input: InviteUserToWorkspaceInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<InviteUserToWorkspaceOutput>> {
	const response = await this.endpointCaller<InviteUserToWorkspaceOutput>(
		{
			appName: 'clickup',
			appVersion: 2,
			endpointName: 'inviteUserToWorkspace',
		},
		payload,
	);
	return response;
}
