// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type GetUserDataInput = {
	/**
	 * The ID of the Instagram professional account (IG user) connected to a Facebook page that the connected user manages. Get it from `instagram_business_account.id` in listInstagramAccounts. The request is made on behalf of this account.
	 */
	ig_user_id: string;
	/**
	 * The username of the Instagram Business or Creator account to get data about, without the `@`. Age-gated accounts are not returned.
	 */
	username: string;
	/**
	 * The profile fields of the target account to return. `media` is always returned. If empty, Instagram returns its default fields.
	 */
	fields?:
		| ''
		| 'biography'
		| 'followers_count'
		| 'follows_count'
		| 'id'
		| 'media_count'
		| 'name'
		| 'profile_picture_url'
		| 'username'
		| 'website';
	/**
	 * The fields to return for each media object in `business_discovery.media.data`. If empty, Instagram returns its default fields.
	 */
	media_fields?:
		| ''
		| 'alt_text'
		| 'caption'
		| 'comments_count'
		| 'id'
		| 'is_shared_to_feed'
		| 'like_count'
		| 'media_audio_type'
		| 'media_product_type'
		| 'media_type'
		| 'media_url'
		| 'owner'
		| 'permalink'
		| 'reposts_count'
		| 'shortcode'
		| 'thumbnail_url'
		| 'timestamp'
		| 'total_comments_count'
		| 'total_like_count'
		| 'username'
		| 'view_count';
	/**
	 * The maximum number of media objects to return in `business_discovery.media.data`. Default: `25`.
	 */
	media_limit?: number;
	/**
	 * The cursor for the next page of media. Use `business_discovery.media.paging.cursors.after` from the previous response.
	 */
	media_after?: string;
	/**
	 * The cursor for the previous page of media. Use `business_discovery.media.paging.cursors.before` from the previous response.
	 */
	media_before?: string;
};

export type GetUserDataOutput = {
	/**
	 * The public profile and media of the target account.
	 */
	business_discovery?: {
		/**
		 * The profile bio text.
		 */
		biography?: string;
		/**
		 * The number of Instagram users who follow the account.
		 */
		followers_count?: number;
		/**
		 * The number of Instagram users the account follows.
		 */
		follows_count?: number;
		/**
		 * The ID of the Instagram account.
		 */
		id?: string;
		/**
		 * The number of media published on the account.
		 */
		media_count?: number;
		/**
		 * The profile name.
		 */
		name?: string;
		/**
		 * The URL of the profile picture.
		 */
		profile_picture_url?: string;
		/**
		 * The username.
		 */
		username?: string;
		/**
		 * The website URL of the account.
		 */
		website?: string;
		/**
		 * The account's media, newest first.
		 */
		media?: {
			/**
			 * The media objects on this page.
			 *
			 * Items: One media object.
			 */
			data?: {
				/**
				 * Descriptive text for images, for accessibility.
				 */
				alt_text?: string;
				/**
				 * The caption. Not returned for carousel children. The `@` symbol is removed unless the connected user can perform admin-equivalent tasks on the Page.
				 */
				caption?: string;
				/**
				 * The number of comments on the media, including replies. Excludes comments on carousel children and the caption.
				 */
				comments_count?: number;
				/**
				 * The ID of the media.
				 */
				id?: string;
				/**
				 * Reels only. Whether the reel can appear in both the Feed and Reels tabs (`true`) or only in the Reels tab (`false`).
				 */
				is_shared_to_feed?: boolean;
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
				 * The username of the user who created the media.
				 */
				username?: string;
				/**
				 * The number of views of a reel, paid and organic.
				 */
				view_count?: number;
			}[];
			/**
			 * Paging information. Pass `paging.cursors.after` as `media_after` to get the next page.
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
			};
		};
	};
	/**
	 * The ID of the Instagram account that made the request (`ig_user_id`).
	 */
	id?: string;
};

/**
 * Get public user info
 * Gets the public profile and media of another Instagram Business or Creator account by username.
 */
export async function getUserData(
	this: EndpointFunctionThis,
	payload: {
		input: GetUserDataInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<GetUserDataOutput>> {
	const response = await this.endpointCaller<GetUserDataOutput>(
		{
			appName: 'instagram-business',
			appVersion: 1,
			endpointName: 'getUserData',
		},
		payload,
	);
	return response;
}
