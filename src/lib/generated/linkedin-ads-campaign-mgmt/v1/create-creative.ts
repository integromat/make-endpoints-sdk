// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult, JSONValue } from '../../../shared.ts';

export type CreateCreativeInput = {
	/**
	 * Numeric ID of the ad account, for example `512427088`.
	 */
	adAccountId: number;
	/**
	 * URN of the campaign, for example `urn:li:sponsoredCampaign:360035215`.
	 */
	campaign: string;
	/**
	 * Content of the creative as a union object with exactly one member. `reference`: URN of an existing post or InMail content (`urn:li:ugcPost:{id}`, `urn:li:share:{id}` or `urn:li:adInMailContent:{id}`). `eventAd`: `{"post": "urn:li:ugcPost:{id}", "event": "urn:li:event:{id}", "hidePreviewVideo": false}` for an Event Ad. `textAd`: `{"headline": "...", "description": "...", "landingPage": "https://...", "image": "urn:li:image:{id}"}` for a Text Ad. Dynamic ad members `follower`, `jobs`, `spotlight`, a `document` member and `thirdPartyVastTagVideoAd` follow the vendor schema linked in the documentation. Required by LinkedIn.
	 */
	content: Record<string, JSONValue>;
	/**
	 * Status intended by the advertiser. `DRAFT` creates the creative without starting the review; `ACTIVE` submits it for review and serving.
	 */
	intendedStatus?: '' | 'ACTIVE' | 'PAUSED' | 'DRAFT';
	/**
	 * Name of the creative.
	 */
	name?: string;
	/**
	 * Call-to-action of the creative. Required when the campaign objective is `LEAD_GENERATION`.
	 */
	leadgenCallToAction?: {
		/**
		 * URN of the approved lead gen form, for example `urn:li:adForm:1234`. Can be changed only while the creative is in `DRAFT`.
		 */
		destination?: string;
		/**
		 * Label of the call-to-action button.
		 */
		label?:
			| ''
			| 'APPLY'
			| 'DOWNLOAD'
			| 'VIEW_QUOTE'
			| 'LEARN_MORE'
			| 'SIGN_UP'
			| 'SUBSCRIBE'
			| 'REGISTER'
			| 'REQUEST_DEMO'
			| 'JOIN'
			| 'ATTEND'
			| 'UNLOCK_FULL_DOCUMENT'
			| 'SHOP_NOW'
			| 'BUY_NOW'
			| 'SEE_MORE';
	};
};

export type CreateCreativeOutput = {
	/**
	 * URN of the created creative, for example `urn:li:sponsoredCreative:120491345`, taken from the `x-restli-id` response header.
	 */
	id?: string;
};

/**
 * Create a creative
 * Creates a creative in a campaign from a post, an event, text or other content.
 */
export async function createCreative(
	this: EndpointFunctionThis,
	payload: {
		input: CreateCreativeInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<CreateCreativeOutput>> {
	const response = await this.endpointCaller<CreateCreativeOutput>(
		{
			appName: 'linkedin-ads-campaign-mgmt',
			appVersion: 1,
			endpointName: 'createCreative',
		},
		payload,
	);
	return response;
}
