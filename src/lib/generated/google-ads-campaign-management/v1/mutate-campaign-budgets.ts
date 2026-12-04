// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult, JSONValue } from '../../../shared.ts';

export type MutateCampaignBudgetsInput = {
	/**
	 * Required. The ID of the customer whose campaign budgets are being modified. 10 digits without hyphens (for example `1234567890`).
	 */
	customerId: string;
	/**
	 * Required. The list of operations to perform on individual campaign budgets. Each operation sets exactly one of `create`, `update`, `remove`. Empty values (null, empty string, empty list) inside an operation are not sent; an operation that is empty after that is still sent as {} so the API reports it at its original index and `results` and `partialFailureError` locations match this list.
	 */
	operations: {
		/**
		 * Create operation: a new campaign budget without `resourceName`. Note that `explicitlyShared` defaults to `true` if unspecified. A non-shared budget can be updated to explicitly shared, but an explicitly shared budget cannot become non-shared. Union field `operation`: set only one of `create`, `update`, `remove`.
		 */
		create?: {
			/**
			 * Immutable. The resource name of the campaign budget. Campaign budget resource names have the form: `customers/{customerId}/campaignBudgets/{campaignBudgetId}`.
			 */
			resourceName?: string;
			/**
			 * The name of the campaign budget. When creating a campaign budget through CampaignBudgetService, every explicitly shared campaign budget must have a non-null, non-empty name. Campaign budgets that are not explicitly shared derive their name from the attached campaign's name. The length of this string must be between 1 and 255, inclusive, in UTF-8 bytes, (trimmed).
			 */
			name?: string;
			/**
			 * The average daily amount to be spent by the campaign. This field is used when the CampaignBudget `period` is set to `DAILY`, which is the default. Amount is specified in micros in the account's local currency. One million micros is equivalent to one currency unit. The effective monthly spend is capped at 30.4 times this daily amount. This field is mutually exclusive with 'totalAmountMicros'. Only one of 'amountMicros' or 'totalAmountMicros' should be set.
			 */
			amountMicros?: number;
			/**
			 * The total amount to be spent by the campaign over its entire duration. This field is used *only* when the CampaignBudget `period` is set to `CUSTOM_PERIOD`. It represents the budget cap for the campaign's lifetime, rather than a daily limit. The amount is specified in micros in the account's local currency. One million micros is equivalent to one currency unit. This field is mutually exclusive with 'amountMicros'. Only one of 'totalAmountMicros' or 'amountMicros' should be set.
			 */
			totalAmountMicros?: number;
			/**
			 * The delivery method that determines the rate at which the campaign budget is spent. Defaults to STANDARD if unspecified in a create operation.
			 */
			deliveryMethod?: '' | 'STANDARD' | 'ACCELERATED';
			/**
			 * Specifies whether the budget is explicitly shared. Defaults to true if unspecified in a create operation. If true, the budget was created with the purpose of sharing across one or more campaigns. If false, the budget was created with the intention of only being used with a single campaign. The budget's name and status will stay in sync with the campaign's name and status. Attempting to share the budget with a second campaign will result in an error. A non-shared budget can become an explicitly shared. The same operation must also assign the budget a name. A shared campaign budget can never become non-shared.
			 */
			explicitlyShared?: boolean;
			/**
			 * Immutable. Period over which to spend the budget. Defaults to DAILY if not specified.
			 */
			period?: '' | 'DAILY' | 'CUSTOM_PERIOD';
			/**
			 * Immutable. The type of the campaign budget.
			 */
			type?: '' | 'STANDARD' | 'FIXED_CPA' | 'SMART_CAMPAIGN' | 'LOCAL_SERVICES';
			/**
			 * ID of the portfolio bidding strategy that this shared campaign budget is aligned with. When a bidding strategy and a campaign budget are aligned, they are attached to the same set of campaigns. After a campaign budget is aligned with a bidding strategy, campaigns that are added to the campaign budget must also use the aligned bidding strategy.
			 */
			alignedBiddingStrategyId?: number;
		};
		/**
		 * Update operation: The campaign budget is expected to have a valid resource name, and `updateMask` must be populated with the fields to modify. Note that `explicitlyShared` defaults to `true` if unspecified. A non-shared budget can be updated to explicitly shared, but an explicitly shared budget cannot become non-shared. Union field `operation`: set only one of `create`, `update`, `remove`. Set `resourceName` and only the fields to change, and list those fields in `updateMask`.
		 */
		update?: {
			/**
			 * Immutable. The resource name of the campaign budget. Campaign budget resource names have the form: `customers/{customerId}/campaignBudgets/{campaignBudgetId}`.
			 */
			resourceName?: string;
			/**
			 * The name of the campaign budget. When creating a campaign budget through CampaignBudgetService, every explicitly shared campaign budget must have a non-null, non-empty name. Campaign budgets that are not explicitly shared derive their name from the attached campaign's name. The length of this string must be between 1 and 255, inclusive, in UTF-8 bytes, (trimmed).
			 */
			name?: string;
			/**
			 * The average daily amount to be spent by the campaign. This field is used when the CampaignBudget `period` is set to `DAILY`, which is the default. Amount is specified in micros in the account's local currency. One million micros is equivalent to one currency unit. The effective monthly spend is capped at 30.4 times this daily amount. This field is mutually exclusive with 'totalAmountMicros'. Only one of 'amountMicros' or 'totalAmountMicros' should be set.
			 */
			amountMicros?: number;
			/**
			 * The total amount to be spent by the campaign over its entire duration. This field is used *only* when the CampaignBudget `period` is set to `CUSTOM_PERIOD`. It represents the budget cap for the campaign's lifetime, rather than a daily limit. The amount is specified in micros in the account's local currency. One million micros is equivalent to one currency unit. This field is mutually exclusive with 'amountMicros'. Only one of 'totalAmountMicros' or 'amountMicros' should be set.
			 */
			totalAmountMicros?: number;
			/**
			 * The delivery method that determines the rate at which the campaign budget is spent. Defaults to STANDARD if unspecified in a create operation.
			 */
			deliveryMethod?: '' | 'STANDARD' | 'ACCELERATED';
			/**
			 * Specifies whether the budget is explicitly shared. Defaults to true if unspecified in a create operation. If true, the budget was created with the purpose of sharing across one or more campaigns. If false, the budget was created with the intention of only being used with a single campaign. The budget's name and status will stay in sync with the campaign's name and status. Attempting to share the budget with a second campaign will result in an error. A non-shared budget can become an explicitly shared. The same operation must also assign the budget a name. A shared campaign budget can never become non-shared.
			 */
			explicitlyShared?: boolean;
			/**
			 * Immutable. Period over which to spend the budget. Defaults to DAILY if not specified.
			 */
			period?: '' | 'DAILY' | 'CUSTOM_PERIOD';
			/**
			 * Immutable. The type of the campaign budget.
			 */
			type?: '' | 'STANDARD' | 'FIXED_CPA' | 'SMART_CAMPAIGN' | 'LOCAL_SERVICES';
			/**
			 * ID of the portfolio bidding strategy that this shared campaign budget is aligned with. When a bidding strategy and a campaign budget are aligned, they are attached to the same set of campaigns. After a campaign budget is aligned with a bidding strategy, campaigns that are added to the campaign budget must also use the aligned bidding strategy.
			 */
			alignedBiddingStrategyId?: number;
		};
		/**
		 * Remove operation: A resource name for the removed budget is expected, in this format: `customers/{customerId}/campaignBudgets/{budgetId}` Union field `operation`: set only one of `create`, `update`, `remove`.
		 */
		remove?: string;
		/**
		 * Fields of `update` to modify, as a comma-separated list of camelCase paths (for example `status,name`). Required with `update`; omit for `create` and `remove`. A field listed here and left empty in `update` is cleared.
		 */
		updateMask?: string;
	}[];
	/**
	 * If true, successful operations will be carried out and invalid operations will return errors. If false, all operations will be carried out in one transaction if and only if they are all valid. Default is false.
	 */
	partialFailure?: boolean;
	/**
	 * If true, the request is validated but not executed. Only errors are returned, not results.
	 */
	validateOnly?: boolean;
	/**
	 * The response content type setting. Determines whether the mutable resource or just the resource name should be returned post mutation. Defaults to `RESOURCE_NAME_ONLY`.
	 */
	responseContentType?: '' | 'RESOURCE_NAME_ONLY' | 'MUTABLE_RESOURCE';
};

export type MutateCampaignBudgetsOutput = {
	/**
	 * All results for the mutate. One entry per operation, in request order. Empty when `validateOnly` is true.
	 */
	results?: {
		/**
		 * Returned for successful operations.
		 */
		resourceName?: string;
		/**
		 * The mutated campaign budget with only mutable fields after mutate. The field will only be returned when responseContentType is set to "MUTABLE_RESOURCE".
		 */
		campaignBudget?: {
			/**
			 * Immutable. The resource name of the campaign budget. Campaign budget resource names have the form: `customers/{customerId}/campaignBudgets/{campaignBudgetId}`.
			 */
			resourceName?: string;
			/**
			 * Output only. The ID of the campaign budget. A campaign budget is created using the CampaignBudgetService create operation and is assigned a budget ID. A budget ID can be shared across different campaigns; the system will then allocate the campaign budget among different campaigns to get optimum results. Returned as a string.
			 */
			id?: string;
			/**
			 * The name of the campaign budget. When creating a campaign budget through CampaignBudgetService, every explicitly shared campaign budget must have a non-null, non-empty name. Campaign budgets that are not explicitly shared derive their name from the attached campaign's name. The length of this string must be between 1 and 255, inclusive, in UTF-8 bytes, (trimmed).
			 */
			name?: string;
			/**
			 * The average daily amount to be spent by the campaign. This field is used when the CampaignBudget `period` is set to `DAILY`, which is the default. Amount is specified in micros in the account's local currency. One million micros is equivalent to one currency unit. The effective monthly spend is capped at 30.4 times this daily amount. This field is mutually exclusive with 'totalAmountMicros'. Only one of 'amountMicros' or 'totalAmountMicros' should be set. Returned as a string.
			 */
			amountMicros?: string;
			/**
			 * The total amount to be spent by the campaign over its entire duration. This field is used *only* when the CampaignBudget `period` is set to `CUSTOM_PERIOD`. It represents the budget cap for the campaign's lifetime, rather than a daily limit. The amount is specified in micros in the account's local currency. One million micros is equivalent to one currency unit. This field is mutually exclusive with 'amountMicros'. Only one of 'totalAmountMicros' or 'amountMicros' should be set. Returned as a string.
			 */
			totalAmountMicros?: string;
			/**
			 * Output only. The status of this campaign budget. This field is read-only. One of UNSPECIFIED, UNKNOWN, ENABLED, REMOVED.
			 */
			status?: string;
			/**
			 * The delivery method that determines the rate at which the campaign budget is spent. Defaults to STANDARD if unspecified in a create operation. One of UNSPECIFIED, UNKNOWN, STANDARD, ACCELERATED.
			 */
			deliveryMethod?: string;
			/**
			 * Specifies whether the budget is explicitly shared. Defaults to true if unspecified in a create operation. If true, the budget was created with the purpose of sharing across one or more campaigns. If false, the budget was created with the intention of only being used with a single campaign. The budget's name and status will stay in sync with the campaign's name and status. Attempting to share the budget with a second campaign will result in an error. A non-shared budget can become an explicitly shared. The same operation must also assign the budget a name. A shared campaign budget can never become non-shared.
			 */
			explicitlyShared?: boolean;
			/**
			 * Output only. The number of campaigns actively using the budget. This field is read-only. Returned as a string.
			 */
			referenceCount?: string;
			/**
			 * Output only. Indicates whether there is a recommended budget for this campaign budget. This field is read-only.
			 */
			hasRecommendedBudget?: boolean;
			/**
			 * Output only. The recommended budget amount. If no recommendation is available, this will be set to the budget amount. Amount is specified in micros, where one million is equivalent to one currency unit. This field is read-only. Returned as a string.
			 */
			recommendedBudgetAmountMicros?: string;
			/**
			 * Immutable. Period over which to spend the budget. Defaults to DAILY if not specified. One of UNSPECIFIED, UNKNOWN, DAILY, CUSTOM_PERIOD.
			 */
			period?: string;
			/**
			 * Output only. The estimated change in weekly clicks if the recommended budget is applied. This field is read-only. Returned as a string.
			 */
			recommendedBudgetEstimatedChangeWeeklyClicks?: string;
			/**
			 * Output only. The estimated change in weekly cost in micros if the recommended budget is applied. One million is equivalent to one currency unit. This field is read-only. Returned as a string.
			 */
			recommendedBudgetEstimatedChangeWeeklyCostMicros?: string;
			/**
			 * Output only. The estimated change in weekly interactions if the recommended budget is applied. This field is read-only. Returned as a string.
			 */
			recommendedBudgetEstimatedChangeWeeklyInteractions?: string;
			/**
			 * Output only. The estimated change in weekly views if the recommended budget is applied. This field is read-only. Returned as a string.
			 */
			recommendedBudgetEstimatedChangeWeeklyViews?: string;
			/**
			 * Immutable. The type of the campaign budget. One of UNSPECIFIED, UNKNOWN, STANDARD, FIXED_CPA, SMART_CAMPAIGN, LOCAL_SERVICES.
			 */
			type?: string;
			/**
			 * ID of the portfolio bidding strategy that this shared campaign budget is aligned with. When a bidding strategy and a campaign budget are aligned, they are attached to the same set of campaigns. After a campaign budget is aligned with a bidding strategy, campaigns that are added to the campaign budget must also use the aligned bidding strategy. Returned as a string.
			 */
			alignedBiddingStrategyId?: string;
		};
	}[];
	/**
	 * Errors that pertain to operation failures in the partial failure mode. Returned only when partialFailure = true and all errors occur inside the operations. If any errors occur outside the operations (for example, auth errors), we return an RPC level error.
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
 * Mutate campaign budgets
 * Creates, updates, or removes campaign budgets in a Google Ads account.
 */
export async function mutateCampaignBudgets(
	this: EndpointFunctionThis,
	payload: {
		input: MutateCampaignBudgetsInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<MutateCampaignBudgetsOutput>> {
	const response = await this.endpointCaller<MutateCampaignBudgetsOutput>(
		{
			appName: 'google-ads-campaign-management',
			appVersion: 1,
			endpointName: 'mutateCampaignBudgets',
		},
		payload,
	);
	return response;
}
