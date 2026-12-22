// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult, JSONValue } from '../../../shared.ts';

export type GetLeadInput = {
	/**
	 * Where the lead comes from.
	 */
	lead_source: 'INSTANT_FORM' | 'DIRECT_MESSAGE';
	/**
	 * The ID of the ad account that the lead belongs to. Required when the lead is under an ad account. Get advertiser IDs with the listAdvertisers endpoint.
	 */
	advertiser_id?: string;
	/**
	 * The ID of the Business Center form library that the lead belongs to. Required when the lead is under a form library. Get library IDs with the listFormLibraries endpoint.
	 */
	library_id?: string;
	/**
	 * The ID of the Instant Form. Required when `lead_source` is `INSTANT_FORM`. Not supported when `lead_source` is `DIRECT_MESSAGE`. Get Instant Form IDs with the listPages endpoint.
	 */
	page_id?: string;
};

export type GetLeadOutput = {
	/**
	 * The response code. `0` means success. See [Return codes](https://business-api.tiktok.com/portal/docs?id=1737172488964097).
	 */
	code?: number;
	/**
	 * The response message.
	 */
	message?: string;
	/**
	 * The log ID of the request, which uniquely identifies it.
	 */
	request_id?: string;
	/**
	 * The returned data.
	 */
	data?: {
		/**
		 * The answers of the lead, as an object with one key per question, such as `email`, `name`, or `phone_number`. The keys depend on the questions set in the Instant Form or collected in the direct message. Get the field names with the getLeadFields endpoint.
		 */
		lead_data?: Record<string, JSONValue>;
		/**
		 * Metadata about the lead.
		 */
		meta_data?: {
			/**
			 * The source of the lead: `INSTANT_FORM` (an Instant Form) or `DIRECT_MESSAGE` (a direct message of the associated Business Account).
			 */
			lead_source?: string;
			/**
			 * The ID of the lead.
			 */
			lead_id?: string;
			/**
			 * The ID of the Instant Form. `0` when `lead_source` is `DIRECT_MESSAGE`.
			 */
			page_id?: string;
			/**
			 * The ID of the campaign.
			 */
			campaign_id?: string;
			/**
			 * The name of the campaign.
			 */
			campaign_name?: string;
			/**
			 * The ID of the ad group.
			 */
			adgroup_id?: string;
			/**
			 * The name of the ad group.
			 */
			adgroup_name?: string;
			/**
			 * The ID of the ad.
			 */
			ad_id?: string;
			/**
			 * The name of the ad.
			 */
			ad_name?: string;
			/**
			 * When the lead was created, in the format `YYYY-MM-DD HH:MM:SS` (UTC).
			 */
			create_time?: string;
		};
	};
};

/**
 * Get a lead
 * Gets an Instant Form lead or a direct message lead.
 */
export async function getLead(
	this: EndpointFunctionThis,
	payload: {
		input: GetLeadInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<GetLeadOutput>> {
	const response = await this.endpointCaller<GetLeadOutput>(
		{
			appName: 'tiktok-lead-forms',
			appVersion: 1,
			endpointName: 'getLead',
		},
		payload,
	);
	return response;
}
