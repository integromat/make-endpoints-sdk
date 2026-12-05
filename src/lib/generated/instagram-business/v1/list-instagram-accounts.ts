// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type ListInstagramAccountsInput = {
	/**
	 * The maximum number of Facebook pages to return in one page.
	 */
	limit?: number;
	/**
	 * The cursor that points to the end of the page of data that has been returned. Use `paging.cursors.after` from the previous response to get the next page.
	 */
	after?: string;
	/**
	 * The cursor that points to the start of the page of data that has been returned. Use `paging.cursors.before` from the previous response to get the previous page.
	 */
	before?: string;
};

export type ListInstagramAccountsOutput = {
	/**
	 * The Facebook pages the connected user can perform tasks on.
	 *
	 * Items: One Facebook page.
	 */
	data?: {
		/**
		 * The ID of the Facebook page.
		 */
		id?: string;
		/**
		 * The name of the Facebook page.
		 */
		name?: string;
		/**
		 * The tasks the connected user can perform on the page, for example `MANAGE`, `CREATE_CONTENT`, `MODERATE`, or `ADVERTISE`.
		 *
		 * Items: A task the connected user can perform on the page.
		 */
		tasks?: string[];
		/**
		 * The Instagram professional account connected to the page. Missing when no Instagram account is connected.
		 */
		instagram_business_account?: {
			/**
			 * The ID of the Instagram professional account. Use it as `ig_user_id` in the other Instagram endpoints.
			 */
			id?: string;
			/**
			 * The username of the Instagram account.
			 */
			username?: string;
			/**
			 * The profile name of the Instagram account.
			 */
			name?: string;
		};
	}[];
	/**
	 * Paging information. Pass `paging.cursors.after` as `after` to get the next page. Missing when there is only one page.
	 */
	paging?: {
		/**
		 * The paging cursors.
		 */
		cursors?: {
			/**
			 * The cursor that points to the start of the page of data that has been returned.
			 */
			before?: string;
			/**
			 * The cursor that points to the end of the page of data that has been returned.
			 */
			after?: string;
		};
		/**
		 * The Graph API URL of the next page. Missing on the last page.
		 */
		next?: string;
		/**
		 * The Graph API URL of the previous page. Missing on the first page.
		 */
		previous?: string;
	};
};

/**
 * List Instagram accounts
 * Lists the Facebook pages the connected user manages, with their connected Instagram professional accounts.
 */
export async function listInstagramAccounts(
	this: EndpointFunctionThis,
	payload: {
		input: ListInstagramAccountsInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<ListInstagramAccountsOutput>> {
	const response = await this.endpointCaller<ListInstagramAccountsOutput>(
		{
			appName: 'instagram-business',
			appVersion: 1,
			endpointName: 'listInstagramAccounts',
		},
		payload,
	);
	return response;
}
