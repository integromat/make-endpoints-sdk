// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult, JSONValue } from '../../../shared.ts';

export type MutateCampaignSharedSetsInput = {
	/**
	 * Required. The ID of the customer whose campaign shared sets are being modified. 10 digits without hyphens (for example `1234567890`).
	 */
	customerId: string;
	/**
	 * Required. The list of operations to perform on individual campaign shared sets. Each operation sets exactly one of `create`, `remove`. Empty values (null, empty string, empty list) inside an operation are not sent; an operation that is empty after that is still sent as {} so the API reports it at its original index and `results` and `partialFailureError` locations match this list.
	 */
	operations: {
		/**
		 * Create operation: a new campaign shared set without `resourceName`. Union field `operation`: set only one of `create`, `remove`.
		 */
		create?: {
			/**
			 * Immutable. The resource name of the campaign shared set. Campaign shared set resource names have the form: `customers/{customerId}/campaignSharedSets/{campaignId}~{sharedSetId}`.
			 */
			resourceName?: string;
			/**
			 * Immutable. The campaign to which the campaign shared set belongs.
			 */
			campaign?: string;
			/**
			 * Immutable. The shared set associated with the campaign. This may be a negative keyword shared set of another customer. This customer should be a manager of the other customer, otherwise the campaign shared set will exist but have no serving effect. Only negative keyword shared sets can be associated with Shopping campaigns. Only negative placement shared sets can be associated with Display mobile app campaigns.
			 */
			sharedSet?: string;
		};
		/**
		 * Remove operation: A resource name for the removed campaign shared set is expected, in this format: `customers/{customerId}/campaignSharedSets/{campaignId}~{sharedSetId}` Union field `operation`: set only one of `create`, `remove`.
		 */
		remove?: string;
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

export type MutateCampaignSharedSetsOutput = {
	/**
	 * All results for the mutate. One entry per operation, in request order. Empty when `validateOnly` is true.
	 */
	results?: {
		/**
		 * Returned for successful operations.
		 */
		resourceName?: string;
		/**
		 * The mutated campaign shared set with only mutable fields after mutate. The field will only be returned when responseContentType is set to "MUTABLE_RESOURCE".
		 */
		campaignSharedSet?: {
			/**
			 * Immutable. The resource name of the campaign shared set. Campaign shared set resource names have the form: `customers/{customerId}/campaignSharedSets/{campaignId}~{sharedSetId}`.
			 */
			resourceName?: string;
			/**
			 * Immutable. The campaign to which the campaign shared set belongs.
			 */
			campaign?: string;
			/**
			 * Immutable. The shared set associated with the campaign. This may be a negative keyword shared set of another customer. This customer should be a manager of the other customer, otherwise the campaign shared set will exist but have no serving effect. Only negative keyword shared sets can be associated with Shopping campaigns. Only negative placement shared sets can be associated with Display mobile app campaigns.
			 */
			sharedSet?: string;
			/**
			 * The status. One of UNSPECIFIED, UNKNOWN, ENABLED, REMOVED.
			 */
			status?: string;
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
 * Mutate campaign shared sets
 * Attaches shared sets (negative keyword or placement exclusion lists) to campaigns, or detaches them.
 */
export async function mutateCampaignSharedSets(
	this: EndpointFunctionThis,
	payload: {
		input: MutateCampaignSharedSetsInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<MutateCampaignSharedSetsOutput>> {
	const response = await this.endpointCaller<MutateCampaignSharedSetsOutput>(
		{
			appName: 'google-ads-campaign-management',
			appVersion: 1,
			endpointName: 'mutateCampaignSharedSets',
		},
		payload,
	);
	return response;
}
