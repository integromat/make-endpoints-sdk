// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type GetUserInsights2Input = {
	/**
	 * The ID of the Instagram professional account (IG user) connected to a Facebook page that the connected user manages. Get it from `instagram_business_account.id` in listInstagramAccounts. Insights are returned for this account.
	 */
	ig_user_id: string;
	/**
	 * The metrics to return. Interaction metrics (`accounts_engaged`, `comments`, `follows_and_unfollows`, `likes`, `profile_links_taps`, `reach`, `replies`, `reposts`, `saves`, `shares`, `total_interactions`, `views`) use `period` `day`. Demographic metrics (`engaged_audience_demographics`, `follower_demographics`) use `period` `lifetime` and need `timeframe` and `breakdown`. `follows_and_unfollows` and `follower_demographics` need at least 100 followers. See [Metrics](https://developers.facebook.com/docs/instagram-platform/instagram-graph-api/reference/ig-user/insights#metrics).
	 */
	metric:
		| 'accounts_engaged'
		| 'comments'
		| 'engaged_audience_demographics'
		| 'follower_demographics'
		| 'follows_and_unfollows'
		| 'likes'
		| 'profile_links_taps'
		| 'reach'
		| 'replies'
		| 'reposts'
		| 'saves'
		| 'shares'
		| 'total_interactions'
		| 'views';
	/**
	 * The aggregation period. `day` for interaction metrics, `lifetime` for demographic metrics.
	 */
	period: 'day' | 'lifetime';
	/**
	 * `total_value` returns a simple total (with breakdowns, if requested). `time_series` returns values per period and is supported only by `reach`; breakdowns are ignored.
	 */
	metric_type?: '' | 'total_value' | 'time_series';
	/**
	 * How to break down the results. Works only with `metric_type` `total_value`. `contact_button_type` (for `profile_links_taps`), `follow_type` (for `reach`, `follows_and_unfollows`), and `media_product_type` (for `comments`, `likes`, `reach`, `saves`, `shares`, `total_interactions`, `views`) apply to interaction metrics. `age`, `city`, `country`, and `gender` apply to demographic metrics. A metric that does not support the breakdown returns an error.
	 */
	breakdown?:
		| ''
		| 'contact_button_type'
		| 'follow_type'
		| 'media_product_type'
		| 'age'
		| 'city'
		| 'country'
		| 'gender';
	/**
	 * Required for demographic metrics. How far back to look. Overrides `since` and `until`. `this_month` covers the last 30 days, `this_week` the last 7 days. For `engaged_audience_demographics`, only `this_month` and `this_week` are supported.
	 */
	timeframe?:
		| ''
		| 'this_month'
		| 'this_week'
		| 'last_14_days'
		| 'last_30_days'
		| 'last_90_days'
		| 'prev_month';
	/**
	 * The start of the range (inclusive). Without `since` and `until`, the last 24 hours are returned. Not supported by demographic metrics.
	 */
	since?: string;
	/**
	 * The end of the range (inclusive). Not supported by demographic metrics.
	 */
	until?: string;
};

export type GetUserInsights2Output = {
	/**
	 * One item per requested metric. Metrics without data are not returned.
	 *
	 * Items: The results of one metric.
	 */
	data?: {
		/**
		 * The metric name.
		 */
		name?: string;
		/**
		 * The period requested.
		 */
		period?: string;
		/**
		 * The metric description.
		 */
		description?: string;
		/**
		 * The ID of the result, made of the account ID, metric, and period.
		 */
		id?: string;
		/**
		 * The total for `metric_type` `total_value`.
		 */
		total_value?: {
			/**
			 * The sum of the metric values.
			 */
			value?: number;
			/**
			 * The breakdown results, if a breakdown was requested.
			 *
			 * Items: One breakdown.
			 */
			breakdowns?: {
				/**
				 * The breakdown dimensions, used as keys for `dimension_values`.
				 *
				 * Items: A breakdown dimension.
				 */
				dimension_keys?: string[];
				/**
				 * One item per combination of dimension values.
				 *
				 * Items: One breakdown result.
				 */
				results?: {
					/**
					 * The values of the dimensions in `dimension_keys`, in the same order.
					 *
					 * Items: A dimension value.
					 */
					dimension_values?: string[];
					/**
					 * The metric value.
					 */
					value?: number;
					/**
					 * The end of the period the value belongs to.
					 */
					end_time?: string;
				}[];
			}[];
		};
		/**
		 * The values per period for `metric_type` `time_series`.
		 *
		 * Items: The value of one period.
		 */
		values?: {
			/**
			 * The metric value.
			 */
			value?: number;
			/**
			 * The end of the period the value belongs to.
			 */
			end_time?: string;
		}[];
	}[];
	/**
	 * Graph API URLs of the previous and next time ranges.
	 */
	paging?: {
		/**
		 * The Graph API URL of the previous time range.
		 */
		previous?: string;
		/**
		 * The Graph API URL of the next time range.
		 */
		next?: string;
	};
};

/**
 * Get user insights
 * Gets social interaction and audience demographic metrics of an Instagram professional account.
 */
export async function getUserInsights2(
	this: EndpointFunctionThis,
	payload: {
		input: GetUserInsights2Input;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<GetUserInsights2Output>> {
	const response = await this.endpointCaller<GetUserInsights2Output>(
		{
			appName: 'instagram-business',
			appVersion: 1,
			endpointName: 'getUserInsights2',
		},
		payload,
	);
	return response;
}
