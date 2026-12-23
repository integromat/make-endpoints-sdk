// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult, JSONValue } from '../../../shared.ts';

export type DeleteAdSquadInput = {
	/**
	 * The Snapchat ID of the ad squad to delete. Get it from the listCampaignAdSquads or listAdAccountAdSquads endpoint.
	 */
	ad_squad_id: string;
};

export type DeleteAdSquadOutput = {
	/**
	 * Status of the whole request, for example `SUCCESS` or `ERROR`. The docs examples also use lowercase values.
	 */
	request_status?: string;
	/**
	 * Snapchat ID of the request.
	 */
	request_id?: string;
	/**
	 * Always an empty list in the delete response.
	 */
	adsquads?: JSONValue[];
};

/**
 * Delete an ad squad
 * Deletes a Snapchat ad squad.
 */
export async function deleteAdSquad(
	this: EndpointFunctionThis,
	payload: {
		input: DeleteAdSquadInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<DeleteAdSquadOutput>> {
	const response = await this.endpointCaller<DeleteAdSquadOutput>(
		{
			appName: 'snapchat-campaign-management',
			appVersion: 1,
			endpointName: 'deleteAdSquad',
		},
		payload,
	);
	return response;
}
