// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type ListOrganizationMembersInput = {
	/**
	 * The Snapchat ID of the organization. Get it from the listOrganizations endpoint.
	 */
	organization_id: string;
};

export type ListOrganizationMembersOutput = {
	/**
	 * The status of the whole request: `SUCCESS` or `ERROR`. The docs also show it in lowercase (`success`).
	 */
	request_status?: string;
	/**
	 * The Snapchat ID of the request.
	 */
	request_id?: string;
	/**
	 * All members of the organization, including invited users who have not accepted yet. Not paginated.
	 *
	 * Items: The result for one member.
	 */
	members?: {
		/**
		 * The status of this item: `SUCCESS` or `ERROR`. The docs also show it in lowercase (`success`).
		 */
		sub_request_status?: string;
		/**
		 * The error code and message for this item. Present only when the item failed.
		 */
		sub_request_error_reason?: string;
		/**
		 * The member.
		 */
		member?: {
			/**
			 * The Snapchat ID of the member.
			 */
			id?: string;
			/**
			 * When the member was created (ISO 8601, UTC).
			 */
			created_at?: string;
			/**
			 * When the member was last updated (ISO 8601, UTC).
			 */
			updated_at?: string;
			/**
			 * The email address of the user.
			 */
			email?: string;
			/**
			 * The Snapchat ID of the organization.
			 */
			organization_id?: string;
			/**
			 * The name of the user.
			 */
			display_name?: string;
			/**
			 * The member status. Values: `INVITED` (the user has not accepted the email invitation yet), `MEMBER` (the user accepted it).
			 */
			member_status?: string;
			/**
			 * Snapchat username of the member. Not listed in the Snapchat docs; returned by the API in live responses.
			 */
			snapchat_username?: string;
		};
	}[];
};

/**
 * List organization members
 * Returns all members of an organization.
 */
export async function listOrganizationMembers(
	this: EndpointFunctionThis,
	payload: {
		input: ListOrganizationMembersInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<ListOrganizationMembersOutput>> {
	const response = await this.endpointCaller<ListOrganizationMembersOutput>(
		{
			appName: 'snapchat-campaign-management',
			appVersion: 1,
			endpointName: 'listOrganizationMembers',
		},
		payload,
	);
	return response;
}
