// Generated file. Do not edit by hand.
import type { EndpointsSdkOptions } from '../../../base-endpoints-sdk.ts';
import { BaseEndpointsSdk } from '../../../base-endpoints-sdk.ts';
import type { EndpointCaller } from '../../../shared.ts';

import { arbitraryCall } from './arbitrary-call.ts';
import { createAnEvent } from './create-an-event.ts';
import { getMetadata } from './get-metadata.ts';
import { listAccountSummaries } from './list-account-summaries.ts';
import { runPivotReport } from './run-pivot-report.ts';
import { runReport } from './run-report.ts';
import { validateEvents } from './validate-events.ts';

export type { EndpointsSdkOptions } from '../../../base-endpoints-sdk.ts';
export type { ArbitraryCallInput, ArbitraryCallOutput } from './arbitrary-call.ts';
export type { CreateAnEventInput, CreateAnEventOutput } from './create-an-event.ts';
export type { GetMetadataInput, GetMetadataOutput } from './get-metadata.ts';
export type {
	ListAccountSummariesInput,
	ListAccountSummariesOutput,
} from './list-account-summaries.ts';
export type { RunPivotReportInput, RunPivotReportOutput } from './run-pivot-report.ts';
export type { RunReportInput, RunReportOutput } from './run-report.ts';
export type { ValidateEventsInput, ValidateEventsOutput } from './validate-events.ts';

export const endpoints = (endpointCaller: EndpointCaller) => {
	return {
		arbitraryCall: arbitraryCall.bind({ endpointCaller }),
		createAnEvent: createAnEvent.bind({ endpointCaller }),
		getMetadata: getMetadata.bind({ endpointCaller }),
		listAccountSummaries: listAccountSummaries.bind({ endpointCaller }),
		runPivotReport: runPivotReport.bind({ endpointCaller }),
		runReport: runReport.bind({ endpointCaller }),
		validateEvents: validateEvents.bind({ endpointCaller }),
	};
};

export class GoogleAnalytics4V1Sdk extends BaseEndpointsSdk<ReturnType<typeof endpoints>> {
	constructor(options: EndpointsSdkOptions) {
		super(options, endpoints);
	}
}
