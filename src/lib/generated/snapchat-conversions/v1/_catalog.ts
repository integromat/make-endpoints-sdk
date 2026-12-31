// Generated file. Do not edit by hand.
import type { EndpointsSdkOptions } from '../../../base-endpoints-sdk.ts';
import { BaseEndpointsSdk } from '../../../base-endpoints-sdk.ts';
import type { EndpointCaller } from '../../../shared.ts';

import { arbitraryCall } from './arbitrary-call.ts';
import { getTestEventStats } from './get-test-event-stats.ts';
import { listTestEventLogs } from './list-test-event-logs.ts';
import { sendEvents } from './send-events.ts';
import { validateEvents } from './validate-events.ts';

export type { EndpointsSdkOptions } from '../../../base-endpoints-sdk.ts';
export type { ArbitraryCallInput, ArbitraryCallOutput } from './arbitrary-call.ts';
export type { GetTestEventStatsInput, GetTestEventStatsOutput } from './get-test-event-stats.ts';
export type { ListTestEventLogsInput, ListTestEventLogsOutput } from './list-test-event-logs.ts';
export type { SendEventsInput, SendEventsOutput } from './send-events.ts';
export type { ValidateEventsInput, ValidateEventsOutput } from './validate-events.ts';

export const endpoints = (endpointCaller: EndpointCaller) => {
	return {
		arbitraryCall: arbitraryCall.bind({ endpointCaller }),
		getTestEventStats: getTestEventStats.bind({ endpointCaller }),
		listTestEventLogs: listTestEventLogs.bind({ endpointCaller }),
		sendEvents: sendEvents.bind({ endpointCaller }),
		validateEvents: validateEvents.bind({ endpointCaller }),
	};
};

export class SnapchatConversionsV1Sdk extends BaseEndpointsSdk<ReturnType<typeof endpoints>> {
	constructor(options: EndpointsSdkOptions) {
		super(options, endpoints);
	}
}
