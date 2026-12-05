// Generated file. Do not edit by hand.
import type { EndpointsSdkOptions } from '../../../base-endpoints-sdk.ts';
import { BaseEndpointsSdk } from '../../../base-endpoints-sdk.ts';
import type { EndpointCaller } from '../../../shared.ts';

import { deregisterPhoneNumber } from './deregister-phone-number.ts';
import { enable2SvphoneNumber } from './enable2-svphone-number.ts';
import { getBusinessProfile } from './get-business-profile.ts';
import { getMedia } from './get-media.ts';
import { listMessageTemplates } from './list-message-templates.ts';
import { listPhoneNumbers } from './list-phone-numbers.ts';
import { registerPhoneNumber } from './register-phone-number.ts';
import { requestVerificationCode } from './request-verification-code.ts';
import { sendMessage } from './send-message.ts';
import { updateBusinessProfile } from './update-business-profile.ts';
import { verifyPhoneNumber } from './verify-phone-number.ts';

export type { EndpointsSdkOptions } from '../../../base-endpoints-sdk.ts';
export type {
	DeregisterPhoneNumberInput,
	DeregisterPhoneNumberOutput,
} from './deregister-phone-number.ts';
export type {
	Enable2SVPhoneNumberInput,
	Enable2SVPhoneNumberOutput,
} from './enable2-svphone-number.ts';
export type { GetBusinessProfileInput, GetBusinessProfileOutput } from './get-business-profile.ts';
export type { GetMediaInput, GetMediaOutput } from './get-media.ts';
export type {
	ListMessageTemplatesInput,
	ListMessageTemplatesOutput,
} from './list-message-templates.ts';
export type { ListPhoneNumbersInput, ListPhoneNumbersOutput } from './list-phone-numbers.ts';
export type {
	RegisterPhoneNumberInput,
	RegisterPhoneNumberOutput,
} from './register-phone-number.ts';
export type {
	RequestVerificationCodeInput,
	RequestVerificationCodeOutput,
} from './request-verification-code.ts';
export type { SendMessageInput, SendMessageOutput } from './send-message.ts';
export type {
	UpdateBusinessProfileInput,
	UpdateBusinessProfileOutput,
} from './update-business-profile.ts';
export type { VerifyPhoneNumberInput, VerifyPhoneNumberOutput } from './verify-phone-number.ts';

export const endpoints = (endpointCaller: EndpointCaller) => {
	return {
		deregisterPhoneNumber: deregisterPhoneNumber.bind({ endpointCaller }),
		enable2SvphoneNumber: enable2SvphoneNumber.bind({ endpointCaller }),
		getBusinessProfile: getBusinessProfile.bind({ endpointCaller }),
		getMedia: getMedia.bind({ endpointCaller }),
		listMessageTemplates: listMessageTemplates.bind({ endpointCaller }),
		listPhoneNumbers: listPhoneNumbers.bind({ endpointCaller }),
		registerPhoneNumber: registerPhoneNumber.bind({ endpointCaller }),
		requestVerificationCode: requestVerificationCode.bind({ endpointCaller }),
		sendMessage: sendMessage.bind({ endpointCaller }),
		updateBusinessProfile: updateBusinessProfile.bind({ endpointCaller }),
		verifyPhoneNumber: verifyPhoneNumber.bind({ endpointCaller }),
	};
};

export class WhatsappBusinessCloudV1Sdk extends BaseEndpointsSdk<ReturnType<typeof endpoints>> {
	constructor(options: EndpointsSdkOptions) {
		super(options, endpoints);
	}
}
