// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult, JSONValue } from '../../../shared.ts';

export type MutateCampaignLabelsInput = {
	/**
	 * Required. ID of the customer whose campaign-label relationships are being modified. 10 digits without hyphens (for example `1234567890`).
	 */
	customerId: string;
	/**
	 * Required. The list of operations to perform on campaign-label relationships. Each operation sets exactly one of `create`, `remove`. Empty values (null, empty string, empty list) inside an operation are not sent; an operation that is empty after that is still sent as {} so the API reports it at its original index and `results` and `partialFailureError` locations match this list.
	 */
	operations: {
		/**
		 * Create operation: a new campaign label without `resourceName`. Union field `operation`: set only one of `create`, `remove`.
		 */
		create?: {
			/**
			 * Immutable. Name of the resource. Campaign label resource names have the form: `customers/{customerId}/campaignLabels/{campaignId}~{labelId}`.
			 */
			resourceName?: string;
			/**
			 * Immutable. The campaign to which the label is attached.
			 */
			campaign?: string;
			/**
			 * Immutable. The label assigned to the campaign.
			 */
			label?: string;
		};
		/**
		 * Remove operation: A resource name for the campaign-label relationship being removed, in this format: `customers/{customerId}/campaignLabels/{campaignId}~{labelId}` Union field `operation`: set only one of `create`, `remove`.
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
};

export type MutateCampaignLabelsOutput = {
	/**
	 * All results for the mutate. One entry per operation, in request order. Empty when `validateOnly` is true.
	 */
	results?: {
		/**
		 * Returned for successful operations.
		 */
		resourceName?: string;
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
 * Mutate campaign labels
 * Assigns labels to campaigns or removes label assignments.
 */
export async function mutateCampaignLabels(
	this: EndpointFunctionThis,
	payload: {
		input: MutateCampaignLabelsInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<MutateCampaignLabelsOutput>> {
	const response = await this.endpointCaller<MutateCampaignLabelsOutput>(
		{
			appName: 'google-ads-campaign-management',
			appVersion: 1,
			endpointName: 'mutateCampaignLabels',
		},
		payload,
	);
	return response;
}
