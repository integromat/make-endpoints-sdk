// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult, JSONValue } from '../../../shared.ts';

export type ListTestEventLogsInput = {
	/**
	 * The Pixel ID or Snap App ID whose test events to read. It must belong to the organization of the connected account.
	 */
	asset_id: string;
};

export type ListTestEventLogsOutput = {
	/**
	 * The result of the request, for example `SUCCESS`.
	 */
	status?: string;
	/**
	 * A description of the result, for example `Logs retrieved successfully.`
	 */
	reason?: string;
	/**
	 * The test events received in the past 24 hours.
	 *
	 * Items: One test event.
	 */
	logs?: {
		/**
		 * The normalized event type, for example `PAGE_VIEW`.
		 */
		event_name?: string;
		/**
		 * The event name as it was sent.
		 */
		raw_event_name?: string;
		/**
		 * The time of the event as a Unix epoch timestamp in milliseconds, returned as a string.
		 */
		event_time?: string;
		/**
		 * Where the event took place: `WEB`, `OFFLINE`, or `MOBILE_APP`.
		 */
		action_source?: string;
		/**
		 * The validation result of the event: `VALID` or `INVALID`.
		 */
		status?: string;
		/**
		 * The validation errors of the event.
		 *
		 * Items: A validation error message.
		 */
		error_records?: string[];
		/**
		 * The Pixel ID or Snap App ID that received the event.
		 */
		asset_id?: string;
		/**
		 * The event as Snap received it.
		 */
		event_metadata?: {
			/**
			 * The Pixel ID that received the event, for web and offline events.
			 */
			pixel_id?: string;
			/**
			 * The Snap App ID that received the event, for app events.
			 */
			snap_app_id?: string;
			/**
			 * The received event.
			 */
			conversion_info?: {
				/**
				 * The event type, for example `PAGE_VIEW`.
				 */
				event_name?: string;
				/**
				 * The time of the event as a Unix epoch timestamp in milliseconds, returned as a string.
				 */
				event_time?: string;
				/**
				 * Where the event took place: `WEB`, `OFFLINE`, or `MOBILE_APP`.
				 */
				action_source?: string;
				/**
				 * The deduplication ID of the event.
				 */
				event_id?: string;
				/**
				 * The URL of the page where the event took place.
				 */
				event_source_url?: string;
				/**
				 * The data processing options of the event, for example `LMU`.
				 *
				 * Items: A data processing option.
				 */
				data_processing_options?: string[];
				/**
				 * The integration that sent the event.
				 */
				integration?: string;
				/**
				 * The customer information fields the event carried. Snap does not return the values: each field holds its own name, for example `Email Address`.
				 */
				user_data?: {
					/**
					 * Present when the event carried email addresses.
					 *
					 * Items: The field name Snap shows in place of the received value.
					 */
					em?: string[];
					/**
					 * Present when the event carried phone numbers.
					 *
					 * Items: The field name Snap shows in place of the received value.
					 */
					ph?: string[];
					/**
					 * Present when the event carried first names.
					 *
					 * Items: The field name Snap shows in place of the received value.
					 */
					fn?: string[];
					/**
					 * Present when the event carried last names.
					 *
					 * Items: The field name Snap shows in place of the received value.
					 */
					ln?: string[];
					/**
					 * Present when the event carried genders.
					 *
					 * Items: The field name Snap shows in place of the received value.
					 */
					ge?: string[];
					/**
					 * Present when the event carried cities.
					 *
					 * Items: The field name Snap shows in place of the received value.
					 */
					ct?: string[];
					/**
					 * Present when the event carried states.
					 *
					 * Items: The field name Snap shows in place of the received value.
					 */
					st?: string[];
					/**
					 * Present when the event carried postal codes.
					 *
					 * Items: The field name Snap shows in place of the received value.
					 */
					zp?: string[];
					/**
					 * Present when the event carried countries.
					 *
					 * Items: The field name Snap shows in place of the received value.
					 */
					country?: string[];
					/**
					 * Present when the event carried an external ID. The field name Snap shows in place of the received value.
					 */
					external_id?: string;
					/**
					 * Present when the event carried an IP address. The field name Snap shows in place of the received value.
					 */
					client_ip_address?: string;
					/**
					 * Present when the event carried a user agent. The field name Snap shows in place of the received value.
					 */
					client_user_agent?: string;
					/**
					 * Present when the event carried a subscription ID. The field name Snap shows in place of the received value.
					 */
					subscription_id?: string;
					/**
					 * Present when the event carried a lead ID. The field name Snap shows in place of the received value.
					 */
					lead_id?: string;
					/**
					 * Present when the event carried a mobile advertiser ID (`madid`). The field name Snap shows in place of the received value.
					 */
					mobile_ad_id?: string;
					/**
					 * Present when the event carried a download ID. The field name Snap shows in place of the received value.
					 */
					download_id?: string;
					/**
					 * Present when the event carried a Snap click ID. The field name Snap shows in place of the received value.
					 */
					sc_click_id?: string;
					/**
					 * Present when the event carried a Snap cookie ID. The field name Snap shows in place of the received value.
					 */
					sc_cookie1?: string;
					/**
					 * Present when the event carried an iOS identifier for vendors. The field name Snap shows in place of the received value.
					 */
					idfv?: string;
					/**
					 * How many customer information fields Snap can use to match the event.
					 */
					number_available_multitouch_points?: number;
				};
				/**
				 * The custom data the event carried, as Snap received it.
				 */
				custom_data?: {
					/**
					 * The ISO 4217 currency code.
					 */
					currency?: string;
					/**
					 * The monetary value of the event.
					 */
					value?: number;
					/**
					 * The category of the content.
					 */
					content_category?: string;
					/**
					 * The product IDs or SKUs.
					 *
					 * Items: A product ID or SKU.
					 */
					content_ids?: string[];
					/**
					 * The name of the content.
					 */
					content_name?: string;
					/**
					 * The type of the content.
					 */
					content_type?: string;
					/**
					 * The products of the event.
					 *
					 * Items: One product of the event.
					 */
					contents?: {
						/**
						 * The product ID or SKU.
						 */
						id?: string;
						/**
						 * The number of items, returned as a string.
						 */
						quantity?: string;
						/**
						 * The price of one item, returned as a string.
						 */
						item_price?: string;
						/**
						 * The delivery category of the product.
						 */
						delivery_category?: string;
						/**
						 * The brand of the product.
						 */
						brand?: string;
					}[];
					/**
					 * The number of items.
					 */
					num_items?: number;
					/**
					 * The order or transaction ID.
					 */
					order_id?: string;
					/**
					 * The predicted lifetime value of the customer.
					 */
					predicted_ltv?: number;
					/**
					 * The search text.
					 */
					search_string?: string;
					/**
					 * The status of the registration or subscription.
					 */
					status?: string;
					/**
					 * The custom key-value pairs of the event, with the keys that were sent.
					 */
					custom_fields?: Record<string, JSONValue>;
					/**
					 * The hotel check-in date.
					 */
					checkin_date?: string;
					/**
					 * The start date of the travel.
					 */
					travel_start?: string;
					/**
					 * The end date of the travel.
					 */
					travel_end?: string;
					/**
					 * The suggested destination IDs.
					 *
					 * Items: A destination ID.
					 */
					suggested_destinations?: string[];
					/**
					 * The IATA code of the destination airport.
					 */
					destination_airport?: string;
					/**
					 * The IATA code of the origin airport.
					 */
					origin_airport?: string;
					/**
					 * The country of the destination.
					 */
					country?: string;
					/**
					 * The city of the destination.
					 */
					city?: string;
					/**
					 * The region of the destination.
					 */
					region?: string;
					/**
					 * The neighborhood of the destination.
					 */
					neighborhood?: string;
					/**
					 * The postal code of the destination.
					 */
					postal_code?: string;
					/**
					 * The departure date of the outbound flight.
					 */
					departing_departure_date?: string;
					/**
					 * The arrival date of the outbound flight.
					 */
					departing_arrival_date?: string;
					/**
					 * The departure date of the return flight.
					 */
					returning_departure_date?: string;
					/**
					 * The arrival date of the return flight.
					 */
					returning_arrival_date?: string;
					/**
					 * The number of adults.
					 */
					num_adults?: number;
					/**
					 * The number of children.
					 */
					num_children?: number;
					/**
					 * The number of infants.
					 */
					num_infants?: number;
					/**
					 * The hotel rating, returned as a string.
					 */
					hotel_score?: string;
					/**
					 * The preferred neighborhoods.
					 *
					 * Items: A neighborhood.
					 */
					preferred_neighborhoods?: string[];
					/**
					 * The preferred star ratings.
					 *
					 * Items: A star rating.
					 */
					preferred_star_ratings?: string[];
					/**
					 * The suggested hotel IDs.
					 *
					 * Items: A hotel ID.
					 */
					suggested_hotels?: string[];
					/**
					 * The destination IDs.
					 *
					 * Items: A destination ID.
					 */
					destination_ids?: string[];
				};
				/**
				 * The app information of an app event.
				 */
				app_data?: {
					/**
					 * The ID of the app in the app store.
					 */
					app_id?: string;
					/**
					 * Whether the user opted in to App Tracking Transparency.
					 */
					advertiser_tracking_enabled?: boolean;
					/**
					 * The device information of the app event, as 16 positional strings.
					 *
					 * Items: One value of the device information.
					 */
					extinfo?: string[];
				};
				/**
				 * The request body of the event as Snap received it, as a JSON string.
				 */
				raw_request?: string;
				/**
				 * The Pixel ID or Snap App ID that received the event.
				 */
				asset_id?: string;
				/**
				 * Whether the event is a test event.
				 */
				is_test?: boolean;
				/**
				 * The ID Snap assigned to the request.
				 */
				request_id?: string;
				/**
				 * The Snap pipeline that processed the event.
				 */
				processing_source?: string;
			};
		};
	}[];
};

/**
 * List test event logs
 * Lists the test events received in the past 24 hours with their validation errors.
 */
export async function listTestEventLogs(
	this: EndpointFunctionThis,
	payload: {
		input: ListTestEventLogsInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<ListTestEventLogsOutput>> {
	const response = await this.endpointCaller<ListTestEventLogsOutput>(
		{
			appName: 'snapchat-conversions',
			appVersion: 1,
			endpointName: 'listTestEventLogs',
		},
		payload,
	);
	return response;
}
