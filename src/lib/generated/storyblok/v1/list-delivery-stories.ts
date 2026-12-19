// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult, JSONValue } from '../../../shared.ts';

export type ListDeliveryStoriesInput = {
	/**
	 * The content version to retrieve. Retrieving `draft` requires a preview access token in the connection.
	 */
	version?: '' | 'published' | 'draft';
	/**
	 * Returns stories whose `full_slug` starts with this value. For example, `blog/`.
	 */
	starts_with?: string;
	/**
	 * Returns stories that contain this string anywhere in the name, slug, full slug, or content.
	 */
	search_term?: string;
	/**
	 * Comma-separated full slugs to retrieve. Supports `*` as a wildcard. For example, `posts/*`.
	 */
	by_slugs?: string;
	/**
	 * Comma-separated full slugs to exclude. Supports `*` as a wildcard.
	 */
	excluding_slugs?: string;
	/**
	 * Comma-separated story IDs to retrieve.
	 */
	by_ids?: string;
	/**
	 * Comma-separated story IDs to exclude.
	 */
	excluding_ids?: string;
	/**
	 * Comma-separated story UUIDs to retrieve.
	 */
	by_uuids?: string;
	/**
	 * Comma-separated story UUIDs to retrieve. The response keeps the order of the UUIDs.
	 */
	by_uuids_ordered?: string;
	/**
	 * Comma-separated tag slugs. Returns stories that have any of the tags.
	 */
	with_tag?: string;
	/**
	 * The technical name of a content type. Returns stories of this content type only. For example, `page`.
	 */
	content_type?: string;
	/**
	 * Returns stories whose content fields match these filters. All filters are combined with AND. See [Filter Queries](https://www.storyblok.com/docs/api/content-delivery/v2/filter-queries).
	 *
	 * Items: A filter on one content field.
	 */
	filter_query?: {
		/**
		 * The technical name of a content field defined in your content type, for example `category`. Default story properties are not supported.
		 */
		field: string;
		/**
		 * The comparison applied to the field value.
		 */
		operation:
			| 'is'
			| 'in'
			| 'not_in'
			| 'like'
			| 'not_like'
			| 'any_in_array'
			| 'all_in_array'
			| 'gt_date'
			| 'lt_date'
			| 'gt_int'
			| 'lt_int'
			| 'gt_float'
			| 'lt_float';
		/**
		 * The value to compare against. Separate several values with a comma, for example `news,sport`. With `like` and `not_like`, use `*` as a wildcard, for example `*Mars*`. With `is`, use `empty`, `not_empty`, `empty_array`, `not_empty_array`, `true`, `false`, `null`, or `not_null`. With `gt_date` and `lt_date`, use the format `YYYY-MM-DD HH:MM`.
		 */
		value: string;
	}[];
	/**
	 * The folder level. `1` returns stories from the root folder, `2` from top-level folders, and so on.
	 */
	level?: number;
	/**
	 * `1` returns only folder root stories, `0` excludes them.
	 */
	is_startpage?: '' | '1' | '0';
	/**
	 * Comma-separated workflow stage IDs.
	 */
	in_workflow_stages?: string;
	/**
	 * Returns stories published after this date and time.
	 */
	published_at_gt?: string;
	/**
	 * Returns stories published on or after this date and time.
	 */
	published_at_gte?: string;
	/**
	 * Returns stories published before this date and time.
	 */
	published_at_lt?: string;
	/**
	 * Returns stories published on or before this date and time.
	 */
	published_at_lte?: string;
	/**
	 * Returns stories first published after this date and time.
	 */
	first_published_at_gt?: string;
	/**
	 * Returns stories first published on or after this date and time.
	 */
	first_published_at_gte?: string;
	/**
	 * Returns stories first published before this date and time.
	 */
	first_published_at_lt?: string;
	/**
	 * Returns stories first published on or before this date and time.
	 */
	first_published_at_lte?: string;
	/**
	 * Returns stories updated after this date and time.
	 */
	updated_at_gt?: string;
	/**
	 * Returns stories updated on or after this date and time.
	 */
	updated_at_gte?: string;
	/**
	 * Returns stories updated before this date and time.
	 */
	updated_at_lt?: string;
	/**
	 * Returns stories updated on or before this date and time.
	 */
	updated_at_lte?: string;
	/**
	 * Comma-separated taxonomy term IDs. A story matches if it has any of the terms.
	 */
	by_taxonomy_term_ids?: string;
	/**
	 * Comma-separated taxonomy term technical names. Use `taxonomy/term` to match a term in one taxonomy only.
	 */
	by_taxonomy_term_names?: string;
	/**
	 * Set to `1` to also match stories with a sub-term of a requested term.
	 */
	with_taxonomy_subterms?: '' | '1';
	/**
	 * Set to `true` to return only experiment variant stories.
	 */
	only_variants?: '' | 'true';
	/**
	 * Comma-separated relation fields to resolve, as `component.field`. For example, `page.author,page.categories`. Resolved stories are returned in `rels`. A single request resolves up to 50 stories.
	 */
	resolve_relations?: string;
	/**
	 * Resolves link fields. Resolved links are returned in `links`. `link` returns link objects, `url` returns the minimum data with the URL, `story` returns complete story objects.
	 */
	resolve_links?: '' | 'story' | 'url' | 'link';
	/**
	 * The number of link levels to resolve.
	 */
	resolve_links_level?: '' | '1' | '2';
	/**
	 * Set to `1` to resolve the links inside related stories. Requires `resolve_relations` and `resolve_links`.
	 */
	resolve_links_in_relations?: '' | '1';
	/**
	 * Set to `2` to force resolving second-level relations when the first level reaches 100 relations.
	 */
	resolve_level?: '' | '2';
	/**
	 * Set to `1` to return the metadata of the assets used in the stories in `assets`.
	 */
	resolve_assets?: '' | '1';
	/**
	 * The release ID to read the story version from.
	 */
	from_release?: string;
	/**
	 * The language code of the translated version to retrieve. Supports the languages defined in **Settings** → **Internationalization**.
	 */
	language?: string;
	/**
	 * A custom fallback language for untranslated fields, with underscores. For example, `es_co`.
	 */
	fallback_lang?: string;
	/**
	 * Comma-separated content type fields to exclude. For example, `body,meta_description`. Ignored when `including_fields` is set.
	 */
	excluding_fields?: string;
	/**
	 * Comma-separated content type fields to return. For example, `title,image`. `_uid`, `component`, and `_editable` are always returned. Takes precedence over `excluding_fields`.
	 */
	including_fields?: string;
	/**
	 * Comma-separated top-level story fields to exclude. For example, `alternates,translated_slugs`.
	 */
	excluding_story_fields?: string;
	/**
	 * Set to `1` to return the assigned taxonomy terms in `taxonomy_terms`.
	 */
	with_taxonomy_terms?: '' | '1';
	/**
	 * The cached version Unix timestamp. See [Caching](https://www.storyblok.com/docs/concepts/caching).
	 */
	cv?: number;
	/**
	 * The sort order as `property:direction`. For example, `created_at:desc` or `content.price:asc:float`. Chain sorts with commas.
	 */
	sort_by?: string;
	/**
	 * The page number of a paginated response. Default is `1`.
	 */
	page?: number;
	/**
	 * The number of items per page. Default is `25`, maximum is `100`.
	 */
	per_page?: number;
};

export type ListDeliveryStoriesOutput = {
	/**
	 * The stories on this page.
	 *
	 * Items: A story.
	 */
	stories?: {
		/**
		 * The story name.
		 */
		name?: string;
		/**
		 * The creation timestamp (ISO 8601).
		 */
		created_at?: string;
		/**
		 * The latest update timestamp (ISO 8601).
		 */
		updated_at?: string;
		/**
		 * The latest publication timestamp (ISO 8601).
		 */
		published_at?: string;
		/**
		 * The stories defined as alternates of the current story.
		 *
		 * Items: Basic data of a story defined as an alternate of the current story.
		 */
		alternates?: {
			/**
			 * The story ID.
			 */
			id?: number;
			/**
			 * The story name.
			 */
			name?: string;
			/**
			 * The story slug.
			 */
			slug?: string;
			/**
			 * Whether the story is currently published.
			 */
			published?: boolean;
			/**
			 * The full slug of the story, including parent folder and language paths.
			 */
			full_slug?: string;
			/**
			 * Whether the item is a folder.
			 */
			is_folder?: boolean;
			/**
			 * The parent folder ID.
			 */
			parent_id?: number;
		}[];
		/**
		 * The story ID.
		 */
		id?: number;
		/**
		 * The story UUID.
		 */
		uuid?: string;
		/**
		 * The field data of the story. The structure follows the story's content type and always includes `_uid` and `component` (the technical name of the content type).
		 */
		content?: Record<string, JSONValue>;
		/**
		 * The story slug.
		 */
		slug?: string;
		/**
		 * The full slug of the story, including parent folder and language paths.
		 */
		full_slug?: string;
		/**
		 * The full slug in the default language. Requires the Translatable Slugs app.
		 */
		default_full_slug?: string;
		/**
		 * The date defined in the story's entry configuration.
		 */
		sort_by_date?: string;
		/**
		 * The position of the story in its folder.
		 */
		position?: number;
		/**
		 * The tags assigned to the story.
		 *
		 * Items: A tag name.
		 */
		tag_list?: string[];
		/**
		 * Whether the story is the root story of its folder.
		 */
		is_startpage?: boolean;
		/**
		 * The parent folder ID.
		 */
		parent_id?: number;
		/**
		 * Non-editable data that is maintained exclusively through the Management API.
		 */
		meta_data?: Record<string, JSONValue>;
		/**
		 * The group UUID shared between stories defined as alternates.
		 */
		group_id?: string;
		/**
		 * The first publication timestamp (ISO 8601).
		 */
		first_published_at?: string;
		/**
		 * The current release ID, when the story was requested from a release.
		 */
		release_id?: number;
		/**
		 * The language code of the story.
		 */
		lang?: string;
		/**
		 * The real path defined in the story's entry configuration.
		 */
		path?: string;
		/**
		 * The translated slugs of the story. Requires the Translatable Slugs app.
		 *
		 * Items: A translated slug.
		 */
		translated_slugs?: {
			/**
			 * The translated slug.
			 */
			path?: string;
			/**
			 * The translated name.
			 */
			name?: string;
			/**
			 * The language code.
			 */
			lang?: string;
			/**
			 * Whether this language version is currently published.
			 */
			published?: boolean;
		}[];
		/**
		 * The taxonomy terms assigned to the story. Returned when `with_taxonomy_terms` is `1`.
		 *
		 * Items: A taxonomy term assigned to the story.
		 */
		taxonomy_terms?: {
			/**
			 * The taxonomy term ID.
			 */
			id?: string;
			/**
			 * The display name of the term.
			 */
			display_name?: string;
			/**
			 * The technical name of the term.
			 */
			name?: string;
			/**
			 * The ID of the taxonomy that contains the term.
			 */
			taxonomy_id?: string;
		}[];
	}[];
	/**
	 * The cached version Unix timestamp. Pass it as `cv` in later requests to read the same cached version.
	 */
	cv?: number;
	/**
	 * The stories resolved through `resolve_relations`.
	 *
	 * Items: A resolved story.
	 */
	rels?: {
		/**
		 * The story name.
		 */
		name?: string;
		/**
		 * The creation timestamp (ISO 8601).
		 */
		created_at?: string;
		/**
		 * The latest update timestamp (ISO 8601).
		 */
		updated_at?: string;
		/**
		 * The latest publication timestamp (ISO 8601).
		 */
		published_at?: string;
		/**
		 * The stories defined as alternates of the current story.
		 *
		 * Items: Basic data of a story defined as an alternate of the current story.
		 */
		alternates?: {
			/**
			 * The story ID.
			 */
			id?: number;
			/**
			 * The story name.
			 */
			name?: string;
			/**
			 * The story slug.
			 */
			slug?: string;
			/**
			 * Whether the story is currently published.
			 */
			published?: boolean;
			/**
			 * The full slug of the story, including parent folder and language paths.
			 */
			full_slug?: string;
			/**
			 * Whether the item is a folder.
			 */
			is_folder?: boolean;
			/**
			 * The parent folder ID.
			 */
			parent_id?: number;
		}[];
		/**
		 * The story ID.
		 */
		id?: number;
		/**
		 * The story UUID.
		 */
		uuid?: string;
		/**
		 * The field data of the story. The structure follows the story's content type and always includes `_uid` and `component` (the technical name of the content type).
		 */
		content?: Record<string, JSONValue>;
		/**
		 * The story slug.
		 */
		slug?: string;
		/**
		 * The full slug of the story, including parent folder and language paths.
		 */
		full_slug?: string;
		/**
		 * The full slug in the default language. Requires the Translatable Slugs app.
		 */
		default_full_slug?: string;
		/**
		 * The date defined in the story's entry configuration.
		 */
		sort_by_date?: string;
		/**
		 * The position of the story in its folder.
		 */
		position?: number;
		/**
		 * The tags assigned to the story.
		 *
		 * Items: A tag name.
		 */
		tag_list?: string[];
		/**
		 * Whether the story is the root story of its folder.
		 */
		is_startpage?: boolean;
		/**
		 * The parent folder ID.
		 */
		parent_id?: number;
		/**
		 * Non-editable data that is maintained exclusively through the Management API.
		 */
		meta_data?: Record<string, JSONValue>;
		/**
		 * The group UUID shared between stories defined as alternates.
		 */
		group_id?: string;
		/**
		 * The first publication timestamp (ISO 8601).
		 */
		first_published_at?: string;
		/**
		 * The current release ID, when the story was requested from a release.
		 */
		release_id?: number;
		/**
		 * The language code of the story.
		 */
		lang?: string;
		/**
		 * The real path defined in the story's entry configuration.
		 */
		path?: string;
		/**
		 * The translated slugs of the story. Requires the Translatable Slugs app.
		 *
		 * Items: A translated slug.
		 */
		translated_slugs?: {
			/**
			 * The translated slug.
			 */
			path?: string;
			/**
			 * The translated name.
			 */
			name?: string;
			/**
			 * The language code.
			 */
			lang?: string;
			/**
			 * Whether this language version is currently published.
			 */
			published?: boolean;
		}[];
		/**
		 * The taxonomy terms assigned to the story. Returned when `with_taxonomy_terms` is `1`.
		 *
		 * Items: A taxonomy term assigned to the story.
		 */
		taxonomy_terms?: {
			/**
			 * The taxonomy term ID.
			 */
			id?: string;
			/**
			 * The display name of the term.
			 */
			display_name?: string;
			/**
			 * The technical name of the term.
			 */
			name?: string;
			/**
			 * The ID of the taxonomy that contains the term.
			 */
			taxonomy_id?: string;
		}[];
	}[];
	/**
	 * The links resolved through `resolve_links`. With `link`, each item is a link object (ID, UUID, slug, full slug, path, real path, name, published, parent ID, folder flags, position, dates, alternates). With `url`, each item has the ID, UUID, name, slug, full slug, and URL. With `story`, each item is a complete story object.
	 *
	 * Items: A resolved link. The shape depends on the `resolve_links` value.
	 */
	links?: Record<string, JSONValue>[];
	/**
	 * The UUIDs of all referenced stories. Returned instead of `rels` when the number of relations exceeds the resolve limit.
	 *
	 * Items: A referenced story UUID.
	 */
	rel_uuids?: string[];
	/**
	 * The UUIDs of all linked stories. Returned instead of `links` when the number of links exceeds the resolve limit.
	 *
	 * Items: A linked story UUID.
	 */
	link_uuids?: string[];
	/**
	 * The assets used in the stories. Returned when `resolve_assets` is `1`.
	 *
	 * Items: Metadata of an asset used in the returned stories.
	 */
	assets?: {
		/**
		 * The alt text of the asset (default language).
		 */
		alt?: string;
		/**
		 * The ID of the folder that contains the asset.
		 */
		asset_folder_id?: number;
		/**
		 * The size of the asset in bytes.
		 */
		content_length?: number;
		/**
		 * The MIME type of the asset.
		 */
		content_type?: string;
		/**
		 * The copyright text.
		 */
		copyright?: string;
		/**
		 * The creation timestamp (ISO 8601).
		 */
		created_at?: string;
		/**
		 * The latest update timestamp (ISO 8601).
		 */
		updated_at?: string;
		/**
		 * The expiration timestamp (ISO 8601).
		 */
		expire_at?: string;
		/**
		 * The full URL of the asset, including the file name.
		 */
		filename?: string;
		/**
		 * The focus point of the image.
		 */
		focus?: string;
		/**
		 * Whether the asset is inaccessible to the public.
		 */
		is_private?: boolean;
		/**
		 * The signed URL of the asset.
		 */
		signed_url?: string;
	}[];
	/**
	 * The total number of stories across all pages, taken from the `total` response header. Use it with `page` and `per_page` to request the next page.
	 */
	total?: string;
};

/**
 * List stories (Content Delivery API)
 * Retrieves a page of stories, using the Content Delivery API.
 */
export async function listDeliveryStories(
	this: EndpointFunctionThis,
	payload: {
		input: ListDeliveryStoriesInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<ListDeliveryStoriesOutput>> {
	const response = await this.endpointCaller<ListDeliveryStoriesOutput>(
		{
			appName: 'storyblok',
			appVersion: 1,
			endpointName: 'listDeliveryStories',
		},
		payload,
	);
	return response;
}
