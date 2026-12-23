// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type GetAdAccountInput = {
	/**
	 * Numeric ID of the ad account, for example `512427088`.
	 */
	id: number;
};

export type GetAdAccountOutput = {
	/**
	 * Unique numeric ID of the ad account.
	 */
	id?: number;
	/**
	 * Label of the ad account.
	 */
	name?: string;
	/**
	 * Type of the ad account. Possible values: `BUSINESS`, `ENTERPRISE`.
	 */
	type?: string;
	/**
	 * User-managed status of the ad account. Possible values: `ACTIVE`, `CANCELED`, `DRAFT`, `PENDING_DELETION`, `REMOVED`.
	 */
	status?: string;
	/**
	 * Three-letter ISO 4217 currency code of the account, for example `USD`.
	 */
	currency?: string;
	/**
	 * URN of the entity on whose behalf the account advertises, `urn:li:person:{id}` or `urn:li:organization:{id}`.
	 */
	reference?: string;
	/**
	 * System serving statuses. `RUNNABLE` when the account is eligible for serving, otherwise one or more reasons: `STOPPED`, `BILLING_HOLD`, `ACCOUNT_TOTAL_BUDGET_HOLD`, `ACCOUNT_END_DATE_HOLD`, `RESTRICTED_HOLD`, `INTERNAL_HOLD`.
	 *
	 * Items: A serving status value.
	 */
	servingStatuses?: string[];
	/**
	 * Whether the account is a test account.
	 */
	test?: boolean;
	/**
	 * Whether the campaign contact is notified about campaign optimization opportunities.
	 */
	notifiedOnCampaignOptimization?: boolean;
	/**
	 * Whether the creative contact is notified when a creative has been reviewed and approved.
	 */
	notifiedOnCreativeApproval?: boolean;
	/**
	 * Whether the creative contact is notified when a creative has been rejected.
	 */
	notifiedOnCreativeRejection?: boolean;
	/**
	 * Whether the campaign contact is notified when an associated campaign has completed.
	 */
	notifiedOnEndOfCampaign?: boolean;
	/**
	 * Whether the account owner is notified about new Campaign Manager features.
	 */
	notifiedOnNewFeaturesEnabled?: boolean;
	/**
	 * URN of the billing object associated with the account. ENTERPRISE accounts only. Available from API version `202611`; this app sends `LinkedIn-Version: 202605`, so the field is absent.
	 */
	billingReference?: string;
	/**
	 * URN of the LinkedIn customer entity that originated the order, `urn:li:customer:{id}`. ENTERPRISE accounts only. Available from API version `202608`; this app sends `LinkedIn-Version: 202605`, so the field is absent.
	 */
	originatingCustomer?: string;
	/**
	 * Source product type of the campaigns under the account. Possible values: `MARKETING_SOLUTIONS`, `TALENT_SOLUTIONS`, `LINKEDIN_ON_LINKEDIN`. ENTERPRISE accounts only. Available from API version `202608`; this app sends `LinkedIn-Version: 202605`, so the field is absent.
	 */
	productType?: string;
	/**
	 * Creation and last modification stamps of the record.
	 */
	changeAuditStamps?: {
		/**
		 * When and by whom the record was created.
		 */
		created?: {
			/**
			 * Timestamp in milliseconds since the epoch.
			 */
			time?: number;
			/**
			 * URN of the member or system that performed the change, for example `urn:li:person:abc123`.
			 */
			actor?: string;
			/**
			 * URN of the system principal acting on behalf of the actor, when the change was made through LinkedIn tooling. Absent otherwise.
			 */
			impersonator?: string;
		};
		/**
		 * When and by whom the record was last modified.
		 */
		lastModified?: {
			/**
			 * Timestamp in milliseconds since the epoch.
			 */
			time?: number;
			/**
			 * URN of the member or system that performed the change, for example `urn:li:person:abc123`.
			 */
			actor?: string;
			/**
			 * URN of the system principal acting on behalf of the actor, when the change was made through LinkedIn tooling. Absent otherwise.
			 */
			impersonator?: string;
		};
	};
	/**
	 * Version information of the entity.
	 */
	version?: {
		/**
		 * Version tag of the entity. It starts at `1` and increases by one with every update.
		 */
		versionTag?: string;
	};
};

/**
 * Get an ad account
 * Returns an ad account by its ID.
 */
export async function getAdAccount(
	this: EndpointFunctionThis,
	payload: {
		input: GetAdAccountInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<GetAdAccountOutput>> {
	const response = await this.endpointCaller<GetAdAccountOutput>(
		{
			appName: 'linkedin-ads-campaign-mgmt',
			appVersion: 1,
			endpointName: 'getAdAccount',
		},
		payload,
	);
	return response;
}
