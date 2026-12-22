// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type ListOfflineEventSetsInput = {
	/**
	 * The advertiser ID. Use the listAdvertisers endpoint to get it.
	 */
	advertiser_id: string;
	/**
	 * Returns only the offline event sets with these IDs. Without it, all offline event sets of the advertiser are returned.
	 *
	 * Items: An offline event set ID.
	 */
	event_set_ids?: string[];
	/**
	 * Returns only the offline event set with this name, up to 40 characters. With both `event_set_ids` and `name`, the result is the one event set that matches both, or none.
	 */
	name?: string;
};

export type ListOfflineEventSetsOutput = {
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
		 * The matching offline event sets.
		 *
		 * Items: An offline event set.
		 */
		event_set_list?: {
			/**
			 * The advertiser ID.
			 */
			advertiser_id?: string;
			/**
			 * The offline event set ID. Use it as `event_source_id` for offline events in the reportEvents endpoint.
			 */
			event_set_id?: string;
			/**
			 * The name of the offline event set.
			 */
			name?: string;
			/**
			 * The description of the offline event set; `""` when none was set.
			 */
			description?: string;
			/**
			 * Whether Auto Tracking is enabled for the offline event set.
			 */
			auto_tracking?: boolean;
			/**
			 * When the offline event set was created, in ISO 8601 format, such as `2023-04-15T00:23:38Z`.
			 */
			create_time?: string;
			/**
			 * When the offline event set was last updated, in ISO 8601 format, such as `2023-04-15T00:23:38Z`.
			 */
			update_time?: string;
		}[];
	};
};

/**
 * List offline event sets
 * Lists the offline event sets of an advertiser account.
 */
export async function listOfflineEventSets(
	this: EndpointFunctionThis,
	payload: {
		input: ListOfflineEventSetsInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<ListOfflineEventSetsOutput>> {
	const response = await this.endpointCaller<ListOfflineEventSetsOutput>(
		{
			appName: 'tiktok-conversions',
			appVersion: 1,
			endpointName: 'listOfflineEventSets',
		},
		payload,
	);
	return response;
}
