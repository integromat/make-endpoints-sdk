// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type UpdateCreativeInput = {
	/**
	 * Numeric ID of the ad account, for example `512427088`.
	 */
	adAccountId: number;
	/**
	 * URN of the creative, for example `urn:li:sponsoredCreative:119962155`.
	 */
	id: string;
	/**
	 * New intended status. A creative under review cannot be paused (LinkedIn answers `400`); `CANCELED` hides the creative from campaign listings; `PENDING_DELETION` starts the deletion of a non-draft creative.
	 */
	intendedStatus?:
		| ''
		| 'ACTIVE'
		| 'PAUSED'
		| 'ARCHIVED'
		| 'CANCELED'
		| 'DRAFT'
		| 'PENDING_DELETION';
	/**
	 * New name of the creative.
	 */
	name?: string;
	/**
	 * New call-to-action. The object is replaced as a whole, so send `destination` and `label` together. `destination` can be changed only while the creative is in `DRAFT`.
	 */
	leadgenCallToAction?: {
		/**
		 * URN of the approved lead gen form, for example `urn:li:adForm:1234`.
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
	/**
	 * For an Event Ad creative of a live video event with a lead gen form: hide the sneak peek of the live video.
	 */
	hidePreviewVideo?: boolean;
};

export type UpdateCreativeOutput = Record<string, never>;

/**
 * Update a creative
 * Partially updates the status, name, lead gen call to action or event preview of a creative.
 */
export async function updateCreative(
	this: EndpointFunctionThis,
	payload: {
		input: UpdateCreativeInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<UpdateCreativeOutput>> {
	const response = await this.endpointCaller<UpdateCreativeOutput>(
		{
			appName: 'linkedin-ads-campaign-mgmt',
			appVersion: 1,
			endpointName: 'updateCreative',
		},
		payload,
	);
	return response;
}
