// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type GetMediaInput = {
	/**
	 * The ID of the media file, as returned by a media upload or received in a message webhook.
	 */
	media_id: string;
	/**
	 * The ID of a business phone number. When set, the media is returned only if it belongs to this phone number.
	 */
	phone_number_id?: string;
};

export type GetMediaOutput = {
	/**
	 * The messaging product. Always `whatsapp`.
	 */
	messaging_product?: string;
	/**
	 * The temporary URL for downloading the media file. Valid for 5 minutes and requires the access token of the connection.
	 */
	url?: string;
	/**
	 * The MIME type of the media file, for example `image/jpeg`.
	 */
	mime_type?: string;
	/**
	 * The SHA-256 hash of the media file.
	 */
	sha256?: string;
	/**
	 * The size of the media file in bytes.
	 */
	file_size?: number;
	/**
	 * The ID of the media file.
	 */
	id?: string;
};

/**
 * Get media
 * Returns the metadata and a temporary download URL of an uploaded media file.
 */
export async function getMedia(
	this: EndpointFunctionThis,
	payload: {
		input: GetMediaInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<GetMediaOutput>> {
	const response = await this.endpointCaller<GetMediaOutput>(
		{
			appName: 'whatsapp-business-cloud',
			appVersion: 1,
			endpointName: 'getMedia',
		},
		payload,
	);
	return response;
}
