// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult, JSONValue } from '../../../shared.ts';

export type DeleteOrganizationMemberInput = {
	/**
	 * The Snapchat ID of the member. Get it from the listOrganizationMembers endpoint.
	 */
	member_id: string;
};

export type DeleteOrganizationMemberOutput = {
	/**
	 * The status of the whole request: `SUCCESS` or `ERROR`. The docs also show it in lowercase (`success`).
	 */
	request_status?: string;
	/**
	 * The Snapchat ID of the request.
	 */
	request_id?: string;
	/**
	 * An empty list on success.
	 */
	members?: JSONValue[];
};

/**
 * Delete an organization member
 * Removes a member from an organization.
 */
export async function deleteOrganizationMember(
	this: EndpointFunctionThis,
	payload: {
		input: DeleteOrganizationMemberInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<DeleteOrganizationMemberOutput>> {
	const response = await this.endpointCaller<DeleteOrganizationMemberOutput>(
		{
			appName: 'snapchat-campaign-management',
			appVersion: 1,
			endpointName: 'deleteOrganizationMember',
		},
		payload,
	);
	return response;
}
