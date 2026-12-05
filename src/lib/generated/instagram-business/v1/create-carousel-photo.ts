// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type CreateCarouselPhotoInput = {
	/**
	 * The ID of the Instagram professional account (IG user) connected to a Facebook page that the connected user manages. Get it from `instagram_business_account.id` in listInstagramAccounts. The container is created for this account. If the connected page requires [Page Publishing Authorization (PPA)](https://www.facebook.com/help/1939753742723975/), PPA must be completed first.
	 */
	ig_user_id: string;
	/**
	 * The container type. Leave empty for a single image or an image carousel item. `VIDEO` is a video carousel item (use with `is_carousel_item` `true`). `CAROUSEL` needs `children`. `REELS` and `STORIES` need `video_url` (stories also accept `image_url`).
	 */
	media_type?: '' | 'CAROUSEL' | 'REELS' | 'STORIES' | 'VIDEO';
	/**
	 * Required for images and image stories. A public URL of a JPEG image; Instagram downloads it. Maximum 8 MB, aspect ratio 4:5 to 1.91:1, width 320 to 1440 px. Files shared from Google Drive do not work.
	 */
	image_url?: string;
	/**
	 * Required for videos, reels, and video stories. A public URL of a MOV or MP4 video; Instagram downloads it. Reels: 3 s to 15 min, up to 300 MB. Stories: 3 to 60 s, up to 100 MB.
	 */
	video_url?: string;
	/**
	 * Images and videos only. Set to `true` when the container will be one item of a carousel.
	 */
	is_carousel_item?: boolean;
	/**
	 * Required for `CAROUSEL`. The IDs of up to 20 image or video containers created with `is_carousel_item` `true`. Reels cannot be carousel items.
	 *
	 * @maxItems 20
	 *
	 * Items: The ID of a carousel item container.
	 */
	children?:
		| []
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
	 * The caption of an image, video, carousel, or reel. Can include hashtags and @mentions; mentioned users are notified on publish. Maximum 2,200 characters, 30 hashtags, and 20 @ tags. Not supported on carousel items.
	 */
	caption?: string;
	/**
	 * Images only (single image or image carousel item). Alternative text for accessibility, up to 1,000 characters. Not supported on reels and stories.
	 */
	alt_text?: string;
	/**
	 * The ID of a Facebook page with location data to tag the media with. A Page without location data makes the request fail. Not supported on carousel items.
	 */
	location_id?: string;
	/**
	 * Images, videos, and stories. Public Instagram users to tag.
	 *
	 * Items: One tagged user.
	 */
	user_tags?: {
		/**
		 * The username of a public Instagram user, without the `@`.
		 */
		username: string;
		/**
		 * The distance from the left edge of the image, as a fraction from `0.0` to `1.0`. Required for images, optional for stories.
		 */
		x?: number;
		/**
		 * The distance from the top edge of the image, as a fraction from `0.0` to `1.0`. Required for images, optional for stories.
		 */
		y?: number;
	}[];
	/**
	 * Feed images, reels, and carousels only. Up to 3 Instagram usernames to invite as collaborators. Not supported on stories.
	 *
	 * @maxItems 3
	 *
	 * Items: An Instagram username.
	 */
	collaborators?: [] | [string] | [string, string] | [string, string, string];
	/**
	 * Reels only. A public URL of a JPEG image to use as the cover in the Reels tab. Takes precedence over `thumb_offset`.
	 */
	cover_url?: string;
	/**
	 * Videos and reels. The position, in milliseconds, of the frame to use as the cover thumbnail. Default: `0` (first frame). Ignored for reels when `cover_url` is set.
	 */
	thumb_offset?: number;
	/**
	 * Reels only. The name of the audio of the reel. It can be renamed only once.
	 */
	audio_name?: string;
	/**
	 * Reels only. `true` lets the reel appear in both the Feed and Reels tabs; `false` only in the Reels tab.
	 */
	share_to_feed?: boolean;
	/**
	 * Reels only (`media_type` `REELS`). Publishes the reel as a trial reel shown to non-followers first.
	 */
	trial_params?: {
		/**
		 * When the trial reel is shared with followers. `MANUAL`: graduated manually in the Instagram app. `SS_PERFORMANCE`: graduated automatically when it performs well.
		 */
		graduation_strategy?: '' | 'MANUAL' | 'SS_PERFORMANCE';
	};
	/**
	 * Up to 2 Instagram user IDs of brands to tag as partners in a partnership ads label. Not supported on remixed media or close-friends-only posts.
	 *
	 * @maxItems 2
	 *
	 * Items: The Instagram user ID of a brand. Look it up with the getUserData endpoint.
	 */
	branded_content_sponsor_ids?: [] | [string] | [string, string];
	/**
	 * Adds the "Paid partnership" label. Set automatically to `true` when `branded_content_sponsor_ids` is provided.
	 */
	is_paid_partnership?: boolean;
	/**
	 * Discloses that the post was made with AI. Not available for carousel items.
	 */
	is_ai_generated?: boolean;
	/**
	 * Attaches a caption poll; the `caption` becomes the poll question, so a caption is required. Cannot be combined with `is_comment_prompt_used`. Not supported on stories or carousel items; set it on the carousel container.
	 */
	poll_attachment?: {
		/**
		 * The first answer, 1 to 25 characters. Required for a poll.
		 */
		option_a?: string;
		/**
		 * The second answer, 1 to 25 characters. Required for a poll.
		 */
		option_b?: string;
		/**
		 * The optional third answer, 1 to 25 characters.
		 */
		option_c?: string;
		/**
		 * The optional fourth answer, 1 to 25 characters. Requires `option_c`.
		 */
		option_d?: string;
	};
	/**
	 * Keeps the poll open indefinitely instead of 3 days. Only with `poll_attachment`.
	 */
	is_poll_duration_extended?: boolean;
	/**
	 * Attaches a comment prompt; the `caption` becomes the prompt, so a caption is required. Cannot be combined with `poll_attachment`. Not supported on stories or carousel items.
	 */
	is_comment_prompt_used?: boolean;
};

export type CreateCarouselPhotoOutput = {
	/**
	 * The ID of the created media container. Pass it to publishMedia as `creation_id`, or to createCarouselPhoto as an item of `children`.
	 */
	id?: string;
};

/**
 * Create a media container
 * Creates a media container for an image, video carousel item, carousel, reel, or story, to be published with publishMedia.
 */
export async function createCarouselPhoto(
	this: EndpointFunctionThis,
	payload: {
		input: CreateCarouselPhotoInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<CreateCarouselPhotoOutput>> {
	const response = await this.endpointCaller<CreateCarouselPhotoOutput>(
		{
			appName: 'instagram-business',
			appVersion: 1,
			endpointName: 'createCarouselPhoto',
		},
		payload,
	);
	return response;
}
