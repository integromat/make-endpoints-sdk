// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type ListFormLibrariesInput = {
	/**
	 * The page number to return. TikTok does not document a default.
	 */
	page?: number;
	/**
	 * The number of form libraries per page. TikTok does not document a default or a maximum.
	 */
	page_size?: number;
};

export type ListFormLibrariesOutput = {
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
	 * The returned data.
	 */
	data?: {
		/**
		 * The form libraries.
		 *
		 * Items: A form library, which holds the leads of an ad account in a Business Center.
		 */
		list?: {
			/**
			 * The form library ID.
			 */
			library_id?: string;
			/**
			 * The form library name.
			 */
			library_name?: string;
			/**
			 * The ID of the ad account whose leads the library holds.
			 */
			advertiser_id?: string;
			/**
			 * When the library was created, in the format `YYYY-MM-DD HH:MM:SS`.
			 */
			create_time?: string;
			/**
			 * When the library was last updated, in the format `YYYY-MM-DD HH:MM:SS`.
			 */
			update_time?: string;
		}[];
		/**
		 * The paging information.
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
			 * The total number of results.
			 */
			total_number?: number;
			/**
			 * The total number of pages.
			 */
			total_page?: number;
		};
	};
};

/**
 * List form libraries
 * Lists the form libraries that you have access to.
 */
export async function listFormLibraries(
	this: EndpointFunctionThis,
	payload: {
		input: ListFormLibrariesInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<ListFormLibrariesOutput>> {
	const response = await this.endpointCaller<ListFormLibrariesOutput>(
		{
			appName: 'tiktok-lead-forms',
			appVersion: 1,
			endpointName: 'listFormLibraries',
		},
		payload,
	);
	return response;
}
