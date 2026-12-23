// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult, JSONValue } from '../../../shared.ts';

export type ListAdAccountUsersInput = {
	/**
	 * URN of the ad account, for example `urn:li:sponsoredAccount:512427088`.
	 */
	account: string;
	/**
	 * Zero-based index of the first element to return. LinkedIn defaults to 0.
	 */
	start?: number;
	/**
	 * Number of elements to return. LinkedIn defaults to 10.
	 */
	count?: number;
};

export type ListAdAccountUsersOutput = {
	/**
	 * Users of the ad account.
	 *
	 * Items: A user and their role in the account.
	 */
	elements?: {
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
	}[];
	/**
	 * Index-based paging information of the response.
	 */
	paging?: {
		/**
		 * Number of elements requested for this page.
		 */
		count?: number;
		/**
		 * Zero-based index of the first element of this page.
		 */
		start?: number;
		/**
		 * Total number of matching elements, when LinkedIn returns it.
		 */
		total?: number;
		/**
		 * Paging links. Usually empty.
		 *
		 * Items: A paging link object.
		 */
		links?: Record<string, JSONValue>[];
	};
};

/**
 * List ad account users
 * Lists the users of an ad account with their roles.
 */
export async function listAdAccountUsers(
	this: EndpointFunctionThis,
	payload: {
		input: ListAdAccountUsersInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<ListAdAccountUsersOutput>> {
	const response = await this.endpointCaller<ListAdAccountUsersOutput>(
		{
			appName: 'linkedin-ads-campaign-mgmt',
			appVersion: 1,
			endpointName: 'listAdAccountUsers',
		},
		payload,
	);
	return response;
}
