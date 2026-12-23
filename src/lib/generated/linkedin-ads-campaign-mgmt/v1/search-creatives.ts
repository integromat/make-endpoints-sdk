// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult, JSONValue } from '../../../shared.ts';

export type SearchCreativesInput = {
	/**
	 * Numeric ID of the ad account, for example `512427088`.
	 */
	adAccountId: number;
	/**
	 * Return only creatives of any of these campaigns.
	 *
	 * Items: URN of a campaign, for example `urn:li:sponsoredCampaign:360035215`.
	 */
	campaigns?: string[];
	/**
	 * Return only creatives with any of these URNs.
	 *
	 * Items: URN of a creative, for example `urn:li:sponsoredCreative:119962155`.
	 */
	creatives?: string[];
	/**
	 * Return only creatives sponsoring any of these posts.
	 *
	 * Items: URN of a share or post, for example `urn:li:ugcPost:6778045555198214144`.
	 */
	contentReferences?: string[];
	/**
	 * Return only creatives with any of these intended statuses.
	 */
	intendedStatuses?:
		| ''
		| 'ACTIVE'
		| 'PAUSED'
		| 'DRAFT'
		| 'ARCHIVED'
		| 'CANCELED'
		| 'PENDING_DELETION'
		| 'REMOVED';
	/**
	 * Return only creatives whose lead gen call-to-action points to any of these forms.
	 *
	 * Items: URN of a lead gen form, for example `urn:li:adForm:1234`.
	 */
	leadgenCreativeCallToActionDestinations?: string[];
	/**
	 * Set to true to return only creatives of test accounts, false for only non-test accounts. When omitted both are returned.
	 */
	isTestAccount?: boolean;
	/**
	 * Sort order of the results by creative ID. LinkedIn defaults to `ASCENDING`.
	 */
	sortOrder?: '' | 'ASCENDING' | 'DESCENDING';
	/**
	 * Number of elements to return. LinkedIn defaults to 100. Maximum 100.
	 */
	pageSize?: number;
	/**
	 * Token from `metadata.nextPageToken` of the previous response to fetch the next page.
	 */
	pageToken?: string;
};

export type SearchCreativesOutput = {
	/**
	 * Creatives matching the search.
	 *
	 * Items: A creative.
	 */
	elements?: {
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
	}[];
	/**
	 * Cursor paging metadata of the search response.
	 */
	metadata?: {
		/**
		 * Token to pass as `pageToken` to fetch the next page. Absent or null on the last page.
		 */
		nextPageToken?: string;
	};
	/**
	 * Legacy index paging block LinkedIn still returns next to the cursor metadata. `start` and `count` do not reflect `pageSize`; use `metadata.nextPageToken` to page.
	 */
	paging?: {
		/**
		 * Legacy page size.
		 */
		count?: number;
		/**
		 * Legacy start index.
		 */
		start?: number;
		/**
		 * Paging links. Usually empty.
		 *
		 * Items: A paging link object.
		 */
		links?: Record<string, JSONValue>[];
	};
};

/**
 * Search creatives
 * Searches the creatives of an ad account by campaign, creative, content reference, intended status, lead gen form or test flag.
 */
export async function searchCreatives(
	this: EndpointFunctionThis,
	payload: {
		input: SearchCreativesInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<SearchCreativesOutput>> {
	const response = await this.endpointCaller<SearchCreativesOutput>(
		{
			appName: 'linkedin-ads-campaign-mgmt',
			appVersion: 1,
			endpointName: 'searchCreatives',
		},
		payload,
	);
	return response;
}
