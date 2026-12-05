// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type ListListMembersInput = {
	/**
	 * The ID of the List.
	 */
	list_id: string;
};

export type ListListMembersOutput = {
	/**
	 * The members with explicit access to the List.
	 *
	 * Items: A member of the List.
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
		 * The initials of the user.
		 */
		initials?: string;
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
 * List list members
 * Returns the workspace members who have explicit access to a list.
 */
export async function listListMembers(
	this: EndpointFunctionThis,
	payload: {
		input: ListListMembersInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<ListListMembersOutput>> {
	const response = await this.endpointCaller<ListListMembersOutput>(
		{
			appName: 'clickup',
			appVersion: 2,
			endpointName: 'listListMembers',
		},
		payload,
	);
	return response;
}
