// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type ListAppsInput = {
	/**
	 * The advertiser ID. Use the listAdvertisers endpoint to get it.
	 */
	advertiser_id: string;
	/**
	 * Returns only the apps with these app platform IDs.
	 *
	 * Items: An app platform ID.
	 */
	app_platform_ids?: string[];
};

export type ListAppsOutput = {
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
		 * The mobile apps.
		 *
		 * Items: A mobile app.
		 */
		apps?: {
			/**
			 * The advertiser ID.
			 */
			advertiser_id?: string;
			/**
			 * The app platform ID.
			 */
			app_platform_id?: string;
			/**
			 * The app name.
			 */
			app_name?: string;
			/**
			 * Whether self-attribution, instead of third-party attribution, is enabled for the app.
			 */
			self_attribution_enabled?: boolean;
			/**
			 * Whether the app can be used in iOS 14 Dedicated Campaigns: `ALLOWED` or `NOT_ALLOWED`.
			 */
			skan_allowed?: string;
			/**
			 * Whether the app can be used in Advanced Dedicated Campaigns.
			 */
			advanced_dedicated_campaign_allowed?: boolean;
			/**
			 * Whether the app is eligible for Attribution Source Optimization in Upgraded Smart+ ad group creation.
			 */
			is_attribution_flex_enable?: boolean;
			/**
			 * The app download link.
			 */
			download_url?: string;
			/**
			 * The app icon.
			 */
			icon?: {
				/**
				 * The icon height.
				 */
				height?: number;
				/**
				 * The URI of the icon image.
				 */
				web_uri?: string;
				/**
				 * The icon width.
				 */
				width?: number;
			};
			/**
			 * The app ID.
			 */
			app_id?: string;
			/**
			 * The app package name.
			 */
			package_name?: string;
			/**
			 * The TikTok App ID information.
			 *
			 * Items: A TikTok App ID.
			 */
			tiktok_apps?: {
				/**
				 * The TikTok App ID, returned only when the tracking Mobile Measurement Partner is supported. Use it as `event_source_id` for app events in the reportEvents endpoint.
				 */
				tiktok_app_id?: string;
			}[];
			/**
			 * The third-party tracking partner.
			 */
			partner?: {
				/**
				 * The partner ID.
				 */
				partner_id?: string;
				/**
				 * The URI of the partner logo.
				 */
				partner_logo?: string;
				/**
				 * The partner name.
				 */
				partner_name?: string;
				/**
				 * Not described in TikTok's API docs. TikTok's response examples return it empty.
				 */
				partner_token?: string;
			};
			/**
			 * The app platform: `ANDROID` or `IOS`.
			 */
			platform?: string;
			/**
			 * Whether retargeting attribution is requested: `RETARGETING` or `NON_RETARGETING`. The setting has no effect; retargeting attribution is set in Events Manager.
			 */
			enable_retargeting?: string;
			/**
			 * The tracking links from the third-party tracking partner.
			 */
			tracking_url?: {
				/**
				 * The tracking link for clicks.
				 */
				click_url?: string;
				/**
				 * The default tracking link for impressions.
				 */
				impression_url?: string;
				/**
				 * The tracking link for retargeting clicks.
				 */
				retargeting_click_url?: string;
				/**
				 * The tracking link for retargeting impressions.
				 */
				retargeting_impression_url?: string;
			};
			/**
			 * When the app was created, in ISO 8601 format, such as `2026-07-09T15:30:08Z`.
			 */
			create_time?: string;
		}[];
	};
};

/**
 * List apps
 * Lists the mobile apps of an advertiser account.
 */
export async function listApps(
	this: EndpointFunctionThis,
	payload: {
		input: ListAppsInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<ListAppsOutput>> {
	const response = await this.endpointCaller<ListAppsOutput>(
		{
			appName: 'tiktok-conversions',
			appVersion: 1,
			endpointName: 'listApps',
		},
		payload,
	);
	return response;
}
