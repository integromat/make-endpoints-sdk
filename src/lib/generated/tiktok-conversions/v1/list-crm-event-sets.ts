// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type ListCrmEventSetsInput = {
	/**
	 * The advertiser ID. Use the listAdvertisers endpoint to get it.
	 */
	advertiser_id: string;
	/**
	 * Returns only the CRM event set with exactly this name, 1 to 40 characters. A name with no match returns an empty list. With both `event_set_ids` and `name`, the result is the one event set that matches both, or none.
	 */
	name?: string;
	/**
	 * Returns only the CRM event sets with these IDs, up to 50. Unmatched IDs are left out. Without it, all CRM event sets of the advertiser are returned (an advertiser can have up to 50).
	 *
	 * @maxItems 50
	 *
	 * Items: A CRM event set ID.
	 */
	event_set_ids?: string[];
};

export type ListCrmEventSetsOutput = {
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
		 * The matching CRM event sets.
		 *
		 * Items: A CRM event set.
		 */
		crm_event_sets?: {
			/**
			 * The CRM event set ID. Use it as `event_source_id` for CRM events in the reportEvents endpoint.
			 */
			event_set_id?: string;
			/**
			 * The name of the CRM event set.
			 */
			name?: string;
			/**
			 * When the CRM event set was created, in ISO 8601 format, such as `2023-04-15T00:23:38Z`.
			 */
			create_time?: string;
		}[];
	};
};

/**
 * List CRM event sets
 * Lists the CRM event sets of an advertiser account.
 */
export async function listCrmEventSets(
	this: EndpointFunctionThis,
	payload: {
		input: ListCrmEventSetsInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<ListCrmEventSetsOutput>> {
	const response = await this.endpointCaller<ListCrmEventSetsOutput>(
		{
			appName: 'tiktok-conversions',
			appVersion: 1,
			endpointName: 'listCrmEventSets',
		},
		payload,
	);
	return response;
}
