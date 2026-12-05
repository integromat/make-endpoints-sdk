// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type VerifyPhoneNumberInput = {
	/**
	 * The ID of the WhatsApp business phone number (not the phone number itself). Use the listPhoneNumbers endpoint to find it.
	 */
	phone_number_id: string;
	/**
	 * The verification code received by SMS or voice call after calling the requestVerificationCode endpoint. Send the digits only, without hyphens.
	 */
	code: string;
};

export type VerifyPhoneNumberOutput = {
	/**
	 * Whether the request was successful.
	 */
	success?: boolean;
	/**
	 * The ID of the phone number that was verified.
	 */
	id?: string;
};

/**
 * Verify phone number
 * Verifies ownership of a business phone number with the code received by SMS or voice call.
 */
export async function verifyPhoneNumber(
	this: EndpointFunctionThis,
	payload: {
		input: VerifyPhoneNumberInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<VerifyPhoneNumberOutput>> {
	const response = await this.endpointCaller<VerifyPhoneNumberOutput>(
		{
			appName: 'whatsapp-business-cloud',
			appVersion: 1,
			endpointName: 'verifyPhoneNumber',
		},
		payload,
	);
	return response;
}
