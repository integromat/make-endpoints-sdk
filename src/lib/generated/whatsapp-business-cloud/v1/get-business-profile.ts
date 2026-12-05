// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type GetBusinessProfileInput = {
	/**
	 * The ID of the WhatsApp business phone number (not the phone number itself). Use the listPhoneNumbers endpoint to find it.
	 */
	phone_number_id: string;
	/**
	 * The business profile fields to return. Omit to return all fields.
	 */
	fields?:
		| ''
		| 'about'
		| 'address'
		| 'description'
		| 'email'
		| 'messaging_product'
		| 'profile_picture_url'
		| 'vertical'
		| 'websites';
};

export type GetBusinessProfileOutput = {
	/**
	 * The business profile. The list contains one item.
	 *
	 * Items: The WhatsApp business profile of the phone number.
	 */
	data?: {
		/**
		 * The text shown in the business profile's About section.
		 */
		about?: string;
		/**
		 * The address of the business.
		 */
		address?: string;
		/**
		 * The description of the business.
		 */
		description?: string;
		/**
		 * The contact email address of the business.
		 */
		email?: string;
		/**
		 * The messaging product. Always `whatsapp`.
		 */
		messaging_product?: string;
		/**
		 * The URL of the profile picture.
		 */
		profile_picture_url?: string;
		/**
		 * The industry of the business. `UNDEFINED` when no industry is set. One of `OTHER`, `AUTO`, `BEAUTY`, `APPAREL`, `EDU`, `ENTERTAIN`, `EVENT_PLAN`, `FINANCE`, `GROCERY`, `GOVT`, `HOTEL`, `HEALTH`, `NONPROFIT`, `PROF_SERVICES`, `RETAIL`, `TRAVEL`, `RESTAURANT`, `ALCOHOL`, `ONLINE_GAMBLING`, `PHYSICAL_GAMBLING`, `OTC_DRUGS`, `UNDEFINED`.
		 */
		vertical?: string;
		/**
		 * The websites of the business.
		 *
		 * Items: A website URL of the business.
		 */
		websites?: string[];
	}[];
};

/**
 * Get business profile
 * Returns the WhatsApp business profile of a business phone number.
 */
export async function getBusinessProfile(
	this: EndpointFunctionThis,
	payload: {
		input: GetBusinessProfileInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<GetBusinessProfileOutput>> {
	const response = await this.endpointCaller<GetBusinessProfileOutput>(
		{
			appName: 'whatsapp-business-cloud',
			appVersion: 1,
			endpointName: 'getBusinessProfile',
		},
		payload,
	);
	return response;
}
