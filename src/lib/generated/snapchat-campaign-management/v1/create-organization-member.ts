// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type CreateOrganizationMemberInput = {
	/**
	 * The Snapchat ID of the organization to invite the users to. Get it from the listOrganizations endpoint.
	 */
	organization_id: string;
	/**
	 * The users to invite. Snapchat sends each one an invitation email. The docs do not state a maximum number of members per request.
	 *
	 * Items: A user to invite.
	 */
	members: {
		/**
		 * The email address of the user to invite. Snapchat sends the invitation email to this address.
		 */
		email: string;
		/**
		 * The name of the user.
		 */
		display_name: string;
		/**
		 * The Snapchat ID of the organization. Use the same value as the path `organization_id`.
		 */
		organization_id: string;
	}[];
};

export type CreateOrganizationMemberOutput = {
	/**
	 * The status of the whole request: `SUCCESS` or `ERROR`. The docs also show it in lowercase (`success`).
	 */
	request_status?: string;
	/**
	 * The Snapchat ID of the request.
	 */
	request_id?: string;
	/**
	 * One result per member sent, in the same order. A new member has `member_status` `INVITED`. Check `sub_request_status` of each item.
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
 * Create organization members
 * Invites one or more users to an organization by email.
 */
export async function createOrganizationMember(
	this: EndpointFunctionThis,
	payload: {
		input: CreateOrganizationMemberInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<CreateOrganizationMemberOutput>> {
	const response = await this.endpointCaller<CreateOrganizationMemberOutput>(
		{
			appName: 'snapchat-campaign-management',
			appVersion: 1,
			endpointName: 'createOrganizationMember',
		},
		payload,
	);
	return response;
}
