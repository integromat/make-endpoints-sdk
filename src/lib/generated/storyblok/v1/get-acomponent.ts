// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult, JSONValue } from '../../../shared.ts';

export type GetAComponentInput = {
	/**
	 * The numeric ID of the space.
	 */
	space_id: number;
	/**
	 * The numeric ID of the component.
	 */
	component_id: number;
};

export type GetAComponentOutput = {
	/**
	 * The component.
	 */
	component?: {
		/**
		 * The numeric ID of the component.
		 */
		id?: number;
		/**
		 * The technical name of the component.
		 */
		name?: string;
		/**
		 * The name displayed in the content editor.
		 */
		display_name?: string;
		/**
		 * The description of the component.
		 */
		description?: string;
		/**
		 * The creation date and time.
		 */
		created_at?: string;
		/**
		 * The latest update date and time.
		 */
		updated_at?: string;
		/**
		 * The fields of the component as key-value pairs.
		 */
		schema?: Record<string, JSONValue>;
		/**
		 * The URL of the component preview image, if uploaded.
		 */
		image?: string;
		/**
		 * The component preview field in the UI.
		 */
		preview_field?: string;
		/**
		 * Whether the component can be used as a content type block.
		 */
		is_root?: boolean;
		/**
		 * The component preview template.
		 */
		preview_tmpl?: string;
		/**
		 * Whether the component is a nestable block.
		 */
		is_nestable?: boolean;
		/**
		 * The presets of the component.
		 *
		 * Items: A preset of the component.
		 */
		all_presets?: {
			/**
			 * The numeric ID of the preset.
			 */
			id?: number;
			/**
			 * The name of the preset.
			 */
			name?: string;
			/**
			 * The numeric ID of the component associated with the preset.
			 */
			component_id?: number;
			/**
			 * The link to a preview image of the preset.
			 */
			image?: string;
			/**
			 * The icon of the preset.
			 */
			icon?: string;
			/**
			 * The color of the icon.
			 */
			color?: string;
			/**
			 * The description of the preset.
			 */
			description?: string;
		}[];
		/**
		 * The numeric ID of the preset of the component.
		 */
		preset_id?: number;
		/**
		 * A read-only field used by Storyblok internally. Identical to `display_name` if set, otherwise the `name`.
		 */
		real_name?: string;
		/**
		 * The UUID of the component folder.
		 */
		component_group_uuid?: string;
		/**
		 * The icon of the component.
		 */
		icon?: string;
		/**
		 * The color of the icon.
		 */
		color?: string;
		/**
		 * The internal tags assigned to the component.
		 *
		 * Items: An internal tag assigned to the component.
		 */
		internal_tags_list?: {
			/**
			 * The numeric ID of the tag.
			 */
			id?: number;
			/**
			 * The name of the tag.
			 */
			name?: string;
		}[];
		/**
		 * The IDs of the internal tags assigned to the component.
		 *
		 * Items: The ID of an internal tag.
		 */
		internal_tag_ids?: string[];
		/**
		 * The asset preview field of a content type block.
		 */
		content_type_asset_preview?: string;
		/**
		 * The metadata of the component.
		 */
		metadata?: Record<string, JSONValue>;
	};
};

/**
 * Get a component
 * Retrieves a single component by its numeric ID, using the Management API.
 */
export async function getAcomponent(
	this: EndpointFunctionThis,
	payload: {
		input: GetAComponentInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<GetAComponentOutput>> {
	const response = await this.endpointCaller<GetAComponentOutput>(
		{
			appName: 'storyblok',
			appVersion: 1,
			endpointName: 'getAComponent',
		},
		payload,
	);
	return response;
}
