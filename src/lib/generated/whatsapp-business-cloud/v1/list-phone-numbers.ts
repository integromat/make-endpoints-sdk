// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type ListPhoneNumbersInput = {
	/**
	 * The ID of the WhatsApp Business Account. Omit to use the account of the connection.
	 */
	waba_id?: string;
	/**
	 * The phone number fields to return. Omit to return the default fields, which depend on the account. For example `id`, `display_phone_number`, `verified_name`, `quality_rating`, `code_verification_status`, `platform_type`, `throughput`, `last_onboarded_time`, and `webhook_configuration`.
	 */
	fields?:
		| ''
		| 'id'
		| 'display_phone_number'
		| 'verified_name'
		| 'status'
		| 'quality_rating'
		| 'country_code'
		| 'country_dial_code'
		| 'code_verification_status'
		| 'account_mode'
		| 'host_platform'
		| 'messaging_limit_tier'
		| 'is_official_business_account'
		| 'platform_type'
		| 'throughput'
		| 'last_onboarded_time'
		| 'webhook_configuration';
	/**
	 * A JSON-encoded array of filter conditions, each with `field`, `operator`, and `value`. Supported fields: `account_mode`, `messaging_limit_tier`, `is_official_business_account`. For example `[{"field":"account_mode","operator":"EQUAL","value":"LIVE"}]`.
	 */
	filtering?: string;
	/**
	 * The sort field and direction. Omit to sort by last onboarded time, newest first.
	 */
	sort?:
		| ''
		| 'creation_time_ascending'
		| 'creation_time_descending'
		| 'last_onboarded_time_ascending'
		| 'last_onboarded_time_descending';
	/**
	 * The maximum number of phone numbers to return per page, from 1 to 100.
	 */
	limit?: number;
	/**
	 * The cursor of the next page, from `paging.cursors.after` of a previous response.
	 */
	after?: string;
	/**
	 * The cursor of the previous page, from `paging.cursors.before` of a previous response.
	 */
	before?: string;
};

export type ListPhoneNumbersOutput = {
	/**
	 * The phone numbers.
	 *
	 * Items: A business phone number.
	 */
	data?: {
		/**
		 * The ID of the phone number, used as `phone_number_id` by other endpoints.
		 */
		id?: string;
		/**
		 * The phone number in international format.
		 */
		display_phone_number?: string;
		/**
		 * The verified business display name.
		 */
		verified_name?: string;
		/**
		 * The connection status of the phone number. One of `BANNED`, `CONNECTED`, `DELETED`, `DISCONNECTED`, `FLAGGED`, `MIGRATED`, `PENDING`, `RATE_LIMITED`, `RESTRICTED`.
		 */
		status?: string;
		/**
		 * The quality rating based on recent user feedback. `NA` and `UNKNOWN` mean the rating is not determined yet. One of `GREEN`, `YELLOW`, `RED`, `NA`, `UNKNOWN`.
		 */
		quality_rating?: string;
		/**
		 * The ISO 3166-1 alpha-2 country code.
		 */
		country_code?: string;
		/**
		 * The country calling code.
		 */
		country_dial_code?: string;
		/**
		 * Whether the ownership of the phone number is verified. One of `VERIFIED`, `NOT_VERIFIED`, `EXPIRED`.
		 */
		code_verification_status?: string;
		/**
		 * Whether the phone number is live or in the sandbox. One of `LIVE`, `SANDBOX`.
		 */
		account_mode?: string;
		/**
		 * The platform that hosts the phone number. One of `CLOUD_API`, `ON_PREMISE`, `NOT_APPLICABLE`.
		 */
		host_platform?: string;
		/**
		 * The maximum number of unique users the number can message outside a customer service window in 24 hours. One of `TIER_50`, `TIER_250`, `TIER_1K`, `TIER_10K`, `TIER_100K`, `TIER_UNLIMITED`.
		 */
		messaging_limit_tier?: string;
		/**
		 * Whether the phone number is an Official Business Account.
		 */
		is_official_business_account?: boolean;
		/**
		 * The API the phone number is registered with. `NOT_APPLICABLE` means the number is not registered with Cloud API or On-Premises API. One of `CLOUD_API`, `ON_PREMISE`, `NOT_APPLICABLE`.
		 */
		platform_type?: string;
		/**
		 * The Cloud API throughput of the phone number.
		 */
		throughput?: {
			/**
			 * The throughput level. For example `STANDARD`.
			 */
			level?: string;
		};
		/**
		 * When the phone number was added to the WhatsApp Business Account by completing Embedded Signup.
		 */
		last_onboarded_time?: string;
		/**
		 * The callback URLs that receive the webhooks of the phone number.
		 */
		webhook_configuration?: {
			/**
			 * The callback URL of the app.
			 */
			application?: string;
			/**
			 * The alternate callback URL of the WhatsApp Business Account. Returned only when one is set.
			 */
			whatsapp_business_account?: string;
			/**
			 * The alternate callback URL of the phone number. Returned only when one is set.
			 */
			phone_number?: string;
		};
	}[];
	/**
	 * The pagination information.
	 */
	paging?: {
		/**
		 * The page cursors.
		 */
		cursors?: {
			/**
			 * The cursor of the start of this page. Pass it as `before` to get the previous page.
			 */
			before?: string;
			/**
			 * The cursor of the end of this page. Pass it as `after` to get the next page.
			 */
			after?: string;
		};
		/**
		 * The URL of the next page. Missing on the last page.
		 */
		next?: string;
		/**
		 * The URL of the previous page. Missing on the first page.
		 */
		previous?: string;
	};
};

/**
 * List phone numbers
 * Returns the business phone numbers of a WhatsApp Business Account.
 */
export async function listPhoneNumbers(
	this: EndpointFunctionThis,
	payload: {
		input: ListPhoneNumbersInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<ListPhoneNumbersOutput>> {
	const response = await this.endpointCaller<ListPhoneNumbersOutput>(
		{
			appName: 'whatsapp-business-cloud',
			appVersion: 1,
			endpointName: 'listPhoneNumbers',
		},
		payload,
	);
	return response;
}
