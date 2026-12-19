// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult, JSONValue } from '../../../shared.ts';

export type ListStoriesInput = {
	/**
	 * The numeric ID of the space.
	 */
	space_id: number;
	/**
	 * Returns stories where the string appears anywhere in the name, slug, full slug, or content object, including UIDs, field values, asset file names, and rich text nodes. It returns the same result as searching in the **Content** section of the Storyblok app.
	 */
	text_search?: string;
	/**
	 * Returns stories that match the string in the name, slug, or full slug.
	 */
	search?: string;
	/**
	 * Searches referenced stories and assets by story UUID, story or asset name, or asset URL.
	 */
	reference_search?: string;
	/**
	 * Comma-separated technical names of nestable blocks. Returns stories whose content contains all of the blocks.
	 */
	contain_component?: string;
	/**
	 * Returns stories whose `full_slug` starts with this value. For example, `blog/`.
	 */
	starts_with?: string;
	/**
	 * Returns the stories with this exact `full_slug`.
	 */
	with_slug?: string;
	/**
	 * Comma-separated full slugs to retrieve. Supports `*` as a wildcard. For example, `posts/*`.
	 */
	by_slugs?: string;
	/**
	 * Comma-separated full slugs to exclude. Supports `*` as a wildcard. For example, `posts*`.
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
	 * Comma-separated tags. Returns stories that have an assigned tag.
	 */
	with_tag?: string;
	/**
	 * Comma-separated taxonomy term IDs. A story matches if it has any of the terms. For example, `789,790`.
	 */
	by_taxonomy_term_ids?: string;
	/**
	 * Comma-separated taxonomy term technical names. A story matches if it has any of the terms. For example, `laptops,phones`. Use a `taxonomy/term` path, such as `categories/laptops`, to match the term in one taxonomy only.
	 */
	by_taxonomy_term_names?: string;
	/**
	 * Set to `1` to also match stories that have a sub-term of a requested term, at any depth. Works with `by_taxonomy_term_ids` and `by_taxonomy_term_names`.
	 */
	with_taxonomy_subterms?: '' | '1';
	/**
	 * Set to `true` to retrieve only folder-type stories.
	 */
	folder_only?: boolean;
	/**
	 * Set to `true` to retrieve only non-folder stories.
	 */
	story_only?: boolean;
	/**
	 * Returns the stories with this parent ID.
	 */
	with_parent?: number;
	/**
	 * Set to `true` to retrieve only deleted stories.
	 */
	in_trash?: boolean;
	/**
	 * Returns the stories grouped in the release with this ID.
	 */
	in_release?: number;
	/**
	 * Set to `true` to retrieve only published stories, or to `false` to retrieve only draft or unpublished stories.
	 */
	is_published?: boolean;
	/**
	 * Set to `true` to retrieve the stories assigned to the current user's token.
	 */
	mine?: boolean;
	/**
	 * Set to `true` to retrieve only the stories marked as favorites in the **Content** section of the Storyblok app.
	 */
	favourite?: boolean;
	/**
	 * Comma-separated workflow stage IDs. Returns the stories in these workflow stages.
	 */
	in_workflow_stages?: string;
	/**
	 * Returns stories scheduled after this date and time.
	 */
	scheduled_at_gt?: string;
	/**
	 * Returns stories scheduled before this date and time.
	 */
	scheduled_at_lt?: string;
	/**
	 * Returns stories whose content fields match these filters. All filters are combined with AND. OR grouping and the `any_in_array` operation are not supported here, use `in_array` instead. See [Filter queries](https://www.storyblok.com/docs/api/content-delivery/v2/filter-queries).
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
			| 'in_array'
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
	 * Set to `true` to include a `content_summary` object in each story. It lists several field types inside the content of the story.
	 */
	with_summary?: boolean;
	/**
	 * Sorts stories by a story object property or a field defined in the content type. For example, `created_at:desc` or `content.FIELD_NAME:asc`. Append `:int` to sort numbers and `:float` to sort floats, for example `content.FIELD_NAME:asc:float`.
	 */
	sort_by?: string;
	/**
	 * The page number to retrieve. The default is `1`. Requesting a page after the last one returns an empty list.
	 */
	page?: number;
	/**
	 * The number of entries per page. The default is `25`, the maximum is `1000`.
	 */
	per_page?: number;
};

export type ListStoriesOutput = {
	/**
	 * The stories of the requested page, without the `content` field.
	 *
	 * Items: A story without its content.
	 */
	stories?: {
		/**
		 * The numeric ID of the story.
		 */
		id?: number;
		/**
		 * The name of the story.
		 */
		name?: string;
		/**
		 * The ID of the story's parent folder. `0` for root-level stories.
		 */
		parent_id?: number;
		/**
		 * A UUID shared between stories defined as alternates.
		 */
		group_id?: string;
		/**
		 * Minimal story objects defined as alternates of the story, usually for internationalization or variants.
		 *
		 * Items: A story defined as an alternate of the story.
		 */
		alternates?: {
			/**
			 * The numeric ID of the story.
			 */
			id?: number;
			/**
			 * The name of the story.
			 */
			name?: string;
			/**
			 * The slug of the story.
			 */
			slug?: string;
			/**
			 * Whether the story is currently published.
			 */
			published?: boolean;
			/**
			 * The full slug of the story, which combines the parent folders and the story slug.
			 */
			full_slug?: string;
			/**
			 * Whether the content entry is a folder.
			 */
			is_folder?: boolean;
			/**
			 * The ID of the story's parent folder. `0` for root-level stories.
			 */
			parent_id?: number;
		}[];
		/**
		 * The creation date and time (ISO UTC timestamp).
		 */
		created_at?: string;
		/**
		 * The deletion date and time (ISO UTC timestamp).
		 */
		deleted_at?: string;
		/**
		 * The date defined in the story's configuration (ISO UTC timestamp).
		 */
		sort_by_date?: string;
		/**
		 * The tags assigned to the story.
		 *
		 * Items: The name of a tag.
		 */
		tag_list?: string[];
		/**
		 * The latest update date and time (ISO UTC timestamp).
		 */
		updated_at?: string;
		/**
		 * The latest publishing date and time (ISO UTC timestamp).
		 */
		published_at?: string;
		/**
		 * The UUID of the story.
		 */
		uuid?: string;
		/**
		 * Whether the content entry is a folder.
		 */
		is_folder?: boolean;
		/**
		 * Whether the story is currently published.
		 */
		published?: boolean;
		/**
		 * The slug of the story.
		 */
		slug?: string;
		/**
		 * The **Real path** defined in the story's configuration.
		 */
		path?: string;
		/**
		 * The full slug of the story, which combines the parent folders and the story slug.
		 */
		full_slug?: string;
		/**
		 * The technical name of the content type block used as the default for stories in this folder.
		 */
		default_root?: string;
		/**
		 * Whether the Visual Editor is disabled.
		 */
		disable_fe_editor?: boolean;
		/**
		 * A subset of the story's parent folder, resolved from `parent_id`.
		 */
		parent?: {
			/**
			 * The numeric ID of the parent folder.
			 */
			id?: number;
			/**
			 * The slug of the parent folder.
			 */
			slug?: string;
			/**
			 * The name of the parent folder.
			 */
			name?: string;
			/**
			 * Whether the Visual Editor is disabled for the folder.
			 */
			disable_fe_editor?: boolean;
			/**
			 * The UUID of the parent folder.
			 */
			uuid?: string;
			/**
			 * Mirrors `disable_fe_editor`. The Storyblok API returns this misspelled property alongside the correct one.
			 */
			disble_fe_editor?: boolean;
		};
		/**
		 * Whether the story is the root story of its parent folder.
		 */
		is_startpage?: boolean;
		/**
		 * Whether the story has unpublished changes.
		 */
		unpublished_changes?: boolean;
		/**
		 * Non-editable data that is maintained exclusively with the Management API.
		 */
		meta_data?: Record<string, JSONValue>;
		/**
		 * The latest import date and time (ISO UTC timestamp).
		 */
		imported_at?: string;
		/**
		 * A legacy UI feature replaced by `favourite_for_user_ids`.
		 */
		pinned?: boolean;
		/**
		 * The folders the story is in, as a subset of the Content Delivery API links.
		 *
		 * Items: A folder the story is in.
		 */
		breadcrumbs?: {
			/**
			 * The numeric ID of the folder.
			 */
			id?: number;
			/**
			 * The name of the folder.
			 */
			name?: string;
			/**
			 * The ID of the folder's parent folder.
			 */
			parent_id?: number;
			/**
			 * Whether the Visual Editor is disabled for all entries in the folder.
			 */
			disable_fe_editor?: boolean;
			/**
			 * The **Real path** defined in the folder's configuration.
			 */
			path?: string;
			/**
			 * The slug of the folder.
			 */
			slug?: string;
			/**
			 * Mirrors `disable_fe_editor`. The Storyblok API returns this misspelled property alongside the correct one.
			 */
			disble_fe_editor?: boolean;
			/**
			 * The translated slugs of the folder. Requires the Translatable Slugs app.
			 *
			 * Items: A translated slug of the folder.
			 */
			translated_slugs?: {
				/**
				 * The numeric ID of the translated slug.
				 */
				id?: number;
				/**
				 * The ISO code of the language.
				 */
				lang?: string;
				/**
				 * The translated slug of the story.
				 */
				slug?: string;
				/**
				 * The translated name of the story.
				 */
				name?: string;
				/**
				 * Whether the translation is currently published.
				 */
				published?: boolean;
			}[];
		}[];
		/**
		 * The first publishing date and time (ISO UTC timestamp).
		 */
		first_published_at?: string;
		/**
		 * The last user who interacted with the story.
		 */
		last_author?: {
			/**
			 * The numeric ID of the user.
			 */
			id?: number;
			/**
			 * The user ID of the collaborator.
			 */
			userid?: string;
			/**
			 * The friendly name of the collaborator.
			 */
			friendly_name?: string;
			/**
			 * The avatar of the collaborator.
			 */
			avatar?: string;
		};
		/**
		 * The numeric ID of the last user who interacted with the story.
		 */
		last_author_id?: number;
		/**
		 * The IDs of the users assigned to a workflow stage.
		 *
		 * Items: The numeric ID of a user.
		 */
		user_ids?: number[];
		/**
		 * The IDs of the space roles assigned to a workflow stage.
		 *
		 * Items: The numeric ID of a space role.
		 */
		space_role_ids?: number[];
		/**
		 * The translated slugs of the story. Requires the Translatable Slugs app.
		 *
		 * Items: A translated slug of the story.
		 */
		translated_slugs?: {
			/**
			 * The numeric ID of the translated slug.
			 */
			id?: number;
			/**
			 * The ISO code of the language.
			 */
			lang?: string;
			/**
			 * The translated slug of the story.
			 */
			slug?: string;
			/**
			 * The translated name of the story.
			 */
			name?: string;
			/**
			 * Whether the translation is currently published.
			 */
			published?: boolean;
		}[];
		/**
		 * The localized paths of the story. Requires the Translatable Slugs app.
		 *
		 * Items: A localized path of the story.
		 */
		localized_paths?: {
			/**
			 * The full translated slug of the story, which combines the parent folders and the story slug.
			 */
			path?: string;
			/**
			 * The translated name of the story.
			 */
			name?: string;
			/**
			 * The ISO code of the language.
			 */
			lang?: string;
			/**
			 * Whether the translation is currently published.
			 */
			published?: boolean;
		}[];
		/**
		 * The position of the story in its folder.
		 */
		position?: number;
		/**
		 * The IDs of the releases associated with the story. Requires the Releases app.
		 *
		 * Items: The numeric ID of a release.
		 */
		release_ids?: number[];
		/**
		 * The version ID of the story's latest content within the release. Requires the Releases app.
		 */
		current_version_id?: number;
		/**
		 * The version ID of the story's content when it was first added to the release. Requires the Releases app.
		 */
		base_version_id?: number;
		/**
		 * The version ID of the story's current content outside the release. Requires the Releases app.
		 */
		main_version_id?: number;
		/**
		 * The scheduled publishing date and time (ISO UTC timestamp).
		 */
		scheduled_dates?: string;
		/**
		 * The story's current workflow stage.
		 */
		stage?: {
			/**
			 * The numeric ID of the current workflow.
			 */
			workflow_id?: number;
			/**
			 * The numeric ID of the current workflow stage.
			 */
			workflow_stage_id?: number;
			/**
			 * The numeric ID of the story.
			 */
			story_id?: number;
			/**
			 * The date and time the story should move to the next workflow stage (ISO UTC timestamp).
			 */
			due_date?: string;
			/**
			 * The workflow creation date and time (ISO UTC timestamp).
			 */
			created_at?: string;
		};
		/**
		 * The date and time the story is scheduled to be published.
		 */
		publish_at?: string;
		/**
		 * The date and time the story is scheduled to expire.
		 */
		expire_at?: string;
		/**
		 * The workflow stages of the story.
		 */
		stages?: Record<string, JSONValue>;
		/**
		 * Mirrors `disable_fe_editor`. The Storyblok API returns this misspelled property alongside the correct one.
		 */
		disble_fe_editor?: boolean;
		/**
		 * The technical name of the content type of the story.
		 */
		content_type?: string;
		/**
		 * Whether the current user can not view the story because of role permissions. `null` when there is no restriction.
		 */
		can_not_view?: Record<string, JSONValue>;
		/**
		 * The number of schedulings of the story.
		 */
		story_schedulings_count?: number;
		/**
		 * The IDs of the users who saved the story as a favorite.
		 *
		 * Items: The numeric ID of a user.
		 */
		favourite_for_user_ids?: number[];
		/**
		 * Lists several field types inside the content of the story. Returned only when `with_summary` is `true`.
		 */
		content_summary?: Record<string, JSONValue>;
	}[];
	/**
	 * The total number of stories across all pages, taken from the `total` response header. Use it with `page` and `per_page` to request the next page.
	 */
	total?: string;
};

/**
 * List stories (Management API)
 * Retrieves a page of stories without their content, using the Management API.
 */
export async function listStories(
	this: EndpointFunctionThis,
	payload: {
		input: ListStoriesInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<ListStoriesOutput>> {
	const response = await this.endpointCaller<ListStoriesOutput>(
		{
			appName: 'storyblok',
			appVersion: 1,
			endpointName: 'listStories',
		},
		payload,
	);
	return response;
}
