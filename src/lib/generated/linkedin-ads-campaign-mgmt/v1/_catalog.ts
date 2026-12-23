// Generated file. Do not edit by hand.
import type { EndpointsSdkOptions } from '../../../base-endpoints-sdk.ts';
import { BaseEndpointsSdk } from '../../../base-endpoints-sdk.ts';
import type { EndpointCaller } from '../../../shared.ts';

import { arbitraryCall } from './arbitrary-call.ts';
import { createCampaign } from './create-campaign.ts';
import { createCreative } from './create-creative.ts';
import { createPost } from './create-post.ts';
import { getAdAccount } from './get-ad-account.ts';
import { getAdAccountUser } from './get-ad-account-user.ts';
import { getAudienceCounts } from './get-audience-counts.ts';
import { getCampaign } from './get-campaign.ts';
import { getCampaignGroup } from './get-campaign-group.ts';
import { getCreative } from './get-creative.ts';
import { getEvent } from './get-event.ts';
import { getPost } from './get-post.ts';
import { listAdAccountUsers } from './list-ad-account-users.ts';
import { searchAdAccounts } from './search-ad-accounts.ts';
import { searchAdTargetingEntities } from './search-ad-targeting-entities.ts';
import { searchCampaignGroups } from './search-campaign-groups.ts';
import { searchCampaigns } from './search-campaigns.ts';
import { searchCreatives } from './search-creatives.ts';
import { updateCampaign } from './update-campaign.ts';
import { updateCreative } from './update-creative.ts';

export type { EndpointsSdkOptions } from '../../../base-endpoints-sdk.ts';
export type { ArbitraryCallInput, ArbitraryCallOutput } from './arbitrary-call.ts';
export type { CreateCampaignInput, CreateCampaignOutput } from './create-campaign.ts';
export type { CreateCreativeInput, CreateCreativeOutput } from './create-creative.ts';
export type { CreatePostInput, CreatePostOutput } from './create-post.ts';
export type { GetAdAccountInput, GetAdAccountOutput } from './get-ad-account.ts';
export type { GetAdAccountUserInput, GetAdAccountUserOutput } from './get-ad-account-user.ts';
export type { GetAudienceCountsInput, GetAudienceCountsOutput } from './get-audience-counts.ts';
export type { GetCampaignInput, GetCampaignOutput } from './get-campaign.ts';
export type { GetCampaignGroupInput, GetCampaignGroupOutput } from './get-campaign-group.ts';
export type { GetCreativeInput, GetCreativeOutput } from './get-creative.ts';
export type { GetEventInput, GetEventOutput } from './get-event.ts';
export type { GetPostInput, GetPostOutput } from './get-post.ts';
export type { ListAdAccountUsersInput, ListAdAccountUsersOutput } from './list-ad-account-users.ts';
export type { SearchAdAccountsInput, SearchAdAccountsOutput } from './search-ad-accounts.ts';
export type {
	SearchAdTargetingEntitiesInput,
	SearchAdTargetingEntitiesOutput,
} from './search-ad-targeting-entities.ts';
export type {
	SearchCampaignGroupsInput,
	SearchCampaignGroupsOutput,
} from './search-campaign-groups.ts';
export type { SearchCampaignsInput, SearchCampaignsOutput } from './search-campaigns.ts';
export type { SearchCreativesInput, SearchCreativesOutput } from './search-creatives.ts';
export type { UpdateCampaignInput, UpdateCampaignOutput } from './update-campaign.ts';
export type { UpdateCreativeInput, UpdateCreativeOutput } from './update-creative.ts';

export const endpoints = (endpointCaller: EndpointCaller) => {
	return {
		arbitraryCall: arbitraryCall.bind({ endpointCaller }),
		createCampaign: createCampaign.bind({ endpointCaller }),
		createCreative: createCreative.bind({ endpointCaller }),
		createPost: createPost.bind({ endpointCaller }),
		getAdAccount: getAdAccount.bind({ endpointCaller }),
		getAdAccountUser: getAdAccountUser.bind({ endpointCaller }),
		getAudienceCounts: getAudienceCounts.bind({ endpointCaller }),
		getCampaign: getCampaign.bind({ endpointCaller }),
		getCampaignGroup: getCampaignGroup.bind({ endpointCaller }),
		getCreative: getCreative.bind({ endpointCaller }),
		getEvent: getEvent.bind({ endpointCaller }),
		getPost: getPost.bind({ endpointCaller }),
		listAdAccountUsers: listAdAccountUsers.bind({ endpointCaller }),
		searchAdAccounts: searchAdAccounts.bind({ endpointCaller }),
		searchAdTargetingEntities: searchAdTargetingEntities.bind({ endpointCaller }),
		searchCampaignGroups: searchCampaignGroups.bind({ endpointCaller }),
		searchCampaigns: searchCampaigns.bind({ endpointCaller }),
		searchCreatives: searchCreatives.bind({ endpointCaller }),
		updateCampaign: updateCampaign.bind({ endpointCaller }),
		updateCreative: updateCreative.bind({ endpointCaller }),
	};
};

export class LinkedinAdsCampaignMgmtV1Sdk extends BaseEndpointsSdk<ReturnType<typeof endpoints>> {
	constructor(options: EndpointsSdkOptions) {
		super(options, endpoints);
	}
}
