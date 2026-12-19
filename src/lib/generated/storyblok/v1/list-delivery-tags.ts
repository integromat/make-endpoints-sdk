// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type ListDeliveryTagsInput = {
	/**
	 * The content version to retrieve. Retrieving `draft` requires a preview access token in the connection.
	 */
	version?: '' | 'published' | 'draft';
	/**
	 * Returns the tags of stories whose `full_slug` starts with this value.
	 */
	starts_with?: string;
	/**
	 * Returns the tags of stories whose content fields match these filters. All filters are combined with AND. See [Filter Queries](https://www.storyblok.com/docs/api/content-delivery/v2/filter-queries).
	 *
	 * Items: A filter on one content field of the stories.
	 */
	filter_query?: {
		/**
		 * The technical name of a content field defined in your content type, for example `category`. Default story properties are not supported.
		 */
		field: string;
		/**
		 * The comparison applied to the field value.
		 */
		operation: 'in' | 'not_in' | 'like' | 'not_like';
		/**
		 * The value to compare against.
		 */
		value: string;
	}[];
};

export type ListDeliveryTagsOutput = {
	/**
	 * The tags.
	 *
	 * Items: A tag.
	 */
	tags?: {
		/**
		 * The tag name.
		 */
		name?: string;
		/**
		 * The number of stories that include this tag.
		 */
		taggings_count?: number;
	}[];
};

/**
 * List tags
 * Retrieves the tags used in the stories of the space.
 */
export async function listDeliveryTags(
	this: EndpointFunctionThis,
	payload: {
		input: ListDeliveryTagsInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<ListDeliveryTagsOutput>> {
	const response = await this.endpointCaller<ListDeliveryTagsOutput>(
		{
			appName: 'storyblok',
			appVersion: 1,
			endpointName: 'listDeliveryTags',
		},
		payload,
	);
	return response;
}
