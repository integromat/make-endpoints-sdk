// Generated file. Do not edit by hand.
import type { EndpointsSdkOptions } from '../../../base-endpoints-sdk.ts';
import { BaseEndpointsSdk } from '../../../base-endpoints-sdk.ts';
import type { EndpointCaller } from '../../../shared.ts';

import { mutateAdGroupCriteria } from './mutate-ad-group-criteria.ts';
import { mutateAdGroups } from './mutate-ad-groups.ts';
import { mutateCampaignBudgets } from './mutate-campaign-budgets.ts';
import { mutateCampaignLabels } from './mutate-campaign-labels.ts';
import { mutateCampaignSharedSets } from './mutate-campaign-shared-sets.ts';
import { mutateCampaigns } from './mutate-campaigns.ts';
import { mutateGoogleAds } from './mutate-google-ads.ts';
import { mutateSharedCriteria } from './mutate-shared-criteria.ts';

export type { EndpointsSdkOptions } from '../../../base-endpoints-sdk.ts';
export type {
	MutateAdGroupCriteriaInput,
	MutateAdGroupCriteriaOutput,
} from './mutate-ad-group-criteria.ts';
export type { MutateAdGroupsInput, MutateAdGroupsOutput } from './mutate-ad-groups.ts';
export type {
	MutateCampaignBudgetsInput,
	MutateCampaignBudgetsOutput,
} from './mutate-campaign-budgets.ts';
export type {
	MutateCampaignLabelsInput,
	MutateCampaignLabelsOutput,
} from './mutate-campaign-labels.ts';
export type {
	MutateCampaignSharedSetsInput,
	MutateCampaignSharedSetsOutput,
} from './mutate-campaign-shared-sets.ts';
export type { MutateCampaignsInput, MutateCampaignsOutput } from './mutate-campaigns.ts';
export type { MutateGoogleAdsInput, MutateGoogleAdsOutput } from './mutate-google-ads.ts';
export type {
	MutateSharedCriteriaInput,
	MutateSharedCriteriaOutput,
} from './mutate-shared-criteria.ts';

export const endpoints = (endpointCaller: EndpointCaller) => {
	return {
		mutateAdGroupCriteria: mutateAdGroupCriteria.bind({ endpointCaller }),
		mutateAdGroups: mutateAdGroups.bind({ endpointCaller }),
		mutateCampaignBudgets: mutateCampaignBudgets.bind({ endpointCaller }),
		mutateCampaignLabels: mutateCampaignLabels.bind({ endpointCaller }),
		mutateCampaigns: mutateCampaigns.bind({ endpointCaller }),
		mutateCampaignSharedSets: mutateCampaignSharedSets.bind({ endpointCaller }),
		mutateGoogleAds: mutateGoogleAds.bind({ endpointCaller }),
		mutateSharedCriteria: mutateSharedCriteria.bind({ endpointCaller }),
	};
};

export class GoogleAdsCampaignManagementV1Sdk extends BaseEndpointsSdk<
	ReturnType<typeof endpoints>
> {
	constructor(options: EndpointsSdkOptions) {
		super(options, endpoints);
	}
}
