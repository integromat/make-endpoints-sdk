// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type GetAdAccountUserInput = {
	/**
	 * URN of the ad account, for example `urn:li:sponsoredAccount:512427088`.
	 */
	account: string;
	/**
	 * URN of the member, for example `urn:li:person:_mVMF2Kp8p`. The connected member's own URN is returned by the LinkedIn `/rest/me` call.
	 */
	user: string;
};

export type GetAdAccountUserOutput = {
	/**
	 * URN of the ad account, `urn:li:sponsoredAccount:{id}`.
	 */
	account?: string;
	/**
	 * URN of the member, `urn:li:person:{id}`.
	 */
	user?: string;
	/**
	 * Role of the user in the account. Possible values: `ACCOUNT_BILLING_ADMIN`, `ACCOUNT_MANAGER`, `CAMPAIGN_MANAGER`, `CREATIVE_MANAGER`, `VIEWER`.
	 */
	role?: string;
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
 * Get an ad account user
 * Returns the role of a user in an ad account.
 */
export async function getAdAccountUser(
	this: EndpointFunctionThis,
	payload: {
		input: GetAdAccountUserInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<GetAdAccountUserOutput>> {
	const response = await this.endpointCaller<GetAdAccountUserOutput>(
		{
			appName: 'linkedin-ads-campaign-mgmt',
			appVersion: 1,
			endpointName: 'getAdAccountUser',
		},
		payload,
	);
	return response;
}
