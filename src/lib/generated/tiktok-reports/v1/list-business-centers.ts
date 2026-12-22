// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type ListBusinessCentersInput = {
	/**
	 * The ID of one Business Center to return. When omitted, all Business Centers you have access to are returned.
	 */
	bc_id?: string;
	/**
	 * The page number. Default: `1`. Compare with `page_info.total_page` in the response to see if more pages exist.
	 */
	page?: number;
	/**
	 * The number of Business Centers per page. Default: `10`. Maximum: `50`.
	 */
	page_size?: number;
};

export type ListBusinessCentersOutput = {
	/**
	 * The response code. `0` means success. See [Return codes](https://business-api.tiktok.com/portal/docs?id=1737172488964097).
	 */
	code?: number;
	/**
	 * The response message.
	 */
	message?: string;
	/**
	 * The log ID of the request, which uniquely identifies it.
	 */
	request_id?: string;
	/**
	 * The returned data.
	 */
	data?: {
		/**
		 * The Business Centers you have access to.
		 *
		 * Items: A Business Center and your role in it.
		 */
		list?: {
			/**
			 * The Business Center details.
			 */
			bc_info?: {
				/**
				 * The Business Center ID.
				 */
				bc_id?: string;
				/**
				 * The Business Center name.
				 */
				name?: string;
				/**
				 * The Business Center company name.
				 */
				company?: string;
				/**
				 * The Business Center payment currency. See [Currency](https://business-api.tiktok.com/portal/docs?id=1737585839634433).
				 */
				currency?: string;
				/**
				 * The Business Center registration location code. See [Location code](https://business-api.tiktok.com/portal/docs?id=1737585867307010).
				 */
				registered_area?: string;
				/**
				 * The Business Center status: `REVIEWING` (under review), `DENY` (rejected), `ENABLE` (passed), or `PUNISH` (disabled).
				 */
				status?: string;
				/**
				 * The Business Center time zone, for example `Asia/Jakarta`. See [Time zone](https://business-api.tiktok.com/portal/docs?id=1737586324313089).
				 */
				timezone?: string;
				/**
				 * The Business Center type: `NORMAL` (regular), `DIRECT` (non-self-serve direct), `AGENCY` (non-self-serve agency), `SELF_SERVICE` (self-serve direct), or `SELF_SERVICE_AGENCY` (self-serve agency).
				 */
				type?: string;
				/**
				 * The business verification status: `NOT_SUBMITTED`, `REVIEWING`, `VERIFIED`, `FAILED`, or `EXPIRED`.
				 */
				verification_status?: string;
				/**
				 * The organization type of the Business Center, for example `STANDARD`.
				 */
				organization_type?: string;
			};
			/**
			 * Your basic role in the Business Center: `ADMIN` (administrator) or `STANDARD` (standard).
			 */
			user_role?: string;
			/**
			 * Your advanced roles in the Business Center, besides the basic role. Optional.
			 */
			ext_user_role?: {
				/**
				 * Your finance role: `MANAGER` (finance manager) or `ANALYST` (finance analyst).
				 */
				finance_role?: string;
			};
		}[];
		/**
		 * The pagination information.
		 */
		page_info?: {
			/**
			 * The current page number.
			 */
			page?: number;
			/**
			 * The page size.
			 */
			page_size?: number;
			/**
			 * The total number of Business Centers.
			 */
			total_number?: number;
			/**
			 * The total number of pages. Request the next `page` while it is lower than this value.
			 */
			total_page?: number;
		};
		/**
		 * The parent Business Center. `bc_info` is empty when there is none.
		 */
		parent_bc?: {
			/**
			 * The parent Business Center details, with the same fields as `list[].bc_info`.
			 */
			bc_info?: {
				/**
				 * The Business Center ID.
				 */
				bc_id?: string;
				/**
				 * The Business Center name.
				 */
				name?: string;
				/**
				 * The Business Center company name.
				 */
				company?: string;
				/**
				 * The Business Center payment currency.
				 */
				currency?: string;
				/**
				 * The Business Center registration location code.
				 */
				registered_area?: string;
				/**
				 * The Business Center status: `REVIEWING`, `DENY`, `ENABLE`, or `PUNISH`.
				 */
				status?: string;
				/**
				 * The Business Center time zone.
				 */
				timezone?: string;
				/**
				 * The Business Center type: `NORMAL`, `DIRECT`, `AGENCY`, `SELF_SERVICE`, or `SELF_SERVICE_AGENCY`.
				 */
				type?: string;
				/**
				 * The business verification status: `NOT_SUBMITTED`, `REVIEWING`, `VERIFIED`, `FAILED`, or `EXPIRED`.
				 */
				verification_status?: string;
				/**
				 * The organization type of the Business Center, for example `STANDARD`.
				 */
				organization_type?: string;
			};
		};
	};
};

/**
 * List Business Centers
 * Lists the TikTok Business Centers you have access to.
 */
export async function listBusinessCenters(
	this: EndpointFunctionThis,
	payload: {
		input: ListBusinessCentersInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<ListBusinessCentersOutput>> {
	const response = await this.endpointCaller<ListBusinessCentersOutput>(
		{
			appName: 'tiktok-reports',
			appVersion: 1,
			endpointName: 'listBusinessCenters',
		},
		payload,
	);
	return response;
}
