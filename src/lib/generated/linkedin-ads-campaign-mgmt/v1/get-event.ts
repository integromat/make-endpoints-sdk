// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult, JSONValue } from '../../../shared.ts';

export type GetEventInput = {
	/**
	 * ID of the event, for example `7246559654799892480`. Pass it as a string: event IDs are larger than the numbers JavaScript can represent exactly.
	 */
	id: string;
};

export type GetEventOutput = {
	/**
	 * ID of the event as a string. LinkedIn returns it as a number larger than JavaScript can represent exactly, so this endpoint keeps it as a string.
	 */
	id?: string;
	/**
	 * Name of the event.
	 */
	name?: {
		/**
		 * Map of locale key (for example `en_US`) to the text in that locale.
		 */
		localized?: Record<string, JSONValue>;
		/**
		 * Preferred locale of the text.
		 */
		preferredLocale?: {
			/**
			 * Lowercase two-letter ISO 639 language code, for example `en`.
			 */
			language?: string;
			/**
			 * Uppercase two-letter ISO 3166 country code, for example `US`.
			 */
			country?: string;
		};
	};
	/**
	 * Description of the event. Absent when none was provided.
	 */
	description?: {
		/**
		 * Map of locale key (for example `en_US`) to the text in that locale.
		 */
		localized?: Record<string, JSONValue>;
		/**
		 * Preferred locale of the text.
		 */
		preferredLocale?: {
			/**
			 * Lowercase two-letter ISO 639 language code, for example `en`.
			 */
			language?: string;
			/**
			 * Uppercase two-letter ISO 3166 country code, for example `US`.
			 */
			country?: string;
		};
	};
	/**
	 * URN of the organizer, `urn:li:person:{id}` or `urn:li:organization:{id}`.
	 */
	organizer?: string;
	/**
	 * URL-friendly identifier of the event, unique across all events.
	 */
	vanityName?: string;
	/**
	 * Start time in milliseconds since the epoch.
	 */
	startsAt?: number;
	/**
	 * Whether the event is online or in person. Exactly one member is present.
	 */
	type?: {
		/**
		 * Online event.
		 */
		online?: {
			/**
			 * Streaming format. Exactly one member is present.
			 */
			format?: {
				/**
				 * Event streamed live on LinkedIn.
				 */
				liveVideo?: {
					/**
					 * End time in milliseconds since the epoch.
					 */
					endsAt?: number;
					/**
					 * URN of the live video. Present only in create responses.
					 */
					liveVideo?: string;
					/**
					 * Whether the event is a test event visible only to the organization admins.
					 */
					testEvent?: boolean;
				};
				/**
				 * Event streamed on an external website.
				 */
				external?: {
					/**
					 * End time in milliseconds since the epoch.
					 */
					endsAt?: number;
					/**
					 * URL of the external page hosting the event.
					 */
					url?: string;
				};
			};
		};
		/**
		 * Event held at a physical location.
		 */
		inPerson?: {
			/**
			 * End time in milliseconds since the epoch.
			 */
			endsAt?: number;
			/**
			 * Postal address of the venue.
			 */
			address?: {
				/**
				 * First line of the street address.
				 */
				line1?: string;
				/**
				 * Second line of the street address.
				 */
				line2?: string;
				/**
				 * City of the venue.
				 */
				city?: string;
				/**
				 * State, province or region of the venue.
				 */
				geographicArea?: string;
				/**
				 * Postal code of the venue.
				 */
				postalCode?: string;
				/**
				 * Two-letter ISO 3166-1 country code, for example `US`.
				 */
				country?: string;
			};
			/**
			 * URL of an external page with information about the event.
			 */
			url?: string;
			/**
			 * Additional details about the venue.
			 */
			venueDetails?: {
				/**
				 * Map of locale key (for example `en_US`) to the text in that locale.
				 */
				localized?: Record<string, JSONValue>;
				/**
				 * Preferred locale of the text.
				 */
				preferredLocale?: {
					/**
					 * Lowercase two-letter ISO 639 language code, for example `en`.
					 */
					language?: string;
					/**
					 * Uppercase two-letter ISO 3166 country code, for example `US`.
					 */
					country?: string;
				};
			};
		};
	};
	/**
	 * URN of the background image asset.
	 */
	backgroundImage?: string;
	/**
	 * How a lead generation form was attached at creation.
	 */
	leadGenFormSpec?: {
		/**
		 * Privacy policy URL of a form generated from the template.
		 */
		privacyPolicyUrl?: string;
		/**
		 * URN of the pre-existing lead generation form.
		 */
		leadGenForm?: string;
	};
	/**
	 * Versioned URN of the lead generation form attached to the event.
	 */
	leadGenForm?: string;
	/**
	 * How the event can be discovered. Possible values: `LISTED`, `URL_ONLY`.
	 */
	discoveryMode?: string;
	/**
	 * URN of the LinkedIn post associated with the event, set when the event is posted.
	 */
	ugcPost?: string;
	/**
	 * Whether the event is backed only by a dark post created through sponsored ad workflows (API version 202605 and later).
	 */
	hasDarkUgc?: boolean;
	/**
	 * When and by whom the event was created.
	 */
	created?: {
		/**
		 * Timestamp in milliseconds since the epoch.
		 */
		time?: number;
		/**
		 * URN of the member or system that performed the change, for example `urn:li:person:abc123`.
		 */
		actor?: string;
		/**
		 * URN of the system principal acting on behalf of the actor, when the change was made through LinkedIn tooling. Absent otherwise.
		 */
		impersonator?: string;
	};
	/**
	 * When and by whom the event was last modified.
	 */
	lastModified?: {
		/**
		 * Timestamp in milliseconds since the epoch.
		 */
		time?: number;
		/**
		 * URN of the member or system that performed the change, for example `urn:li:person:abc123`.
		 */
		actor?: string;
		/**
		 * URN of the system principal acting on behalf of the actor, when the change was made through LinkedIn tooling. Absent otherwise.
		 */
		impersonator?: string;
	};
};

/**
 * Get an event
 * Returns a LinkedIn event by its ID.
 */
export async function getEvent(
	this: EndpointFunctionThis,
	payload: {
		input: GetEventInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<GetEventOutput>> {
	const response = await this.endpointCaller<GetEventOutput>(
		{
			appName: 'linkedin-ads-campaign-mgmt',
			appVersion: 1,
			endpointName: 'getEvent',
		},
		payload,
	);
	return response;
}
