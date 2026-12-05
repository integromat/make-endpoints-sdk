// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type ListAccountSummariesInput = {
	/**
	 * The maximum number of account summaries to return. If empty, at most 50 are returned. The maximum is 200; higher values are coerced to 200. The service may return fewer, even when more pages exist.
	 */
	pageSize?: number;
	/**
	 * The `nextPageToken` from a previous call, to retrieve the next page. All other inputs must match the call that returned the token.
	 */
	pageToken?: string;
};

export type ListAccountSummariesOutput = {
	/**
	 * Account summaries of all accounts the caller has access to.
	 *
	 * Items: A virtual resource representing an overview of an account and all its child Google Analytics properties.
	 */
	accountSummaries?: {
		/**
		 * Resource name of account referred to by this account summary Format: accounts/{account_id} Example: "accounts/1000"
		 */
		account?: string;
		/**
		 * List of summaries for child accounts of this account.
		 *
		 * Items: A virtual resource representing metadata for a Google Analytics property.
		 */
		propertySummaries?: {
			/**
			 * Resource name of this property's logical parent. Note: The Property-Moving UI can be used to change the parent. Format: accounts/{account}, properties/{property} Example: "accounts/100", "properties/200"
			 */
			parent?: string;
			/**
			 * Display name for the property referred to in this property summary.
			 */
			displayName?: string;
			/**
			 * Resource name of property referred to by this property summary Format: properties/{property_id} Example: "properties/1000"
			 */
			property?: string;
			/**
			 * If true, then the user has a Google Analytics role that permits them to edit the property.
			 */
			canEdit?: boolean;
			/**
			 * The property's property type. Possible values: `PROPERTY_TYPE_ORDINARY`, `PROPERTY_TYPE_SUBPROPERTY`, `PROPERTY_TYPE_ROLLUP`.
			 */
			propertyType?: string;
		}[];
		/**
		 * Resource name for this account summary. Format: accountSummaries/{account_id} Example: "accountSummaries/1000"
		 */
		name?: string;
		/**
		 * Display name for the account referred to in this account summary.
		 */
		displayName?: string;
	}[];
	/**
	 * A token, which can be sent as `pageToken` to retrieve the next page. If this field is omitted, there are no subsequent pages.
	 */
	nextPageToken?: string;
};

/**
 * List account summaries
 * Lists the Google Analytics accounts and properties the connected user can access.
 */
export async function listAccountSummaries(
	this: EndpointFunctionThis,
	payload: {
		input: ListAccountSummariesInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<ListAccountSummariesOutput>> {
	const response = await this.endpointCaller<ListAccountSummariesOutput>(
		{
			appName: 'google-analytics-4',
			appVersion: 1,
			endpointName: 'listAccountSummaries',
		},
		payload,
	);
	return response;
}
