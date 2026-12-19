// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult, JSONValue } from '../../../shared.ts';

export type GetDeliveryStoryInput = {
	/**
	 * The story ID, UUID, or full slug. For example, `posts/my-first-post`. When you pass a UUID, set `find_by` to `uuid`.
	 */
	id: string;
	/**
	 * Set to `uuid` when `id` is a story UUID.
	 */
	find_by?: '' | 'uuid';
	/**
	 * The content version to retrieve. Retrieving `draft` requires a preview access token in the connection.
	 */
	version?: '' | 'published' | 'draft';
	/**
	 * The technical name of a content type. Returns the story only if it is of this content type.
	 */
	content_type?: string;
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
	 * Comma-separated `original_uuid:variant_uuid` pairs from `story_mappings`. Use it with `resolve_relations` to return the variant content of referenced stories while the experiment runs.
	 */
	resolve_experiment_variants?: string;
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
};

export type GetDeliveryStoryOutput = {
	/**
	 * The story.
	 */
	story?: {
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
	};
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
	 * The assets used in the story. Returned when `resolve_assets` is `1`.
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
};

/**
 * Get a story (Content Delivery API)
 * Retrieves a single story by ID, UUID, or full slug, using the Content Delivery API.
 */
export async function getDeliveryStory(
	this: EndpointFunctionThis,
	payload: {
		input: GetDeliveryStoryInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<GetDeliveryStoryOutput>> {
	const response = await this.endpointCaller<GetDeliveryStoryOutput>(
		{
			appName: 'storyblok',
			appVersion: 1,
			endpointName: 'getDeliveryStory',
		},
		payload,
	);
	return response;
}
