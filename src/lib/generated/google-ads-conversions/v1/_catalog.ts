// Generated file. Do not edit by hand.
import type { EndpointsSdkOptions } from '../../../base-endpoints-sdk.ts';
import { BaseEndpointsSdk } from '../../../base-endpoints-sdk.ts';
import type { EndpointCaller } from '../../../shared.ts';

import { uploadCallConversions } from './upload-call-conversions.ts';
import { uploadConversionAdjustments } from './upload-conversion-adjustments.ts';

export type { EndpointsSdkOptions } from '../../../base-endpoints-sdk.ts';
export type {
	UploadCallConversionsInput,
	UploadCallConversionsOutput,
} from './upload-call-conversions.ts';
export type {
	UploadConversionAdjustmentsInput,
	UploadConversionAdjustmentsOutput,
} from './upload-conversion-adjustments.ts';

export const endpoints = (endpointCaller: EndpointCaller) => {
	return {
		uploadCallConversions: uploadCallConversions.bind({ endpointCaller }),
		uploadConversionAdjustments: uploadConversionAdjustments.bind({ endpointCaller }),
	};
};

export class GoogleAdsConversionsV1Sdk extends BaseEndpointsSdk<ReturnType<typeof endpoints>> {
	constructor(options: EndpointsSdkOptions) {
		super(options, endpoints);
	}
}
