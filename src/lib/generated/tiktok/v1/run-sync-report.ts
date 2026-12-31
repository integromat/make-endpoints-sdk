// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult, JSONValue } from '../../../shared.ts';

export type RunSyncReportInput = {
	/**
	 * Report type. For GMV Max campaign reports, use the GMV Max campaign report endpoint of the API (`/gmv_max/report/get/`), which this endpoint does not cover. See [Report types](https://business-api.tiktok.com/portal/docs?id=1738864835805186).
	 */
	report_type: 'BASIC' | 'AUDIENCE' | 'PLAYABLE_MATERIAL' | 'CATALOG' | 'BC';
	/**
	 * Advertiser ID. Required for `PLAYABLE_MATERIAL` and `CATALOG` reports. For `BASIC` and `AUDIENCE` reports, set `advertiser_id` or `advertiser_ids`. Not used for `BC` reports (set `bc_id`). Use the listAdvertisers endpoint to get the IDs.
	 */
	advertiser_id?: string;
	/**
	 * Up to 5 advertiser IDs, for `BASIC` and `AUDIENCE` reports. When set, `advertiser_id` is ignored and each metrics row includes `advertiser_id`, `currency`, and `timezone`. Up to 20,000 IDs are returned.
	 *
	 * @maxItems 5
	 *
	 * Items: An advertiser ID.
	 */
	advertiser_ids?:
		| []
		| [string]
		| [string, string]
		| [string, string, string]
		| [string, string, string, string]
		| [string, string, string, string, string];
	/**
	 * Business Center ID. Required when `report_type` is `BC`.
	 */
	bc_id?: string;
	/**
	 * Ad service type. Default: `AUCTION`. Not supported when `report_type` is `BC`.
	 */
	service_type?: '' | 'AUCTION';
	/**
	 * Data level of the report. Required when `report_type` is `BASIC`, `AUDIENCE`, or `CATALOG`. Not supported when `report_type` is `BC`. `AUCTION_CAMPAIGN` and `AUCTION_ADGROUP` return data of ads under campaigns or ad groups that are not deleted.
	 */
	data_level?: '' | 'AUCTION_AD' | 'AUCTION_ADGROUP' | 'AUCTION_CAMPAIGN' | 'AUCTION_ADVERTISER';
	/**
	 * Grouping dimensions, for example `campaign_id` and `stat_time_day`. Supported dimensions depend on the report type: [basic](https://business-api.tiktok.com/portal/docs?id=1751443956638721), [audience](https://business-api.tiktok.com/portal/docs?id=1751454103714818), [playable and DSA](https://business-api.tiktok.com/portal/docs?id=1751617879104514), [Business Center](https://business-api.tiktok.com/portal/docs?id=1775747465089026). With `stat_time_day` the date range is at most 30 days; with `stat_time_hour` at most 1 day.
	 *
	 * Items: A dimension name, for example `campaign_id`.
	 */
	dimensions: string[];
	/**
	 * Metrics to return, for example `spend`, `impressions`, `clicks`. Supported metrics depend on the report type; see [Supported metrics](https://business-api.tiktok.com/portal/docs?id=1751443967255553). Default for `BASIC`, `AUDIENCE`, `PLAYABLE_MATERIAL`, and `CATALOG`: `spend` and `impressions`. Default for `BC`: all metrics of the dimensions.
	 *
	 * Items: A metric name, for example `spend`.
	 */
	metrics?: string[];
	/**
	 * Start date (inclusive), in the ad account time zone. Format: `YYYY-MM-DD`. Required unless `query_lifetime` is `true`. The range is at most 365 days, or 30 days when `dimensions` contains `stat_time_day`.
	 */
	start_date?: string;
	/**
	 * End date (inclusive), in the ad account time zone. Format: `YYYY-MM-DD`. Required unless `query_lifetime` is `true`.
	 */
	end_date?: string;
	/**
	 * Whether to return lifetime metrics. Supported for `BASIC` and `PLAYABLE_MATERIAL` reports. Default: `false`. When `true`, `start_date` and `end_date` are ignored, and time, audience, and `country_code` breakdowns are not supported.
	 */
	query_lifetime?: boolean;
	/**
	 * Whether to return `total_metrics`, the totals of the requested metrics across all pages (up to 20,000 IDs). Supported for auction basic reports, with one ID dimension and/or `stat_time_day`. Only needed on the first page. Not available in the sandbox.
	 */
	enable_total_metrics?: boolean;
	/**
	 * With `advertiser_ids`: whether to return the metrics in UTC+0 for all advertisers instead of the local time zone of each advertiser. Default: `false`.
	 */
	multi_adv_report_in_utc_time?: boolean;
	/**
	 * Filter conditions. Supported for `BASIC`, `AUDIENCE`, `PLAYABLE_MATERIAL`, `CATALOG`, and `BC` reports. The supported filter fields depend on the report type and data level; see [Supported filters](https://business-api.tiktok.com/portal/docs?id=1751443975608321). To filter by `country_code`, also add it to `dimensions`.
	 *
	 * Items: A filter condition. Set `field_name`, `filter_type`, and `filter_value`.
	 */
	filtering?: {
		/**
		 * Filter field name, for example `campaign_ids`.
		 */
		field_name?: string;
		/**
		 * Filter operator. `IN`, `CONTAIN_ANY_OF`, `NOT_IN`, and `BETWEEN` need a JSON array string as `filter_value` (`BETWEEN` exactly two values).
		 */
		filter_type?:
			| ''
			| 'IN'
			| 'CONTAIN_ANY_OF'
			| 'MATCH'
			| 'NOT_IN'
			| 'GREATER_EQUAL'
			| 'GREATER_THAN'
			| 'LOWER_EQUAL'
			| 'LOWER_THAN'
			| 'BETWEEN';
		/**
		 * Value to filter by. A JSON array string for `IN`, `CONTAIN_ANY_OF`, `NOT_IN`, and `BETWEEN`, for example `["1800000000000001"]`.
		 */
		filter_value?: string;
	}[];
	/**
	 * Metric to sort by. All metrics except attribute metrics support sorting. Not sorted by default.
	 */
	order_field?: string;
	/**
	 * Sort order. Default: `DESC`.
	 */
	order_type?: '' | 'ASC' | 'DESC';
	/**
	 * Current page number. Default: `1`. Minimum: `1`. Use `data.page_info.total_page` from the response to know how many pages there are.
	 */
	page?: number;
	/**
	 * Number of results per page. Default: `10`. Range: `1`-`1000`.
	 */
	page_size?: number;
};

export type RunSyncReportOutput = {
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
	 * Response data: the report rows of this page, the totals, and the pagination information.
	 */
	data?: {
		/**
		 * Total added-up values of the requested metrics, keyed by metric name (for example `spend`, `impressions`, `reach`). Returned only when `enable_total_metrics` is `true`. Metrics that cannot be added up, such as `campaign_name`, are returned as `-`.
		 */
		total_metrics?: Record<string, JSONValue>;
		/**
		 * Report rows of this page.
		 *
		 * Items: One report row.
		 */
		list?: {
			/**
			 * Values of the requested dimensions, keyed by dimension name (for example `campaign_id`, `stat_time_day`, `country_code`).
			 */
			dimensions?: Record<string, JSONValue>;
			/**
			 * Values of the requested metrics, keyed by metric name (for example `spend`, `impressions`, `reach`). Metric values are returned as strings. With `advertiser_ids`, the row also has `advertiser_id`, `timezone`, and `currency`. Attribute metrics can include `advertiser_id`, `timezone`, `currency`, `campaign_automation_type`, `ad_id_v2`, `ad_text_list`, `call_to_action_list`, `ad_profile_image_list`, `ad_url_list`, `image_mode_list`, `image_info_list`, `ad_display_name_list`, `identity_type_list`, `profile_image_list`.
			 */
			metrics?: Record<string, JSONValue>;
		}[];
		/**
		 * Pagination information.
		 */
		page_info?: {
			/**
			 * Current page number.
			 */
			page?: number;
			/**
			 * Page size.
			 */
			page_size?: number;
			/**
			 * Total number of results.
			 */
			total_number?: number;
			/**
			 * Total pages of results.
			 */
			total_page?: number;
		};
	};
};

/**
 * Run a synchronous report
 * Runs a synchronous TikTok ads report (basic, audience, playable, DSA, or Business Center) and returns one page of rows.
 */
export async function runSyncReport(
	this: EndpointFunctionThis,
	payload: {
		input: RunSyncReportInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<RunSyncReportOutput>> {
	const response = await this.endpointCaller<RunSyncReportOutput>(
		{
			appName: 'tiktok',
			appVersion: 1,
			endpointName: 'runSyncReport',
		},
		payload,
	);
	return response;
}
