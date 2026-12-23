// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type ListOrganizationsInput = {
	/**
	 * Set to `true` to also return, for each organization, the ad accounts the connected user can access (in `ad_accounts`, with the user's roles in each). The docs do not state the default; their example without this parameter returns no `ad_accounts`.
	 */
	with_ad_accounts?: boolean;
};

export type ListOrganizationsOutput = {
	/**
	 * The status of the whole request: `SUCCESS` or `ERROR`. The docs also show it in lowercase (`success`).
	 */
	request_status?: string;
	/**
	 * The Snapchat ID of the request.
	 */
	request_id?: string;
	/**
	 * The organizations the connected user belongs to. Not paginated.
	 *
	 * Items: The result for one organization.
	 */
	organizations?: {
		/**
		 * The status of this item: `SUCCESS` or `ERROR`. The docs also show it in lowercase (`success`).
		 */
		sub_request_status?: string;
		/**
		 * The error code and message for this item. Present only when the item failed.
		 */
		sub_request_error_reason?: string;
		/**
		 * The organization. The docs' attribute table lists only `name`; the other fields come from the docs' response examples.
		 */
		organization?: {
			/**
			 * The Snapchat ID of the organization.
			 */
			id?: string;
			/**
			 * When the organization was created (ISO 8601, UTC).
			 */
			created_at?: string;
			/**
			 * When the organization was last updated (ISO 8601, UTC).
			 */
			updated_at?: string;
			/**
			 * The organization name.
			 */
			name?: string;
			/**
			 * The street address of the organization.
			 */
			address_line_1?: string;
			/**
			 * The city of the organization.
			 */
			locality?: string;
			/**
			 * The state or region of the organization, for example `CA`.
			 */
			administrative_district_level_1?: string;
			/**
			 * The country code of the organization, for example `US`.
			 */
			country?: string;
			/**
			 * The postal code of the organization.
			 */
			postal_code?: string;
			/**
			 * The organization type. The docs' examples show `ENTERPRISE`; the full list of values is not documented.
			 */
			type?: string;
			/**
			 * The name of the organization contact. Shown only in the docs' example with `with_ad_accounts` set to `true`.
			 */
			contact_name?: string;
			/**
			 * The email address of the organization contact. Shown only in the docs' example with `with_ad_accounts` set to `true`.
			 */
			contact_email?: string;
			/**
			 * The phone number of the organization contact. Shown only in the docs' example with `with_ad_accounts` set to `true`.
			 */
			contact_phone?: string;
			/**
			 * The tax type, for example `NONE`. The full list of values is not documented. Shown only in the docs' example with `with_ad_accounts` set to `true`.
			 */
			tax_type?: string;
			/**
			 * The version of the terms the organization accepted, as a string (for example `8`). Shown only in the docs' example with `with_ad_accounts` set to `true`.
			 */
			accepted_term_version?: string;
			/**
			 * `true` when the organization is an agency. Shown only in the docs' example with `with_ad_accounts` set to `true`.
			 */
			is_agency?: boolean;
			/**
			 * Organization settings. Shown only in the docs' example with `with_ad_accounts` set to `true`.
			 */
			configuration_settings?: {
				/**
				 * `true` when notifications are on for the organization.
				 */
				notifications_enabled?: boolean;
			};
			/**
			 * The organization state, for example `ACTIVE`. The full list of values is not documented. Shown only in the docs' example with `with_ad_accounts` set to `true`.
			 */
			state?: string;
			/**
			 * The roles of the connected user in the organization, for example `member`. Organization role types: `admin`, `business_admin`, `data_admin`, `agency_admin`, `member`. See [Roles](https://developers.snap.com/marketing-api/Ads-API/roles#organization-roles). Shown only in the docs' example with `with_ad_accounts` set to `true`.
			 *
			 * Items: One organization role type.
			 */
			roles?: string[];
			/**
			 * The ad accounts of the organization that the connected user can access, with the user's roles in each. Returned only when `with_ad_accounts` is `true`.
			 *
			 * Items: A short form of an ad account. Use the getAdAccount endpoint for all fields.
			 */
			ad_accounts?: {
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
				 * The ad account status, for example `ACTIVE`. The full list of values is not documented.
				 */
				status?: string;
				/**
				 * The account currency. Values: `AUD`, `DKK`, `CAD`, `EUR`, `GBP`, `NOK`, `SEK`, `USD`.
				 */
				currency?: string;
				/**
				 * The account time zone, for example `America/Los_Angeles`. The getAdAccount endpoint output lists all documented values.
				 */
				timezone?: string;
				/**
				 * The roles of the connected user in this ad account. Ad account role types: `admin`, `creative`, `general`, `reports`, `audience`, `agency_member`. See [Roles](https://developers.snap.com/marketing-api/Ads-API/roles#ad-account-roles).
				 *
				 * Items: One ad account role type.
				 */
				roles?: string[];
			}[];
			/**
			 * The display name of the connected user in this organization. Shown only in the docs' example with `with_ad_accounts` set to `true`.
			 */
			my_display_name?: string;
			/**
			 * The email address the connected user was invited with. Shown only in the docs' example with `with_ad_accounts` set to `true`.
			 */
			my_invited_email?: string;
			/**
			 * The member ID of the connected user in this organization. Shown only in the docs' example with `with_ad_accounts` set to `true`.
			 */
			my_member_id?: string;
			/**
			 * Tax ID of the organization. Not listed in the Snapchat docs; returned by the API in live responses.
			 */
			tax_id?: string;
			/**
			 * Whether the contact agreed to be contacted by phone. Not listed in the Snapchat docs; returned by the API in live responses.
			 */
			contact_phone_optin?: boolean;
			/**
			 * Business type of the organization. Not listed in the Snapchat docs; returned by the API in live responses.
			 */
			business_type?: string;
			/**
			 * Whether the organization was created by the authenticated user. Not listed in the Snapchat docs; returned by the API in live responses.
			 */
			createdByCaller?: boolean;
			/**
			 * How the organization profile was created. Not listed in the Snapchat docs; returned by the API in live responses.
			 */
			profile_creation_mode?: string;
		};
	}[];
};

/**
 * List organizations
 * Returns the organizations the connected user belongs to, optionally with their ad accounts.
 */
export async function listOrganizations(
	this: EndpointFunctionThis,
	payload: {
		input: ListOrganizationsInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<ListOrganizationsOutput>> {
	const response = await this.endpointCaller<ListOrganizationsOutput>(
		{
			appName: 'snapchat-campaign-management',
			appVersion: 1,
			endpointName: 'listOrganizations',
		},
		payload,
	);
	return response;
}
