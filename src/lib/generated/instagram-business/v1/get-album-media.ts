// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type GetAlbumMediaInput = {
	/**
	 * The ID of a carousel post (`media_type` `CAROUSEL_ALBUM`) of the connected account.
	 */
	ig_media_id: string;
	/**
	 * The fields to return for each carousel item. If empty, Instagram returns only `id`.
	 */
	fields?:
		| ''
		| 'alt_text'
		| 'id'
		| 'legacy_instagram_media_id'
		| 'media_type'
		| 'media_url'
		| 'owner'
		| 'permalink'
		| 'shortcode'
		| 'thumbnail_url'
		| 'timestamp'
		| 'username';
};

export type GetAlbumMediaOutput = {
	/**
	 * The images and videos of the carousel, in carousel order.
	 *
	 * Items: One image or video of the carousel.
	 */
	data?: {
		/**
		 * Descriptive text for images, for accessibility.
		 */
		alt_text?: string;
		/**
		 * The ID of the carousel item.
		 */
		id?: string;
		/**
		 * The ID of the media used by Marketing API endpoints in v21.0 and older.
		 */
		legacy_instagram_media_id?: string;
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
		 * The username of the user who created the media.
		 */
		username?: string;
	}[];
};

/**
 * Get carousel media
 * Lists the images and videos in an Instagram carousel post.
 */
export async function getAlbumMedia(
	this: EndpointFunctionThis,
	payload: {
		input: GetAlbumMediaInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<GetAlbumMediaOutput>> {
	const response = await this.endpointCaller<GetAlbumMediaOutput>(
		{
			appName: 'instagram-business',
			appVersion: 1,
			endpointName: 'getAlbumMedia',
		},
		payload,
	);
	return response;
}
