// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult, JSONValue } from '../../../shared.ts';

export type MutateGoogleAdsInput = {
	/**
	 * Required. The ID of the customer whose resources are being modified. 10 digits without hyphens (for example `1234567890`).
	 */
	customerId: string;
	/**
	 * Required. The list of operations to perform on individual resources, executed as one atomic transaction unless `partialFailure` is true. Each item is a `MutateOperation` object with exactly one key naming the resource type, for example `campaignOperation`, `campaignBudgetOperation`, `adGroupOperation`, `adGroupCriterionOperation`, `adGroupAdOperation`, `campaignCriterionOperation`, `sharedSetOperation`, `sharedCriterionOperation`, `labelOperation`, `assetOperation`, `conversionActionOperation`, `userListOperation`. The value is that resource's operation object with exactly one of `create`, `update` or `remove` (plus `updateMask` for `update`). See [MutateOperation](https://developers.google.com/google-ads/api/reference/rpc/v25/MutateOperation?transport=rest) for the full list of operation keys; the fields of each resource are documented at https://developers.google.com/google-ads/api/reference/rpc/v25/{Resource} (for example `.../v25/Campaign`, `.../v25/AdGroupAd`). For campaigns, campaign budgets, campaign shared sets, campaign labels, ad groups, ad group criteria and shared criteria the dedicated endpoints of this app (mutateCampaigns, mutateCampaignBudgets, mutateCampaignSharedSets, mutateCampaignLabels, mutateAdGroups, mutateAdGroupCriteria, mutateSharedCriteria) carry the same operation shape as a fully described schema.
	 *
	 * Items: One `MutateOperation` object, for example `{ "campaignBudgetOperation": { "create": { "resourceName": "customers/1234567890/campaignBudgets/-1", "name": "Budget", "amountMicros": 5000000 } } }`. A negative number in the resource name of a `create` is a temp resource name that later operations in the same request may reference.
	 */
	mutateOperations: Record<string, JSONValue>[];
	/**
	 * If true, successful operations will be carried out and invalid operations will return errors. If false, all operations will be carried out in one transaction if and only if they are all valid. Default is false.
	 */
	partialFailure?: boolean;
	/**
	 * If true, the request is validated but not executed. Mutates only return errors, not results. Actions return results and errors.
	 */
	validateOnly?: boolean;
	/**
	 * The response content type setting. Determines whether the mutable resource or just the resource name should be returned post mutation. The mutable resource will only be returned if the resource has the appropriate response field, for example `campaignResult.campaign`. Defaults to `RESOURCE_NAME_ONLY`.
	 */
	responseContentType?: '' | 'RESOURCE_NAME_ONLY' | 'MUTABLE_RESOURCE';
};

export type MutateGoogleAdsOutput = {
	/**
	 * All responses for the mutate, one per operation in request order. Empty when `validateOnly` is true.
	 *
	 * Items: A `MutateOperationResponse` with exactly one key matching the operation type, for example `campaignResult`, `campaignBudgetResult`, `adGroupResult`, `adGroupCriterionResult`, `sharedCriterionResult`. The value holds `resourceName` of the affected resource and, when `responseContentType` is `MUTABLE_RESOURCE` and the resource supports it, the mutated resource under its own key (for example `campaignResult.campaign`). See [MutateOperationResponse](https://developers.google.com/google-ads/api/reference/rpc/v25/MutateOperationResponse?transport=rest).
	 */
	mutateOperationResponses?: Record<string, JSONValue>[];
	/**
	 * Errors that pertain to operation failures in the partial failure mode. Returned only when `partialFailure` is true and all errors occur inside the operations. If any errors occur outside the operations (for example, auth errors), an RPC level error is returned instead.
	 */
	partialFailureError?: {
		/**
		 * The status code (google.rpc.Code).
		 */
		code?: number;
		/**
		 * A developer-facing error message in English.
		 */
		message?: string;
		/**
		 * A list of messages that carry the error details. For Google Ads, each item is a `GoogleAdsFailure` with `errors[]` (error code, message, trigger, location) and `requestId`.
		 *
		 * Items: One error detail message.
		 */
		details?: Record<string, JSONValue>[];
	};
};

/**
 * Mutate Google Ads resources
 * Creates, updates, or removes resources of any type in one atomic Google Ads request.
 */
export async function mutateGoogleAds(
	this: EndpointFunctionThis,
	payload: {
		input: MutateGoogleAdsInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<MutateGoogleAdsOutput>> {
	const response = await this.endpointCaller<MutateGoogleAdsOutput>(
		{
			appName: 'google-ads-campaign-management',
			appVersion: 1,
			endpointName: 'mutateGoogleAds',
		},
		payload,
	);
	return response;
}
