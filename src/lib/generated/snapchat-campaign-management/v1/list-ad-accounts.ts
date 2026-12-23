// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult, JSONValue } from '../../../shared.ts';

export type ListAdAccountsInput = {
	/**
	 * The Snapchat ID of the organization. Get it from the listOrganizations endpoint.
	 */
	organization_id: string;
	/**
	 * The number of ad accounts per page, from 50 to 1000. Default: 1000.
	 */
	limit?: number;
	/**
	 * Cursor for the next page. Take the `cursor` query value from `paging.next_link` of the previous response.
	 */
	cursor?: string;
};

export type ListAdAccountsOutput = {
	/**
	 * The status of the whole request: `SUCCESS` or `ERROR`. The docs also show it in lowercase (`success`).
	 */
	request_status?: string;
	/**
	 * The Snapchat ID of the request.
	 */
	request_id?: string;
	/**
	 * Paging details. Empty or missing on the last page.
	 */
	paging?: {
		/**
		 * The full URL of the next page. Its `cursor` query value is the `cursor` input of the next call. Missing on the last page.
		 */
		next_link?: string;
	};
	/**
	 * The ad accounts on this page, ordered by creation time.
	 *
	 * Items: The result for one ad account.
	 */
	adaccounts?: {
		/**
		 * The status of this item: `SUCCESS` or `ERROR`. The docs also show it in lowercase (`success`).
		 */
		sub_request_status?: string;
		/**
		 * The error code and message for this item. Present only when the item failed.
		 */
		sub_request_error_reason?: string;
		/**
		 * The ad account.
		 */
		adaccount?: {
			/**
			 * The Snapchat ID of the ad account.
			 */
			id?: string;
			/**
			 * When the ad account was created (ISO 8601, UTC).
			 */
			created_at?: string;
			/**
			 * When the ad account was last updated (ISO 8601, UTC).
			 */
			updated_at?: string;
			/**
			 * The ad account name.
			 */
			name?: string;
			/**
			 * The account type. Values: `DIRECT`, `PARTNER`.
			 */
			type?: string;
			/**
			 * The ad account status. Not in the docs' attribute table: the docs' examples show `ACTIVE` and `PENDING`, and the full list of values is not documented.
			 */
			status?: string;
			/**
			 * The Snapchat ID of the organization that owns the ad account.
			 */
			organization_id?: string;
			/**
			 * The Snapchat IDs of the funding sources of the ad account.
			 *
			 * Items: The Snapchat ID of a funding source.
			 */
			funding_source_ids?: string[];
			/**
			 * The account currency. Values: `AUD`, `DKK`, `CAD`, `EUR`, `GBP`, `NOK`, `SEK`, `USD`.
			 */
			currency?: string;
			/**
			 * The account time zone. Snapchat stores all times in UTC. Values: `Africa/Cairo`, `Africa/Johannesburg`, `America/Anchorage`, `America/Cancun`, `America/Chicago`, `America/Dawson`, `America/Dawson_Creek`, `America/Denver`, `America/Edmonton`, `America/Halifax`, `America/Hermosillo`, `America/Los_Angeles`, `America/Mazatlan`, `America/Mexico_City`, `America/Montevideo`, `America/New_York`, `America/Phoenix`, `America/Rainy_River`, `America/Regina`, `America/Tijuana`, `America/Toronto`, `America/Vancouver`, `Asia/Amman`, `Asia/Beirut`, `Asia/Dubai`, `Asia/Hong_Kong`, `Asia/Irkutsk`, `Asia/Jerusalem`, `Asia/Kamchatka`, `Asia/Krasnoyarsk`, `Asia/Magadan`, `Asia/Nicosia`, `Asia/Omsk`, `Asia/Qatar`, `Asia/Riyadh`, `Asia/Shanghai`, `Asia/Singapore`, `Asia/Vladivostok`, `Asia/Yakutsk`, `Asia/Yekaterinburg`, `Atlantic/Canary`, `Australia/Perth`, `Australia/Sydney`, `Europe/Amsterdam`, `Europe/Berlin`, `Europe/Brussels`, `Europe/Dublin`, `Europe/Helsinki`, `Europe/Istanbul`, `Europe/Kaliningrad`, `Europe/London`, `Europe/Luxembourg`, `Europe/Madrid`, `Europe/Malta`, `Europe/Moscow`, `Europe/Oslo`, `Europe/Paris`, `Europe/Rome`, `Europe/Samara`, `Europe/Stockholm`, `Europe/Vienna`, `Europe/Vilnius`, `Europe/Warsaw`, `Europe/Zurich`, `Pacific/Auckland`, `Pacific/Honolulu`, `UTC`.
			 */
			timezone?: string;
			/**
			 * The name of the advertiser.
			 */
			advertiser?: string;
			/**
			 * Read-only. The organization ID of the selected advertiser.
			 */
			advertiser_organization_id?: string;
			/**
			 * The Snapchat ID of the billing center of the ad account. Not in the docs' attribute table; shown in the update table and the examples.
			 */
			billing_center_id?: string;
			/**
			 * The billing type. Values: `IO`, `REVOLVING`.
			 */
			billing_type?: string;
			/**
			 * The lifetime spend cap of the account in micro-currency: 1.00 in the account currency is 1000000. Used when `billing_type` is `IO`. See [Monetary values](https://developers.snap.com/marketing-api/Ads-API/monetary-values).
			 */
			lifetime_spend_cap_micro?: number;
			/**
			 * `true` for a test ad account. Test ad accounts can never serve live ads.
			 */
			test?: boolean;
			/**
			 * The name of the paying advertiser or political entity. Set on ad accounts with political or advocacy ads. Up to 32 characters.
			 */
			paying_advertiser_name?: string;
			/**
			 * Regulation settings. Set on ad accounts with credit, housing or employment ads.
			 */
			regulations?: {
				/**
				 * `true` when the ad account runs credit, housing or employment ads. It cannot be changed after it is set to `true`.
				 */
				restricted_delivery_signals?: boolean;
			};
			/**
			 * `true` when the ad account is owned by an agency that buys ads for an advertiser.
			 */
			agency_representing_client?: boolean;
			/**
			 * The country of the advertiser the agency represents. Value: `FR`. Required when `agency_representing_client` is `true` and the advertiser is based in France or targets ads to audiences in France.
			 */
			client_based_in_country?: string;
			/**
			 * `true` when the agency pays the invoices, `false` when the advertiser pays them. Required when `agency_representing_client` is `true` and the advertiser is based in France or targets ads to audiences in France.
			 */
			client_paying_invoices?: boolean;
			/**
			 * Details of the advertiser the agency represents. Required when `agency_representing_client` is `true` and the advertiser is based in France or targets ads to audiences in France.
			 */
			agency_client_metadata?: {
				/**
				 * The name of the advertiser.
				 */
				name?: string;
				/**
				 * The email address of the advertiser.
				 */
				email?: string;
				/**
				 * The street address of the advertiser.
				 */
				address_line_1?: string;
				/**
				 * The city of the advertiser.
				 */
				city?: string;
				/**
				 * The region of the advertiser, for example `FR-O`.
				 */
				administrative_district_level_1?: string;
				/**
				 * The country code of the advertiser, for example `FR`.
				 */
				country?: string;
				/**
				 * The postal code of the advertiser.
				 */
				zipcode?: string;
				/**
				 * The tax ID of the advertiser, for example `FR12345678900`.
				 */
				tax_id?: string;
			};
			/**
			 * Read-only. Delivery status codes of the ad account. Possible values: `PENDING`, `VALID`, `INVALID_NOT_ACTIVE`, `INVALID_NOT_EFFECTIVE_ACTIVE`, `INVALID_START_TIME`, `INVALID_END_TIME`, `INVALID_EFFECTIVE_START_TIME`, `INVALID_EFFECTIVE_END_TIME`, `INVALID_EFFECTIVE_DELETED`, `INVALID_EFFECTIVE_INVALID`, `INVALID_START_TIME_AFTER_END_TIME`, `NOT_ACTIVE_ORGANIZATION`, `NOT_ENTERPRISE_ORGANIZATION`, `TEST_AD_ACCOUNT`, `INVALID_REMAINING_AD_ACCOUNT_BUDGET`, `INVALID_AD_ACCOUNT_LIFETIME_SPEND_CAP`, `INVALID_OVER_BUDGET_AD_ACCOUNT_FINALIZED_LIFETIME_SPEND`, `INVALID_OVER_BUDGET_AD_ACCOUNT_REALTIME_LIFETIME_SPEND`. See [Delivery status](https://developers.snap.com/marketing-api/Ads-API/delivery-status).
			 *
			 * Items: One delivery status code.
			 */
			delivery_status?: string[];
			/**
			 * The brand name. Shown only in the docs' example for updating the lifetime spend cap; not in the attribute table.
			 */
			brand_name?: string;
			/**
			 * Business email preferences of the ad account, as an object (returned empty in live tests). Not listed in the Snapchat docs; returned by the API in live responses.
			 */
			business_email_preferences?: Record<string, JSONValue>;
			/**
			 * ID of the app that created the ad account. Not listed in the Snapchat docs; returned by the API in update responses.
			 */
			created_by_app_id?: string;
			/**
			 * The user who created the ad account. Not listed in the Snapchat docs; returned by the API in update responses.
			 */
			created_by_user?: string;
			/**
			 * ID of the app that last updated the ad account. Not listed in the Snapchat docs; returned by the API in update responses.
			 */
			last_updated_by_app_id?: string;
			/**
			 * The user who last updated the ad account. Not listed in the Snapchat docs; returned by the API in update responses.
			 */
			last_updated_by_user?: string;
		};
	}[];
};

/**
 * List ad accounts
 * Returns one page of the ad accounts in an organization.
 */
export async function listAdAccounts(
	this: EndpointFunctionThis,
	payload: {
		input: ListAdAccountsInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<ListAdAccountsOutput>> {
	const response = await this.endpointCaller<ListAdAccountsOutput>(
		{
			appName: 'snapchat-campaign-management',
			appVersion: 1,
			endpointName: 'listAdAccounts',
		},
		payload,
	);
	return response;
}
