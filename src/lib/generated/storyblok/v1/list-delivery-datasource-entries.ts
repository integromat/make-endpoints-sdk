// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type ListDeliveryDatasourceEntriesInput = {
	/**
	 * The slug of the data source. Use the listDeliveryDatasources endpoint to find it.
	 */
	datasource?: string;
	/**
	 * A data source dimension. Returns the value of this dimension in `dimension_value`.
	 */
	dimension?: string;
	/**
	 * The cached version Unix timestamp. See [Caching](https://www.storyblok.com/docs/concepts/caching).
	 */
	cv?: number;
	/**
	 * The page number of a paginated response. Default is `1`.
	 */
	page?: number;
	/**
	 * The number of items per page. Default is `25`, maximum is `1000`.
	 */
	per_page?: number;
};

export type ListDeliveryDatasourceEntriesOutput = {
	/**
	 * The data source entries on this page.
	 *
	 * Items: A data source entry.
	 */
	datasource_entries?: {
		/**
		 * The entry ID.
		 */
		id?: number;
		/**
		 * The entry name.
		 */
		name?: string;
		/**
		 * The entry value in the default dimension.
		 */
		value?: string;
		/**
		 * The entry value in the requested dimension.
		 */
		dimension_value?: string;
	}[];
	/**
	 * The cached version Unix timestamp. Pass it as `cv` in later requests to read the same cached version.
	 */
	cv?: number;
	/**
	 * The total number of data source entries across all pages, taken from the `total` response header. Use it with `page` and `per_page` to request the next page.
	 */
	total?: string;
};

/**
 * List data source entries
 * Retrieves a page of data source entries.
 */
export async function listDeliveryDatasourceEntries(
	this: EndpointFunctionThis,
	payload: {
		input: ListDeliveryDatasourceEntriesInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<ListDeliveryDatasourceEntriesOutput>> {
	const response = await this.endpointCaller<ListDeliveryDatasourceEntriesOutput>(
		{
			appName: 'storyblok',
			appVersion: 1,
			endpointName: 'listDeliveryDatasourceEntries',
		},
		payload,
	);
	return response;
}
