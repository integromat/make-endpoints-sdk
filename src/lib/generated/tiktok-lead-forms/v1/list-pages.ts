// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type ListPagesInput = {
	/**
	 * The ID of the ad account whose pages you want to list. Send either `advertiser_id` or `library_id`. Get advertiser IDs with the listAdvertisers endpoint.
	 */
	advertiser_id?: string;
	/**
	 * The ID of a Business Center form library whose pages you want to list. Send either `advertiser_id` or `library_id`. Get library IDs with the listFormLibraries endpoint.
	 */
	library_id?: string;
	/**
	 * Returns only pages with this status.
	 */
	status?: '' | 'EDITED' | 'PUBLISHED';
	/**
	 * Returns only pages last updated in this time range. When you send it, send both `start` and `end`.
	 */
	update_time_range?: {
		/**
		 * The start of the range, in the format `YYYY-MM-DD HH:MM:SS` (UTC). For example, `2024-01-01 00:00:00`. Required when `update_time_range` is sent.
		 */
		start?: string;
		/**
		 * The end of the range, in the format `YYYY-MM-DD HH:MM:SS` (UTC). For example, `2024-01-31 23:59:59`. Required when `update_time_range` is sent.
		 */
		end?: string;
	};
	/**
	 * Returns only pages of this type. TikTok uses `LEAD_GEN` (Instant Form) when neither `business_type` nor `business_types` is sent. Ignored when `business_types` is sent.
	 */
	business_type?:
		| ''
		| 'LEAD_GEN'
		| 'STORE_FRONT'
		| 'APP_PROFILE_PAGE'
		| 'TIKTOK_INSTANT_PAGE'
		| 'SHOP_ADS_PLP'
		| 'SHOP_ADS_PDP'
		| 'POP_UP_FORM';
	/**
	 * Returns only pages of these types. When sent, `business_type` is ignored.
	 */
	business_types?:
		| ''
		| 'LEAD_GEN'
		| 'STORE_FRONT'
		| 'APP_PROFILE_PAGE'
		| 'TIKTOK_INSTANT_PAGE'
		| 'SHOP_ADS_PLP'
		| 'SHOP_ADS_PDP'
		| 'POP_UP_FORM';
	/**
	 * The page number to return. Default: `1`.
	 */
	page?: number;
	/**
	 * The number of pages to return per page of results. Default: `10`. Maximum: `100`.
	 */
	page_size?: number;
};

export type ListPagesOutput = {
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
		 * The pages.
		 *
		 * Items: A page, such as an Instant Form.
		 */
		list?: {
			/**
			 * The page ID. For an Instant Form, this is the form ID.
			 */
			page_id?: string;
			/**
			 * The page status: `EDITED` (draft) or `PUBLISHED` (ready).
			 */
			status?: string;
			/**
			 * The preview link of the page. It is generated when the page is ready and is empty while the page is a draft.
			 */
			preview_url?: string;
			/**
			 * The ID of the template that the page uses.
			 */
			template_id?: string;
			/**
			 * The name of the template type that the page uses.
			 */
			template_name?: string;
			/**
			 * The campaign objectives that the page template is compatible with. Returned only when the page has a template that is compatible with certain objectives. Values: `APP_PROMOTION`, `WEB_CONVERSIONS`, `LEAD_GENERATION`, `TRAFFIC`, `REACH`, `VIDEO_VIEWS`, `ENGAGEMENT`, `PRODUCT_SALES`, `RF_REACH`.
			 *
			 * Items: A campaign objective.
			 */
			supported_objectives?: string[];
			/**
			 * The preview thumbnail image of the page.
			 */
			thumbnail?: string;
			/**
			 * When the page was created, in the format `YYYY-MM-DD HH:MM:SS` (UTC).
			 */
			create_time?: string;
			/**
			 * When the page was last updated, in the format `YYYY-MM-DD HH:MM:SS` (UTC).
			 */
			update_time?: string;
			/**
			 * When the page was published, in the format `YYYY-MM-DD HH:MM:SS` (UTC).
			 */
			publish_time?: string;
			/**
			 * The ID of the app specified in the page. Returned for App Profile Pages and for TikTok Instant Pages that specify an app.
			 */
			app_id?: string;
			/**
			 * Whether the TikTok Instant Page contains a Custom Product Page. Returned only for TikTok Instant Pages.
			 */
			has_cpp?: boolean;
			/**
			 * The destination URLs. Returned for Instant Forms, App Profile Pages, and TikTok Instant Pages.
			 *
			 * Items: A destination URL.
			 */
			destination_urls?: string[];
			/**
			 * The instant messaging app associated with the TikTok Instant Page: `MESSENGER`, `WHATSAPP`, or `IM_URL` (no app associated).
			 */
			messaging_app_type?: string;
			/**
			 * The ID of the instant messaging app account: the Facebook Page ID for `MESSENGER`, the WhatsApp phone number for `WHATSAPP`, and an empty string for `IM_URL`.
			 */
			messaging_app_account_id?: string;
			/**
			 * Whether the page has been transferred to a Business Center: `UNSET` or `TRANSFERRED`.
			 */
			transfer_status?: string;
			/**
			 * The ID of the user who created the page.
			 */
			user_id?: string;
			/**
			 * Whether the Storefront Page is associated with an ad. A Storefront Page can be associated with one ad only.
			 */
			is_associated?: boolean;
			/**
			 * The ID of the page that this page was duplicated from.
			 */
			duplicate_id?: string;
		}[];
		/**
		 * The paging information.
		 */
		page_info?: {
			/**
			 * The current page number.
			 */
			page?: number;
			/**
			 * The page size.
			 */
			page_size?: number;
			/**
			 * The total number of results.
			 */
			total_number?: number;
			/**
			 * The total number of pages.
			 */
			total_page?: number;
		};
	};
};

/**
 * List pages
 * Lists the Instant Forms and other pages of an ad account or a form library.
 */
export async function listPages(
	this: EndpointFunctionThis,
	payload: {
		input: ListPagesInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<ListPagesOutput>> {
	const response = await this.endpointCaller<ListPagesOutput>(
		{
			appName: 'tiktok-lead-forms',
			appVersion: 1,
			endpointName: 'listPages',
		},
		payload,
	);
	return response;
}
