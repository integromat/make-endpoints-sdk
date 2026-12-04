// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type ListAssetsInput = {
	/**
	 * The unique identifiers of the assets (files) to return.
	 *
	 * Items: An asset's unique identifier.
	 */
	ids: string[];
};

export type ListAssetsOutput = {
	/**
	 * The assets.
	 *
	 * Items: A file stored in monday.com.
	 */
	assets?: {
		/**
		 * The asset's unique identifier.
		 */
		id?: string;
		/**
		 * The asset's file name.
		 */
		name?: string;
		/**
		 * The asset's URL (requires authentication to download).
		 */
		url?: string;
		/**
		 * The asset's temporary public URL, valid for one hour.
		 */
		public_url?: string;
		/**
		 * The URL of the asset's thumbnail.
		 */
		url_thumbnail?: string;
		/**
		 * The asset's file extension.
		 */
		file_extension?: string;
		/**
		 * The asset's size in bytes.
		 */
		file_size?: number;
		/**
		 * The asset's original geometry (for images).
		 */
		original_geometry?: string;
		/**
		 * The asset's creation date.
		 */
		created_at?: string;
		/**
		 * The user who uploaded the asset.
		 */
		uploaded_by?: {
			/**
			 * The user's unique identifier.
			 */
			id?: string;
			/**
			 * The user's name.
			 */
			name?: string;
			/**
			 * The user's email.
			 */
			email?: string;
			/**
			 * The user's profile URL.
			 */
			url?: string;
		};
	}[];
};

/**
 * List assets
 * Returns the metadata and download URLs of files by their asset IDs.
 */
export async function listAssets(
	this: EndpointFunctionThis,
	payload: {
		input: ListAssetsInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<ListAssetsOutput>> {
	const response = await this.endpointCaller<ListAssetsOutput>(
		{
			appName: 'monday',
			appVersion: 2,
			endpointName: 'listAssets',
		},
		payload,
	);
	return response;
}
