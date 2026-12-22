// Generated file. Do not edit by hand.
import type { EndpointsSdkOptions } from '../../../base-endpoints-sdk.ts';
import { BaseEndpointsSdk } from '../../../base-endpoints-sdk.ts';
import type { EndpointCaller } from '../../../shared.ts';

import { arbitraryCall } from './arbitrary-call.ts';
import { getLead } from './get-lead.ts';
import { getLeadFields } from './get-lead-fields.ts';
import { listAdvertisers } from './list-advertisers.ts';
import { listFormLibraries } from './list-form-libraries.ts';
import { listPages } from './list-pages.ts';

export type { EndpointsSdkOptions } from '../../../base-endpoints-sdk.ts';
export type { ArbitraryCallInput, ArbitraryCallOutput } from './arbitrary-call.ts';
export type { GetLeadInput, GetLeadOutput } from './get-lead.ts';
export type { GetLeadFieldsInput, GetLeadFieldsOutput } from './get-lead-fields.ts';
export type { ListAdvertisersInput, ListAdvertisersOutput } from './list-advertisers.ts';
export type { ListFormLibrariesInput, ListFormLibrariesOutput } from './list-form-libraries.ts';
export type { ListPagesInput, ListPagesOutput } from './list-pages.ts';

export const endpoints = (endpointCaller: EndpointCaller) => {
	return {
		arbitraryCall: arbitraryCall.bind({ endpointCaller }),
		getLead: getLead.bind({ endpointCaller }),
		getLeadFields: getLeadFields.bind({ endpointCaller }),
		listAdvertisers: listAdvertisers.bind({ endpointCaller }),
		listFormLibraries: listFormLibraries.bind({ endpointCaller }),
		listPages: listPages.bind({ endpointCaller }),
	};
};

export class TiktokLeadFormsV1Sdk extends BaseEndpointsSdk<ReturnType<typeof endpoints>> {
	constructor(options: EndpointsSdkOptions) {
		super(options, endpoints);
	}
}
