// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult, JSONValue } from '../../../shared.ts';

export type UpdateAStoryInput = {
	/**
	 * The numeric ID of the space.
	 */
	space_id: number;
	/**
	 * The numeric ID of the story.
	 */
	story_id: number;
	/**
	 * The story properties to update.
	 */
	story?: {
		/**
		 * The name of the story.
		 */
		name?: string;
		/**
		 * The slug of the story.
		 */
		slug?: string;
		/**
		 * The ID of the story's parent folder. Set to `0` for root-level stories.
		 */
		parent_id?: number;
		/**
		 * The blocks and fields that make up the story. It must be an object at the root level with a `component` property holding the technical name of the content type. Every nested component or custom field type object needs a `_uid` property, and nested components are nested in arrays.
		 */
		content?: Record<string, JSONValue>;
		/**
		 * Set to `true` to create a folder instead of a story.
		 */
		is_folder?: boolean;
		/**
		 * Set to `true` to define the story as the root story of its parent folder.
		 */
		is_startpage?: boolean;
		/**
		 * The **Real path** defined in the story's configuration. An empty value clears the path. Omitting this field may also clear it, so send the current value to keep it.
		 */
		path?: string;
		/**
		 * The technical name of the content type block used as the default for stories in this folder. An empty value clears the default root. Omitting this field may also clear it, so send the current value to keep it.
		 */
		default_root?: string;
		/**
		 * Set to `true` to disable the Visual Editor.
		 */
		disable_fe_editor?: boolean;
		/**
		 * Non-editable data that is maintained exclusively with the Management API. Pass a JSON object. An empty value clears the meta data. Omitting this field may also clear it, so send the current value to keep it.
		 */
		meta_data?: Record<string, JSONValue>;
		/**
		 * The tags assigned to the story. An empty list removes all tags. Omitting this field may also remove all tags, so send the current tags to keep them.
		 *
		 * Items: The name of a tag.
		 */
		tag_list?: string[];
		/**
		 * The numeric position of the story in its folder.
		 */
		position?: number;
		/**
		 * The date defined in the story's configuration, used with the Content Delivery API `sort_by` parameter.
		 */
		sort_by_date?: string;
		/**
		 * Creates, updates, or deletes translated slugs. Requires the Translatable Slugs app. Omit `id` on create, and set `id` on update and delete. An empty list changes nothing.
		 *
		 * Items: A translated slug to create, update, or delete.
		 */
		translated_slugs_attributes?: {
			/**
			 * The numeric ID of the translated slug. Omit on create, required on update and delete.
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
			 * Whether the translation is published.
			 */
			published?: boolean;
			/**
			 * Set to `true` together with the existing `id` to delete the translated slug. Ignored on create and update.
			 */
			_destroy?: boolean;
		}[];
	};
	/**
	 * A group ID (UUID) shared between stories defined as alternates. Set it to the `group_id` of the story, or stories, that should be the alternates of this story. An empty value clears the group. Omitting this field may also clear it, so send the current value to keep it.
	 */
	group_id?: string;
	/**
	 * Set to `1` to force an update of a locked story. A story is locked when another user edits it, and forcing an update causes a content conflict. It has no effect if the story is locked as part of a workflow stage.
	 */
	force_update?: '' | '1';
	/**
	 * The numeric ID of a release.
	 */
	release_id?: number;
	/**
	 * Set to `true` to publish the story. Setting it to `false` saves the changes without publishing, and does not unpublish a story that is already published. Use the unpublishAStory endpoint for that.
	 */
	publish?: boolean;
	/**
	 * The language code to publish the story individually. It must be enabled in **Settings** > **Internationalization**.
	 */
	lang?: string;
};

export type UpdateAStoryOutput = {
	/**
	 * The updated story.
	 */
	story?: {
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
		 * The blocks and fields that make up the story's content. Includes a `component` property with the technical name of the content type.
		 */
		content?: Record<string, JSONValue>;
		/**
		 * The translated versions of the story.
		 *
		 * Items: A translated version of the story.
		 */
		translated_stories?: Record<string, JSONValue>[];
		/**
		 * Whether the story is scheduled for publishing. `null` when it is not scheduled.
		 */
		is_scheduled?: Record<string, JSONValue>;
		/**
		 * The ideas linked to the story.
		 *
		 * Items: An idea linked to the story.
		 */
		ideas?: Record<string, JSONValue>[];
		/**
		 * The variant type of the story. `null` when the story is not a variant.
		 */
		variant_type?: Record<string, JSONValue>;
		/**
		 * The taxonomy terms assigned to the story.
		 *
		 * Items: A taxonomy term assigned to the story.
		 */
		taxonomy_terms?: Record<string, JSONValue>[];
		/**
		 * The IDs of the experiments the story takes part in.
		 *
		 * Items: The ID of an experiment.
		 */
		experiment_ids?: Record<string, JSONValue>[];
		/**
		 * The users assigned to the story, grouped by language.
		 */
		assigned_users_per_language?: Record<string, JSONValue>;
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
	};
};

/**
 * Update a story
 * Updates a story by its numeric ID, using the Management API.
 */
export async function updateAstory(
	this: EndpointFunctionThis,
	payload: {
		input: UpdateAStoryInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<UpdateAStoryOutput>> {
	const response = await this.endpointCaller<UpdateAStoryOutput>(
		{
			appName: 'storyblok',
			appVersion: 1,
			endpointName: 'updateAStory',
		},
		payload,
	);
	return response;
}
