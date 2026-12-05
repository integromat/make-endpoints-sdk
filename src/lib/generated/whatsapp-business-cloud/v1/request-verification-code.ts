// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type RequestVerificationCodeInput = {
	/**
	 * The ID of the WhatsApp business phone number (not the phone number itself). Use the listPhoneNumbers endpoint to find it.
	 */
	phone_number_id: string;
	/**
	 * How the verification code is delivered to the phone number.
	 */
	code_method: 'SMS' | 'VOICE';
	/**
	 * The language and locale of the verification message, for example `en` or `en_US`.
	 */
	language: string;
};

export type RequestVerificationCodeOutput = {
	/**
	 * Whether the request was successful.
	 */
	success?: boolean;
};

/**
 * Request verification code
 * Sends a verification code for a business phone number by SMS or voice call.
 */
export async function requestVerificationCode(
	this: EndpointFunctionThis,
	payload: {
		input: RequestVerificationCodeInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<RequestVerificationCodeOutput>> {
	const response = await this.endpointCaller<RequestVerificationCodeOutput>(
		{
			appName: 'whatsapp-business-cloud',
			appVersion: 1,
			endpointName: 'requestVerificationCode',
		},
		payload,
	);
	return response;
}
