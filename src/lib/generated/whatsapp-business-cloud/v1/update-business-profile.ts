// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type UpdateBusinessProfileInput = {
	/**
	 * The ID of the WhatsApp business phone number (not the phone number itself). Use the listPhoneNumbers endpoint to find it.
	 */
	phone_number_id: string;
	/**
	 * The text shown in the business profile's About section. 1 to 139 characters. Emojis are supported, Markdown is not. Can be set only while the phone number is registered (see the registerPhoneNumber endpoint).
	 */
	about?: string;
	/**
	 * The address of the business. Maximum 256 characters.
	 */
	address?: string;
	/**
	 * The description of the business. Maximum 512 characters.
	 */
	description?: string;
	/**
	 * The contact email address of the business. Maximum 128 characters.
	 */
	email?: string;
	/**
	 * The handle of an image uploaded with the [Resumable Upload API](https://developers.facebook.com/docs/graph-api/guides/upload), used as the new profile picture.
	 */
	profile_picture_handle?: string;
	/**
	 * The industry of the business. Send an empty string to clear the category.
	 */
	vertical?:
		| ''
		| 'OTHER'
		| 'AUTO'
		| 'BEAUTY'
		| 'APPAREL'
		| 'EDU'
		| 'ENTERTAIN'
		| 'EVENT_PLAN'
		| 'FINANCE'
		| 'GROCERY'
		| 'GOVT'
		| 'HOTEL'
		| 'HEALTH'
		| 'NONPROFIT'
		| 'PROF_SERVICES'
		| 'RETAIL'
		| 'TRAVEL'
		| 'RESTAURANT'
		| 'ALCOHOL'
		| 'ONLINE_GAMBLING'
		| 'PHYSICAL_GAMBLING'
		| 'OTC_DRUGS';
	/**
	 * The websites of the business. Maximum 2 websites. Each URL must start with `http://` or `https://` and have at most 256 characters. The list replaces the current websites.
	 *
	 * @maxItems 2
	 *
	 * Items: A website URL of the business, starting with `http://` or `https://`. Maximum 256 characters.
	 */
	websites?: [] | [string] | [string, string];
};

export type UpdateBusinessProfileOutput = {
	/**
	 * Whether the request was successful.
	 */
	success?: boolean;
};

/**
 * Update business profile
 * Updates the WhatsApp business profile of a business phone number.
 */
export async function updateBusinessProfile(
	this: EndpointFunctionThis,
	payload: {
		input: UpdateBusinessProfileInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<UpdateBusinessProfileOutput>> {
	const response = await this.endpointCaller<UpdateBusinessProfileOutput>(
		{
			appName: 'whatsapp-business-cloud',
			appVersion: 1,
			endpointName: 'updateBusinessProfile',
		},
		payload,
	);
	return response;
}
