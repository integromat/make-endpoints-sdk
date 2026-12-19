// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult, JSONValue } from '../../../shared.ts';

export type ListDeliveryLinksInput = {
	/**
	 * The content version to retrieve. Retrieving `draft` requires a preview access token in the connection.
	 */
	version?: '' | 'published' | 'draft';
	/**
	 * Returns links whose `full_slug` starts with this value.
	 */
	starts_with?: string;
	/**
	 * Returns the link with this story or folder UUID.
	 */
	by_uuid?: string;
	/**
	 * Returns the links of the folder with this ID. `0` returns items outside any folder.
	 */
	with_parent?: number;
	/**
	 * Set to `1` to include `created_at`, `updated_at`, and `published_at`.
	 */
	include_dates?: '' | '1' | '0';
	/**
	 * The cached version Unix timestamp. See [Caching](https://www.storyblok.com/docs/concepts/caching).
	 */
	cv?: number;
	/**
	 * Set to `1` to return a paginated response. Without it, all links are returned.
	 */
	paginated?: '' | '1' | '0';
	/**
	 * The page number of a paginated response. Default is `1`.
	 */
	page?: number;
	/**
	 * The number of items per page. Default is `25`, maximum is `1000`.
	 */
	per_page?: number;
};

export type ListDeliveryLinksOutput = {
	/**
	 * The link objects. Each key is a story or folder UUID and each value is a link object with `id`, `uuid`, `slug`, `path`, `real_path`, `name`, `published`, `parent_id`, `is_folder`, `is_startpage`, `position`, the date fields (with `include_dates=1`), and `alternates`.
	 */
	links?: Record<string, JSONValue>;
	/**
	 * The total number of links across all pages, taken from the `total` response header. Present only in a paginated response (`paginated=1`). Use it with `page` and `per_page` to request the next page.
	 */
	total?: string;
};

/**
 * List links
 * Retrieves the links (story and folder tree entries).
 */
export async function listDeliveryLinks(
	this: EndpointFunctionThis,
	payload: {
		input: ListDeliveryLinksInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<ListDeliveryLinksOutput>> {
	const response = await this.endpointCaller<ListDeliveryLinksOutput>(
		{
			appName: 'storyblok',
			appVersion: 1,
			endpointName: 'listDeliveryLinks',
		},
		payload,
	);
	return response;
}
