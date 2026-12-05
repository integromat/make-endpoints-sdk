// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type GetMediaInsightsInput = {
	/**
	 * The ID of a post, reel, story, or carousel of the connected account. Carousel items have no insights.
	 */
	ig_media_id: string;
	/**
	 * The metrics to return. Each metric is available only for some media types: `comments` (posts, reels); `crossposted_views` (reels shared to Facebook); `facebook_views` (posts, reels, stories shared to Facebook); `follows` (posts, stories); `ig_reels_avg_watch_time` (reels); `ig_reels_video_view_total_time` (reels); `likes` (posts, reels); `link_clicks` (stories); `navigation` (stories); `profile_activity` (posts, stories); `profile_visits` (posts, stories); `reach` (posts, reels, stories); `reels_skip_rate` (reels); `replies` (stories); `reposts` (posts, reels, stories); `saved` (posts, reels); `shares` (posts, reels, stories); `total_comments` (posts, reels); `total_interactions` (posts, reels, stories); `total_likes` (posts, reels); `total_views` (posts, reels, stories); `views` (posts, reels, stories). Requesting a metric the media type does not support makes the request fail.
	 */
	metric:
		| 'comments'
		| 'crossposted_views'
		| 'facebook_views'
		| 'follows'
		| 'ig_reels_avg_watch_time'
		| 'ig_reels_video_view_total_time'
		| 'likes'
		| 'link_clicks'
		| 'navigation'
		| 'profile_activity'
		| 'profile_visits'
		| 'reach'
		| 'reels_skip_rate'
		| 'replies'
		| 'reposts'
		| 'saved'
		| 'shares'
		| 'total_comments'
		| 'total_interactions'
		| 'total_likes'
		| 'total_views'
		| 'views';
	/**
	 * Splits the results into subsets. `action_type` works only with `profile_activity`; `story_navigation_action_type` works only with `navigation`. If another requested metric does not support the breakdown, the whole request fails.
	 */
	breakdown?: '' | 'action_type' | 'story_navigation_action_type';
};

export type GetMediaInsightsOutput = {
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
		 * The period of the values. Always `lifetime`.
		 */
		period?: string;
		/**
		 * The metric description.
		 */
		description?: string;
		/**
		 * The ID of the result, made of the media ID, metric, and period.
		 */
		id?: string;
		/**
		 * The total value with its breakdown results, if a breakdown was requested.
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
				}[];
			}[];
		};
		/**
		 * The lifetime value of the metric.
		 *
		 * Items: The metric value.
		 */
		values?: {
			/**
			 * The metric value.
			 */
			value?: number;
		}[];
	}[];
	/**
	 * Graph API URLs of the previous and next pages of results.
	 */
	paging?: {
		/**
		 * The Graph API URL of the previous page of results.
		 */
		previous?: string;
		/**
		 * The Graph API URL of the next page of results.
		 */
		next?: string;
	};
};

/**
 * Get media insights
 * Gets interaction metrics of an Instagram post, reel, or story.
 */
export async function getMediaInsights(
	this: EndpointFunctionThis,
	payload: {
		input: GetMediaInsightsInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<GetMediaInsightsOutput>> {
	const response = await this.endpointCaller<GetMediaInsightsOutput>(
		{
			appName: 'instagram-business',
			appVersion: 1,
			endpointName: 'getMediaInsights',
		},
		payload,
	);
	return response;
}
