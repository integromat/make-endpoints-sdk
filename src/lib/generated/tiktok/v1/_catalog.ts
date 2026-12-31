// Generated file. Do not edit by hand.
import type { EndpointsSdkOptions } from '../../../base-endpoints-sdk.ts';
import { BaseEndpointsSdk } from '../../../base-endpoints-sdk.ts';
import type { EndpointCaller } from '../../../shared.ts';

import { arbitraryCall } from './arbitrary-call.ts';
import { listAdGroups } from './list-ad-groups.ts';
import { listAds } from './list-ads.ts';
import { listAdvertisers } from './list-advertisers.ts';
import { listCampaigns } from './list-campaigns.ts';
import { runSyncReport } from './run-sync-report.ts';
import { updateAdGroupBudget } from './update-ad-group-budget.ts';
import { updateAdGroupStatus } from './update-ad-group-status.ts';
import { updateAdStatus } from './update-ad-status.ts';
import { updateCampaign } from './update-campaign.ts';
import { updateCampaignStatus } from './update-campaign-status.ts';

export type { EndpointsSdkOptions } from '../../../base-endpoints-sdk.ts';
export type { ArbitraryCallInput, ArbitraryCallOutput } from './arbitrary-call.ts';
export type { ListAdGroupsInput, ListAdGroupsOutput } from './list-ad-groups.ts';
export type { ListAdsInput, ListAdsOutput } from './list-ads.ts';
export type { ListAdvertisersInput, ListAdvertisersOutput } from './list-advertisers.ts';
export type { ListCampaignsInput, ListCampaignsOutput } from './list-campaigns.ts';
export type { RunSyncReportInput, RunSyncReportOutput } from './run-sync-report.ts';
export type {
	UpdateAdGroupBudgetInput,
	UpdateAdGroupBudgetOutput,
} from './update-ad-group-budget.ts';
export type {
	UpdateAdGroupStatusInput,
	UpdateAdGroupStatusOutput,
} from './update-ad-group-status.ts';
export type { UpdateAdStatusInput, UpdateAdStatusOutput } from './update-ad-status.ts';
export type { UpdateCampaignInput, UpdateCampaignOutput } from './update-campaign.ts';
export type {
	UpdateCampaignStatusInput,
	UpdateCampaignStatusOutput,
} from './update-campaign-status.ts';

export const endpoints = (endpointCaller: EndpointCaller) => {
	return {
		arbitraryCall: arbitraryCall.bind({ endpointCaller }),
		listAdGroups: listAdGroups.bind({ endpointCaller }),
		listAds: listAds.bind({ endpointCaller }),
		listAdvertisers: listAdvertisers.bind({ endpointCaller }),
		listCampaigns: listCampaigns.bind({ endpointCaller }),
		runSyncReport: runSyncReport.bind({ endpointCaller }),
		updateAdGroupBudget: updateAdGroupBudget.bind({ endpointCaller }),
		updateAdGroupStatus: updateAdGroupStatus.bind({ endpointCaller }),
		updateAdStatus: updateAdStatus.bind({ endpointCaller }),
		updateCampaign: updateCampaign.bind({ endpointCaller }),
		updateCampaignStatus: updateCampaignStatus.bind({ endpointCaller }),
	};
};

export class TiktokV1Sdk extends BaseEndpointsSdk<ReturnType<typeof endpoints>> {
	constructor(options: EndpointsSdkOptions) {
		super(options, endpoints);
	}
}
