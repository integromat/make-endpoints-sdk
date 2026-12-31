// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type UpdateCampaignStatusInput = {
	/**
	 * Advertiser ID (ad account ID). Use the listAdvertisers endpoint to get the ad accounts that the connection is authorized to access.
	 */
	advertiser_id: string;
	/**
	 * IDs of the campaigns to update. 1 to 20 IDs.
	 *
	 * @minItems 1
	 * @maxItems 20
	 *
	 * Items: A campaign ID.
	 */
	campaign_ids:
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
	 * The operation to perform: `ENABLE`, `DISABLE` (pause), or `DELETE`. The status of deleted campaigns cannot be changed.
	 */
	operation_status: 'ENABLE' | 'DISABLE' | 'DELETE';
	/**
	 * The SKAN 4.0 postback to secure. Valid only for Dedicated Campaigns (`campaign_type` `IOS14_CAMPAIGN`) with SKAN 4.0 enabled for the app, when `operation_status` is `DISABLE` and the mode is not configured yet. Sending it with `ENABLE` returns an error. Once set, it cannot be changed. If left empty when pausing a qualifying Dedicated Campaign, TikTok sets `POSTBACK_WINDOW_MODE1` by default. Other campaigns, and campaigns with an already configured mode, are ignored for this field. See [Dedicated Campaigns](https://business-api.tiktok.com/portal/docs?id=1740029173531649).
	 */
	postback_window_mode?:
		| ''
		| 'POSTBACK_WINDOW_MODE1'
		| 'POSTBACK_WINDOW_MODE2'
		| 'POSTBACK_WINDOW_MODE3';
};

export type UpdateCampaignStatusOutput = {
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
	 * Response data: the updated campaigns and their new status.
	 */
	data?: {
		/**
		 * A list of modified campaign ids.
		 *
		 * Items: An item of campaign IDs.
		 */
		campaign_ids?: string[];
		/**
		 * The operation that was executed, optional values include: `DELETE`,`DISABLE`,`ENABLE`
		 */
		status?: string;
		/**
		 * Information about the list of specified campaigns.
		 *
		 * Items: A campaign and its new status.
		 */
		campaign_list?: {
			/**
			 * Campaign ID.
			 */
			campaign_id?: string;
			/**
			 * The current status of the campaign (`campaign_id`). Enum values: `DELETE` (deleted), `DISABLE` (paused), `ENABLE` (enabled).
			 */
			status?: string;
			/**
			 * The mode that determines which SKAN 4.0 postback you want to secure. Enum values: `POSTBACK_WINDOW_MODE1` (secures the first postback, which corresponds to the 0-2 day attribution window; the data can take up to 4 days to return, and the campaign will wait for 4 days to release the campaign quota), `POSTBACK_WINDOW_MODE2` (secures the first two postbacks, which correspond to the 3-7 day attribution window; the data can take up to 13 days to return, and the campaign will wait for 13 days to release the campaign quota), `POSTBACK_WINDOW_MODE3` (secures all three postbacks, which correspond to the 8-35 day attribution window).
			 */
			postback_window_mode?: string;
		}[];
	};
};

/**
 * Update campaign status
 * Enables, pauses, or deletes up to 20 TikTok campaigns.
 */
export async function updateCampaignStatus(
	this: EndpointFunctionThis,
	payload: {
		input: UpdateCampaignStatusInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<UpdateCampaignStatusOutput>> {
	const response = await this.endpointCaller<UpdateCampaignStatusOutput>(
		{
			appName: 'tiktok',
			appVersion: 1,
			endpointName: 'updateCampaignStatus',
		},
		payload,
	);
	return response;
}
