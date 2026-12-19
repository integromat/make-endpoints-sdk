// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type ListDeliveryDatasourcesInput = {
	/**
	 * The content version to retrieve. Retrieving `draft` requires a preview access token in the connection.
	 */
	version?: '' | 'published' | 'draft';
	/**
	 * A search string.
	 */
	search?: string;
	/**
	 * Comma-separated data source IDs.
	 */
	by_ids?: string;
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

export type ListDeliveryDatasourcesOutput = {
	/**
	 * The data sources on this page.
	 *
	 * Items: A data source.
	 */
	datasources?: {
		/**
		 * The data source ID.
		 */
		id?: number;
		/**
		 * The data source name.
		 */
		name?: string;
		/**
		 * The data source slug. Use it as `datasource` in the listDeliveryDatasourceEntries endpoint.
		 */
		slug?: string;
		/**
		 * The dimensions defined for the data source.
		 *
		 * Items: A dimension of the data source.
		 */
		dimensions?: {
			/**
			 * The dimension ID.
			 */
			id?: number;
			/**
			 * The dimension name.
			 */
			name?: string;
			/**
			 * The dimension value.
			 */
			entry_value?: string;
			/**
			 * The ID of the data source that contains the dimension.
			 */
			datasource_id?: number;
			/**
			 * The creation timestamp (ISO 8601).
			 */
			created_at?: string;
			/**
			 * The latest update timestamp (ISO 8601).
			 */
			updated_at?: string;
		}[];
		/**
		 * The creation timestamp (ISO 8601).
		 */
		created_at?: string;
		/**
		 * The latest update timestamp (ISO 8601).
		 */
		updated_at?: string;
	}[];
	/**
	 * The cached version Unix timestamp. Pass it as `cv` in later requests to read the same cached version.
	 */
	cv?: number;
};

/**
 * List data sources
 * Retrieves a page of data sources.
 */
export async function listDeliveryDatasources(
	this: EndpointFunctionThis,
	payload: {
		input: ListDeliveryDatasourcesInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<ListDeliveryDatasourcesOutput>> {
	const response = await this.endpointCaller<ListDeliveryDatasourcesOutput>(
		{
			appName: 'storyblok',
			appVersion: 1,
			endpointName: 'listDeliveryDatasources',
		},
		payload,
	);
	return response;
}
