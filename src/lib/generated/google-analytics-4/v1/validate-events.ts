// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult, JSONValue } from '../../../shared.ts';

export type ValidateEventsInput = {
	/**
	 * The Measurement Protocol API secret of the data stream. Create it in Google Analytics under **Admin > Data streams > choose your stream > Measurement Protocol API secrets**.
	 */
	api_secret: string;
	/**
	 * The events to send. Up to 25 events per request.
	 *
	 * @minItems 1
	 * @maxItems 25
	 *
	 * Items: An event.
	 */
	events: [
		{
			/**
			 * The name of the event, for example `purchase` or `level_up`. 40 characters or fewer, starting with a letter; [reserved event names](https://developers.google.com/analytics/devguides/collection/protocol/ga4/reference#reserved_names) are rejected.
			 */
			name: string;
			/**
			 * The event parameters as a JSON object of parameter names and values, for example `{"currency": "USD", "value": 30.03, "session_id": "123", "engagement_time_msec": 100}`. Up to 25 parameters per event. Names are 40 characters or fewer; values 100 characters or fewer (500 for Google Analytics 360). Include `session_id` and `engagement_time_msec` for the event to count in Realtime and engagement reports. `timestamp_micros` overrides the event time.
			 */
			params?: Record<string, JSONValue>;
		},
		...{
			/**
			 * The name of the event, for example `purchase` or `level_up`. 40 characters or fewer, starting with a letter; [reserved event names](https://developers.google.com/analytics/devguides/collection/protocol/ga4/reference#reserved_names) are rejected.
			 */
			name: string;
			/**
			 * The event parameters as a JSON object of parameter names and values, for example `{"currency": "USD", "value": 30.03, "session_id": "123", "engagement_time_msec": 100}`. Up to 25 parameters per event. Names are 40 characters or fewer; values 100 characters or fewer (500 for Google Analytics 360). Include `session_id` and `engagement_time_msec` for the event to count in Realtime and engagement reports. `timestamp_micros` overrides the event time.
			 */
			params?: Record<string, JSONValue>;
		}[],
	];
	/**
	 * The measurement ID of a web data stream, for example `G-XXXXXXXXXX`. Found under **Admin > Data streams > choose your stream > Measurement ID**. Required for web streams, together with `client_id`; leave empty for Firebase app streams.
	 */
	measurement_id?: string;
	/**
	 * The Firebase app ID of an app data stream. Found in the Firebase console under **Project settings > General > Your apps > App ID**. Required for app streams, together with `app_instance_id`; leave empty for web streams.
	 */
	firebase_app_id?: string;
	/**
	 * Uniquely identifies a user instance of a web client (the gtag.js `client_id`). Required with `measurement_id`. Not the same as `app_instance_id`.
	 */
	client_id?: string;
	/**
	 * Uniquely identifies a specific installation of a Firebase app, retrieved with the Firebase SDK. Required with `firebase_app_id`. Not the same as `firebase_app_id` or `client_id`.
	 */
	app_instance_id?: string;
	/**
	 * A unique identifier for the user, for cross-platform analysis. UTF-8 characters only. Recommended whenever `user_data` is sent.
	 */
	user_id?: string;
	/**
	 * A Unix timestamp in microseconds (not milliseconds) for the time of the events, for example `1795773600000000`. Set it only for events that happened in the past, up to 72 hours ago. Event and user property timestamps override it.
	 */
	timestamp_micros?: number;
	/**
	 * The user properties as a JSON object where each key is a property name and each value is an object with `value`, for example `{"customer_tier": {"value": "premium"}}`. Up to 25 user properties. Names are 24 characters or fewer, values 36 characters or fewer.
	 */
	user_properties?: Record<string, JSONValue>;
	/**
	 * [User-provided data](https://developers.google.com/analytics/devguides/collection/ga4/uid-data) that identifies the user. Email addresses, phone numbers, names, and streets must be normalized, hashed with SHA-256, and hex-encoded before they are sent.
	 */
	user_data?: {
		/**
		 * Up to 3 hashed email addresses of the user. Before hashing: lowercase, remove spaces, and for `gmail.com` and `googlemail.com` remove the periods before `@`.
		 *
		 * @maxItems 3
		 *
		 * Items: A hex-encoded SHA-256 hash of a normalized email address.
		 */
		sha256_email_address?: [] | [string] | [string, string] | [string, string, string];
		/**
		 * Up to 3 hashed phone numbers of the user. Before hashing: format in E.164 (remove all non-digit characters and add the `+` prefix).
		 *
		 * @maxItems 3
		 *
		 * Items: A hex-encoded SHA-256 hash of an E.164 phone number.
		 */
		sha256_phone_number?: [] | [string] | [string, string] | [string, string, string];
		/**
		 * Up to 2 physical addresses of the user.
		 *
		 * @maxItems 2
		 *
		 * Items: A physical address of the user.
		 */
		address?:
			| []
			| [
					{
						/**
						 * Hashed first name. Before hashing: remove digits and symbols, lowercase, and trim spaces.
						 */
						sha256_first_name?: string;
						/**
						 * Hashed last name. Before hashing: remove digits and symbols, lowercase, and trim spaces.
						 */
						sha256_last_name?: string;
						/**
						 * Hashed street and number. Before hashing: remove symbols, lowercase, and trim spaces.
						 */
						sha256_street?: string;
						/**
						 * City, not hashed. Remove digits and symbols, lowercase, and trim spaces.
						 */
						city?: string;
						/**
						 * State or territory, not hashed. Remove digits and symbols, lowercase, and trim spaces.
						 */
						region?: string;
						/**
						 * Postal code, not hashed. Remove `.` and `~` characters and trim spaces.
						 */
						postal_code?: string;
						/**
						 * Country code in ISO 3166-1 alpha-2 format, for example `US`.
						 */
						country?: string;
					},
			  ]
			| [
					{
						/**
						 * Hashed first name. Before hashing: remove digits and symbols, lowercase, and trim spaces.
						 */
						sha256_first_name?: string;
						/**
						 * Hashed last name. Before hashing: remove digits and symbols, lowercase, and trim spaces.
						 */
						sha256_last_name?: string;
						/**
						 * Hashed street and number. Before hashing: remove symbols, lowercase, and trim spaces.
						 */
						sha256_street?: string;
						/**
						 * City, not hashed. Remove digits and symbols, lowercase, and trim spaces.
						 */
						city?: string;
						/**
						 * State or territory, not hashed. Remove digits and symbols, lowercase, and trim spaces.
						 */
						region?: string;
						/**
						 * Postal code, not hashed. Remove `.` and `~` characters and trim spaces.
						 */
						postal_code?: string;
						/**
						 * Country code in ISO 3166-1 alpha-2 format, for example `US`.
						 */
						country?: string;
					},
					{
						/**
						 * Hashed first name. Before hashing: remove digits and symbols, lowercase, and trim spaces.
						 */
						sha256_first_name?: string;
						/**
						 * Hashed last name. Before hashing: remove digits and symbols, lowercase, and trim spaces.
						 */
						sha256_last_name?: string;
						/**
						 * Hashed street and number. Before hashing: remove symbols, lowercase, and trim spaces.
						 */
						sha256_street?: string;
						/**
						 * City, not hashed. Remove digits and symbols, lowercase, and trim spaces.
						 */
						city?: string;
						/**
						 * State or territory, not hashed. Remove digits and symbols, lowercase, and trim spaces.
						 */
						region?: string;
						/**
						 * Postal code, not hashed. Remove `.` and `~` characters and trim spaces.
						 */
						postal_code?: string;
						/**
						 * Country code in ISO 3166-1 alpha-2 format, for example `US`.
						 */
						country?: string;
					},
			  ];
	};
	/**
	 * Consent settings for the request. If empty, Google Analytics uses the consent settings of the corresponding online interactions.
	 */
	consent?: {
		/**
		 * Consent for sending the user data of this request to Google for advertising purposes.
		 */
		ad_user_data?: '' | 'GRANTED' | 'DENIED';
		/**
		 * Consent for personalized advertising for the user.
		 */
		ad_personalization?: '' | 'GRANTED' | 'DENIED';
	};
	/**
	 * Geographic information of the request. Takes precedence over `ip_override`. Provide at least `country_id` and `region_id`.
	 */
	user_location?: {
		/**
		 * The city name. For a US city, also set `country_id` and `region_id`.
		 */
		city?: string;
		/**
		 * The ISO 3166 country and subdivision, for example `US-CA` or `GB-LND`.
		 */
		region_id?: string;
		/**
		 * The country in ISO 3166-1 alpha-2 format, for example `US` or `FR`.
		 */
		country_id?: string;
		/**
		 * The subcontinent in UN M49 format, for example `021`.
		 */
		subcontinent_id?: string;
		/**
		 * The continent in UN M49 format, for example `019`.
		 */
		continent_id?: string;
	};
	/**
	 * An IP address Google Analytics uses to derive the geographic information of the request. Ignored when `user_location` is set.
	 */
	ip_override?: string;
	/**
	 * Device information of the request. Provide at least `category`.
	 */
	device?: {
		/**
		 * The device category, for example `desktop`, `tablet`, `mobile`, or `smart TV`.
		 */
		category?: string;
		/**
		 * The language in ISO 639-1 format, for example `en` or `en-US`.
		 */
		language?: string;
		/**
		 * The screen resolution as `WIDTHxHEIGHT`, for example `1280x2856`.
		 */
		screen_resolution?: string;
		/**
		 * The operating system or platform, for example `MacOS`.
		 */
		operating_system?: string;
		/**
		 * The version of the operating system, for example `13.5`.
		 */
		operating_system_version?: string;
		/**
		 * The device model, for example `Pixel 9 Pro`.
		 */
		model?: string;
		/**
		 * The device brand, for example `Google`.
		 */
		brand?: string;
		/**
		 * The browser brand or type, for example `Chrome`.
		 */
		browser?: string;
		/**
		 * The browser version, for example `136.0.7103.60`.
		 */
		browser_version?: string;
	};
	/**
	 * `RELAXED` (the default) rejects only malformed requests. `ENFORCE_RECOMMENDATIONS` also rejects events and parameters with the wrong type, over the limits, or with a timestamp older than 72 hours.
	 */
	validation_behavior?: '' | 'RELAXED' | 'ENFORCE_RECOMMENDATIONS';
};

export type ValidateEventsOutput = {
	/**
	 * The problems found in the request. Empty when the request is valid.
	 *
	 * Items: A problem found in the request.
	 */
	validationMessages?: {
		/**
		 * The path to the field that was invalid, for example `events`.
		 */
		fieldPath?: string;
		/**
		 * A description of the problem.
		 */
		description?: string;
		/**
		 * The type of the problem. Possible values: `VALUE_INVALID`, `VALUE_REQUIRED`, `NAME_INVALID`, `NAME_RESERVED`, `VALUE_OUT_OF_BOUNDS`, `EXCEEDED_MAX_ENTITIES`, `NAME_DUPLICATED`.
		 */
		validationCode?: string;
	}[];
};

/**
 * Validate events
 * Validates a Measurement Protocol events payload without recording the events.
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
			appName: 'google-analytics-4',
			appVersion: 1,
			endpointName: 'validateEvents',
		},
		payload,
	);
	return response;
}
