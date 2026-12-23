// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult, JSONValue } from '../../../shared.ts';

export type ListAdAccountAdsInput = {
	/**
	 * The Snapchat ID of the ad account. Get it from the listAdAccounts endpoint.
	 */
	ad_account_id: string;
	/**
	 * Set to `true` to return the `deleted` attribute on deleted ads. Only `true` is documented. Cannot be combined with `sort`.
	 */
	read_deleted_entities?: boolean;
	/**
	 * Sort order, newest first: by last update (`updated_at-desc`) or by creation (`created_at-desc`). Without it, Snapchat orders paginated ads by creation time. Cannot be combined with `read_deleted_entities`.
	 */
	sort?: '' | 'updated_at-desc' | 'created_at-desc';
	/**
	 * The number of ads per page, from 50 to 1000. Default 1000.
	 */
	limit?: number;
	/**
	 * Cursor for the next page. Take the `cursor` query value from `paging.next_link` of the previous response.
	 */
	cursor?: string;
};

export type ListAdAccountAdsOutput = {
	/**
	 * The status of the whole request, for example `SUCCESS`. The docs show both `SUCCESS` and `success`, and `ERROR` on failure.
	 */
	request_status?: string;
	/**
	 * The Snapchat ID of this request.
	 */
	request_id?: string;
	/**
	 * Paging details. Empty on the last page.
	 */
	paging?: {
		/**
		 * The full URL of the next page. Its `cursor` query value goes into the `cursor` input of the next call. Missing on the last page.
		 */
		next_link?: string;
	};
	/**
	 * One item per ad.
	 *
	 * Items: The result for one ad.
	 */
	ads?: {
		/**
		 * The status of this item, for example `SUCCESS` or `ERROR`.
		 */
		sub_request_status?: string;
		/**
		 * The error of this item, in the form `Error code: <code>, message: <message> : [<context>]`. Present only when the item failed.
		 */
		sub_request_error_reason?: string;
		/**
		 * The ad.
		 */
		ad?: {
			/**
			 * The Snapchat ID of the ad. Shown in the response examples; the attribute table does not list it.
			 */
			id?: string;
			/**
			 * When the ad was created (ISO 8601). Shown in the response examples.
			 */
			created_at?: string;
			/**
			 * When the ad was last updated (ISO 8601). Shown in the response examples.
			 */
			updated_at?: string;
			/**
			 * The ad name. Maximum 375 characters.
			 */
			name?: string;
			/**
			 * The Snapchat ID of the ad squad that contains the ad.
			 */
			ad_squad_id?: string;
			/**
			 * The Snapchat ID of the creative the ad shows.
			 */
			creative_id?: string;
			/**
			 * The ad status. Values: `ACTIVE`, `PAUSED`.
			 */
			status?: string;
			/**
			 * The ad type. Values: `SNAP_AD`, `APP_INSTALL`, `REMOTE_WEBPAGE`, `DEEP_LINK`, `STORY`, `AD_TO_LENS`, `AD_TO_CALL`, `AD_TO_MESSAGE`, `FILTER`, `LENS`, `LENS_WEB_VIEW`, `LENS_APP_INSTALL`, `LENS_DEEP_LINK`, `COLLECTION`, `LEAD_GENERATION`, `REMINDER`.
			 */
			type?: string;
			/**
			 * How the ad is rendered. The docs give no value list: the examples show `STATIC` and `DYNAMIC`, and the Dynamic Product Ads guide sets `DYNAMIC` for dynamic product ads.
			 */
			render_type?: string;
			/**
			 * Read-only. The ad review status. Values: `PENDING`, `APPROVED`, `REJECTED`.
			 */
			review_status?: string;
			/**
			 * Read-only. The reasons why the ad was rejected, present when `review_status` is `REJECTED`.
			 *
			 * Items: A rejection reason, as free text.
			 */
			review_status_reasons?: string[];
			/**
			 * The delivery status codes of the ad. See [Delivery status](https://developers.snap.com/marketing-api/Ads-API/delivery-status). Common codes: `PENDING`, `VALID`, `INVALID_NOT_ACTIVE`, `INVALID_NOT_EFFECTIVE_ACTIVE`, `INVALID_START_TIME`, `INVALID_END_TIME`, `INVALID_EFFECTIVE_START_TIME`, `INVALID_EFFECTIVE_END_TIME`, `INVALID_EFFECTIVE_DELETED`, `INVALID_EFFECTIVE_INVALID`, `INVALID_START_TIME_AFTER_END_TIME`. Ad codes: `NOT_APPROVED_AD`, `INVALID_NOT_APPROVED_REVIEW_STATUS`, `INVALID_PENDING_REVIEW_STATUS`, `INVALID_DYNAMIC_CONTENT_MARKUP`, `INVALID_UNSUPPORTED_AD_TYPE`, `INVALID_NO_CREATIVE_EFFECTIVE_ACTIVE`, `INVALID_DYNAMIC_FILTER`, `INVALID_CREATIVE_PACKAGING_STATUS`, `INVALID_SKOV_REQUIRES_SKAN`.
			 *
			 * Items: A delivery status code.
			 */
			delivery_status?: string[];
			/**
			 * The name of the paying advertiser or political entity. Inherited from the ad account and cannot be changed. No response example shows it.
			 */
			paying_advertiser_name?: string;
			/**
			 * Third-party swipe tags, run when the user swipes to the attachment. Only approved domains are allowed; see [Approved Third Party Tracking URL domains](https://developers.snap.com/marketing-api/Ads-API/ads#approved-third-party-tracking-url-domains).
			 *
			 * Items: A third-party swipe tag.
			 */
			third_party_on_swipe_tracking_urls?: {
				/**
				 * Metadata of the tracking URL. It is `null` in every example; the docs do not describe it.
				 */
				trackingUrlMetadata?: Record<string, JSONValue>;
				/**
				 * The tracking URL with its macros expanded. Shown only in the response examples.
				 */
				expandedTrackingUrl?: string;
				/**
				 * The tracking URL as it was sent. It can contain macros such as `~.~TIMESTAMP~.~`.
				 */
				tracking_url?: string;
			}[];
			/**
			 * Third-party impression tags, run on each ad impression. Only approved domains are allowed; see [Approved Third Party Tracking URL domains](https://developers.snap.com/marketing-api/Ads-API/ads#approved-third-party-tracking-url-domains).
			 *
			 * Items: A third-party impression tag.
			 */
			third_party_paid_impression_tracking_urls?: {
				/**
				 * Metadata of the tracking URL. It is `null` in every example; the docs do not describe it.
				 */
				trackingUrlMetadata?: Record<string, JSONValue>;
				/**
				 * The tracking URL with its macros expanded. Shown only in the response examples.
				 */
				expandedTrackingUrl?: string;
				/**
				 * The tracking URL as it was sent. It can contain macros such as `~.~TIMESTAMP~.~`.
				 */
				tracking_url?: string;
			}[];
			/**
			 * `true` when the ad is deleted. Returned only when the request sets `read_deleted_entities`.
			 */
			deleted?: boolean;
			/**
			 * Deprecated. Sunset on 1 January 2020; may not be returned. Replaced by `third_party_on_swipe_tracking_urls`; the docs do not give its type.
			 */
			on_swipe_tracking_urls?: Record<string, JSONValue>;
			/**
			 * Deprecated. Sunset on 1 January 2020; may not be returned. Replaced by `third_party_paid_impression_tracking_urls`; the docs do not give its type.
			 */
			third_party_tracking_urls?: Record<string, JSONValue>;
		};
	}[];
};

/**
 * List ads in an ad account
 * Lists the ads in a Snapchat ad account, one page per call.
 */
export async function listAdAccountAds(
	this: EndpointFunctionThis,
	payload: {
		input: ListAdAccountAdsInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<ListAdAccountAdsOutput>> {
	const response = await this.endpointCaller<ListAdAccountAdsOutput>(
		{
			appName: 'snapchat-campaign-management',
			appVersion: 1,
			endpointName: 'listAdAccountAds',
		},
		payload,
	);
	return response;
}
