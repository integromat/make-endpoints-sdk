// Generated file. Do not edit by hand.
import type { EndpointsSdkOptions } from '../../../base-endpoints-sdk.ts';
import { BaseEndpointsSdk } from '../../../base-endpoints-sdk.ts';
import type { EndpointCaller } from '../../../shared.ts';

import { arbitraryCall } from './arbitrary-call.ts';
import { createAdSquad } from './create-ad-squad.ts';
import { createCampaign } from './create-campaign.ts';
import { createOrganizationMember } from './create-organization-member.ts';
import { deleteAd } from './delete-ad.ts';
import { deleteAdSquad } from './delete-ad-squad.ts';
import { deleteCampaign } from './delete-campaign.ts';
import { deleteOrganizationMember } from './delete-organization-member.ts';
import { getAd } from './get-ad.ts';
import { getAdAccount } from './get-ad-account.ts';
import { getAdSquad } from './get-ad-squad.ts';
import { getCampaign } from './get-campaign.ts';
import { getOrganizationMember } from './get-organization-member.ts';
import { listAdAccountAdSquads } from './list-ad-account-ad-squads.ts';
import { listAdAccountAds } from './list-ad-account-ads.ts';
import { listAdAccounts } from './list-ad-accounts.ts';
import { listAdSquadAds } from './list-ad-squad-ads.ts';
import { listCampaignAdSquads } from './list-campaign-ad-squads.ts';
import { listCampaignAds } from './list-campaign-ads.ts';
import { listCampaigns } from './list-campaigns.ts';
import { listOrganizationMembers } from './list-organization-members.ts';
import { listOrganizations } from './list-organizations.ts';
import { updateAdAccount } from './update-ad-account.ts';
import { updateAdSquad } from './update-ad-squad.ts';
import { updateCampaign } from './update-campaign.ts';

export type { EndpointsSdkOptions } from '../../../base-endpoints-sdk.ts';
export type { ArbitraryCallInput, ArbitraryCallOutput } from './arbitrary-call.ts';
export type { CreateAdSquadInput, CreateAdSquadOutput } from './create-ad-squad.ts';
export type { CreateCampaignInput, CreateCampaignOutput } from './create-campaign.ts';
export type {
	CreateOrganizationMemberInput,
	CreateOrganizationMemberOutput,
} from './create-organization-member.ts';
export type { DeleteAdInput, DeleteAdOutput } from './delete-ad.ts';
export type { DeleteAdSquadInput, DeleteAdSquadOutput } from './delete-ad-squad.ts';
export type { DeleteCampaignInput, DeleteCampaignOutput } from './delete-campaign.ts';
export type {
	DeleteOrganizationMemberInput,
	DeleteOrganizationMemberOutput,
} from './delete-organization-member.ts';
export type { GetAdInput, GetAdOutput } from './get-ad.ts';
export type { GetAdAccountInput, GetAdAccountOutput } from './get-ad-account.ts';
export type { GetAdSquadInput, GetAdSquadOutput } from './get-ad-squad.ts';
export type { GetCampaignInput, GetCampaignOutput } from './get-campaign.ts';
export type {
	GetOrganizationMemberInput,
	GetOrganizationMemberOutput,
} from './get-organization-member.ts';
export type {
	ListAdAccountAdSquadsInput,
	ListAdAccountAdSquadsOutput,
} from './list-ad-account-ad-squads.ts';
export type { ListAdAccountAdsInput, ListAdAccountAdsOutput } from './list-ad-account-ads.ts';
export type { ListAdAccountsInput, ListAdAccountsOutput } from './list-ad-accounts.ts';
export type { ListAdSquadAdsInput, ListAdSquadAdsOutput } from './list-ad-squad-ads.ts';
export type {
	ListCampaignAdSquadsInput,
	ListCampaignAdSquadsOutput,
} from './list-campaign-ad-squads.ts';
export type { ListCampaignAdsInput, ListCampaignAdsOutput } from './list-campaign-ads.ts';
export type { ListCampaignsInput, ListCampaignsOutput } from './list-campaigns.ts';
export type {
	ListOrganizationMembersInput,
	ListOrganizationMembersOutput,
} from './list-organization-members.ts';
export type { ListOrganizationsInput, ListOrganizationsOutput } from './list-organizations.ts';
export type { UpdateAdAccountInput, UpdateAdAccountOutput } from './update-ad-account.ts';
export type { UpdateAdSquadInput, UpdateAdSquadOutput } from './update-ad-squad.ts';
export type { UpdateCampaignInput, UpdateCampaignOutput } from './update-campaign.ts';

export const endpoints = (endpointCaller: EndpointCaller) => {
	return {
		arbitraryCall: arbitraryCall.bind({ endpointCaller }),
		createAdSquad: createAdSquad.bind({ endpointCaller }),
		createCampaign: createCampaign.bind({ endpointCaller }),
		createOrganizationMember: createOrganizationMember.bind({ endpointCaller }),
		deleteAd: deleteAd.bind({ endpointCaller }),
		deleteAdSquad: deleteAdSquad.bind({ endpointCaller }),
		deleteCampaign: deleteCampaign.bind({ endpointCaller }),
		deleteOrganizationMember: deleteOrganizationMember.bind({ endpointCaller }),
		getAd: getAd.bind({ endpointCaller }),
		getAdAccount: getAdAccount.bind({ endpointCaller }),
		getAdSquad: getAdSquad.bind({ endpointCaller }),
		getCampaign: getCampaign.bind({ endpointCaller }),
		getOrganizationMember: getOrganizationMember.bind({ endpointCaller }),
		listAdAccountAds: listAdAccountAds.bind({ endpointCaller }),
		listAdAccountAdSquads: listAdAccountAdSquads.bind({ endpointCaller }),
		listAdAccounts: listAdAccounts.bind({ endpointCaller }),
		listAdSquadAds: listAdSquadAds.bind({ endpointCaller }),
		listCampaignAds: listCampaignAds.bind({ endpointCaller }),
		listCampaignAdSquads: listCampaignAdSquads.bind({ endpointCaller }),
		listCampaigns: listCampaigns.bind({ endpointCaller }),
		listOrganizationMembers: listOrganizationMembers.bind({ endpointCaller }),
		listOrganizations: listOrganizations.bind({ endpointCaller }),
		updateAdAccount: updateAdAccount.bind({ endpointCaller }),
		updateAdSquad: updateAdSquad.bind({ endpointCaller }),
		updateCampaign: updateCampaign.bind({ endpointCaller }),
	};
};

export class SnapchatCampaignManagementV1Sdk extends BaseEndpointsSdk<
	ReturnType<typeof endpoints>
> {
	constructor(options: EndpointsSdkOptions) {
		super(options, endpoints);
	}
}
