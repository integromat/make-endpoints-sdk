// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult, JSONValue } from '../../../shared.ts';

export type ValidateEventsInput = {
	/**
	 * The Pixel ID (for `WEB` and `OFFLINE` events) or the Snap App ID (for `MOBILE_APP` events). It must belong to the organization of the connected account. Find it in Snapchat Ads Manager under **Events Manager**.
	 */
	asset_id: string;
	/**
	 * The conversion events to validate, up to 2,000 per request. They are validated but not processed.
	 *
	 * Items: A conversion event.
	 */
	data: {
		/**
		 * The type of the event. For `PURCHASE` events, `currency` and `value` in `custom_data` are required.
		 */
		event_name:
			| 'PURCHASE'
			| 'SAVE'
			| 'START_CHECKOUT'
			| 'ADD_CART'
			| 'VIEW_CONTENT'
			| 'ADD_BILLING'
			| 'SIGN_UP'
			| 'SEARCH'
			| 'PAGE_VIEW'
			| 'SUBSCRIBE'
			| 'AD_CLICK'
			| 'AD_VIEW'
			| 'COMPLETE_TUTORIAL'
			| 'LEVEL_COMPLETE'
			| 'INVITE'
			| 'LOGIN'
			| 'SHARE'
			| 'RESERVE'
			| 'ACHIEVEMENT_UNLOCKED'
			| 'ADD_TO_WISHLIST'
			| 'SPENT_CREDITS'
			| 'RATE'
			| 'START_TRIAL'
			| 'LIST_VIEW'
			| 'APP_INSTALL'
			| 'APP_OPEN'
			| 'CUSTOM_EVENT_1'
			| 'CUSTOM_EVENT_2'
			| 'CUSTOM_EVENT_3'
			| 'CUSTOM_EVENT_4'
			| 'CUSTOM_EVENT_5';
		/**
		 * The time of the conversion as a Unix epoch timestamp in seconds or milliseconds; milliseconds are recommended. Cannot be more than 7 days in the past.
		 */
		event_time: number;
		/**
		 * Where the event took place. `WEB` and `OFFLINE` events go to a Pixel ID, `MOBILE_APP` events to a Snap App ID. For offline events (in-store, phone, email, chat) use `OFFLINE`; the source aliases Snap lists on its Offline Events page, such as `physical_store` or `phone_call`, are not accepted here.
		 */
		action_source: 'WEB' | 'OFFLINE' | 'MOBILE_APP';
		/**
		 * The URL of the web page where the event took place, including the protocol (`http` or `https`). Required for `WEB` events. When the URL contains the `ScCid` query parameter, Snap extracts the click ID from it.
		 */
		event_source_url?: string;
		/**
		 * A unique ID of the event, such as a transaction or order ID, used with `event_name` to deduplicate events. When you also use the Snap Pixel, send the same value as its `client_dedup_id`. Recommended for all events.
		 */
		event_id?: string;
		/**
		 * The name of the partner or connector when you send events through a partner integration, for example `mparticle`. Leave empty for a direct integration.
		 */
		integration?: string;
		/**
		 * The opt-out signal of `WEB` events. For users of iOS 14.5 and above who opted out of tracking, send a list with the single value `LMU`. Otherwise, leave empty. Snap also accepts `DELETE` but its documentation does not describe the effect, so use it only when Snap told you to.
		 */
		data_processing_options?: '' | 'LMU' | 'DELETE';
		/**
		 * Customer information that matches the event to Snapchatters. Send at least one of these: `em`, `ph`, both `client_ip_address` and `client_user_agent`, or `madid` (app events only). `sc_cookie1` and `sc_click_id` are strongly recommended.
		 */
		user_data?: {
			/**
			 * Email addresses of the customer. Before hashing, the endpoint trims spaces and converts the value to lowercase. Send plain text: the endpoint normalizes and SHA-256 hashes each value before sending it. A value that is already a 64-character hexadecimal SHA-256 hash is sent unchanged.
			 *
			 * Items: An email address of the customer, in plain text or as a SHA-256 hash.
			 */
			em?: string[];
			/**
			 * Phone numbers of the customer, including the country code. Before hashing, the endpoint removes every non-numeric character and a leading `00`. Remove a leading `0` of the national number yourself. Send plain text: the endpoint normalizes and SHA-256 hashes each value before sending it. A value that is already a 64-character hexadecimal SHA-256 hash is sent unchanged. For example, `+44 844 412 4653` is sent as the hash of `448444124653`.
			 *
			 * Items: A phone number of the customer, in plain text or as a SHA-256 hash.
			 */
			ph?: string[];
			/**
			 * First names of the customer. Before hashing, the endpoint converts the value to lowercase and removes punctuation. Special characters are kept as UTF-8. Send plain text: the endpoint normalizes and SHA-256 hashes each value before sending it. A value that is already a 64-character hexadecimal SHA-256 hash is sent unchanged.
			 *
			 * Items: A first name of the customer, in plain text or as a SHA-256 hash.
			 */
			fn?: string[];
			/**
			 * Last names of the customer. Before hashing, the endpoint converts the value to lowercase and removes punctuation. Special characters are kept as UTF-8. Send plain text: the endpoint normalizes and SHA-256 hashes each value before sending it. A value that is already a 64-character hexadecimal SHA-256 hash is sent unchanged.
			 *
			 * Items: A last name of the customer, in plain text or as a SHA-256 hash.
			 */
			ln?: string[];
			/**
			 * The gender of the customer. The endpoint SHA-256 hashes the value before sending it.
			 */
			ge?: '' | 'f' | 'm';
			/**
			 * Cities of the customer, for example from a shipping or billing address. Before hashing, the endpoint converts the value to lowercase and removes punctuation and spaces. Send plain text: the endpoint normalizes and SHA-256 hashes each value before sending it. A value that is already a 64-character hexadecimal SHA-256 hash is sent unchanged. For example, `New York` is sent as the hash of `newyork`.
			 *
			 * Items: A city of the customer, in plain text or as a SHA-256 hash.
			 */
			ct?: string[];
			/**
			 * States of the customer, for example from a shipping or billing address. Use the 2-character ANSI abbreviation for U.S. states. Before hashing, the endpoint converts the value to lowercase and removes punctuation and spaces. Send plain text: the endpoint normalizes and SHA-256 hashes each value before sending it. A value that is already a 64-character hexadecimal SHA-256 hash is sent unchanged.
			 *
			 * Items: A state of the customer, in plain text or as a SHA-256 hash.
			 */
			st?: string[];
			/**
			 * ZIP or postal codes of the customer. For U.S. addresses, use only the first 5 digits. For UK addresses, use the area, district, and sector format. Before hashing, the endpoint converts the value to lowercase and removes spaces and `-`. Send plain text: the endpoint normalizes and SHA-256 hashes each value before sending it. A value that is already a 64-character hexadecimal SHA-256 hash is sent unchanged.
			 *
			 * Items: A ZIP or postal code of the customer, in plain text or as a SHA-256 hash.
			 */
			zp?: string[];
			/**
			 * Countries of the customer as two-letter ISO 3166 alpha-2 codes, for example `US`, `GB`, `JP`. Before hashing, the endpoint converts the value to lowercase. Send plain text: the endpoint normalizes and SHA-256 hashes each value before sending it. A value that is already a 64-character hexadecimal SHA-256 hash is sent unchanged.
			 *
			 * Items: A two-letter ISO 3166 alpha-2 country code, in plain text or as a SHA-256 hash.
			 */
			country?: string[];
			/**
			 * The IP address of the device (not of the server), in IPv4 or IPv6 format. Sent unhashed.
			 */
			client_ip_address?: string;
			/**
			 * The user agent of the device that was used, for example `Chrome/87.0.4180.143`. Recommended for all web and app events. Sent unhashed.
			 */
			client_user_agent?: string;
			/**
			 * A unique ID such as a loyalty card ID or a first-party cookie identifier. The endpoint SHA-256 hashes the value as is. A value that is already a 64-character hexadecimal SHA-256 hash is sent unchanged.
			 */
			external_id?: string;
			/**
			 * The subscription ID of the user who generated the event. Sent unhashed.
			 */
			subscription_id?: string;
			/**
			 * The identifier associated with your Snapchat Lead Ad. Sent unhashed.
			 */
			lead_id?: string;
			/**
			 * Unique application install IDs. Only for app events. Sent unhashed.
			 *
			 * Items: A unique application install ID.
			 */
			anon_id?: string[];
			/**
			 * The mobile advertising ID (IDFA or AAID) in lowercase, with hyphens kept. Sent unhashed.
			 */
			madid?: string;
			/**
			 * The ID associated with an app download event. Sent unhashed.
			 */
			download_id?: string;
			/**
			 * The value of the `ScCid` query parameter of the landing page URL. Improves ad measurement. Sent unhashed.
			 */
			sc_click_id?: string;
			/**
			 * The value of the `_scid` first-party cookie set by the Snap Pixel under your domain. Increases the match rate. Sent unhashed.
			 */
			sc_cookie1?: string;
			/**
			 * The plain-text Identifier for Vendors (IDFV). Highly recommended for app events. Sent unhashed.
			 */
			idfv?: string;
			/**
			 * A unique identifier provided by a partner. Available only to allowlisted partners: Snap rejects the request when the asset is not allowlisted to pass `partner_id`.
			 */
			partner_id?: string;
		};
		/**
		 * Event attributes for Dynamic Ads, Dynamic Travel Ads, and Custom Conversions. For `PURCHASE` events, `currency` and `value` are required.
		 */
		custom_data?: {
			/**
			 * The categories of the items or of the page, for example `shoes`.
			 *
			 * Items: An item or page category.
			 */
			content_category?: string[];
			/**
			 * Product or category identifiers, such as the International Article Number (EAN) or the SKU, for example `sku001`.
			 *
			 * Items: A product or category identifier.
			 */
			content_ids?: string[];
			/**
			 * The name of the page or product associated with the event.
			 */
			content_name?: string;
			/**
			 * What the values in `content_ids` and `contents` represent. Use `product` for individual items and `product_group` for items that have variants, such as size or color.
			 */
			content_type?: '' | 'product' | 'product_group';
			/**
			 * The purchased items, one entry per item.
			 *
			 * Items: A purchased item.
			 */
			contents?: {
				/**
				 * The ID of the item, for example its SKU.
				 */
				id?: string;
				/**
				 * The number of units of the item.
				 */
				quantity?: number;
				/**
				 * The price of one unit of the item.
				 */
				item_price?: number;
				/**
				 * The delivery category of the item.
				 */
				delivery_category?: string;
				/**
				 * The brand of the item.
				 */
				brand?: string;
			}[];
			/**
			 * The ISO 4217 currency code of `value`. Required for `PURCHASE` events.
			 */
			currency?:
				| ''
				| 'USD'
				| 'AED'
				| 'AUD'
				| 'BGN'
				| 'BRL'
				| 'CAD'
				| 'CHF'
				| 'CLP'
				| 'CNY'
				| 'COP'
				| 'CZK'
				| 'DKK'
				| 'EGP'
				| 'EUR'
				| 'GBP'
				| 'GIP'
				| 'HKD'
				| 'HRK'
				| 'HUF'
				| 'IDR'
				| 'ILS'
				| 'INR'
				| 'JPY'
				| 'KRW'
				| 'KWD'
				| 'KZT'
				| 'LBP'
				| 'MXN'
				| 'MYR'
				| 'NGN'
				| 'NOK'
				| 'NZD'
				| 'PEN'
				| 'PHP'
				| 'PKR'
				| 'PLN'
				| 'QAR'
				| 'RON'
				| 'RUB'
				| 'SAR'
				| 'SEK'
				| 'SGD'
				| 'THB'
				| 'TRY'
				| 'TWD'
				| 'TZS'
				| 'UAH'
				| 'VND'
				| 'ZAR'
				| 'ALL'
				| 'BHD'
				| 'DZD'
				| 'GHS'
				| 'IQD'
				| 'ISK'
				| 'JOD'
				| 'KES'
				| 'MAD'
				| 'OMR'
				| 'XOF';
			/**
			 * The monetary value of the event. Required for `PURCHASE` events.
			 */
			value?: number;
			/**
			 * The total number of items, as a string.
			 */
			num_items?: string;
			/**
			 * The ID of the order. For `PURCHASE` events, send the same value as `transaction_id` of the Snap Pixel to deduplicate the purchase.
			 */
			order_id?: string;
			/**
			 * The predicted lifetime value of the conversion.
			 */
			predicted_ltv?: number;
			/**
			 * The text that was searched for.
			 */
			search_string?: string;
			/**
			 * The desired hotel check-in date in the hotel's time zone, in the format `YYYYMMDD`, `YYYY-MM-DD`, `YYYY-MM-DDThh:mmTZD`, or `YYYY-MM-DDThh:mm:ssTZD`.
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
			 * The suggested destinations.
			 *
			 * Items: A suggested destination.
			 */
			suggested_destinations?: string[];
			/**
			 * The IATA code of the destination airport.
			 */
			destination_airport?: string;
			/**
			 * The country of the location the user intends to visit. Sent unhashed.
			 */
			country?: string;
			/**
			 * The city of the location the user intends to visit. Sent unhashed.
			 */
			city?: string;
			/**
			 * The state, district, or region of interest to the user.
			 */
			region?: string;
			/**
			 * The neighborhood the user is interested in.
			 */
			neighborhood?: string;
			/**
			 * The date and time of the start of the travel.
			 */
			departing_departure_date?: string;
			/**
			 * The date and time of the arrival at the destination.
			 */
			departing_arrival_date?: string;
			/**
			 * The date and time of the start of the return journey.
			 */
			returning_departure_date?: string;
			/**
			 * The date and time when the return journey is complete.
			 */
			returning_arrival_date?: string;
			/**
			 * The IATA code of the origin airport.
			 */
			origin_airport?: string;
			/**
			 * The number of adults staying.
			 */
			num_adults?: number;
			/**
			 * The number of children staying.
			 */
			num_children?: number;
			/**
			 * The number of infants staying.
			 */
			num_infants?: number;
			/**
			 * The hotel's score relative to other hotels of the advertiser.
			 */
			hotel_score?: string;
			/**
			 * The postal or ZIP code of the location the user intends to visit.
			 */
			postal_code?: string;
			/**
			 * The preferred neighborhoods for the stay.
			 *
			 * Items: A preferred neighborhood.
			 */
			preferred_neighborhoods?: string[];
			/**
			 * The minimum and maximum hotel star rating the user filters by, for example `["3", "5"]`.
			 *
			 * Items: A hotel star rating.
			 */
			preferred_star_ratings?: string[];
			/**
			 * The suggested hotels.
			 *
			 * Items: A suggested hotel.
			 */
			suggested_hotels?: string[];
			/**
			 * The IDs of the destinations in the catalog.
			 *
			 * Items: The ID of a destination in the catalog.
			 */
			destination_ids?: string[];
			/**
			 * The registration status of the customer. Suggested values: `new`, `returning`, `reactivated`. Matched by the `customer_status` Custom Conversion rule key.
			 */
			status?: string;
			/**
			 * A custom label of the event, for example `in-store` or `back-to-school campaign`. Also usable as the `event_tag` Custom Conversion rule key.
			 */
			event_tag?: string;
			/**
			 * An object with additional custom fields as key-value pairs, for example `{"membership": "gold"}`.
			 */
			custom_fields?: Record<string, JSONValue>;
		};
		/**
		 * App information. Required for `MOBILE_APP` events, including `extinfo`.
		 */
		app_data?: {
			/**
			 * The ID of the app in the app store: numeric for iOS (for example `447188370`) and the package name for Android (for example `com.snapchat.android`). Required for app events.
			 */
			app_id?: string;
			/**
			 * The App Tracking Transparency status of the user: `1` (opt-in) or `0` (opt-out). For users of iOS 14.5 and above, send the user's ATT authorization status.
			 */
			advertiser_tracking_enabled?: '' | 1 | 0;
			/**
			 * Device information of the app event as a list of exactly 16 strings in this order, required for app events. Use an empty string `""` for a missing value; empty strings are kept in place. 0: extinfo version (`a2` for Android, `i2` for iOS), 1: app package name, 2: short version, 3: long version, 4: OS version, 5: device model name, 6: locale, 7: time zone abbreviation, 8: carrier, 9: screen width, 10: screen height, 11: screen density, 12: CPU cores, 13: external storage size in GB, 14: free space on external storage in GB, 15: device time zone. For example, `["i2", "com.some.app", "771", "Version 7.7.1", "10.1.1", "OnePlus6", "en_US", "GMT-1", "TMobile", "1920", "1080", "2.00", "2", "128", "8", "USA/New York"]`.
			 *
			 * Items: One value of the device information, as a string.
			 */
			extinfo?: string[];
		};
	}[];
};

export type ValidateEventsOutput = {
	/**
	 * The validation result of the whole request: `VALID` or `INVALID`.
	 */
	status?: string;
	/**
	 * Whether the events were handled as test events. Always `true` for this endpoint.
	 */
	test_event?: boolean;
	/**
	 * A description of the result, for example `At least one of the events is invalid.`
	 */
	reason?: string;
	/**
	 * The validation result of each event, in the order of the request.
	 *
	 * Items: The validation result of one event.
	 */
	event_logs?: {
		/**
		 * The position of the event in the request, starting at 1.
		 */
		event?: number;
		/**
		 * The validation result of the event: `VALID` or `INVALID`.
		 */
		status?: string;
		/**
		 * The validation errors of the event.
		 */
		errors?: {
			/**
			 * The error codes, for example `517`.
			 *
			 * Items: An error code.
			 */
			codes?: string[];
			/**
			 * The error messages, in the order of `codes`.
			 *
			 * Items: An error message.
			 */
			error_msgs?: string[];
		};
	}[];
};

/**
 * Validate conversion events
 * Validates conversion events without processing them and returns the result of each event.
 */
export async function validateEvents(
	this: EndpointFunctionThis,
	payload: {
		input: ValidateEventsInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<ValidateEventsOutput>> {
	const response = await this.endpointCaller<ValidateEventsOutput>(
		{
			appName: 'snapchat-conversions',
			appVersion: 1,
			endpointName: 'validateEvents',
		},
		payload,
	);
	return response;
}
