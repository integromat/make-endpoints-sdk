// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult, JSONValue } from '../../../shared.ts';

export type GetCreativeInput = {
	/**
	 * Numeric ID of the ad account, for example `512427088`.
	 */
	adAccountId: number;
	/**
	 * URN of the creative, for example `urn:li:sponsoredCreative:119962155`.
	 */
	id: string;
	/**
	 * Comma-separated list of fields to return, for example `id,intendedStatus,metadata`. Omit to return the whole creative. `metadata` exists only on API version 202610 and later; requesting it on the app's version (202605) fails with `400`.
	 */
	fields?: string;
};

export type GetCreativeOutput = {
	/**
	 * URN of the creative, `urn:li:sponsoredCreative:{id}`.
	 */
	id?: string;
	/**
	 * URN of the ad account, `urn:li:sponsoredAccount:{id}`.
	 */
	account?: string;
	/**
	 * URN of the campaign, `urn:li:sponsoredCampaign:{id}`.
	 */
	campaign?: string;
	/**
	 * Name of the creative set by the advertiser.
	 */
	name?: string;
	/**
	 * Status intended by the advertiser. The parent campaign status overrides it in effect. Possible values: `ACTIVE`, `PAUSED`, `DRAFT`, `ARCHIVED`, `CANCELED`, `PENDING_DELETION`, `REMOVED`.
	 */
	intendedStatus?: string;
	/**
	 * Whether the creative is currently being served.
	 */
	isServing?: boolean;
	/**
	 * Whether the creative belongs to a test account.
	 */
	isTest?: boolean;
	/**
	 * Content of the creative as a union object: `reference` (URN of the sponsored post or InMail content), `eventAd` (`post`, `event`, `directSponsoredContent`, `preEventRegistrationImage`, `hidePreviewVideo`, `contentAuthor`), `textAd`, dynamic ad members, or the read-only `standardUpdateAd` / `videoAd` members on newer API versions.
	 */
	content?: Record<string, JSONValue>;
	/**
	 * Call-to-action of a Lead Generation creative.
	 */
	leadgenCallToAction?: {
		/**
		 * URN of the lead gen form that is the destination of the call-to-action button, `urn:li:adForm:{id}`.
		 */
		destination?: string;
		/**
		 * Label of the call-to-action button. Possible values: `APPLY`, `DOWNLOAD`, `VIEW_QUOTE`, `LEARN_MORE`, `SIGN_UP`, `SUBSCRIBE`, `REGISTER`, `REQUEST_DEMO`, `JOIN`, `ATTEND`, `UNLOCK_FULL_DOCUMENT`, `SHOP_NOW`, `BUY_NOW`, `SEE_MORE`.
		 */
		label?: string;
	};
	/**
	 * Creative review status. Absent while the creative is in `DRAFT`.
	 */
	review?: {
		/**
		 * Review status. Possible values: `PENDING`, `APPROVED`, `REJECTED`, `NEEDS_REVIEW`.
		 */
		status?: string;
		/**
		 * Reasons for rejecting the creative, as values of the LinkedIn rejection reason list.
		 *
		 * Items: A rejection reason value.
		 */
		rejectionReasons?: string[];
	};
	/**
	 * Reasons why the creative is not serving. Absent when the creative is serving. Possible values: `STOPPED`, `UNDER_REVIEW`, `REJECTED`, `FORM_HOLD`, `PROCESSING`, `PROCESSING_FAILED`, `REFERRED_CONTENT_QUALITY_HOLD`, `JOB_POSTING_ON_HOLD`, `JOB_POSTING_INVALID`, `CAMPAIGN_STOPPED`, `ACCOUNT_TOTAL_BUDGET_HOLD`, `ACCOUNT_END_DATE_HOLD`, `CAMPAIGN_START_DATE_HOLD`, `CAMPAIGN_END_DATE_HOLD`, `CAMPAIGN_TOTAL_BUDGET_HOLD`, `CAMPAIGN_AUDIENCE_COUNT_HOLD`, `CAMPAIGN_GROUP_START_DATE_HOLD`, `CAMPAIGN_GROUP_END_DATE_HOLD`, `CAMPAIGN_GROUP_TOTAL_BUDGET_HOLD`, `CAMPAIGN_GROUP_STATUS_HOLD`, `ACCOUNT_SERVING_HOLD`.
	 *
	 * Items: A serving hold reason value.
	 */
	servingHoldReasons?: string[];
	/**
	 * Ad-format specific descriptive metadata, returned only when requested in `fields` on API version 202610 or later.
	 */
	metadata?: {
		/**
		 * Ad format of the creative, for example `TEXT_AD` or `SPONSORED_VIDEO`.
		 */
		adFormat?: string;
		/**
		 * Headline of the ad.
		 */
		adHeadline?: string;
		/**
		 * Introductory text of the ad.
		 */
		adIntroductionText?: string;
		/**
		 * Supporting body text of the ad.
		 */
		adLine?: string;
		/**
		 * URL of the primary visual asset of the ad.
		 */
		assetURL?: string;
		/**
		 * Destination URL opened when a member clicks the ad.
		 */
		landingPage?: string;
	};
	/**
	 * Creation time in milliseconds since the epoch.
	 */
	createdAt?: number;
	/**
	 * URN of the person who created the creative.
	 */
	createdBy?: string;
	/**
	 * Last modification time in milliseconds since the epoch.
	 */
	lastModifiedAt?: number;
	/**
	 * URN of the person who last modified the creative.
	 */
	lastModifiedBy?: string;
};

/**
 * Get a creative
 * Returns a creative of an ad account by its URN.
 */
export async function getCreative(
	this: EndpointFunctionThis,
	payload: {
		input: GetCreativeInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<GetCreativeOutput>> {
	const response = await this.endpointCaller<GetCreativeOutput>(
		{
			appName: 'linkedin-ads-campaign-mgmt',
			appVersion: 1,
			endpointName: 'getCreative',
		},
		payload,
	);
	return response;
}
