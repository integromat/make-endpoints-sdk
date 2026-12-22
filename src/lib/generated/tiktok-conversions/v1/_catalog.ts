// Generated file. Do not edit by hand.
import type { EndpointsSdkOptions } from '../../../base-endpoints-sdk.ts';
import { BaseEndpointsSdk } from '../../../base-endpoints-sdk.ts';
import type { EndpointCaller } from '../../../shared.ts';

import { arbitraryCall } from './arbitrary-call.ts';
import { listAdvertisers } from './list-advertisers.ts';
import { listApps } from './list-apps.ts';
import { listCrmEventSets } from './list-crm-event-sets.ts';
import { listOfflineEventSets } from './list-offline-event-sets.ts';
import { listPixels } from './list-pixels.ts';
import { reportEvents } from './report-events.ts';

export type { EndpointsSdkOptions } from '../../../base-endpoints-sdk.ts';
export type { ArbitraryCallInput, ArbitraryCallOutput } from './arbitrary-call.ts';
export type { ListAdvertisersInput, ListAdvertisersOutput } from './list-advertisers.ts';
export type { ListAppsInput, ListAppsOutput } from './list-apps.ts';
export type { ListCrmEventSetsInput, ListCrmEventSetsOutput } from './list-crm-event-sets.ts';
export type {
	ListOfflineEventSetsInput,
	ListOfflineEventSetsOutput,
} from './list-offline-event-sets.ts';
export type { ListPixelsInput, ListPixelsOutput } from './list-pixels.ts';
export type { ReportEventsInput, ReportEventsOutput } from './report-events.ts';

export const endpoints = (endpointCaller: EndpointCaller) => {
	return {
		arbitraryCall: arbitraryCall.bind({ endpointCaller }),
		listAdvertisers: listAdvertisers.bind({ endpointCaller }),
		listApps: listApps.bind({ endpointCaller }),
		listCrmEventSets: listCrmEventSets.bind({ endpointCaller }),
		listOfflineEventSets: listOfflineEventSets.bind({ endpointCaller }),
		listPixels: listPixels.bind({ endpointCaller }),
		reportEvents: reportEvents.bind({ endpointCaller }),
	};
};

export class TiktokConversionsV1Sdk extends BaseEndpointsSdk<ReturnType<typeof endpoints>> {
	constructor(options: EndpointsSdkOptions) {
		super(options, endpoints);
	}
}
