// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type GetOrganizationMemberInput = {
	/**
	 * The Snapchat ID of the member. Get it from the listOrganizationMembers endpoint.
	 */
	member_id: string;
};

export type GetOrganizationMemberOutput = {
	/**
	 * The status of the whole request: `SUCCESS` or `ERROR`. The docs also show it in lowercase (`success`).
	 */
	request_status?: string;
	/**
	 * The Snapchat ID of the request.
	 */
	request_id?: string;
	/**
	 * A list with the requested member as its only item.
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
 * Get an organization member
 * Returns an organization member by its ID.
 */
export async function getOrganizationMember(
	this: EndpointFunctionThis,
	payload: {
		input: GetOrganizationMemberInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<GetOrganizationMemberOutput>> {
	const response = await this.endpointCaller<GetOrganizationMemberOutput>(
		{
			appName: 'snapchat-campaign-management',
			appVersion: 1,
			endpointName: 'getOrganizationMember',
		},
		payload,
	);
	return response;
}
