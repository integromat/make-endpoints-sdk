// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type ListTaskMembersInput = {
	/**
	 * The ID of the task.
	 */
	task_id: string;
};

export type ListTaskMembersOutput = {
	/**
	 * The members with explicit access to the task.
	 *
	 * Items: A member of the task.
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
		/**
		 * Profile badges of the user.
		 */
		profileInfo?: {
			/**
			 * Whether the profile is displayed, or `null`.
			 */
			display_profile?: boolean;
			/**
			 * Whether the user is a verified ClickUp ambassador, or `null`.
			 */
			verified_ambassador?: boolean;
			/**
			 * Whether the user is a verified ClickUp consultant, or `null`.
			 */
			verified_consultant?: boolean;
			/**
			 * Whether the user is a top tier user, or `null`.
			 */
			top_tier_user?: boolean;
			/**
			 * Whether the ambassador badge was viewed, or `null`.
			 */
			viewed_verified_ambassador?: boolean;
			/**
			 * Whether the consultant badge was viewed, or `null`.
			 */
			viewed_verified_consultant?: boolean;
			/**
			 * Whether the top tier badge was viewed, or `null`.
			 */
			viewed_top_tier_user?: boolean;
			/**
			 * Whether the user is a ClickUp AI expert, or `null`.
			 */
			ai_expert?: boolean;
			/**
			 * Whether the AI expert badge was viewed, or `null`.
			 */
			viewed_ai_expert?: boolean;
		};
	}[];
};

/**
 * List task members
 * Returns the workspace members who have explicit access to a task.
 */
export async function listTaskMembers(
	this: EndpointFunctionThis,
	payload: {
		input: ListTaskMembersInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<ListTaskMembersOutput>> {
	const response = await this.endpointCaller<ListTaskMembersOutput>(
		{
			appName: 'clickup',
			appVersion: 2,
			endpointName: 'listTaskMembers',
		},
		payload,
	);
	return response;
}
