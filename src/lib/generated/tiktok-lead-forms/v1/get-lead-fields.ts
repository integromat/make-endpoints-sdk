// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type GetLeadFieldsInput = {
	/**
	 * Where the leads come from.
	 */
	lead_source: 'INSTANT_FORM' | 'DIRECT_MESSAGE';
	/**
	 * The ID of the ad account that the leads belong to. Required when the leads are under an ad account. Get advertiser IDs with the listAdvertisers endpoint.
	 */
	advertiser_id?: string;
	/**
	 * The ID of the Business Center form library that the leads belong to. Required when the leads are under a form library. Get library IDs with the listFormLibraries endpoint.
	 */
	library_id?: string;
	/**
	 * The ID of the Instant Form. Required when `lead_source` is `INSTANT_FORM`. Not supported when `lead_source` is `DIRECT_MESSAGE`. Get Instant Form IDs with the listPages endpoint.
	 */
	page_id?: string;
};

export type GetLeadFieldsOutput = {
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
		 * The fields of the Instant Form or of the direct message leads. They depend on the questions set in the Instant Form or collected in the direct messages.
		 *
		 * Items: A field name, such as `email` or `phone_number`.
		 */
		fields?: string[];
		/**
		 * Metadata about the Instant Form or the direct message leads.
		 */
		meta_data?: {
			/**
			 * When the Instant Form was created, or when the direct message lead was collected, in the format `YYYY-MM-DD HH:MM:SS` (UTC).
			 */
			create_time?: string;
			/**
			 * The ID of the Instant Form. `0` when `lead_source` is `DIRECT_MESSAGE`.
			 */
			page_id?: string;
			/**
			 * The name of the Instant Form. Empty when `lead_source` is `DIRECT_MESSAGE`.
			 */
			page_name?: string;
			/**
			 * The URL of the Instant Form. Empty when `lead_source` is `DIRECT_MESSAGE`.
			 */
			page_url?: string;
		};
	};
};

/**
 * Get lead fields
 * Gets the fields of an Instant Form or of direct message leads.
 */
export async function getLeadFields(
	this: EndpointFunctionThis,
	payload: {
		input: GetLeadFieldsInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<GetLeadFieldsOutput>> {
	const response = await this.endpointCaller<GetLeadFieldsOutput>(
		{
			appName: 'tiktok-lead-forms',
			appVersion: 1,
			endpointName: 'getLeadFields',
		},
		payload,
	);
	return response;
}
