// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult, JSONValue } from '../../../shared.ts';

export type DeleteCampaignInput = {
	/**
	 * The Snapchat ID of the campaign. Get it from the listCampaigns endpoint.
	 */
	campaign_id: string;
};

export type DeleteCampaignOutput = {
	/**
	 * The status of the whole request, for example `SUCCESS`. The docs show both `SUCCESS` and `success`, and `ERROR` on failure.
	 */
	request_status?: string;
	/**
	 * The Snapchat ID of this request.
	 */
	request_id?: string;
	/**
	 * Always an empty list. Snapchat returns no campaign data for a delete.
	 */
	campaigns?: JSONValue[];
};

/**
 * Delete a campaign
 * Deletes a Snapchat campaign by its ID.
 */
export async function deleteCampaign(
	this: EndpointFunctionThis,
	payload: {
		input: DeleteCampaignInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<DeleteCampaignOutput>> {
	const response = await this.endpointCaller<DeleteCampaignOutput>(
		{
			appName: 'snapchat-campaign-management',
			appVersion: 1,
			endpointName: 'deleteCampaign',
		},
		payload,
	);
	return response;
}
