// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type GetUserMediaInput = {
	/**
	 * The ID of the Instagram professional account (IG user) connected to a Facebook page that the connected user manages. Get it from `instagram_business_account.id` in listInstagramAccounts. Media of this account is returned.
	 */
	ig_user_id: string;
	/**
	 * Returns only media created at or after this time.
	 */
	since?: string;
	/**
	 * Returns only media created at or before this time.
	 */
	until?: string;
	/**
	 * The fields to return for each media object. If empty, Instagram returns its default fields.
	 */
	fields?:
		| ''
		| 'alt_text'
		| 'boost_ads_list'
		| 'boost_eligibility_info'
		| 'caption'
		| 'comments_count'
		| 'copyright_check_information'
		| 'id'
		| 'is_ai_generated'
		| 'is_comment_enabled'
		| 'is_shared_to_feed'
		| 'legacy_instagram_media_id'
		| 'like_count'
		| 'media_audio_type'
		| 'media_product_type'
		| 'media_type'
		| 'media_url'
		| 'owner'
		| 'permalink'
		| 'reposts_count'
		| 'saved_count'
		| 'shares_count'
		| 'shortcode'
		| 'thumbnail_url'
		| 'timestamp'
		| 'total_comments_count'
		| 'total_like_count'
		| 'total_views_count'
		| 'username';
	/**
	 * The maximum number of objects to return in one page.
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

export type GetUserMediaOutput = {
	/**
	 * The media objects on this page, newest first.
	 *
	 * Items: One media object.
	 */
	data?: {
		/**
		 * Descriptive text for images, for accessibility.
		 */
		alt_text?: string;
		/**
		 * The Instagram ads with `ACTIVE` status that were created from this organic media.
		 *
		 * Items: One ad created from the media.
		 */
		boost_ads_list?: {
			/**
			 * The ID of the ad.
			 */
			ad_id?: string;
			/**
			 * The delivery status of the ad.
			 */
			ad_status?: string;
		}[];
		/**
		 * Whether the media can be boosted as an ad, and why not if it cannot.
		 */
		boost_eligibility_info?: {
			/**
			 * Whether the media can be boosted as an ad.
			 */
			eligible_to_boost?: boolean;
			/**
			 * Why the media cannot be boosted.
			 */
			boost_ineligible_reason?: string;
		};
		/**
		 * The caption. Not returned for carousel children. The `@` symbol is removed unless the connected user can perform admin-equivalent tasks on the Page.
		 */
		caption?: string;
		/**
		 * The number of comments on the media, including replies. Excludes comments on carousel children and the caption.
		 */
		comments_count?: number;
		/**
		 * The result of the copyright check of a video.
		 */
		copyright_check_information?: {
			/**
			 * The status of the copyright check.
			 */
			status?: {
				/**
				 * The status of the detection process: `completed`, `error`, `in_progress`, or `not_started`.
				 */
				status?: string;
				/**
				 * Whether the video violates copyright.
				 */
				matches_found?: boolean;
			};
			/**
			 * Details of the copyrighted material found in the video. Returned only when the video violates copyright.
			 *
			 * Items: One copyright match.
			 */
			copyright_matches?: {
				/**
				 * The author of the copyrighted content.
				 */
				author?: string;
				/**
				 * The name of the copyrighted content.
				 */
				content_title?: string;
				/**
				 * The parts of the video that match the copyrighted content.
				 *
				 * Items: One matched segment.
				 */
				matched_segments?: {
					/**
					 * How many seconds of the video match the copyrighted content.
					 */
					duration_in_seconds?: number;
					/**
					 * The type of the segment: `AUDIO` or `VIDEO`.
					 */
					segment_type?: string;
					/**
					 * The second of the video where the match starts.
					 */
					start_time_in_seconds?: number;
				}[];
				/**
				 * The copyright owner's policy.
				 */
				owner_copyright_policy?: {
					/**
					 * The name of the policy.
					 */
					name?: string;
					/**
					 * The mitigation actions taken under the policy.
					 *
					 * Items: One mitigation action.
					 */
					actions?: {
						/**
						 * The mitigation action: `BLOCK` or `MUTE`.
						 */
						action?: string;
						/**
						 * The locations where the action applies.
						 *
						 * Items: A location where the action applies.
						 */
						geos?: string[];
					}[];
				};
			}[];
		};
		/**
		 * The ID of the media.
		 */
		id?: string;
		/**
		 * Whether the media has an AI label. Not returned for carousel children.
		 */
		is_ai_generated?: boolean;
		/**
		 * Whether comments are enabled. Not returned for carousel children.
		 */
		is_comment_enabled?: boolean;
		/**
		 * Reels only. Whether the reel can appear in both the Feed and Reels tabs (`true`) or only in the Reels tab (`false`).
		 */
		is_shared_to_feed?: boolean;
		/**
		 * The ID of the media used by Marketing API endpoints in v21.0 and older.
		 */
		legacy_instagram_media_id?: string;
		/**
		 * The number of likes on the media. Missing when the owner hides like counts and the media is read through another endpoint or field expansion.
		 */
		like_count?: number;
		/**
		 * The type of audio in a video, such as a reel: `MUSIC` or `ORIGINAL_SOUND`.
		 */
		media_audio_type?: string;
		/**
		 * The surface where the media is published: `AD`, `FEED`, `STORY`, or `REELS`.
		 */
		media_product_type?: string;
		/**
		 * The media type: `CAROUSEL_ALBUM`, `IMAGE`, or `VIDEO`.
		 */
		media_type?: string;
		/**
		 * The URL of the media file. Missing for videos with copyrighted or licensed audio, or flagged for a copyright violation; use `permalink` or `thumbnail_url` instead.
		 */
		media_url?: string;
		/**
		 * The Instagram user who created the media. Returned only when the connected account created the media; otherwise `username` is returned.
		 */
		owner?: {
			/**
			 * The ID of the Instagram user.
			 */
			id?: string;
		};
		/**
		 * The permanent URL of the media on Instagram. Not available for carousel children.
		 */
		permalink?: string;
		/**
		 * The number of reposts. Feed and reels media only.
		 */
		reposts_count?: number;
		/**
		 * The number of saves. Feed and reels media only; visible to the owner and accepted collaborators.
		 */
		saved_count?: number;
		/**
		 * The number of shares. Feed and reels media only.
		 */
		shares_count?: number;
		/**
		 * The shortcode of the media.
		 */
		shortcode?: string;
		/**
		 * The thumbnail URL. Videos only.
		 */
		thumbnail_url?: string;
		/**
		 * The creation time of the media (ISO 8601, UTC).
		 */
		timestamp?: string;
		/**
		 * The number of comments across all surfaces, including promoted and boosted media.
		 */
		total_comments_count?: number;
		/**
		 * The number of likes across all surfaces, including promoted and boosted media.
		 */
		total_like_count?: number;
		/**
		 * The number of views of a video across all surfaces, including promoted and boosted media and replays. Videos only.
		 */
		total_views_count?: number;
		/**
		 * The username of the user who created the media.
		 */
		username?: string;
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
 * List posts
 * Lists the media (feed posts and reels) of an Instagram professional account.
 */
export async function getUserMedia(
	this: EndpointFunctionThis,
	payload: {
		input: GetUserMediaInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<GetUserMediaOutput>> {
	const response = await this.endpointCaller<GetUserMediaOutput>(
		{
			appName: 'instagram-business',
			appVersion: 1,
			endpointName: 'getUserMedia',
		},
		payload,
	);
	return response;
}
