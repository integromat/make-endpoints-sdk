// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult, JSONValue } from '../../../shared.ts';

export type DeleteAdInput = {
	/**
	 * The Snapchat ID of the ad. Get it from the listAdSquadAds, listCampaignAds or listAdAccountAds endpoint.
	 */
	ad_id: string;
};

export type DeleteAdOutput = {
	/**
	 * The status of the whole request, for example `SUCCESS`. The docs show both `SUCCESS` and `success`, and `ERROR` on failure.
	 */
	request_status?: string;
	/**
	 * The Snapchat ID of this request.
	 */
	request_id?: string;
	/**
	 * Always an empty list. Snapchat returns no ad data for a delete.
	 */
	ads?: JSONValue[];
};

/**
 * Delete an ad
 * Deletes a Snapchat ad by its ID.
 */
export async function deleteAd(
	this: EndpointFunctionThis,
	payload: {
		input: DeleteAdInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<DeleteAdOutput>> {
	const response = await this.endpointCaller<DeleteAdOutput>(
		{
			appName: 'snapchat-campaign-management',
			appVersion: 1,
			endpointName: 'deleteAd',
		},
		payload,
	);
	return response;
}
