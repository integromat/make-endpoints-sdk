// Generated file. Do not edit by hand.
import type { EndpointsSdkOptions } from '../../../base-endpoints-sdk.ts';
import { BaseEndpointsSdk } from '../../../base-endpoints-sdk.ts';
import type { EndpointCaller } from '../../../shared.ts';

import { arbitraryCall } from './arbitrary-call.ts';
import { listAdvertisers } from './list-advertisers.ts';
import { listBusinessCenters } from './list-business-centers.ts';
import { runSyncReport } from './run-sync-report.ts';

export type { EndpointsSdkOptions } from '../../../base-endpoints-sdk.ts';
export type { ArbitraryCallInput, ArbitraryCallOutput } from './arbitrary-call.ts';
export type { ListAdvertisersInput, ListAdvertisersOutput } from './list-advertisers.ts';
export type {
	ListBusinessCentersInput,
	ListBusinessCentersOutput,
} from './list-business-centers.ts';
export type { RunSyncReportInput, RunSyncReportOutput } from './run-sync-report.ts';

export const endpoints = (endpointCaller: EndpointCaller) => {
	return {
		arbitraryCall: arbitraryCall.bind({ endpointCaller }),
		listAdvertisers: listAdvertisers.bind({ endpointCaller }),
		listBusinessCenters: listBusinessCenters.bind({ endpointCaller }),
		runSyncReport: runSyncReport.bind({ endpointCaller }),
	};
};

export class TiktokReportsV1Sdk extends BaseEndpointsSdk<ReturnType<typeof endpoints>> {
	constructor(options: EndpointsSdkOptions) {
		super(options, endpoints);
	}
}
