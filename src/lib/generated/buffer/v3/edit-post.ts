// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type EditPostInput = {
	/**
	 * ID of the post to edit.
	 */
	id: string;
	/**
	 * If this post was edited with the help of AI.
	 */
	aiAssisted?: boolean;
	/**
	 * Change the post's approval state alongside this edit. Leave unset to keep the post's current approval state.
	 *
	 * Only valid when your posting policy on the post's channel requires approval, and only on your own drafts. Asking for the state the post is already in does nothing.
	 */
	approvalChange?: '' | 'request' | 'revert';
	/**
	 * New ordered list of assets, replacing the current list. Leave empty to keep the current assets. To remove all assets, set `removeAllAssets` to `true`. Required when editing a scheduled Instagram post.
	 *
	 * Items: A single entity's asset. Exactly one variant must be provided.
	 */
	assets?: {
		/**
		 * Document asset.
		 */
		document?: {
			/**
			 * Document thumbnail URL. Required when **Document** is provided.
			 */
			thumbnailUrl?: string;
			/**
			 * Document URL. Required when **Document** is provided.
			 */
			url?: string;
		};
		/**
		 * Image asset.
		 */
		image?: {
			/**
			 * Image specific metadata.
			 */
			metadata?: {
				/**
				 * Alternative text for accessibility. Required when **Metadata** is provided.
				 */
				altText?: string;
				/**
				 * Animated thumbnail URL.
				 */
				animatedThumbnail?: string;
				/**
				 * Accounts to tag at specific points on the image. Each tag's x/y position uses normalized 0.0-1.0 coordinates - see UserTagInput.
				 *
				 * Items: User tag in the image.
				 */
				userTags?: {
					/**
					 * The handle (username) of the account to tag, without the leading @. Required for each item.
					 */
					handle?: string;
					/**
					 * Horizontal position of the tag as a normalized decimal float between 0.0 and 1.0 - the fraction of the image width from the left edge (0.5 is the horizontal center). Pass a number, not a string, and do not use pixel coordinates; to convert, divide the pixel X by the image width. Required for each item.
					 */
					x?: number;
					/**
					 * Vertical position of the tag as a normalized decimal float between 0.0 and 1.0 - the fraction of the image height from the top edge (0.5 is the vertical center). Pass a number, not a string, and do not use pixel coordinates; to convert, divide the pixel Y by the image height. Required for each item.
					 */
					y?: number;
				}[];
			};
			/**
			 * URL to the static thumbnail of the asset.
			 */
			thumbnailUrl?: string;
			/**
			 * URL to the file source. Required when **Image** is provided.
			 */
			url?: string;
		};
		/**
		 * Video asset.
		 */
		video?: {
			/**
			 * Video specific metadata.
			 */
			metadata?: {
				/**
				 * Offset of the thumbnail chosen for the video, in ms.
				 */
				thumbnailOffset?: number;
			};
			/**
			 * Do not use: social networks do not accept custom video thumbnail images, and the API rejects video assets that set this field. To choose the video thumbnail, set `metadata.thumbnailOffset` to select a frame from the video (supported for Instagram, TikTok, and Pinterest only).
			 */
			thumbnailUrl?: string;
			/**
			 * URL to the file source. Required when **Video** is provided.
			 */
			url?: string;
		};
	}[];
	/**
	 * Is set when the Post is generated from a Draft.
	 */
	draftId?: string;
	/**
	 * Date when the post is scheduled to be published. Use an ISO 8601 date-time with a time zone, for example `2026-12-01T10:00:00Z`. Buffer rejects date-only values and values without a time zone.
	 */
	dueAt?: string;
	/**
	 * Is set when the Post is generated from an Idea.
	 */
	ideaId?: string;
	/**
	 * Metadata of the post which differs based on the social network/service.
	 */
	metadata?: {
		/**
		 * Metadata for Bluesky post.
		 */
		bluesky?: {
			/**
			 * Link attachment. Mutually exclusive with a non-empty `assets` array — input providing both is rejected.
			 */
			linkAttachment?: {
				/**
				 * Description shown on the link card.
				 */
				description?: string;
				/**
				 * Thumbnail shown on the link card.
				 */
				thumbnail?: {
					/**
					 * URL of the thumbnail image. Required when **Thumbnail** is provided.
					 */
					url?: string;
				};
				/**
				 * URL that the link asset has been built from. Required when **Link attachment** is provided.
				 */
				url?: string;
			};
			/**
			 * The ordered list of posts that make up the thread (not paginated). This array is the source of truth for what gets published: every post in the thread, including the root post, must be provided here. Posts are published in order, each replying to the previous one. The first item is the root post and should match the top-level `text` on the post input.
			 *
			 * Items: A post authored by the user which is posted to a thread. This is commonly used for long-format twitter and meta threads posts to allow authored content to span multiple threads. Threads are represented as a list of replies, each replying to the previous one. The first item in the list is the root post of the thread and should match the top-level `text` on the post input; the remaining items are replies.
			 */
			thread?: {
				/**
				 * Ordered list of assets on this threaded post.
				 *
				 * Items: A single entity's asset. Exactly one variant must be provided.
				 */
				assets?: {
					/**
					 * Document asset.
					 */
					document?: {
						/**
						 * Document thumbnail URL. Required when **Document** is provided.
						 */
						thumbnailUrl?: string;
						/**
						 * Document URL. Required when **Document** is provided.
						 */
						url?: string;
					};
					/**
					 * Image asset.
					 */
					image?: {
						/**
						 * Image specific metadata.
						 */
						metadata?: {
							/**
							 * Alternative text for accessibility. Required when **Metadata** is provided.
							 */
							altText?: string;
							/**
							 * Animated thumbnail URL.
							 */
							animatedThumbnail?: string;
							/**
							 * Accounts to tag at specific points on the image. Each tag's x/y position uses normalized 0.0-1.0 coordinates - see UserTagInput.
							 *
							 * Items: User tag in the image.
							 */
							userTags?: {
								/**
								 * The handle (username) of the account to tag, without the leading @. Required for each item.
								 */
								handle?: string;
								/**
								 * Horizontal position of the tag as a normalized decimal float between 0.0 and 1.0 - the fraction of the image width from the left edge (0.5 is the horizontal center). Pass a number, not a string, and do not use pixel coordinates; to convert, divide the pixel X by the image width. Required for each item.
								 */
								x?: number;
								/**
								 * Vertical position of the tag as a normalized decimal float between 0.0 and 1.0 - the fraction of the image height from the top edge (0.5 is the vertical center). Pass a number, not a string, and do not use pixel coordinates; to convert, divide the pixel Y by the image height. Required for each item.
								 */
								y?: number;
							}[];
						};
						/**
						 * URL to the static thumbnail of the asset.
						 */
						thumbnailUrl?: string;
						/**
						 * URL to the file source. Required when **Image** is provided.
						 */
						url?: string;
					};
					/**
					 * Video asset.
					 */
					video?: {
						/**
						 * Video specific metadata.
						 */
						metadata?: {
							/**
							 * Offset of the thumbnail chosen for the video, in ms.
							 */
							thumbnailOffset?: number;
						};
						/**
						 * Do not use: social networks do not accept custom video thumbnail images, and the API rejects video assets that set this field. To choose the video thumbnail, set `metadata.thumbnailOffset` to select a frame from the video (supported for Instagram, TikTok, and Pinterest only).
						 */
						thumbnailUrl?: string;
						/**
						 * URL to the file source. Required when **Video** is provided.
						 */
						url?: string;
					};
				}[];
				/**
				 * Service-specific fields for this threaded post.
				 */
				metadata?: {
					/**
					 * Bluesky fields for this thread item.
					 */
					bluesky?: {
						/**
						 * Link attachment. Mutually exclusive with a non-empty `assets` array — input providing both is rejected.
						 */
						linkAttachment?: {
							/**
							 * Description shown on the link card.
							 */
							description?: string;
							/**
							 * Thumbnail shown on the link card.
							 */
							thumbnail?: {
								/**
								 * URL of the thumbnail image. Required when **Thumbnail** is provided.
								 */
								url?: string;
							};
							/**
							 * URL that the link asset has been built from. Required when **Link attachment** is provided.
							 */
							url?: string;
						};
					};
					/**
					 * Threads fields for this thread item.
					 */
					threads?: {
						/**
						 * Link attachment. Mutually exclusive with a non-empty `assets` array — input providing both is rejected.
						 */
						linkAttachment?: {
							/**
							 * Description shown on the link card.
							 */
							description?: string;
							/**
							 * Thumbnail shown on the link card.
							 */
							thumbnail?: {
								/**
								 * URL of the thumbnail image. Required when **Thumbnail** is provided.
								 */
								url?: string;
							};
							/**
							 * URL that the link asset has been built from. Required when **Link attachment** is provided.
							 */
							url?: string;
						};
					};
				};
				/**
				 * The text body content of the threaded post.
				 */
				text?: string;
			}[];
		};
		/**
		 * Metadata for Facebook post. Required on every edit of a Facebook post, even when only the text or schedule changes: send `type` again, as read from `getPost`, or Buffer rejects the edit with `Facebook posts require a type (post, story, or reel).`. Other fields left out keep their current value.
		 */
		facebook?: {
			/**
			 * Annotations representing entities in the text.
			 *
			 * Items: Annotation representing all the entities in the text.
			 */
			annotations?: {
				/**
				 * The content of the annotation, e.g. '107509875938399'. Required for each item.
				 */
				content?: string;
				/**
				 * The indices of the annotation in the text, e.g. [6, 9] (from 6 to 9 characters in the text) Required for each item.
				 *
				 * Items: A single indice.
				 */
				indices?: number[];
				/**
				 * The text representation of the annotation, eg 'Buffer'. Required for each item.
				 */
				text?: string;
				/**
				 * The URL the annotation points to, e.g. https://www.facebook.com/107509875938399. Required for each item.
				 */
				url?: string;
			}[];
			/**
			 * Comment added to the post after it's published. Requires a paid Buffer plan.
			 */
			firstComment?: string;
			/**
			 * Link attachment. Mutually exclusive with a non-empty `assets` array — input providing both is rejected.
			 */
			linkAttachment?: {
				/**
				 * Description shown on the link card.
				 */
				description?: string;
				/**
				 * Thumbnail shown on the link card.
				 */
				thumbnail?: {
					/**
					 * URL of the thumbnail image. Required when **Thumbnail** is provided.
					 */
					url?: string;
				};
				/**
				 * URL that the link asset has been built from. Required when **Link attachment** is provided.
				 */
				url?: string;
			};
			/**
			 * The type of the Facebook post: `post`, `reel` or `story`. Stories need at least one image or video. Required when **Facebook** is provided.
			 */
			type?: '' | 'post' | 'reel' | 'story';
		};
		/**
		 * Metadata for Google Business Profile post. Required on every edit of a Google Business post, even when only the text or schedule changes: send `type`, `title` and the block for that type (`detailsEvent`, `detailsOffer` or `detailsWhatsNew`) again, with the values from `getPost` `metadata` and `metadata.details`; a What's new post is rejected without its `button`. Deprecated by Buffer: it will be replaced by metadata for specific post types (update, offer and event).
		 */
		google?: {
			/**
			 * Details of the Event metadata.
			 */
			detailsEvent?: {
				/**
				 * Action button. `none` publishes without a call-to-action. On edit, send the current value from `getPost`.
				 */
				button?: '' | 'book' | 'call' | 'learn_more' | 'none' | 'order' | 'shop' | 'signup';
				/**
				 * End date of the event. Required on create; on edit, send the current value from `getPost`. Use an ISO 8601 date-time with a time zone, for example `2026-12-01T10:00:00Z`.
				 */
				endDate?: string;
				/**
				 * Indicate whether the event has a start or end time. Required when **Details event** is provided.
				 */
				isFullDayEvent?: boolean;
				/**
				 * Link to the action.
				 */
				link?: string;
				/**
				 * Start date of the event. Required on create; on edit, send the current value from `getPost`. Use an ISO 8601 date-time with a time zone, for example `2026-12-01T10:00:00Z`.
				 */
				startDate?: string;
			};
			/**
			 * Details of the Offer metadata.
			 */
			detailsOffer?: {
				/**
				 * Coupon code for the offer.
				 */
				code?: string;
				/**
				 * End date of the offer. Required on create; on edit, send the current value from `getPost`. Use an ISO 8601 date-time with a time zone, for example `2026-12-01T10:00:00Z`.
				 */
				endDate?: string;
				/**
				 * Link to the offer.
				 */
				link?: string;
				/**
				 * Start date of the offer. Required on create; on edit, send the current value from `getPost`. Use an ISO 8601 date-time with a time zone, for example `2026-12-01T10:00:00Z`.
				 */
				startDate?: string;
				/**
				 * Terms and Conditions.
				 */
				terms?: string;
			};
			/**
			 * Details of the Whats new metadata.
			 */
			detailsWhatsNew?: {
				/**
				 * Action button. `none` publishes without a call-to-action. Required on every edit of a What's new post: send the current value from `getPost`, or Buffer rejects the edit with `Google Business whats-new posts require button`.
				 */
				button?: '' | 'book' | 'call' | 'learn_more' | 'none' | 'order' | 'shop' | 'signup';
				/**
				 * Link to the action.
				 */
				link?: string;
			};
			/**
			 * The channel-specific type of the post, eg, post, offer, event for Google Business Profile. Required when **Google** is provided.
			 */
			type?: '' | 'event' | 'offer' | 'whats_new';
		};
		/**
		 * Metadata for Instagram post. Required on every edit of an Instagram post: send `type` and `shouldShareToFeed` again, as read from `getPost`. Editing a scheduled Instagram post also needs `assets`.
		 */
		instagram?: {
			/**
			 * Comment added to the post after it's published. Requires a paid Buffer plan.
			 */
			firstComment?: string;
			/**
			 * Geolocation of the post.
			 */
			geolocation?: {
				/**
				 * The id of this location.
				 */
				id?: string;
				/**
				 * The name of this location.
				 */
				text?: string;
			};
			/**
			 * Whether the post discloses AI-generated content.
			 */
			isAiGenerated?: boolean;
			/**
			 * Shop Grid link for the post.
			 */
			link?: string;
			/**
			 * Indicates whether post should be shared to feed. Required when **Instagram** is provided.
			 */
			shouldShareToFeed?: boolean;
			/**
			 * Sticker fields for reminder-based publishing.
			 */
			stickerFields?: {
				/**
				 * Placeholder text for the post's music.
				 */
				music?: string;
				/**
				 * Additional field for any other post content.
				 */
				other?: string;
				/**
				 * Placeholder text for the post's linked products.
				 */
				products?: string;
				/**
				 * Text for the Story or Reel.
				 */
				text?: string;
				/**
				 * Placeholder text for the post's topics (Reels only)
				 */
				topics?: string;
			};
			/**
			 * The type of the Instagram post: `post`, `reel` or `story`. Other values, such as `carousel`, are rejected. Required when **Instagram** is provided.
			 */
			type?: '' | 'post' | 'reel' | 'story';
		};
		/**
		 * Metadata for LinkedIn post.
		 */
		linkedin?: {
			/**
			 * Annotations representing entities in the text.
			 *
			 * Items: Annotation representing all the entities in the text.
			 */
			annotations?: {
				/**
				 * The id of the annotation, e.g. 1521226. Required for each item.
				 */
				id?: string;
				/**
				 * The entity of the annotation, e.g. urn:li:organization:1521226. Required for each item.
				 */
				entity?: string;
				/**
				 * The length of the annotation, e.g. 6. Required for each item.
				 */
				length?: number;
				/**
				 * The link of the annotation, e.g. https://www.linkedin.com/company/bufferapp. Required for each item.
				 */
				link?: string;
				/**
				 * The localized name of the annotation, e.g. Buffer. Required for each item.
				 */
				localizedName?: string;
				/**
				 * The start of the annotation, e.g. 5. Required for each item.
				 */
				start?: number;
				/**
				 * The vanity name of the annotation, e.g. bufferapp. Required for each item.
				 */
				vanityName?: string;
			}[];
			/**
			 * Comment added to the post after it's published. Requires a paid Buffer plan.
			 */
			firstComment?: string;
			/**
			 * Link attachment. Mutually exclusive with a non-empty `assets` array — input providing both is rejected.
			 */
			linkAttachment?: {
				/**
				 * Description shown on the link card.
				 */
				description?: string;
				/**
				 * Thumbnail shown on the link card.
				 */
				thumbnail?: {
					/**
					 * URL of the thumbnail image. Required when **Thumbnail** is provided.
					 */
					url?: string;
				};
				/**
				 * URL that the link asset has been built from. Required when **Link attachment** is provided.
				 */
				url?: string;
			};
		};
		/**
		 * Metadata for Mastodon post.
		 */
		mastodon?: {
			/**
			 * Spoiler text hiding the root text of this post.
			 */
			spoilerText?: string;
			/**
			 * The ordered list of posts that make up the thread (not paginated). This array is the source of truth for what gets published: every post in the thread, including the root post, must be provided here. Posts are published in order, each replying to the previous one. The first item is the root post and should match the top-level `text` on the post input.
			 *
			 * Items: A post authored by the user which is posted to a thread. This is commonly used for long-format twitter and meta threads posts to allow authored content to span multiple threads. Threads are represented as a list of replies, each replying to the previous one. The first item in the list is the root post of the thread and should match the top-level `text` on the post input; the remaining items are replies.
			 */
			thread?: {
				/**
				 * Ordered list of assets on this threaded post.
				 *
				 * Items: A single entity's asset. Exactly one variant must be provided.
				 */
				assets?: {
					/**
					 * Document asset.
					 */
					document?: {
						/**
						 * Document thumbnail URL. Required when **Document** is provided.
						 */
						thumbnailUrl?: string;
						/**
						 * Document URL. Required when **Document** is provided.
						 */
						url?: string;
					};
					/**
					 * Image asset.
					 */
					image?: {
						/**
						 * Image specific metadata.
						 */
						metadata?: {
							/**
							 * Alternative text for accessibility. Required when **Metadata** is provided.
							 */
							altText?: string;
							/**
							 * Animated thumbnail URL.
							 */
							animatedThumbnail?: string;
							/**
							 * Accounts to tag at specific points on the image. Each tag's x/y position uses normalized 0.0-1.0 coordinates - see UserTagInput.
							 *
							 * Items: User tag in the image.
							 */
							userTags?: {
								/**
								 * The handle (username) of the account to tag, without the leading @. Required for each item.
								 */
								handle?: string;
								/**
								 * Horizontal position of the tag as a normalized decimal float between 0.0 and 1.0 - the fraction of the image width from the left edge (0.5 is the horizontal center). Pass a number, not a string, and do not use pixel coordinates; to convert, divide the pixel X by the image width. Required for each item.
								 */
								x?: number;
								/**
								 * Vertical position of the tag as a normalized decimal float between 0.0 and 1.0 - the fraction of the image height from the top edge (0.5 is the vertical center). Pass a number, not a string, and do not use pixel coordinates; to convert, divide the pixel Y by the image height. Required for each item.
								 */
								y?: number;
							}[];
						};
						/**
						 * URL to the static thumbnail of the asset.
						 */
						thumbnailUrl?: string;
						/**
						 * URL to the file source. Required when **Image** is provided.
						 */
						url?: string;
					};
					/**
					 * Video asset.
					 */
					video?: {
						/**
						 * Video specific metadata.
						 */
						metadata?: {
							/**
							 * Offset of the thumbnail chosen for the video, in ms.
							 */
							thumbnailOffset?: number;
						};
						/**
						 * Do not use: social networks do not accept custom video thumbnail images, and the API rejects video assets that set this field. To choose the video thumbnail, set `metadata.thumbnailOffset` to select a frame from the video (supported for Instagram, TikTok, and Pinterest only).
						 */
						thumbnailUrl?: string;
						/**
						 * URL to the file source. Required when **Video** is provided.
						 */
						url?: string;
					};
				}[];
				/**
				 * Service-specific fields for this threaded post.
				 */
				metadata?: {
					/**
					 * Bluesky fields for this thread item.
					 */
					bluesky?: {
						/**
						 * Link attachment. Mutually exclusive with a non-empty `assets` array — input providing both is rejected.
						 */
						linkAttachment?: {
							/**
							 * Description shown on the link card.
							 */
							description?: string;
							/**
							 * Thumbnail shown on the link card.
							 */
							thumbnail?: {
								/**
								 * URL of the thumbnail image. Required when **Thumbnail** is provided.
								 */
								url?: string;
							};
							/**
							 * URL that the link asset has been built from. Required when **Link attachment** is provided.
							 */
							url?: string;
						};
					};
					/**
					 * Threads fields for this thread item.
					 */
					threads?: {
						/**
						 * Link attachment. Mutually exclusive with a non-empty `assets` array — input providing both is rejected.
						 */
						linkAttachment?: {
							/**
							 * Description shown on the link card.
							 */
							description?: string;
							/**
							 * Thumbnail shown on the link card.
							 */
							thumbnail?: {
								/**
								 * URL of the thumbnail image. Required when **Thumbnail** is provided.
								 */
								url?: string;
							};
							/**
							 * URL that the link asset has been built from. Required when **Link attachment** is provided.
							 */
							url?: string;
						};
					};
				};
				/**
				 * The text body content of the threaded post.
				 */
				text?: string;
			}[];
		};
		/**
		 * Metadata for Pinterest post.
		 */
		pinterest?: {
			/**
			 * The board ID of the Pin, can be obtained when fetching the channel details with the following query:
			 * ```
			 * query GetChannelWithSubprofiles {
			 * channel(input: { id: "[CHANNEL_ID_HERE]" }) {
			 * metadata {
			 *   ... on PinterestMetadata {
			 *     boards {
			 *       serviceId
			 *     }
			 *   }
			 * }
			 * }
			 * }
			 * ```
			 * Required on create; optional on edit (omitted preserves existing board).
			 */
			boardServiceId?: string;
			/**
			 * The Pin destination link.
			 */
			url?: string;
		};
		/**
		 * Metadata for Substack post.
		 */
		substack?: {
			/**
			 * Link attachment. Mutually exclusive with a non-empty `assets` array — input providing both is rejected.
			 */
			linkAttachment?: {
				/**
				 * Description shown on the link card.
				 */
				description?: string;
				/**
				 * Thumbnail shown on the link card.
				 */
				thumbnail?: {
					/**
					 * URL of the thumbnail image. Required when **Thumbnail** is provided.
					 */
					url?: string;
				};
				/**
				 * URL that the link asset has been built from. Required when **Link attachment** is provided.
				 */
				url?: string;
			};
		};
		/**
		 * Metadata for Threads post.
		 */
		threads?: {
			/**
			 * Link attachment. Mutually exclusive with a non-empty `assets` array — input providing both is rejected.
			 */
			linkAttachment?: {
				/**
				 * Description shown on the link card.
				 */
				description?: string;
				/**
				 * Thumbnail shown on the link card.
				 */
				thumbnail?: {
					/**
					 * URL of the thumbnail image. Required when **Thumbnail** is provided.
					 */
					url?: string;
				};
				/**
				 * URL that the link asset has been built from. Required when **Link attachment** is provided.
				 */
				url?: string;
			};
			/**
			 * LocationId associated with the post.
			 */
			locationId?: string;
			/**
			 * Location name associated with the post.
			 */
			locationName?: string;
			/**
			 * The ordered list of posts that make up the thread (not paginated). This array is the source of truth for what gets published: every post in the thread, including the root post, must be provided here. Posts are published in order, each replying to the previous one. The first item is the root post and should match the top-level `text` on the post input.
			 *
			 * Items: A post authored by the user which is posted to a thread. This is commonly used for long-format twitter and meta threads posts to allow authored content to span multiple threads. Threads are represented as a list of replies, each replying to the previous one. The first item in the list is the root post of the thread and should match the top-level `text` on the post input; the remaining items are replies.
			 */
			thread?: {
				/**
				 * Ordered list of assets on this threaded post.
				 *
				 * Items: A single entity's asset. Exactly one variant must be provided.
				 */
				assets?: {
					/**
					 * Document asset.
					 */
					document?: {
						/**
						 * Document thumbnail URL. Required when **Document** is provided.
						 */
						thumbnailUrl?: string;
						/**
						 * Document URL. Required when **Document** is provided.
						 */
						url?: string;
					};
					/**
					 * Image asset.
					 */
					image?: {
						/**
						 * Image specific metadata.
						 */
						metadata?: {
							/**
							 * Alternative text for accessibility. Required when **Metadata** is provided.
							 */
							altText?: string;
							/**
							 * Animated thumbnail URL.
							 */
							animatedThumbnail?: string;
							/**
							 * Accounts to tag at specific points on the image. Each tag's x/y position uses normalized 0.0-1.0 coordinates - see UserTagInput.
							 *
							 * Items: User tag in the image.
							 */
							userTags?: {
								/**
								 * The handle (username) of the account to tag, without the leading @. Required for each item.
								 */
								handle?: string;
								/**
								 * Horizontal position of the tag as a normalized decimal float between 0.0 and 1.0 - the fraction of the image width from the left edge (0.5 is the horizontal center). Pass a number, not a string, and do not use pixel coordinates; to convert, divide the pixel X by the image width. Required for each item.
								 */
								x?: number;
								/**
								 * Vertical position of the tag as a normalized decimal float between 0.0 and 1.0 - the fraction of the image height from the top edge (0.5 is the vertical center). Pass a number, not a string, and do not use pixel coordinates; to convert, divide the pixel Y by the image height. Required for each item.
								 */
								y?: number;
							}[];
						};
						/**
						 * URL to the static thumbnail of the asset.
						 */
						thumbnailUrl?: string;
						/**
						 * URL to the file source. Required when **Image** is provided.
						 */
						url?: string;
					};
					/**
					 * Video asset.
					 */
					video?: {
						/**
						 * Video specific metadata.
						 */
						metadata?: {
							/**
							 * Offset of the thumbnail chosen for the video, in ms.
							 */
							thumbnailOffset?: number;
						};
						/**
						 * Do not use: social networks do not accept custom video thumbnail images, and the API rejects video assets that set this field. To choose the video thumbnail, set `metadata.thumbnailOffset` to select a frame from the video (supported for Instagram, TikTok, and Pinterest only).
						 */
						thumbnailUrl?: string;
						/**
						 * URL to the file source. Required when **Video** is provided.
						 */
						url?: string;
					};
				}[];
				/**
				 * Service-specific fields for this threaded post.
				 */
				metadata?: {
					/**
					 * Bluesky fields for this thread item.
					 */
					bluesky?: {
						/**
						 * Link attachment. Mutually exclusive with a non-empty `assets` array — input providing both is rejected.
						 */
						linkAttachment?: {
							/**
							 * Description shown on the link card.
							 */
							description?: string;
							/**
							 * Thumbnail shown on the link card.
							 */
							thumbnail?: {
								/**
								 * URL of the thumbnail image. Required when **Thumbnail** is provided.
								 */
								url?: string;
							};
							/**
							 * URL that the link asset has been built from. Required when **Link attachment** is provided.
							 */
							url?: string;
						};
					};
					/**
					 * Threads fields for this thread item.
					 */
					threads?: {
						/**
						 * Link attachment. Mutually exclusive with a non-empty `assets` array — input providing both is rejected.
						 */
						linkAttachment?: {
							/**
							 * Description shown on the link card.
							 */
							description?: string;
							/**
							 * Thumbnail shown on the link card.
							 */
							thumbnail?: {
								/**
								 * URL of the thumbnail image. Required when **Thumbnail** is provided.
								 */
								url?: string;
							};
							/**
							 * URL that the link asset has been built from. Required when **Link attachment** is provided.
							 */
							url?: string;
						};
					};
				};
				/**
				 * The text body content of the threaded post.
				 */
				text?: string;
			}[];
			/**
			 * Topic associated with the post.
			 */
			topic?: string;
			/**
			 * The type of the post.
			 */
			type?:
				| ''
				| 'carousel'
				| 'event'
				| 'ghost_post'
				| 'offer'
				| 'post'
				| 'reel'
				| 'short'
				| 'story'
				| 'thread'
				| 'whats_new';
		};
		/**
		 * Metadata for TikTok post.
		 */
		tiktok?: {
			/**
			 * Whether the post discloses AI-generated content. Applies to video posts only: photo posts reject `true`, `false` is accepted.
			 */
			isAiGenerated?: boolean;
		};
		/**
		 * Metadata for Twitter post.
		 */
		twitter?: {
			/**
			 * Whether the post discloses AI-generated content (original tweets only, never retweets)
			 */
			isAiGenerated?: boolean;
			/**
			 * The details of the tweet being retweeted.
			 */
			retweet?: {
				/**
				 * Retweet ID. Required when **Retweet** is provided.
				 */
				id?: string;
				/**
				 * Optional user comment shown above the embedded retweet.
				 */
				comment?: string;
			};
			/**
			 * The ordered list of posts that make up the thread (not paginated). This array is the source of truth for what gets published: every post in the thread, including the root post, must be provided here. Posts are published in order, each replying to the previous one. The first item is the root post and should match the top-level `text` on the post input.
			 *
			 * Items: A post authored by the user which is posted to a thread. This is commonly used for long-format twitter and meta threads posts to allow authored content to span multiple threads. Threads are represented as a list of replies, each replying to the previous one. The first item in the list is the root post of the thread and should match the top-level `text` on the post input; the remaining items are replies.
			 */
			thread?: {
				/**
				 * Ordered list of assets on this threaded post.
				 *
				 * Items: A single entity's asset. Exactly one variant must be provided.
				 */
				assets?: {
					/**
					 * Document asset.
					 */
					document?: {
						/**
						 * Document thumbnail URL. Required when **Document** is provided.
						 */
						thumbnailUrl?: string;
						/**
						 * Document URL. Required when **Document** is provided.
						 */
						url?: string;
					};
					/**
					 * Image asset.
					 */
					image?: {
						/**
						 * Image specific metadata.
						 */
						metadata?: {
							/**
							 * Alternative text for accessibility. Required when **Metadata** is provided.
							 */
							altText?: string;
							/**
							 * Animated thumbnail URL.
							 */
							animatedThumbnail?: string;
							/**
							 * Accounts to tag at specific points on the image. Each tag's x/y position uses normalized 0.0-1.0 coordinates - see UserTagInput.
							 *
							 * Items: User tag in the image.
							 */
							userTags?: {
								/**
								 * The handle (username) of the account to tag, without the leading @. Required for each item.
								 */
								handle?: string;
								/**
								 * Horizontal position of the tag as a normalized decimal float between 0.0 and 1.0 - the fraction of the image width from the left edge (0.5 is the horizontal center). Pass a number, not a string, and do not use pixel coordinates; to convert, divide the pixel X by the image width. Required for each item.
								 */
								x?: number;
								/**
								 * Vertical position of the tag as a normalized decimal float between 0.0 and 1.0 - the fraction of the image height from the top edge (0.5 is the vertical center). Pass a number, not a string, and do not use pixel coordinates; to convert, divide the pixel Y by the image height. Required for each item.
								 */
								y?: number;
							}[];
						};
						/**
						 * URL to the static thumbnail of the asset.
						 */
						thumbnailUrl?: string;
						/**
						 * URL to the file source. Required when **Image** is provided.
						 */
						url?: string;
					};
					/**
					 * Video asset.
					 */
					video?: {
						/**
						 * Video specific metadata.
						 */
						metadata?: {
							/**
							 * Offset of the thumbnail chosen for the video, in ms.
							 */
							thumbnailOffset?: number;
						};
						/**
						 * Do not use: social networks do not accept custom video thumbnail images, and the API rejects video assets that set this field. To choose the video thumbnail, set `metadata.thumbnailOffset` to select a frame from the video (supported for Instagram, TikTok, and Pinterest only).
						 */
						thumbnailUrl?: string;
						/**
						 * URL to the file source. Required when **Video** is provided.
						 */
						url?: string;
					};
				}[];
				/**
				 * Service-specific fields for this threaded post.
				 */
				metadata?: {
					/**
					 * Bluesky fields for this thread item.
					 */
					bluesky?: {
						/**
						 * Link attachment. Mutually exclusive with a non-empty `assets` array — input providing both is rejected.
						 */
						linkAttachment?: {
							/**
							 * Description shown on the link card.
							 */
							description?: string;
							/**
							 * Thumbnail shown on the link card.
							 */
							thumbnail?: {
								/**
								 * URL of the thumbnail image. Required when **Thumbnail** is provided.
								 */
								url?: string;
							};
							/**
							 * URL that the link asset has been built from. Required when **Link attachment** is provided.
							 */
							url?: string;
						};
					};
					/**
					 * Threads fields for this thread item.
					 */
					threads?: {
						/**
						 * Link attachment. Mutually exclusive with a non-empty `assets` array — input providing both is rejected.
						 */
						linkAttachment?: {
							/**
							 * Description shown on the link card.
							 */
							description?: string;
							/**
							 * Thumbnail shown on the link card.
							 */
							thumbnail?: {
								/**
								 * URL of the thumbnail image. Required when **Thumbnail** is provided.
								 */
								url?: string;
							};
							/**
							 * URL that the link asset has been built from. Required when **Link attachment** is provided.
							 */
							url?: string;
						};
					};
				};
				/**
				 * The text body content of the threaded post.
				 */
				text?: string;
			}[];
		};
		/**
		 * Metadata for YouTube post. Required on every edit of a YouTube post: send `title` and `categoryId` again, as read from `getPost`, even when only the text or schedule changes.
		 */
		youtube?: {
			/**
			 * Required on every edit, together with `title`. YouTube Category ID, one ID of this list: ID: 1 -> Film & Animation ID: 2 -> Autos & Vehicles ID: 10 -> Music ID: 15 -> Pets & Animals ID: 17 -> Sports ID: 19 -> Travel & Events ID: 20 -> Gaming ID: 22 -> People & Blogs ID: 23 -> Comedy ID: 24 -> Entertainment ID: 25 -> News & Politics ID: 26 -> Howto & Style ID: 27 -> Education ID: 28 -> Science & Technology ID: 29 -> Nonprofits & Activism
			 */
			categoryId?: string;
			/**
			 * Indicates whether the video allows embedding (default: true)
			 */
			embeddable?: boolean;
			/**
			 * Whether the post discloses AI-generated content.
			 */
			isAiGenerated?: boolean;
			/**
			 * Video license (default: youtube)
			 */
			license?: '' | 'creativeCommon' | 'youtube';
			/**
			 * Indicates whether the video is suitable for kids (default: false)
			 */
			madeForKids?: boolean;
			/**
			 * Indicates whether to notify subscribers on publish video (default: true)
			 */
			notifySubscribers?: boolean;
			/**
			 * Privacy setting for post (default: public)
			 */
			privacy?: '' | 'private' | 'public' | 'unlisted';
		};
	};
	/**
	 * How the post is being scheduled. Omit the field or pass null to make no scheduling change — null does not clear or reset the schedule: a scheduled post keeps its current share mode, queue slot, and any custom time, and the edit applies only the other provided fields. Pass a non-null ShareMode to apply that mode.
	 */
	mode?: '' | 'addToQueue' | 'customScheduled' | 'shareNext' | 'shareNow';
	/**
	 * If true, removes all assets from the post and ignores `assets`. Send `text` with it, because Buffer rejects an edit that has neither text nor assets.
	 */
	removeAllAssets?: boolean;
	/**
	 * If true, removes all tags from the post and ignores `tagIds`. Send `text` or `assets` with it, because Buffer rejects an edit that has neither.
	 */
	removeAllTags?: boolean;
	/**
	 * If true, saves the post as a draft instead of keeping it scheduled. When saving as draft:
	 * - Post status will be 'draft' instead of 'buffer'
	 * - The post will not be published until explicitly scheduled.
	 */
	saveToDraft?: boolean;
	/**
	 * Scheduling type to indicate notification publishing or automatic publishing.
	 *
	 * Omit it, or send null, to leave the post publishing the way it already does.
	 */
	schedulingType?: '' | 'automatic' | 'notification';
	/**
	 * IDs of the tags that replace the post's tags. Leave empty to keep the current tags. To remove all tags, set `removeAllTags` to `true`.
	 *
	 * Items: A single tag id.
	 */
	tagIds?: string[];
	/**
	 * New text of the post. Buffer rejects an edit that has neither `text` nor `assets` (`Post must have either text or media.`), on every network, even when only the tags, schedule, metadata or other fields change. Send the current text from `getPost` on every edit unless you also send `assets`; for a post without text, send its current `assets` instead. Leave empty to keep the current text; this endpoint cannot clear the text.
	 *
	 * Note: for threaded posts, this needs to match the first item in the `thread` array.
	 */
	text?: string;
};

export type EditPostOutput = {
	/**
	 * Always `PostActionSuccess`. Buffer's typed errors fail the call instead of being returned.
	 */
	__typename?: string;
	/**
	 * The edited post.
	 */
	post?: {
		/**
		 * The ID of the post.
		 */
		id?: string;
		/**
		 * Indicates what actions the current account can perform on the post.
		 *
		 * Items: A single allowed action. One of: `addPostNote`, `addPostToQueue`, `approvePost`, `cancelPostRecurrence`, `copyPostLink`, `createPostRecurrence`, `deletePost`, `duplicatePost`, `editPostRecurrence`, `movePostToDraft`, `publishPostNext`, `publishPostNow`, `rejectPost`, `removePostScheduledTime`, `requestPostApproval`, `revertPostApprovalRequest`, `sharePostLink`, `updatePost`, `updatePostSchedule`, `updatePostTags`, `updateShopGridLink`, `viewPost`.
		 */
		allowedActions?: string[];
		/**
		 * Assets.
		 *
		 * Items: Asset interface with common fields.
		 */
		assets?: {
			/**
			 * Which variant this is: `ImageAsset`, `VideoAsset`, `DocumentAsset`.
			 */
			__typename?: string;
			/**
			 * The ID of the asset in the database.
			 */
			id?: string;
			/**
			 * The MIME type of the asset.
			 */
			mimeType?: string;
			/**
			 * URL to the file source.
			 */
			source?: string;
			/**
			 * URL to the static thumbnail of the asset.
			 */
			thumbnail?: string;
			/**
			 * The type of the asset. One of: `document`, `image`, `video`.
			 */
			type?: string;
			/**
			 * Image specific metadata.
			 */
			image?: {
				/**
				 * Alternative text for accessibility.
				 */
				altText?: string;
				/**
				 * Animated thumbnail URL.
				 */
				animatedThumbnail?: string;
				/**
				 * Image height in pixels.
				 */
				height?: number;
				/**
				 * Is the image animated?
				 */
				isAnimated?: boolean;
				/**
				 * User tags in the image.
				 *
				 * Items: User tag in the image.
				 */
				userTags?: {
					/**
					 * The handle (username) of the tagged account, without the leading @.
					 */
					handle?: string;
					/**
					 * Horizontal position of the tag as a normalized decimal float between 0.0 and 1.0 - the fraction of the image width from the left edge (0.5 is the horizontal center).
					 */
					x?: number;
					/**
					 * Vertical position of the tag as a normalized decimal float between 0.0 and 1.0 - the fraction of the image height from the top edge (0.5 is the vertical center).
					 */
					y?: number;
				}[];
				/**
				 * Image width in pixels.
				 */
				width?: number;
			};
			/**
			 * Video specific metadata.
			 */
			video?: {
				/**
				 * Audio codec.
				 */
				audioCodec?: string;
				/**
				 * Video container format.
				 */
				containerFormat?: string;
				/**
				 * Video duration in seconds.
				 */
				durationMs?: number;
				/**
				 * Video fileSize in bytes.
				 */
				fileSize?: number;
				/**
				 * Video framerate.
				 */
				frameRate?: number;
				/**
				 * Video height in pixels.
				 */
				height?: number;
				/**
				 * Whether the video needs to be transcoded before it can be broadcasted.
				 */
				isTranscodingRequired?: boolean;
				/**
				 * Whether the video is currently being processed (transcoding in progress)
				 */
				isVideoProcessing?: boolean;
				/**
				 * Rotation degree.
				 */
				rotationDegree?: number;
				/**
				 * Offset of the thumbnail chosen for the video, in ms.
				 */
				thumbnailOffset?: number;
				/**
				 * Video bitrate in kbps.
				 */
				videoBitRate?: number;
				/**
				 * Video codec.
				 */
				videoCodec?: string;
				/**
				 * Video width in pixels.
				 */
				width?: number;
			};
			/**
			 * Document specific metadata.
			 */
			document?: {
				/**
				 * Document fileSize in bytes.
				 */
				filesize?: number;
				/**
				 * Number of pages in the document.
				 */
				numPages?: number;
				/**
				 * URLs to the static thumbnails of the document pages.
				 *
				 * Items: A single thumbnail.
				 */
				thumbnails?: string[];
			};
		}[];
		/**
		 * Represents the user who created the post.
		 */
		author?: {
			/**
			 * The unique identifier of the author.
			 */
			id?: string;
			/**
			 * The avatar URL of the author.
			 */
			avatar?: string;
			/**
			 * The email address of the author.
			 */
			email?: string;
			/**
			 * Indicates whether the author is a deleted.
			 */
			isDeleted?: boolean;
			/**
			 * The name of the author. Null if the user has not yet set a name.
			 */
			name?: string;
			/**
			 * The Buffer account URN for this author, in the form `urn:buffer:account:<account-id>`. Null when the author is deleted or the account ID is missing or invalid. A URN identifies an account. It does not prove that the account exists, that the caller has access, or that the account can be mentioned.
			 */
			urn?: string;
		};
		/**
		 * Channel ID (faster than resolving the channnel.id)
		 */
		channelId?: string;
		/**
		 * Channel service (faster than resolving the channnel.service) One of: `bluesky`, `facebook`, `googlebusiness`, `instagram`, `linkedin`, `mastodon`, `pinterest`, `startPage`, `substack`, `threads`, `tiktok`, `twitter`, `whatsapp`, `youtube`.
		 */
		channelService?: string;
		/**
		 * The content item this post belongs to. Null when the post belongs to no content item.
		 */
		contentItemId?: string;
		/**
		 * Date when the post is scheduled to be published.
		 */
		dueAt?: string;
		/**
		 * Error.
		 */
		error?: {
			/**
			 * Error message to display.
			 */
			message?: string;
			/**
			 * The original error from the publishing service (internal use only)
			 */
			rawError?: string;
			/**
			 * Link to a help center article to help resolve the error.
			 */
			supportUrl?: string;
		};
		/**
		 * The external URL of the post at the destination service.
		 */
		externalLink?: string;
		/**
		 * Is set when the Post is generated from an Idea.
		 */
		ideaId?: string;
		/**
		 * Indicates whether time to publish was manually selected by the user.
		 */
		isCustomScheduled?: boolean;
		/**
		 * Metadata of the post which differs based on the social network/service @see post.metadata.graphql.
		 */
		metadata?: {
			/**
			 * Which variant of the result this is: `InstagramPostMetadata`, `FacebookPostMetadata`, `LinkedInPostMetadata`, `TwitterPostMetadata`, `PinterestPostMetadata`, `GoogleBusinessPostMetadata`, `YoutubePostMetadata`, `MastodonPostMetadata`, `TiktokPostMetadata`, `ThreadsPostMetadata`, `BlueskyPostMetadata`, `SubstackPostMetadata`.
			 */
			__typename?: string;
			/**
			 * Annotations representing entities in the text.
			 *
			 * Items: Annotation representing all the entities in the text.
			 */
			annotations?: {
				/**
				 * The content of the annotation. Annotations can sometimes be different from the actual text content. E.g., Mastodon mentions have 'text: @buffer', but includes the server name in the content, 'content: @buffer@threads.net'.
				 */
				content?: string;
				/**
				 * The indices of the annotation in the text.
				 *
				 * Items: A single indice.
				 */
				indices?: number[];
				/**
				 * The text representation of the annotation, eg '@buffer'.
				 */
				text?: string;
				/**
				 * The type of the annotation. One of: `annotation`, `bold`, `bulletedListItem`, `cashtag`, `hashtag`, `heading`, `italic`, `mention`, `orderedListItem`, `strikethrough`, `url`.
				 */
				type?: string;
				/**
				 * The URL the annotation points to.
				 */
				url?: string;
			}[];
			/**
			 * Instagram post's first comment.
			 */
			firstComment?: string;
			/**
			 * Geolocation of the post.
			 */
			geolocation?: {
				/**
				 * The id of this location.
				 */
				id?: string;
				/**
				 * The name of this location.
				 */
				text?: string;
			};
			/**
			 * Whether the post discloses AI-generated content.
			 */
			isAiGenerated?: boolean;
			/**
			 * Shop Grid link for the post.
			 */
			link?: string;
			/**
			 * Indicates whether post should be shared to feed.
			 */
			shouldShareToFeed?: boolean;
			/**
			 * Sticker fields for reminder-based publishing.
			 */
			stickerFields?: {
				/**
				 * Placeholder text for the post's music.
				 */
				music?: string;
				/**
				 * Additional field for any other post content.
				 */
				other?: string;
				/**
				 * Placeholder text for the post's linked products.
				 */
				products?: string;
				/**
				 * Text for the Story or Reel.
				 */
				text?: string;
				/**
				 * Placeholder text for the post's topics (Reels only)
				 */
				topics?: string;
			};
			/**
			 * The channel-specific type of the post, eg, post, story, reel for Instagram. One of: `carousel`, `event`, `ghost_post`, `offer`, `post`, `reel`, `short`, `story`, `thread`, `whats_new`.
			 */
			type?: string;
			/**
			 * Link attachment.
			 */
			linkAttachment?: {
				/**
				 * Full URL that the link asset has been built from.
				 */
				expandedUrl?: string;
				/**
				 * Description for the scraped link.
				 */
				text?: string;
				/**
				 * Selected thumbnail for this link preview.
				 */
				thumbnail?: string;
				/**
				 * Thumbnails of media available in the link.
				 *
				 * Items: A single thumbnail.
				 */
				thumbnails?: string[];
				/**
				 * URL that the link asset has been built from.
				 */
				url?: string;
			};
			/**
			 * The details of the tweet being retweeted.
			 */
			retweet?: {
				/**
				 * Retweet ID.
				 */
				id?: string;
				/**
				 * Text of the original tweet.
				 */
				text?: string;
				/**
				 * Thumbnails to media available in the link.
				 *
				 * Items: A single thumbnail.
				 */
				thumbnails?: string[];
				/**
				 * Link to original tweet.
				 */
				url?: string;
				/**
				 * User who created the original tweet.
				 */
				user?: {
					/**
					 * Avatar of the user who created the original Tweet.
					 */
					avatar?: string;
					/**
					 * Name of the user who created the original Tweet.
					 */
					name?: string;
					/**
					 * Username of the user who created the original Tweet.
					 */
					username?: string;
				};
				/**
				 * Date when the original tweet was created.
				 */
				createdAt?: string;
			};
			/**
			 * The list of threaded posts (not paginated)
			 *
			 * Items: A post authored by the user which is posted to a thread. This is commonly used for long-format twitter and meta threads posts to allow authored content to span multiple threads. Threads are represented as a list of replies, each replying to the previous one.
			 */
			thread?: {
				/**
				 * Media assets of the threaded post.
				 *
				 * Items: Asset interface with common fields.
				 */
				assets?: {
					/**
					 * Which variant this is: `ImageAsset`, `VideoAsset`, `DocumentAsset`.
					 */
					__typename?: string;
					/**
					 * The ID of the asset in the database.
					 */
					id?: string;
					/**
					 * The MIME type of the asset.
					 */
					mimeType?: string;
					/**
					 * URL to the file source.
					 */
					source?: string;
					/**
					 * URL to the static thumbnail of the asset.
					 */
					thumbnail?: string;
					/**
					 * The type of the asset. One of: `document`, `image`, `video`.
					 */
					type?: string;
					/**
					 * Image specific metadata.
					 */
					image?: {
						/**
						 * Alternative text for accessibility.
						 */
						altText?: string;
						/**
						 * Animated thumbnail URL.
						 */
						animatedThumbnail?: string;
						/**
						 * Image height in pixels.
						 */
						height?: number;
						/**
						 * Is the image animated?
						 */
						isAnimated?: boolean;
						/**
						 * User tags in the image.
						 *
						 * Items: User tag in the image.
						 */
						userTags?: {
							/**
							 * The handle (username) of the tagged account, without the leading @.
							 */
							handle?: string;
							/**
							 * Horizontal position of the tag as a normalized decimal float between 0.0 and 1.0 - the fraction of the image width from the left edge (0.5 is the horizontal center).
							 */
							x?: number;
							/**
							 * Vertical position of the tag as a normalized decimal float between 0.0 and 1.0 - the fraction of the image height from the top edge (0.5 is the vertical center).
							 */
							y?: number;
						}[];
						/**
						 * Image width in pixels.
						 */
						width?: number;
					};
					/**
					 * Video specific metadata.
					 */
					video?: {
						/**
						 * Audio codec.
						 */
						audioCodec?: string;
						/**
						 * Video container format.
						 */
						containerFormat?: string;
						/**
						 * Video duration in seconds.
						 */
						durationMs?: number;
						/**
						 * Video fileSize in bytes.
						 */
						fileSize?: number;
						/**
						 * Video framerate.
						 */
						frameRate?: number;
						/**
						 * Video height in pixels.
						 */
						height?: number;
						/**
						 * Whether the video needs to be transcoded before it can be broadcasted.
						 */
						isTranscodingRequired?: boolean;
						/**
						 * Whether the video is currently being processed (transcoding in progress)
						 */
						isVideoProcessing?: boolean;
						/**
						 * Rotation degree.
						 */
						rotationDegree?: number;
						/**
						 * Offset of the thumbnail chosen for the video, in ms.
						 */
						thumbnailOffset?: number;
						/**
						 * Video bitrate in kbps.
						 */
						videoBitRate?: number;
						/**
						 * Video codec.
						 */
						videoCodec?: string;
						/**
						 * Video width in pixels.
						 */
						width?: number;
					};
					/**
					 * Document specific metadata.
					 */
					document?: {
						/**
						 * Document fileSize in bytes.
						 */
						filesize?: number;
						/**
						 * Number of pages in the document.
						 */
						numPages?: number;
						/**
						 * URLs to the static thumbnails of the document pages.
						 *
						 * Items: A single thumbnail.
						 */
						thumbnails?: string[];
					};
				}[];
				/**
				 * Service-specific fields for this threaded post.
				 */
				metadata?: {
					/**
					 * Bluesky fields for this thread item.
					 */
					bluesky?: {
						/**
						 * Link attachment.
						 */
						linkAttachment?: {
							/**
							 * Full URL that the link asset has been built from.
							 */
							expandedUrl?: string;
							/**
							 * Description for the scraped link.
							 */
							text?: string;
							/**
							 * Selected thumbnail for this link preview.
							 */
							thumbnail?: string;
							/**
							 * Thumbnails of media available in the link.
							 *
							 * Items: A single thumbnail.
							 */
							thumbnails?: string[];
							/**
							 * URL that the link asset has been built from.
							 */
							url?: string;
						};
					};
					/**
					 * Threads fields for this thread item.
					 */
					threads?: {
						/**
						 * Link attachment.
						 */
						linkAttachment?: {
							/**
							 * Full URL that the link asset has been built from.
							 */
							expandedUrl?: string;
							/**
							 * Description for the scraped link.
							 */
							text?: string;
							/**
							 * Selected thumbnail for this link preview.
							 */
							thumbnail?: string;
							/**
							 * Thumbnails of media available in the link.
							 *
							 * Items: A single thumbnail.
							 */
							thumbnails?: string[];
							/**
							 * URL that the link asset has been built from.
							 */
							url?: string;
						};
					};
				};
				/**
				 * The text body content of the threaded post.
				 */
				text?: string;
			}[];
			/**
			 * The number of threaded posts.
			 */
			threadCount?: number;
			/**
			 * The board the Pin is saved to.
			 */
			board?: {
				/**
				 * The ID of the board.
				 */
				id?: string;
				/**
				 * The board avatar.
				 */
				avatar?: string;
				/**
				 * The board description.
				 */
				description?: string;
				/**
				 * The board name.
				 */
				name?: string;
				/**
				 * The ID of the service.
				 */
				serviceId?: string;
				/**
				 * The board URL.
				 */
				url?: string;
			};
			/**
			 * The Pin destination link.
			 */
			url?: string;
			/**
			 * Details of the metadata.
			 */
			details?: {
				/**
				 * Which variant of the result this is: `GoogleBusinessWhatsNewMetaData`, `GoogleBusinessOfferMetaData`, `GoogleBusinessEventMetaData`.
				 */
				__typename?: string;
				/**
				 * Action button. One of: `book`, `call`, `learn_more`, `none`, `order`, `shop`, `signup`.
				 */
				button?: string;
				/**
				 * Link to the action.
				 */
				link?: string;
				/**
				 * Coupon code for the offer.
				 */
				code?: string;
				/**
				 * End date of the offer.
				 */
				endDate?: string;
				/**
				 * Start date of the offer.
				 */
				startDate?: string;
				/**
				 * Terms and Conditions.
				 */
				terms?: string;
				/**
				 * Indicate whether the event has a start or end time.
				 */
				isFullDayEvent?: boolean;
			};
			/**
			 * Post category.
			 */
			category?: {
				/**
				 * ID of the YouTube video category.
				 */
				categoryId?: string;
			};
			/**
			 * Indicates whether the video allows embedding.
			 */
			embeddable?: boolean;
			/**
			 * Video license. One of: `creativeCommon`, `youtube`.
			 */
			license?: string;
			/**
			 * Indicates whether the video is suitable for kids.
			 */
			madeForKids?: boolean;
			/**
			 * Indicates whether to notify subscribers on publish video.
			 */
			notifySubscribers?: boolean;
			/**
			 * Privacy setting for post. One of: `private`, `public`, `unlisted`.
			 */
			privacy?: string;
			/**
			 * Spoiler text hiding the root text of this post.
			 */
			spoilerText?: string;
			/**
			 * LocationId associated with the post.
			 */
			locationId?: string;
			/**
			 * Location name associated with the post.
			 */
			locationName?: string;
			/**
			 * Topic associated with the post.
			 */
			topic?: string;
		};
		/**
		 * Metrics for the sent post. If post is not yet sent, this field will be null.
		 *
		 * Items: A single metric for a post (or an entry in an aggregated metrics response).
		 */
		metrics?: {
			/**
			 * A human-readable description of what the metric represents.
			 */
			description?: string;
			/**
			 * The human-readable name of the metric (e.g. "Reactions", "Eng. Rate").
			 */
			name?: string;
			/**
			 * The type of metric. Cross-network metrics use unified naming (`reactions`, `comments`, etc.); network-specific metrics retain their network's vocabulary (`saves`, `quotes`, etc.). See `PostMetricType` for the full catalog including deprecated values. One of: `averageTimeWatched`, `clicks`, `comments`, `engagementRate`, `favorites`, `follows`, `freeSubscriptions`, `impressions`, `likes`, `link_clicks`, `other`, `paidSubscriptions`, `postCount`, `quotes`, `reach`, `reactions`, `reblogs`, `repins`, `replies`, `reposts`, `retweets`, `saves`, `shares`, `totalTimeWatched`, `viewers`, `views`.
			 */
			type?: string;
			/**
			 * The unit (count vs percentage) of `value`. One of: `count`, `percentage`.
			 */
			unit?: string;
			/**
			 * The metric value. Defaults to 0 when the network did not report the metric.
			 */
			value?: number;
		}[];
		/**
		 * Timestamp of when `metrics` were last refreshed from the network. Null until the daily ingestion job has processed the post. Buffer pulls fresh metrics once per day, so this can lag the network value by ~24h.
		 */
		metricsUpdatedAt?: string;
		/**
		 * Notes.
		 *
		 * Items: Note entity.
		 */
		notes?: {
			/**
			 * The unique identifier of the note.
			 */
			id?: string;
			/**
			 * The allowed actions a user can perform on the note.
			 *
			 * Items: A single allowed action. One of: `deleteNote`, `reactToNote`, `updateNote`.
			 */
			allowedActions?: string[];
			/**
			 * The author of the note - null if the user is deleted or left the organization.
			 */
			author?: {
				/**
				 * The unique identifier of the author.
				 */
				id?: string;
				/**
				 * The avatar URL of the author.
				 */
				avatar?: string;
				/**
				 * The email address of the author.
				 */
				email?: string;
				/**
				 * Indicates whether the author is a deleted.
				 */
				isDeleted?: boolean;
				/**
				 * The name of the author. Null if the user has not yet set a name.
				 */
				name?: string;
				/**
				 * The Buffer account URN for this author, in the form `urn:buffer:account:<account-id>`. Null when the author is deleted or the account ID is missing or invalid. A URN identifies an account. It does not prove that the account exists, that the caller has access, or that the account can be mentioned.
				 */
				urn?: string;
			};
			/**
			 * The content of the note.
			 */
			text?: string;
			/**
			 * The type of the note. One of: `aiGenerated`, `bufferGenerated`, `userGenerated`.
			 */
			type?: string;
			/**
			 * The date and time when the note was created.
			 */
			createdAt?: string;
			/**
			 * The date and time when the note was last edited.
			 */
			updatedAt?: string;
		}[];
		/**
		 * NotificationStatus: notified or markedAsPublished. One of: `markedAsPublished`, `notified`.
		 */
		notificationStatus?: string;
		/**
		 * How the post publishes: `notification` for a reminder that asks someone to publish it by hand, `automatic` for one the publishing workers send. One of: `automatic`, `notification`.
		 */
		schedulingType?: string;
		/**
		 * Date when the post is published.
		 */
		sentAt?: string;
		/**
		 * Indicates whether the post was shared via publish now action.
		 */
		sharedNow?: boolean;
		/**
		 * Indicates the share mode of the post (e.g., addToQueue, shareNext, shareNow, customScheduled) One of: `addToQueue`, `customScheduled`, `shareNext`, `shareNow`.
		 */
		shareMode?: string;
		/**
		 * Status. One of: `draft`, `error`, `needs_approval`, `scheduled`, `sending`, `sent`.
		 */
		status?: string;
		/**
		 * Tags - sorted by name in ascending order.
		 *
		 * Items: A label an organization applies to posts and ideas so they can be grouped and filtered together. Tags belong to the organization and are shared by everyone in it, rather than being per channel or per person.
		 */
		tags?: {
			/**
			 * The tag's unique identifier.
			 */
			id?: string;
			/**
			 * The tag's color as a hex triplet, for example `#F523F1`. Use `colorName` where you need a stable identifier rather than a literal color.
			 */
			color?: string;
			/**
			 * Stable Buffer palette identifier derived from `color`. Clients should map this value to platform- and theme-specific presentation, falling back to `color` when this field is null or unsupported. Returns null for custom or unrecognized colors. One of: `blue`, `blueLight`, `gray`, `grayLight`, `green`, `greenLight`, `orange`, `orangeLight`, `pink`, `pinkLight`, `purple`, `purpleLight`, `red`, `redLight`, `teal`, `tealLight`, `yellow`, `yellowLight`.
			 */
			colorName?: string;
			/**
			 * Whether the tag is locked.
			 *
			 * A tag locks when the organization holds more tags than its plan allows, typically after a downgrade. Buffer locks the excess rather than deleting it, so nothing is lost if the organization upgrades again.
			 *
			 * A locked tag **cannot be edited** — `updateTag` rejects it. It can still be read, deleted, and applied to posts through the API. Buffer's own apps also hide locked tags when picking a tag for a post; that is a client convention, not something the API enforces.
			 *
			 * Locking is recalculated when the organization's plan changes, and deleting an unlocked tag frees a slot for the oldest locked one.
			 */
			isLocked?: boolean;
			/**
			 * The tag's display name, for example `Summer sales`.
			 */
			name?: string;
		}[];
		/**
		 * Text content of the Post.
		 */
		text?: string;
		/**
		 * Indicates if the post is created from Buffer or the API. One of: `api`, `buffer`, `network`.
		 */
		via?: string;
		/**
		 * Date when the post was created.
		 */
		createdAt?: string;
		/**
		 * Date when the post was updated.
		 */
		updatedAt?: string;
	};
};

/**
 * Update a post
 * Updates a post. Fields left empty keep their current value.
 */
export async function editPost(
	this: EndpointFunctionThis,
	payload: {
		input: EditPostInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<EditPostOutput>> {
	const response = await this.endpointCaller<EditPostOutput>(
		{
			appName: 'buffer',
			appVersion: 3,
			endpointName: 'editPost',
		},
		payload,
	);
	return response;
}
