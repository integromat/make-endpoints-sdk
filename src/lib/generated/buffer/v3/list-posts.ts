// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type ListPostsInput = {
	/**
	 * The filters to apply to the posts query.
	 */
	filter?: {
		/**
		 * When set, it will filter posts by channel.
		 *
		 * Items: A single channel id.
		 */
		channelIds?: string[];
		/**
		 * When set, it will filter posts by their scheduled posting date.
		 */
		dueAt?: {
			/**
			 * Include results with dates equal to or before the specified date. Use an ISO 8601 date-time with a time zone, for example `2026-12-01T10:00:00Z`. Buffer rejects date-only values and values without a time zone.
			 */
			end?: string;
			/**
			 * Include results with dates equal to or after the specified date. Use an ISO 8601 date-time with a time zone, for example `2026-12-01T10:00:00Z`. Buffer rejects date-only values and values without a time zone.
			 */
			start?: string;
		};
		/**
		 * When set, it will filter posts by whether their scheduled posting date exists. `absent` cannot be combined with `dueAt`, because absent dates cannot also match a date range.
		 */
		dueAtPresence?: '' | 'absent' | 'present';
		/**
		 * When set, it will filter posts by format.
		 *
		 * `post` is a fallback bucket rather than one stored format: it matches every post the other formats do not claim, which is what `Post.metadata.type` reports for the same post. `carousel` and `thread` are rejected, because no stored value resolves to them.
		 */
		postTypes?:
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
		/**
		 * When set, it will filter posts by status.
		 */
		status?: '' | 'draft' | 'error' | 'needs_approval' | 'scheduled' | 'sending' | 'sent';
		/**
		 * Filter posts by tags. Supports specific tags, untagged posts, or union of both.
		 */
		tags?: {
			/**
			 * Include results that have any of the specified tags (union/OR). Required when **Tags** is provided.
			 *
			 * Items: A single in.
			 */
			in?: string[];
			/**
			 * When true, include results that have no tags assigned. Can be combined with 'in' for union filtering. Defaults to false if not specified. Buffer uses `false` when you leave it empty.
			 */
			isEmpty?: boolean;
		};
		/**
		 * When set, it will filter posts by the date they were created.
		 */
		createdAt?: {
			/**
			 * Include results with dates equal to or before the specified date. Use an ISO 8601 date-time with a time zone, for example `2026-12-01T10:00:00Z`. Buffer rejects date-only values and values without a time zone.
			 */
			end?: string;
			/**
			 * Include results with dates equal to or after the specified date. Use an ISO 8601 date-time with a time zone, for example `2026-12-01T10:00:00Z`. Buffer rejects date-only values and values without a time zone.
			 */
			start?: string;
		};
	};
	/**
	 * The Organization id to fetch posts for.
	 */
	organizationId: string;
	/**
	 * The sort to apply to the posts results.
	 *
	 * Items: Sort order of post results. List multiple to create tie-breaking order.
	 */
	sort?: {
		/**
		 * The direction to sort by. Required for each item.
		 */
		direction?: '' | 'asc' | 'desc';
		/**
		 * The field to sort by. Required for each item.
		 */
		field?: '' | 'dueAt' | 'createdAt';
	}[];
	/**
	 * Number of posts to return in this page. Maximum 100.
	 */
	first?: number;
	/**
	 * Cursor to start after. Use `pageInfo.endCursor` from the previous page to get the next one.
	 */
	after?: string;
};

export type ListPostsOutput = {
	/**
	 * The list of posts that match the query.
	 *
	 * Items: Represent a node in the pagination result using the Connect Relay convention.
	 */
	edges?: {
		/**
		 * Opaque cursor to be used in pagination to fetch from current node.
		 */
		cursor?: string;
		/**
		 * Represents the current post in the list.
		 */
		node?: {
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
	}[];
	/**
	 * Information to aid in pagination.
	 */
	pageInfo?: {
		/**
		 * The last cursor in the list. It can be used to fetch the next page.
		 */
		endCursor?: string;
		/**
		 * When set to true, it means there is a next page available.
		 */
		hasNextPage?: boolean;
		/**
		 * When set to true, it means there is a previous page available. Will always return false for now as we only support forward pagination.
		 */
		hasPreviousPage?: boolean;
		/**
		 * The first cursor in the list. It can be used to fetch the previous page.
		 */
		startCursor?: string;
	};
};

/**
 * Search posts
 * Returns a list of posts in an organization filtered by channel, status, tag, or date, one page at a time.
 */
export async function listPosts(
	this: EndpointFunctionThis,
	payload: {
		input: ListPostsInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<ListPostsOutput>> {
	const response = await this.endpointCaller<ListPostsOutput>(
		{
			appName: 'buffer',
			appVersion: 3,
			endpointName: 'listPosts',
		},
		payload,
	);
	return response;
}
