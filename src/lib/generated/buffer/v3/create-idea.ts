// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type CreateIdeaInput = {
	/**
	 * Content and metadata for the new idea.
	 */
	content: {
		/**
		 * Whether AI tools were used in creation.
		 */
		aiAssisted?: boolean;
		/**
		 * Target date for the idea, often used for planning publish schedules. Use an ISO 8601 date-time with a time zone, for example `2026-12-01T10:00:00Z`.
		 */
		date?: string;
		/**
		 * List of media items to attach.
		 *
		 * Items: A single media.
		 */
		media?: {
			/**
			 * The URL of the media. Required for each item.
			 */
			url?: string;
			/**
			 * Alternative text for the media.
			 */
			alt?: string;
			/**
			 * Thumbnail URL for the media.
			 */
			thumbnailUrl?: string;
			/**
			 * The type of media (image, gif, video, link, document, unsupported). Note: 'video' is not supported via public API. Required for each item.
			 */
			type?: '' | 'image' | 'gif' | 'video' | 'link' | 'document' | 'unsupported';
			/**
			 * The size of the media in bytes.
			 */
			size?: number;
			/**
			 * Source information for the media.
			 */
			source?: {
				/**
				 * Name of the media source, for example `unsplash`. Required when **Source** is provided.
				 */
				name?: string;
				/**
				 * ID of the media in the source.
				 */
				id?: string;
				/**
				 * What added the media from the source.
				 */
				trigger?: string;
				/**
				 * For unsplash only.
				 */
				author?: string;
				/**
				 * URL of the author's profile. For Unsplash only.
				 */
				authorUrl?: string;
			};
		}[];
		/**
		 * Services associated with the idea for targeting specific platforms.
		 */
		services?:
			| ''
			| 'bluesky'
			| 'facebook'
			| 'googlebusiness'
			| 'instagram'
			| 'linkedin'
			| 'mastodon'
			| 'pinterest'
			| 'startPage'
			| 'substack'
			| 'threads'
			| 'tiktok'
			| 'twitter'
			| 'whatsapp'
			| 'youtube';
		/**
		 * Tags to categorize the idea.
		 *
		 * Items: Input type for tag information used in idea creation.
		 */
		tags?: {
			/**
			 * ID of the tag. Required for each item.
			 */
			id?: string;
			/**
			 * Name of the tag. Required for each item.
			 */
			name?: string;
			/**
			 * Color of the tag, for example `#2C4BFF`. Required for each item.
			 */
			color?: string;
		}[];
		/**
		 * Main body text or description.
		 */
		text?: string;
	};
	/**
	 * Call-to-action identifier for analytics tracking.
	 */
	cta?: string;
	/**
	 * Group placement (null for unassigned group)
	 */
	group?: {
		/**
		 * Target group ID (null for unassigned group)
		 */
		groupId?: string;
		/**
		 * ID of idea to place after (null for top position)
		 */
		placeAfterId?: string;
	};
	/**
	 * Organization ID that will own the idea.
	 */
	organizationId: string;
	/**
	 * Template ID used to create the idea.
	 */
	templateId?: string;
};

export type CreateIdeaOutput = {
	/**
	 * Which variant Buffer returned: `Idea` (the idea fields are at the top level) or `IdeaResponse` (the idea is in `idea`). Buffer's typed errors fail the call instead of being returned.
	 */
	__typename?: string;
	/**
	 * Unique identifier for the idea.
	 */
	id?: string;
	/**
	 * The actual content and metadata of the idea.
	 */
	content?: {
		/**
		 * Indicates whether AI tools were used in creating this idea.
		 */
		aiAssisted?: boolean;
		/**
		 * DateTime set by user associated with the idea - this often reflects a target publish date.
		 */
		date?: string;
		/**
		 * List of media items attached to the idea.
		 *
		 * Items: Media attached to an idea.
		 */
		media?: {
			/**
			 * Unique identifier for the media in Buffer's upload system.
			 */
			id?: string;
			/**
			 * Alternative text description for accessibility.
			 */
			alt?: string;
			/**
			 * File size in bytes.
			 */
			size?: number;
			/**
			 * Source platform information for the media.
			 */
			source?: {
				/**
				 * Unique identifier from the source platform.
				 */
				id?: string;
				/**
				 * Name of the content creator/author.
				 */
				author?: string;
				/**
				 * URL to the author's profile on the source platform.
				 */
				authorUrl?: string;
				/**
				 * Name of the media source platform (e.g., 'Unsplash', 'Giphy')
				 */
				name?: string;
			};
			/**
			 * URL to a smaller version of the media for preview purposes.
			 */
			thumbnailUrl?: string;
			/**
			 * Type of media (e.g., image, video, gif) One of: `image`, `gif`, `video`, `link`, `document`, `unsupported`.
			 */
			type?: string;
			/**
			 * Direct URL to access the media file.
			 */
			url?: string;
		}[];
		/**
		 * Services tagged by the user - this is typically used to annotate ideas with their target services.
		 *
		 * Items: A single service. One of: `bluesky`, `facebook`, `googlebusiness`, `instagram`, `linkedin`, `mastodon`, `pinterest`, `startPage`, `substack`, `threads`, `tiktok`, `twitter`, `whatsapp`, `youtube`.
		 */
		services?: string[];
		/**
		 * Tags used to categorize and organize the idea.
		 *
		 * Items: Tag snapshot associated with content.
		 */
		tags?: {
			/**
			 * ID of the tag.
			 */
			id?: string;
			/**
			 * Hex color for tag e.g #F523F1.
			 */
			color?: string;
			/**
			 * Stable Buffer palette identifier derived from `color`. Clients should map this value to platform- and theme-specific presentation, falling back to `color` when this field is null or unsupported. Returns null for custom or unrecognized colors. One of: `blue`, `blueLight`, `gray`, `grayLight`, `green`, `greenLight`, `orange`, `orangeLight`, `pink`, `pinkLight`, `purple`, `purpleLight`, `red`, `redLight`, `teal`, `tealLight`, `yellow`, `yellowLight`.
			 */
			colorName?: string;
			/**
			 * Name of the tag.
			 */
			name?: string;
		}[];
		/**
		 * Main body text or description of the idea.
		 */
		text?: string;
	};
	/**
	 * ID of the group this idea belongs to (if any)
	 */
	groupId?: string;
	/**
	 * ID of the organization that owns this idea.
	 */
	organizationId?: string;
	/**
	 * Numerical position for ordering within a group.
	 */
	position?: number;
	/**
	 * Unix timestamp of when the idea was created.
	 */
	createdAt?: number;
	/**
	 * Unix timestamp of when the idea was last modified.
	 */
	updatedAt?: number;
	/**
	 * The created idea, when **Type name** is `IdeaResponse`.
	 */
	idea?: {
		/**
		 * Unique identifier for the idea.
		 */
		id?: string;
		/**
		 * The actual content and metadata of the idea.
		 */
		content?: {
			/**
			 * Indicates whether AI tools were used in creating this idea.
			 */
			aiAssisted?: boolean;
			/**
			 * DateTime set by user associated with the idea - this often reflects a target publish date.
			 */
			date?: string;
			/**
			 * List of media items attached to the idea.
			 *
			 * Items: Media attached to an idea.
			 */
			media?: {
				/**
				 * Unique identifier for the media in Buffer's upload system.
				 */
				id?: string;
				/**
				 * Alternative text description for accessibility.
				 */
				alt?: string;
				/**
				 * File size in bytes.
				 */
				size?: number;
				/**
				 * Source platform information for the media.
				 */
				source?: {
					/**
					 * Unique identifier from the source platform.
					 */
					id?: string;
					/**
					 * Name of the content creator/author.
					 */
					author?: string;
					/**
					 * URL to the author's profile on the source platform.
					 */
					authorUrl?: string;
					/**
					 * Name of the media source platform (e.g., 'Unsplash', 'Giphy')
					 */
					name?: string;
				};
				/**
				 * URL to a smaller version of the media for preview purposes.
				 */
				thumbnailUrl?: string;
				/**
				 * Type of media (e.g., image, video, gif) One of: `image`, `gif`, `video`, `link`, `document`, `unsupported`.
				 */
				type?: string;
				/**
				 * Direct URL to access the media file.
				 */
				url?: string;
			}[];
			/**
			 * Services tagged by the user - this is typically used to annotate ideas with their target services.
			 *
			 * Items: A single service. One of: `bluesky`, `facebook`, `googlebusiness`, `instagram`, `linkedin`, `mastodon`, `pinterest`, `startPage`, `substack`, `threads`, `tiktok`, `twitter`, `whatsapp`, `youtube`.
			 */
			services?: string[];
			/**
			 * Tags used to categorize and organize the idea.
			 *
			 * Items: Tag snapshot associated with content.
			 */
			tags?: {
				/**
				 * ID of the tag.
				 */
				id?: string;
				/**
				 * Hex color for tag e.g #F523F1.
				 */
				color?: string;
				/**
				 * Stable Buffer palette identifier derived from `color`. Clients should map this value to platform- and theme-specific presentation, falling back to `color` when this field is null or unsupported. Returns null for custom or unrecognized colors. One of: `blue`, `blueLight`, `gray`, `grayLight`, `green`, `greenLight`, `orange`, `orangeLight`, `pink`, `pinkLight`, `purple`, `purpleLight`, `red`, `redLight`, `teal`, `tealLight`, `yellow`, `yellowLight`.
				 */
				colorName?: string;
				/**
				 * Name of the tag.
				 */
				name?: string;
			}[];
			/**
			 * Main body text or description of the idea.
			 */
			text?: string;
		};
		/**
		 * ID of the group this idea belongs to (if any)
		 */
		groupId?: string;
		/**
		 * ID of the organization that owns this idea.
		 */
		organizationId?: string;
		/**
		 * Numerical position for ordering within a group.
		 */
		position?: number;
		/**
		 * Unix timestamp of when the idea was created.
		 */
		createdAt?: number;
		/**
		 * Unix timestamp of when the idea was last modified.
		 */
		updatedAt?: number;
	};
	/**
	 * Whether the idea list should be reloaded. Present when **Type name** is `IdeaResponse`.
	 */
	refreshIdeas?: boolean;
};

/**
 * Create an idea
 * Creates a new idea in an organization.
 */
export async function createIdea(
	this: EndpointFunctionThis,
	payload: {
		input: CreateIdeaInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<CreateIdeaOutput>> {
	const response = await this.endpointCaller<CreateIdeaOutput>(
		{
			appName: 'buffer',
			appVersion: 3,
			endpointName: 'createIdea',
		},
		payload,
	);
	return response;
}
