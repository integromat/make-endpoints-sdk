// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult, JSONValue } from '../../../shared.ts';

export type RunSyncReportInput = {
	/**
	 * The report type. It decides which ID you must send: `advertiser_id` or `advertiser_ids` for `BASIC` and `AUDIENCE`, `advertiser_id` for `PLAYABLE_MATERIAL` and `CATALOG`, and `bc_id` for `BC`.
	 */
	report_type: 'BASIC' | 'AUDIENCE' | 'PLAYABLE_MATERIAL' | 'CATALOG' | 'BC';
	/**
	 * The advertiser ID. Required when `report_type` is `PLAYABLE_MATERIAL` or `CATALOG`. For `BASIC` and `AUDIENCE`, send either `advertiser_id` or `advertiser_ids`; when both are sent, `advertiser_id` is ignored. Use the listAdvertisers endpoint to get advertiser IDs.
	 */
	advertiser_id?: string;
	/**
	 * A list of advertiser IDs, up to 5. Valid only when `report_type` is `BASIC` or `AUDIENCE`. All advertisers must belong to the same TikTok for Business user. When used, the returned `metrics` also include `currency`, `timezone`, and `advertiser_id`. Use the listAdvertisers endpoint to get advertiser IDs.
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
	 * The ID of a Business Center that you have access to. Required when `report_type` is `BC`. Use the listBusinessCenters endpoint to get Business Center IDs.
	 */
	bc_id?: string;
	/**
	 * The ad service type. `AUCTION` covers auction ads, or both auction ads and reservation ads. Not supported when `report_type` is `BC`. Default when `report_type` is not `BC`: `AUCTION`.
	 */
	service_type?: '' | 'AUCTION';
	/**
	 * The data level to query. Required when `report_type` is `BASIC`, `AUDIENCE`, or `CATALOG`. Not supported when `report_type` is `BC`. By default, the campaign, ad group, and ad levels return only undeleted items; to include deleted ads, add an `ad_status` filter with the value `["STATUS_ALL"]`.
	 */
	data_level?: '' | 'AUCTION_AD' | 'AUCTION_ADGROUP' | 'AUCTION_CAMPAIGN' | 'AUCTION_ADVERTISER';
	/**
	 * The grouping conditions, for example `campaign_id` and `stat_time_day`. Supported dimensions depend on the report type: [basic](https://business-api.tiktok.com/portal/docs?id=1751443956638721), [audience](https://business-api.tiktok.com/portal/docs?id=1751454103714818), [playable ads and DSA](https://business-api.tiktok.com/portal/docs?id=1751617879104514), and [Business Center](https://business-api.tiktok.com/portal/docs?id=1775747465089026) reports. Outside `BC` reports, the date range can be at most 30 days with `stat_time_day` and at most 1 day with `stat_time_hour`.
	 *
	 * Items: A dimension name, for example `campaign_id`.
	 */
	dimensions: string[];
	/**
	 * The metrics to query, for example `spend` and `impressions`. Supported metrics depend on the report type; see [Report types](https://business-api.tiktok.com/portal/docs?id=1738864835805186). Default for `BASIC`, `AUDIENCE`, `PLAYABLE_MATERIAL`, and `CATALOG`: `spend` and `impressions`. Default for `BC`: all metrics supported by the chosen `dimensions`. Currency metrics use the advertiser account's currency.
	 *
	 * Items: A metric name, for example `spend`.
	 */
	metrics?: string[];
	/**
	 * The first day of the query range (inclusive), in the format `YYYY-MM-DD`, in the ad account time zone. Required unless `query_lifetime` is `true`. The maximum range is 365 days, or 30 days when `dimensions` contains `stat_time_day` (outside `BC` reports).
	 */
	start_date?: string;
	/**
	 * The last day of the query range (inclusive), in the format `YYYY-MM-DD`, in the ad account time zone. Required unless `query_lifetime` is `true`.
	 */
	end_date?: string;
	/**
	 * Whether to request lifetime metrics. Supported only when `report_type` is `BASIC` or `PLAYABLE_MATERIAL`. When `true`, `start_date` and `end_date` are ignored, and breakdowns by time, audience, or `country_code` are not supported. Default: `false`.
	 */
	query_lifetime?: boolean;
	/**
	 * Supported only when `advertiser_ids` is sent. When `true`, the returned metrics use the UTC+0 time zone for all advertisers; when `false`, each advertiser's local time zone. Default: `false`.
	 */
	multi_adv_report_in_utc_time?: boolean;
	/**
	 * Whether to return `total_metrics`, the totals of the requested metrics across all pages (for up to 20,000 IDs). Supported only in auction basic reports, and only when `dimensions` holds one ID dimension and/or `stat_time_day`. You only need to send it for the first page. Not available in the sandbox environment. Default: `false`.
	 */
	enable_total_metrics?: boolean;
	/**
	 * Filtering conditions, combined with AND. Supported when `report_type` is `BASIC`, `AUDIENCE`, `PLAYABLE_MATERIAL`, `CATALOG`, or `BC`. The supported filter fields depend on the report type and `data_level`; see [Supported filters](https://business-api.tiktok.com/portal/docs?id=1751443975608321) for basic reports.
	 *
	 * Items: A filtering condition. Send `field_name`, `filter_type`, and `filter_value` together.
	 */
	filtering?: {
		/**
		 * The filter field name, for example `campaign_ids` or `ad_status`. It must match `data_level`.
		 */
		field_name: string;
		/**
		 * The filter type.
		 */
		filter_type:
			| 'IN'
			| 'CONTAIN_ANY_OF'
			| 'NOT_IN'
			| 'MATCH'
			| 'GREATER_EQUAL'
			| 'GREATER_THAN'
			| 'LOWER_EQUAL'
			| 'LOWER_THAN'
			| 'BETWEEN';
		/**
		 * The value to filter by, as a string. For `IN`, `CONTAIN_ANY_OF`, and `NOT_IN`, send a JSON array string, for example `["ID1","ID2"]`. For `BETWEEN`, send a JSON array string with exactly two values, for example `["2026-11-01 00:00:00","2026-11-30 23:59:59"]`.
		 */
		filter_value: string;
	}[];
	/**
	 * The metric to sort by. Every supported metric except attribute metrics can be used. Results are not sorted by default.
	 */
	order_field?: string;
	/**
	 * The sort order. Default: `DESC`.
	 */
	order_type?: '' | 'ASC' | 'DESC';
	/**
	 * The page number. Default: `1`. Compare with `page_info.total_page` in the response to see if more pages exist.
	 */
	page?: number;
	/**
	 * The number of rows per page. Default: `10`. Maximum: `1000`.
	 */
	page_size?: number;
};

export type RunSyncReportOutput = {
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
	 * The report data.
	 */
	data?: {
		/**
		 * The report rows. Results stop at 20,000 IDs; to get more, filter by `campaign_ids`, `adgroup_ids`, or `ad_ids` (up to 100 IDs each) and run the report in batches.
		 *
		 * Items: One report row.
		 */
		list?: {
			/**
			 * The requested dimension values of this row, keyed by dimension name, for example `campaign_id`, `ad_id`, `stat_time_day` (format `2020-01-01 00:00:00`), `country_code`, `gender`, or `age`. All values are strings.
			 */
			dimensions?: Record<string, JSONValue>;
			/**
			 * The requested metric values of this row, keyed by metric name, for example `spend`, `impressions`, `reach`, or `campaign_name`. Values are strings; some metrics of Upgraded Smart+ Ads, such as `ad_text_list`, are lists of strings. When `advertiser_ids` is sent, it also holds `advertiser_id`, `timezone`, and `currency`.
			 */
			metrics?: Record<string, JSONValue>;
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
			 * The total number of rows.
			 */
			total_number?: number;
			/**
			 * The total number of pages. Request the next `page` while it is lower than this value.
			 */
			total_page?: number;
		};
		/**
		 * The totals of the requested metrics across all pages, keyed by metric name. Returned when `enable_total_metrics` is `true`. Values are strings; metrics that cannot be added up, such as `campaign_name`, are returned as `-`.
		 */
		total_metrics?: Record<string, JSONValue>;
	};
};

/**
 * Run a synchronous report
 * Runs a synchronous TikTok Ads report and returns one page of rows.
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
			appName: 'tiktok-reports',
			appVersion: 1,
			endpointName: 'runSyncReport',
		},
		payload,
	);
	return response;
}
