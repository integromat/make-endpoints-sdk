// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type UpdateAdGroupStatusInput = {
	/**
	 * Advertiser ID (ad account ID). Use the listAdvertisers endpoint to get the ad accounts that the connection is authorized to access.
	 */
	advertiser_id: string;
	/**
	 * IDs of the ad groups to update. 1 to 20 IDs.
	 *
	 * @minItems 1
	 * @maxItems 20
	 *
	 * Items: An ad group ID.
	 */
	adgroup_ids:
		| [string]
		| [string, string]
		| [string, string, string]
		| [string, string, string, string]
		| [string, string, string, string, string]
		| [string, string, string, string, string, string]
		| [string, string, string, string, string, string, string]
		| [string, string, string, string, string, string, string, string]
		| [string, string, string, string, string, string, string, string, string]
		| [string, string, string, string, string, string, string, string, string, string]
		| [string, string, string, string, string, string, string, string, string, string, string]
		| [
				string,
				string,
				string,
				string,
				string,
				string,
				string,
				string,
				string,
				string,
				string,
				string,
		  ]
		| [
				string,
				string,
				string,
				string,
				string,
				string,
				string,
				string,
				string,
				string,
				string,
				string,
				string,
		  ]
		| [
				string,
				string,
				string,
				string,
				string,
				string,
				string,
				string,
				string,
				string,
				string,
				string,
				string,
				string,
		  ]
		| [
				string,
				string,
				string,
				string,
				string,
				string,
				string,
				string,
				string,
				string,
				string,
				string,
				string,
				string,
				string,
		  ]
		| [
				string,
				string,
				string,
				string,
				string,
				string,
				string,
				string,
				string,
				string,
				string,
				string,
				string,
				string,
				string,
				string,
		  ]
		| [
				string,
				string,
				string,
				string,
				string,
				string,
				string,
				string,
				string,
				string,
				string,
				string,
				string,
				string,
				string,
				string,
				string,
		  ]
		| [
				string,
				string,
				string,
				string,
				string,
				string,
				string,
				string,
				string,
				string,
				string,
				string,
				string,
				string,
				string,
				string,
				string,
				string,
		  ]
		| [
				string,
				string,
				string,
				string,
				string,
				string,
				string,
				string,
				string,
				string,
				string,
				string,
				string,
				string,
				string,
				string,
				string,
				string,
				string,
		  ]
		| [
				string,
				string,
				string,
				string,
				string,
				string,
				string,
				string,
				string,
				string,
				string,
				string,
				string,
				string,
				string,
				string,
				string,
				string,
				string,
				string,
		  ];
	/**
	 * The operation to perform: `ENABLE`, `DISABLE` (pause), or `DELETE`. Deleted ad groups and ad groups in deleted campaigns cannot be changed. `ENABLE` and `DISABLE` are not supported for Reach & Frequency ad groups.
	 */
	operation_status: 'ENABLE' | 'DISABLE' | 'DELETE';
	/**
	 * Whether the operation may succeed for only some of the ad groups. Default: `false`. When `true`, ineligible ad groups are skipped and listed in `error_list`.
	 */
	allow_partial_success?: boolean;
};

export type UpdateAdGroupStatusOutput = {
	/**
	 * Return code. `0` means success. See [Return codes](https://business-api.tiktok.com/portal/docs?id=1737172488964097).
	 */
	code?: number;
	/**
	 * Return message, `OK` on success.
	 */
	message?: string;
	/**
	 * Log ID of the request. Give it to TikTok support when troubleshooting.
	 */
	request_id?: string;
	/**
	 * Response data: the updated ad groups, their new status, and the ad groups that could not be updated.
	 */
	data?: {
		/**
		 * The IDs of ad groups for which the operation was successful.
		 *
		 * Items: An item of ad group IDs.
		 */
		adgroup_ids?: string[];
		/**
		 * The current status of the ad groups for which the operation was successful. Enum values: `DISABLE` (paused), `ENABLE` (enabled), `DELETE` (deleted).
		 */
		status?: string;
		/**
		 * Returned only when `allow_partial_success` is set to `true`. A list of errors and the corresponding failed ad groups.
		 *
		 * Items: An ad group that could not be updated.
		 */
		error_list?: {
			/**
			 * The ID of the ad group for which the operation failed.
			 */
			adgroup_id?: string;
			/**
			 * The error message associated with the failed ad group.
			 */
			error_message?: string;
		}[];
	};
};

/**
 * Update ad group status
 * Enables, pauses, or deletes up to 20 TikTok ad groups.
 */
export async function updateAdGroupStatus(
	this: EndpointFunctionThis,
	payload: {
		input: UpdateAdGroupStatusInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<UpdateAdGroupStatusOutput>> {
	const response = await this.endpointCaller<UpdateAdGroupStatusOutput>(
		{
			appName: 'tiktok',
			appVersion: 1,
			endpointName: 'updateAdGroupStatus',
		},
		payload,
	);
	return response;
}
