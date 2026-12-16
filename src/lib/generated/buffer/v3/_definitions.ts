// Generated file. Do not edit by hand.
import type { EndpointDefinition } from '../../../shared.ts';

export const definitions: EndpointDefinition[] = [
	{
		appName: 'buffer',
		appVersion: 3,
		endpointName: 'arbitraryCall',
		label: 'Arbitrary call',
		description: 'Performs an arbitrary authorized API call.',
		context:
			'---\nname: arbitraryCall\ndescription: Performs an arbitrary authorized API call.\n---\n\nThis Endpoint is not scoped to a single operation — it sends an arbitrary GraphQL query or mutation to the Buffer API, mirroring the "Make an API call" module.\n\nAll requests go to `https://api.buffer.com`. Put the operation in `query` and its values in `variables` as a JSON object, for example `query` = `query GetChannels($input: ChannelsInput!) { channels(input: $input) { id name service } }` with `variables` = `{"input": {"organizationId": "..."}}`. Authentication is handled automatically via the app\'s connection.\n\nBuffer reports GraphQL errors with HTTP status 200 and an `errors` array; such responses fail the call with Buffer\'s error message.\n\nAPI reference: [Buffer API reference](https://developers.buffer.com/reference.html)\n',
		accounts: { 'buffer-basic': { scope: [] }, 'buffer-oauth': { scope: [] } },
		annotations: {
			readOnlyHint: false,
			destructiveHint: false,
			idempotentHint: false,
			openWorldHint: false,
			arbitraryCallHint: true,
		},
		inputSchema: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					description:
						'GraphQL query or mutation sent to `https://api.buffer.com`. For example, `query { account { id email organizations { id name } } }`.',
				},
				variables: {
					description:
						'Values for the variables declared in **Query**, as a JSON object. For example, `{"input": {"organizationId": "65f1a2b3c4d5e6f7a8b9c0a1"}}`.',
				},
				operationName: {
					type: 'string',
					description:
						'Name of the operation to run when **Query** contains more than one operation.',
				},
			},
			required: ['query'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				body: {
					description:
						'The HTTP response body: the GraphQL `data` object and, for partial failures, an `errors` array.',
				},
				headers: {
					type: 'object',
					description: 'The HTTP response headers.',
					properties: {},
					required: [],
					additionalProperties: true,
				},
				statusCode: { type: 'number', description: 'The HTTP response status code.' },
			},
			required: [],
		},
	},
	{
		appName: 'buffer',
		appVersion: 3,
		endpointName: 'createIdea',
		label: 'Create an idea',
		description: 'Creates a new idea in an organization.',
		context:
			'---\nname: createIdea\ndescription: Creates a new idea in an organization.\n---\n\nCreates an idea (a content draft not yet tied to a channel) in an organization. Get organization IDs with `listOrganizations`.\n\n- `content` holds the idea: `title`, `text`, a target `date`, the `services` it is meant for, `media` and `tags`.\n- `content.media` items are public URLs. Buffer does not support `video` media through the public API.\n- `content.tags` needs the full tag (`id`, `name`, `color`). There is no endpoint that lists tags; query `tagsV2` with `arbitraryCall`.\n- `group.groupId` places the idea in a group; leave it empty for the unassigned group. Groups can be listed by querying `ideaGroups` with `arbitraryCall`.\n\nBuffer returns either an `Idea` (fields at the top level) or an `IdeaResponse` (idea in `idea`); `__typename` tells which. `createdAt` and `updatedAt` are Unix timestamps.\n\nAPI reference: [Buffer API reference](https://developers.buffer.com/reference.html)\n',
		accounts: {
			'buffer-basic': { scope: ['ideas:write', 'ideas:read'] },
			'buffer-oauth': { scope: ['ideas:write', 'ideas:read'] },
		},
		annotations: {
			readOnlyHint: false,
			destructiveHint: false,
			idempotentHint: false,
			openWorldHint: false,
			arbitraryCallHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				content: {
					type: 'object',
					description: 'Content and metadata for the new idea.',
					properties: {
						aiAssisted: {
							type: 'boolean',
							description: 'Whether AI tools were used in creation.',
						},
						date: {
							type: 'string',
							description:
								'Target date for the idea, often used for planning publish schedules. Use an ISO 8601 date-time with a time zone, for example `2026-12-01T10:00:00Z`.',
						},
						media: {
							type: 'array',
							description: 'List of media items to attach.',
							items: {
								type: 'object',
								description: 'A single media.',
								properties: {
									url: {
										type: 'string',
										description:
											'The URL of the media. Required for each item.',
									},
									alt: {
										type: 'string',
										description: 'Alternative text for the media.',
									},
									thumbnailUrl: {
										type: 'string',
										description: 'Thumbnail URL for the media.',
									},
									type: {
										type: 'string',
										description:
											"The type of media (image, gif, video, link, document, unsupported). Note: 'video' is not supported via public API. Required for each item.",
										default: '',
										enum: [
											'',
											'image',
											'gif',
											'video',
											'link',
											'document',
											'unsupported',
										],
									},
									size: {
										type: 'number',
										description: 'The size of the media in bytes.',
									},
									source: {
										type: 'object',
										description: 'Source information for the media.',
										properties: {
											name: {
												type: 'string',
												description:
													'Name of the media source, for example `unsplash`. Required when **Source** is provided.',
											},
											id: {
												type: 'string',
												description: 'ID of the media in the source.',
											},
											trigger: {
												type: 'string',
												description:
													'What added the media from the source.',
											},
											author: {
												type: 'string',
												description: 'For unsplash only.',
											},
											authorUrl: {
												type: 'string',
												description:
													"URL of the author's profile. For Unsplash only.",
											},
										},
										required: [],
									},
								},
								required: [],
							},
						},
						services: {
							type: 'string',
							description:
								'Services associated with the idea for targeting specific platforms.',
							default: '',
							enum: [
								'',
								'bluesky',
								'facebook',
								'googlebusiness',
								'instagram',
								'linkedin',
								'mastodon',
								'pinterest',
								'startPage',
								'substack',
								'threads',
								'tiktok',
								'twitter',
								'whatsapp',
								'youtube',
							],
						},
						tags: {
							type: 'array',
							description: 'Tags to categorize the idea.',
							items: {
								type: 'object',
								description:
									'Input type for tag information used in idea creation.',
								properties: {
									id: {
										type: 'string',
										description: 'ID of the tag. Required for each item.',
									},
									name: {
										type: 'string',
										description: 'Name of the tag. Required for each item.',
									},
									color: {
										type: 'string',
										description:
											'Color of the tag, for example `#2C4BFF`. Required for each item.',
									},
								},
								required: [],
							},
						},
						text: { type: 'string', description: 'Main body text or description.' },
					},
					required: [],
				},
				cta: {
					type: 'string',
					description: 'Call-to-action identifier for analytics tracking.',
				},
				group: {
					type: 'object',
					description: 'Group placement (null for unassigned group)',
					properties: {
						groupId: {
							type: 'string',
							description: 'Target group ID (null for unassigned group)',
						},
						placeAfterId: {
							type: 'string',
							description: 'ID of idea to place after (null for top position)',
						},
					},
					required: [],
				},
				organizationId: {
					type: 'string',
					description: 'Organization ID that will own the idea.',
				},
				templateId: { type: 'string', description: 'Template ID used to create the idea.' },
			},
			required: ['content', 'organizationId'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				__typename: {
					type: 'string',
					description:
						"Which variant Buffer returned: `Idea` (the idea fields are at the top level) or `IdeaResponse` (the idea is in `idea`). Buffer's typed errors fail the call instead of being returned.",
				},
				id: { type: 'string', description: 'Unique identifier for the idea.' },
				content: {
					type: 'object',
					description: 'The actual content and metadata of the idea.',
					properties: {
						aiAssisted: {
							type: 'boolean',
							description:
								'Indicates whether AI tools were used in creating this idea.',
						},
						date: {
							type: 'string',
							description:
								'DateTime set by user associated with the idea - this often reflects a target publish date.',
						},
						media: {
							type: 'array',
							description: 'List of media items attached to the idea.',
							items: {
								type: 'object',
								description: 'Media attached to an idea.',
								properties: {
									id: {
										type: 'string',
										description:
											"Unique identifier for the media in Buffer's upload system.",
									},
									alt: {
										type: 'string',
										description:
											'Alternative text description for accessibility.',
									},
									size: { type: 'number', description: 'File size in bytes.' },
									source: {
										type: 'object',
										description: 'Source platform information for the media.',
										properties: {
											id: {
												type: 'string',
												description:
													'Unique identifier from the source platform.',
											},
											author: {
												type: 'string',
												description: 'Name of the content creator/author.',
											},
											authorUrl: {
												type: 'string',
												description:
													"URL to the author's profile on the source platform.",
											},
											name: {
												type: 'string',
												description:
													"Name of the media source platform (e.g., 'Unsplash', 'Giphy')",
											},
										},
										required: [],
									},
									thumbnailUrl: {
										type: 'string',
										description:
											'URL to a smaller version of the media for preview purposes.',
									},
									type: {
										type: 'string',
										description:
											'Type of media (e.g., image, video, gif) One of: `image`, `gif`, `video`, `link`, `document`, `unsupported`.',
									},
									url: {
										type: 'string',
										description: 'Direct URL to access the media file.',
									},
								},
								required: [],
							},
						},
						services: {
							type: 'array',
							description:
								'Services tagged by the user - this is typically used to annotate ideas with their target services.',
							items: {
								type: 'string',
								description:
									'A single service. One of: `bluesky`, `facebook`, `googlebusiness`, `instagram`, `linkedin`, `mastodon`, `pinterest`, `startPage`, `substack`, `threads`, `tiktok`, `twitter`, `whatsapp`, `youtube`.',
							},
						},
						tags: {
							type: 'array',
							description: 'Tags used to categorize and organize the idea.',
							items: {
								type: 'object',
								description: 'Tag snapshot associated with content.',
								properties: {
									id: { type: 'string', description: 'ID of the tag.' },
									color: {
										type: 'string',
										description: 'Hex color for tag e.g #F523F1.',
									},
									colorName: {
										type: 'string',
										description:
											'Stable Buffer palette identifier derived from `color`. Clients should map this value to platform- and theme-specific presentation, falling back to `color` when this field is null or unsupported. Returns null for custom or unrecognized colors. One of: `blue`, `blueLight`, `gray`, `grayLight`, `green`, `greenLight`, `orange`, `orangeLight`, `pink`, `pinkLight`, `purple`, `purpleLight`, `red`, `redLight`, `teal`, `tealLight`, `yellow`, `yellowLight`.',
									},
									name: { type: 'string', description: 'Name of the tag.' },
								},
								required: [],
							},
						},
						text: {
							type: 'string',
							description: 'Main body text or description of the idea.',
						},
					},
					required: [],
				},
				groupId: {
					type: 'string',
					description: 'ID of the group this idea belongs to (if any)',
				},
				organizationId: {
					type: 'string',
					description: 'ID of the organization that owns this idea.',
				},
				position: {
					type: 'number',
					description: 'Numerical position for ordering within a group.',
				},
				createdAt: {
					type: 'number',
					description: 'Unix timestamp of when the idea was created.',
				},
				updatedAt: {
					type: 'number',
					description: 'Unix timestamp of when the idea was last modified.',
				},
				idea: {
					type: 'object',
					description: 'The created idea, when **Type name** is `IdeaResponse`.',
					properties: {
						id: { type: 'string', description: 'Unique identifier for the idea.' },
						content: {
							type: 'object',
							description: 'The actual content and metadata of the idea.',
							properties: {
								aiAssisted: {
									type: 'boolean',
									description:
										'Indicates whether AI tools were used in creating this idea.',
								},
								date: {
									type: 'string',
									description:
										'DateTime set by user associated with the idea - this often reflects a target publish date.',
								},
								media: {
									type: 'array',
									description: 'List of media items attached to the idea.',
									items: {
										type: 'object',
										description: 'Media attached to an idea.',
										properties: {
											id: {
												type: 'string',
												description:
													"Unique identifier for the media in Buffer's upload system.",
											},
											alt: {
												type: 'string',
												description:
													'Alternative text description for accessibility.',
											},
											size: {
												type: 'number',
												description: 'File size in bytes.',
											},
											source: {
												type: 'object',
												description:
													'Source platform information for the media.',
												properties: {
													id: {
														type: 'string',
														description:
															'Unique identifier from the source platform.',
													},
													author: {
														type: 'string',
														description:
															'Name of the content creator/author.',
													},
													authorUrl: {
														type: 'string',
														description:
															"URL to the author's profile on the source platform.",
													},
													name: {
														type: 'string',
														description:
															"Name of the media source platform (e.g., 'Unsplash', 'Giphy')",
													},
												},
												required: [],
											},
											thumbnailUrl: {
												type: 'string',
												description:
													'URL to a smaller version of the media for preview purposes.',
											},
											type: {
												type: 'string',
												description:
													'Type of media (e.g., image, video, gif) One of: `image`, `gif`, `video`, `link`, `document`, `unsupported`.',
											},
											url: {
												type: 'string',
												description: 'Direct URL to access the media file.',
											},
										},
										required: [],
									},
								},
								services: {
									type: 'array',
									description:
										'Services tagged by the user - this is typically used to annotate ideas with their target services.',
									items: {
										type: 'string',
										description:
											'A single service. One of: `bluesky`, `facebook`, `googlebusiness`, `instagram`, `linkedin`, `mastodon`, `pinterest`, `startPage`, `substack`, `threads`, `tiktok`, `twitter`, `whatsapp`, `youtube`.',
									},
								},
								tags: {
									type: 'array',
									description: 'Tags used to categorize and organize the idea.',
									items: {
										type: 'object',
										description: 'Tag snapshot associated with content.',
										properties: {
											id: { type: 'string', description: 'ID of the tag.' },
											color: {
												type: 'string',
												description: 'Hex color for tag e.g #F523F1.',
											},
											colorName: {
												type: 'string',
												description:
													'Stable Buffer palette identifier derived from `color`. Clients should map this value to platform- and theme-specific presentation, falling back to `color` when this field is null or unsupported. Returns null for custom or unrecognized colors. One of: `blue`, `blueLight`, `gray`, `grayLight`, `green`, `greenLight`, `orange`, `orangeLight`, `pink`, `pinkLight`, `purple`, `purpleLight`, `red`, `redLight`, `teal`, `tealLight`, `yellow`, `yellowLight`.',
											},
											name: {
												type: 'string',
												description: 'Name of the tag.',
											},
										},
										required: [],
									},
								},
								text: {
									type: 'string',
									description: 'Main body text or description of the idea.',
								},
							},
							required: [],
						},
						groupId: {
							type: 'string',
							description: 'ID of the group this idea belongs to (if any)',
						},
						organizationId: {
							type: 'string',
							description: 'ID of the organization that owns this idea.',
						},
						position: {
							type: 'number',
							description: 'Numerical position for ordering within a group.',
						},
						createdAt: {
							type: 'number',
							description: 'Unix timestamp of when the idea was created.',
						},
						updatedAt: {
							type: 'number',
							description: 'Unix timestamp of when the idea was last modified.',
						},
					},
					required: [],
				},
				refreshIdeas: {
					type: 'boolean',
					description:
						'Whether the idea list should be reloaded. Present when **Type name** is `IdeaResponse`.',
				},
			},
			required: [],
		},
	},
	{
		appName: 'buffer',
		appVersion: 3,
		endpointName: 'createPost',
		label: 'Create a post',
		description:
			'Creates a new post on a channel and adds it to the queue, schedules it, publishes it, or saves it as a draft.',
		context:
			"---\nname: createPost\ndescription: Creates a new post on a channel and adds it to the queue, schedules it, publishes it, or saves it as a draft.\n---\n\nCreates a post on one Buffer channel. Get organization IDs with `listOrganizations` and channel IDs with `listChannels`.\n\n## Scheduling\n\n- `mode` decides when the post goes out: `addToQueue` (next free queue slot), `shareNext` (top of the queue), `shareNow` (publish immediately) or `customScheduled` (at `dueAt`, which is then required).\n- `schedulingType` `automatic` lets Buffer publish the post; `notification` sends a reminder so a person publishes it by hand.\n- `saveToDraft` = `true` saves a draft instead of scheduling; posting limits are not checked for drafts. `needsApproval` = `true` submits the post for approval, which also makes it a draft.\n- Check the remaining capacity first with `getDailyPostingLimits` when scheduling many posts.\n\n## Media and network options\n\n- Media are passed as public URLs in `assets`; each item sets exactly one of `image`, `video` or `document`. Files can't be uploaded through this endpoint.\n- `metadata` holds options per network. Fill in only the key that matches the channel's `service` (from `getChannel` or `listChannels`). `facebook.type`, `instagram.type` + `instagram.shouldShareToFeed`, and `google.type` are required when you send that key.\n- `metadata.{service}.linkAttachment` and a non-empty `assets` list are mutually exclusive.\n- Threads (`metadata.{bluesky|mastodon|threads|twitter}.thread`) list every post of the thread, including the first; the first item's text must match `text`.\n- Pinterest `boardServiceId` is the `serviceId` of a board in the channel's `metadata.boards` (from `getChannel`).\n- `tagIds` takes tag IDs. There is no endpoint that lists tags; read them from existing posts' `tags` or query `tagsV2` with `arbitraryCall`.\n\nThe post is created with `source` = `make`. Buffer's typed errors (for example `LimitReachedError` or `InvalidInputError`) fail the call with their message.\n\nAPI reference: [Buffer API reference](https://developers.buffer.com/reference.html)\n",
		accounts: {
			'buffer-basic': { scope: ['posts:write', 'posts:read'] },
			'buffer-oauth': { scope: ['posts:write', 'posts:read'] },
		},
		annotations: {
			readOnlyHint: false,
			destructiveHint: false,
			idempotentHint: false,
			openWorldHint: false,
			arbitraryCallHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				aiAssisted: {
					type: 'boolean',
					description: 'If this post was created with the help of AI.',
				},
				assets: {
					type: 'array',
					description:
						"Ordered list of assets on this post. Instagram and TikTok posts need at least one image or video, Pinterest posts an image, YouTube posts a video, and Facebook Stories an image or video. Media must be public, direct HTTPS links that stay available. Can't be combined with a link attachment.",
					items: {
						type: 'object',
						description:
							"A single entity's asset. Exactly one variant must be provided.",
						properties: {
							document: {
								type: 'object',
								description: 'Document asset.',
								properties: {
									thumbnailUrl: {
										type: 'string',
										description:
											'Document thumbnail URL. Required when **Document** is provided.',
									},
									url: {
										type: 'string',
										description:
											'Document URL. Required when **Document** is provided.',
									},
								},
								required: [],
							},
							image: {
								type: 'object',
								description: 'Image asset.',
								properties: {
									metadata: {
										type: 'object',
										description: 'Image specific metadata.',
										properties: {
											altText: {
												type: 'string',
												description:
													'Alternative text for accessibility. Required when **Metadata** is provided.',
											},
											animatedThumbnail: {
												type: 'string',
												description: 'Animated thumbnail URL.',
											},
											userTags: {
												type: 'array',
												description:
													"Accounts to tag at specific points on the image. Each tag's x/y position uses normalized 0.0-1.0 coordinates - see UserTagInput.",
												items: {
													type: 'object',
													description: 'User tag in the image.',
													properties: {
														handle: {
															type: 'string',
															description:
																'The handle (username) of the account to tag, without the leading @. Required for each item.',
														},
														x: {
															type: 'number',
															description:
																'Horizontal position of the tag as a normalized decimal float between 0.0 and 1.0 - the fraction of the image width from the left edge (0.5 is the horizontal center). Pass a number, not a string, and do not use pixel coordinates; to convert, divide the pixel X by the image width. Required for each item.',
														},
														y: {
															type: 'number',
															description:
																'Vertical position of the tag as a normalized decimal float between 0.0 and 1.0 - the fraction of the image height from the top edge (0.5 is the vertical center). Pass a number, not a string, and do not use pixel coordinates; to convert, divide the pixel Y by the image height. Required for each item.',
														},
													},
													required: [],
												},
											},
										},
										required: [],
									},
									thumbnailUrl: {
										type: 'string',
										description: 'URL to the static thumbnail of the asset.',
									},
									url: {
										type: 'string',
										description:
											'URL to the file source. Required when **Image** is provided.',
									},
								},
								required: [],
							},
							video: {
								type: 'object',
								description: 'Video asset.',
								properties: {
									metadata: {
										type: 'object',
										description: 'Video specific metadata.',
										properties: {
											thumbnailOffset: {
												type: 'number',
												description:
													'Offset of the thumbnail chosen for the video, in ms.',
											},
										},
										required: [],
									},
									thumbnailUrl: {
										type: 'string',
										description:
											'Do not use: social networks do not accept custom video thumbnail images, and the API rejects video assets that set this field. To choose the video thumbnail, set `metadata.thumbnailOffset` to select a frame from the video (supported for Instagram, TikTok, and Pinterest only).',
									},
									url: {
										type: 'string',
										description:
											'URL to the file source. Required when **Video** is provided.',
									},
								},
								required: [],
							},
						},
						required: [],
					},
				},
				channelId: {
					type: 'string',
					description: "Channel's Id for which we want to create the post.",
				},
				draftId: {
					type: 'string',
					description: 'Is set when the Post is generated from a Draft.',
				},
				dueAt: {
					type: 'string',
					description:
						'Date when the post is scheduled to be published. Required when **Mode** is `customScheduled`. Use an ISO 8601 date-time with a time zone, for example `2026-12-01T10:00:00Z`. Buffer rejects date-only values and values without a time zone.',
				},
				ideaId: {
					type: 'string',
					description: 'Is set when the Post is generated from an Idea.',
				},
				metadata: {
					type: 'object',
					description:
						'Metadata of the post which differs based on the social network/service.',
					properties: {
						bluesky: {
							type: 'object',
							description: 'Metadata for Bluesky post.',
							properties: {
								linkAttachment: {
									type: 'object',
									description:
										'Link attachment. Mutually exclusive with a non-empty `assets` array — input providing both is rejected.',
									properties: {
										description: {
											type: 'string',
											description: 'Description shown on the link card.',
										},
										thumbnail: {
											type: 'object',
											description: 'Thumbnail shown on the link card.',
											properties: {
												url: {
													type: 'string',
													description:
														'URL of the thumbnail image. Required when **Thumbnail** is provided.',
												},
											},
											required: [],
										},
										url: {
											type: 'string',
											description:
												'URL that the link asset has been built from. Required when **Link attachment** is provided.',
										},
									},
									required: [],
								},
								thread: {
									type: 'array',
									description:
										'The ordered list of posts that make up the thread (not paginated). This array is the source of truth for what gets published: every post in the thread, including the root post, must be provided here. Posts are published in order, each replying to the previous one. The first item is the root post and should match the top-level `text` on the post input.',
									items: {
										type: 'object',
										description:
											'A post authored by the user which is posted to a thread. This is commonly used for long-format twitter and meta threads posts to allow authored content to span multiple threads. Threads are represented as a list of replies, each replying to the previous one. The first item in the list is the root post of the thread and should match the top-level `text` on the post input; the remaining items are replies.',
										properties: {
											assets: {
												type: 'array',
												description:
													'Ordered list of assets on this threaded post.',
												items: {
													type: 'object',
													description:
														"A single entity's asset. Exactly one variant must be provided.",
													properties: {
														document: {
															type: 'object',
															description: 'Document asset.',
															properties: {
																thumbnailUrl: {
																	type: 'string',
																	description:
																		'Document thumbnail URL. Required when **Document** is provided.',
																},
																url: {
																	type: 'string',
																	description:
																		'Document URL. Required when **Document** is provided.',
																},
															},
															required: [],
														},
														image: {
															type: 'object',
															description: 'Image asset.',
															properties: {
																metadata: {
																	type: 'object',
																	description:
																		'Image specific metadata.',
																	properties: {
																		altText: {
																			type: 'string',
																			description:
																				'Alternative text for accessibility. Required when **Metadata** is provided.',
																		},
																		animatedThumbnail: {
																			type: 'string',
																			description:
																				'Animated thumbnail URL.',
																		},
																		userTags: {
																			type: 'array',
																			description:
																				"Accounts to tag at specific points on the image. Each tag's x/y position uses normalized 0.0-1.0 coordinates - see UserTagInput.",
																			items: {
																				type: 'object',
																				description:
																					'User tag in the image.',
																				properties: {
																					handle: {
																						type: 'string',
																						description:
																							'The handle (username) of the account to tag, without the leading @. Required for each item.',
																					},
																					x: {
																						type: 'number',
																						description:
																							'Horizontal position of the tag as a normalized decimal float between 0.0 and 1.0 - the fraction of the image width from the left edge (0.5 is the horizontal center). Pass a number, not a string, and do not use pixel coordinates; to convert, divide the pixel X by the image width. Required for each item.',
																					},
																					y: {
																						type: 'number',
																						description:
																							'Vertical position of the tag as a normalized decimal float between 0.0 and 1.0 - the fraction of the image height from the top edge (0.5 is the vertical center). Pass a number, not a string, and do not use pixel coordinates; to convert, divide the pixel Y by the image height. Required for each item.',
																					},
																				},
																				required: [],
																			},
																		},
																	},
																	required: [],
																},
																thumbnailUrl: {
																	type: 'string',
																	description:
																		'URL to the static thumbnail of the asset.',
																},
																url: {
																	type: 'string',
																	description:
																		'URL to the file source. Required when **Image** is provided.',
																},
															},
															required: [],
														},
														video: {
															type: 'object',
															description: 'Video asset.',
															properties: {
																metadata: {
																	type: 'object',
																	description:
																		'Video specific metadata.',
																	properties: {
																		thumbnailOffset: {
																			type: 'number',
																			description:
																				'Offset of the thumbnail chosen for the video, in ms.',
																		},
																	},
																	required: [],
																},
																thumbnailUrl: {
																	type: 'string',
																	description:
																		'Do not use: social networks do not accept custom video thumbnail images, and the API rejects video assets that set this field. To choose the video thumbnail, set `metadata.thumbnailOffset` to select a frame from the video (supported for Instagram, TikTok, and Pinterest only).',
																},
																url: {
																	type: 'string',
																	description:
																		'URL to the file source. Required when **Video** is provided.',
																},
															},
															required: [],
														},
													},
													required: [],
												},
											},
											metadata: {
												type: 'object',
												description:
													'Service-specific fields for this threaded post.',
												properties: {
													bluesky: {
														type: 'object',
														description:
															'Bluesky fields for this thread item.',
														properties: {
															linkAttachment: {
																type: 'object',
																description:
																	'Link attachment. Mutually exclusive with a non-empty `assets` array — input providing both is rejected.',
																properties: {
																	description: {
																		type: 'string',
																		description:
																			'Description shown on the link card.',
																	},
																	thumbnail: {
																		type: 'object',
																		description:
																			'Thumbnail shown on the link card.',
																		properties: {
																			url: {
																				type: 'string',
																				description:
																					'URL of the thumbnail image. Required when **Thumbnail** is provided.',
																			},
																		},
																		required: [],
																	},
																	url: {
																		type: 'string',
																		description:
																			'URL that the link asset has been built from. Required when **Link attachment** is provided.',
																	},
																},
																required: [],
															},
														},
														required: [],
													},
													threads: {
														type: 'object',
														description:
															'Threads fields for this thread item.',
														properties: {
															linkAttachment: {
																type: 'object',
																description:
																	'Link attachment. Mutually exclusive with a non-empty `assets` array — input providing both is rejected.',
																properties: {
																	description: {
																		type: 'string',
																		description:
																			'Description shown on the link card.',
																	},
																	thumbnail: {
																		type: 'object',
																		description:
																			'Thumbnail shown on the link card.',
																		properties: {
																			url: {
																				type: 'string',
																				description:
																					'URL of the thumbnail image. Required when **Thumbnail** is provided.',
																			},
																		},
																		required: [],
																	},
																	url: {
																		type: 'string',
																		description:
																			'URL that the link asset has been built from. Required when **Link attachment** is provided.',
																	},
																},
																required: [],
															},
														},
														required: [],
													},
												},
												required: [],
											},
											text: {
												type: 'string',
												description:
													'The text body content of the threaded post.',
											},
										},
										required: [],
									},
								},
							},
							required: [],
						},
						facebook: {
							type: 'object',
							description: 'Metadata for Facebook post.',
							properties: {
								annotations: {
									type: 'array',
									description: 'Annotations representing entities in the text.',
									items: {
										type: 'object',
										description:
											'Annotation representing all the entities in the text.',
										properties: {
											content: {
												type: 'string',
												description:
													"The content of the annotation, e.g. '107509875938399'. Required for each item.",
											},
											indices: {
												type: 'array',
												description:
													'The indices of the annotation in the text, e.g. [6, 9] (from 6 to 9 characters in the text) Required for each item.',
												items: {
													type: 'number',
													description: 'A single indice.',
												},
											},
											text: {
												type: 'string',
												description:
													"The text representation of the annotation, eg 'Buffer'. Required for each item.",
											},
											url: {
												type: 'string',
												description:
													'The URL the annotation points to, e.g. https://www.facebook.com/107509875938399. Required for each item.',
											},
										},
										required: [],
									},
								},
								firstComment: {
									type: 'string',
									description:
										"Comment added to the post after it's published. Requires a paid Buffer plan.",
								},
								linkAttachment: {
									type: 'object',
									description:
										'Link attachment. Mutually exclusive with a non-empty `assets` array — input providing both is rejected.',
									properties: {
										description: {
											type: 'string',
											description: 'Description shown on the link card.',
										},
										thumbnail: {
											type: 'object',
											description: 'Thumbnail shown on the link card.',
											properties: {
												url: {
													type: 'string',
													description:
														'URL of the thumbnail image. Required when **Thumbnail** is provided.',
												},
											},
											required: [],
										},
										url: {
											type: 'string',
											description:
												'URL that the link asset has been built from. Required when **Link attachment** is provided.',
										},
									},
									required: [],
								},
								type: {
									type: 'string',
									description:
										'The type of the Facebook post: `post`, `reel` or `story`. Stories need at least one image or video in `assets`. Required when **Facebook** is provided.',
									default: '',
									enum: ['', 'post', 'reel', 'story'],
								},
							},
							required: [],
						},
						google: {
							type: 'object',
							description:
								'Metadata for Google Business Profile post. Deprecated by Buffer: it will be replaced by metadata for specific post types (update, offer and event).',
							properties: {
								detailsEvent: {
									type: 'object',
									description: 'Details of the Event metadata.',
									properties: {
										button: {
											type: 'string',
											description:
												'Action button. Optional: a post with no button, or `none`, publishes without a call-to-action. On edit, omitting it preserves the existing value.',
											default: '',
											enum: [
												'',
												'book',
												'call',
												'learn_more',
												'none',
												'order',
												'shop',
												'signup',
											],
										},
										endDate: {
											type: 'string',
											description:
												'End date of the event. Required on create; optional on edit (omitted preserves existing value). Use an ISO 8601 date-time with a time zone, for example `2026-12-01T10:00:00Z`.',
										},
										isFullDayEvent: {
											type: 'boolean',
											description:
												'Indicate whether the event has a start or end time. Required when **Details event** is provided.',
										},
										link: {
											type: 'string',
											description: 'Link to the action.',
										},
										startDate: {
											type: 'string',
											description:
												'Start date of the event. Required on create; optional on edit (omitted preserves existing value). Use an ISO 8601 date-time with a time zone, for example `2026-12-01T10:00:00Z`.',
										},
									},
									required: [],
								},
								detailsOffer: {
									type: 'object',
									description: 'Details of the Offer metadata.',
									properties: {
										code: {
											type: 'string',
											description: 'Coupon code for the offer.',
										},
										endDate: {
											type: 'string',
											description:
												'End date of the offer. Required on create; optional on edit (omitted preserves existing value). Use an ISO 8601 date-time with a time zone, for example `2026-12-01T10:00:00Z`.',
										},
										link: { type: 'string', description: 'Link to the offer.' },
										startDate: {
											type: 'string',
											description:
												'Start date of the offer. Required on create; optional on edit (omitted preserves existing value). Use an ISO 8601 date-time with a time zone, for example `2026-12-01T10:00:00Z`.',
										},
										terms: {
											type: 'string',
											description: 'Terms and Conditions.',
										},
									},
									required: [],
								},
								detailsWhatsNew: {
									type: 'object',
									description: 'Details of the Whats new metadata.',
									properties: {
										button: {
											type: 'string',
											description:
												'Action button. Optional: a post with no button, or `none`, publishes without a call-to-action. On edit, omitting it preserves the existing value.',
											default: '',
											enum: [
												'',
												'book',
												'call',
												'learn_more',
												'none',
												'order',
												'shop',
												'signup',
											],
										},
										link: {
											type: 'string',
											description: 'Link to the action.',
										},
									},
									required: [],
								},
								type: {
									type: 'string',
									description:
										'The channel-specific type of the post, eg, post, offer, event for Google Business Profile. Required when **Google** is provided.',
									default: '',
									enum: ['', 'event', 'offer', 'whats_new'],
								},
							},
							required: [],
						},
						instagram: {
							type: 'object',
							description:
								'Metadata for Instagram post. Needs at least one image or video in `assets`. Personal profiles need `schedulingType` set to `notification`.',
							properties: {
								firstComment: {
									type: 'string',
									description:
										"Comment added to the post after it's published. Requires a paid Buffer plan.",
								},
								geolocation: {
									type: 'object',
									description: 'Geolocation of the post.',
									properties: {
										id: {
											type: 'string',
											description: 'The id of this location.',
										},
										text: {
											type: 'string',
											description: 'The name of this location.',
										},
									},
									required: [],
								},
								isAiGenerated: {
									type: 'boolean',
									description: 'Whether the post discloses AI-generated content.',
								},
								link: {
									type: 'string',
									description: 'Shop Grid link for the post.',
								},
								shouldShareToFeed: {
									type: 'boolean',
									description:
										'Indicates whether post should be shared to feed. Required when **Instagram** is provided.',
								},
								stickerFields: {
									type: 'object',
									description: 'Sticker fields for reminder-based publishing.',
									properties: {
										music: {
											type: 'string',
											description: "Placeholder text for the post's music.",
										},
										other: {
											type: 'string',
											description:
												'Additional field for any other post content.',
										},
										products: {
											type: 'string',
											description:
												"Placeholder text for the post's linked products.",
										},
										text: {
											type: 'string',
											description: 'Text for the Story or Reel.',
										},
										topics: {
											type: 'string',
											description:
												"Placeholder text for the post's topics (Reels only)",
										},
									},
									required: [],
								},
								type: {
									type: 'string',
									description:
										'The type of the Instagram post: `post`, `reel` or `story`. Other values, such as `carousel`, are rejected. Required when **Instagram** is provided.',
									default: '',
									enum: ['', 'post', 'reel', 'story'],
								},
							},
							required: [],
						},
						linkedin: {
							type: 'object',
							description: 'Metadata for LinkedIn post.',
							properties: {
								annotations: {
									type: 'array',
									description: 'Annotations representing entities in the text.',
									items: {
										type: 'object',
										description:
											'Annotation representing all the entities in the text.',
										properties: {
											id: {
												type: 'string',
												description:
													'The id of the annotation, e.g. 1521226. Required for each item.',
											},
											entity: {
												type: 'string',
												description:
													'The entity of the annotation, e.g. urn:li:organization:1521226. Required for each item.',
											},
											length: {
												type: 'number',
												description:
													'The length of the annotation, e.g. 6. Required for each item.',
											},
											link: {
												type: 'string',
												description:
													'The link of the annotation, e.g. https://www.linkedin.com/company/bufferapp. Required for each item.',
											},
											localizedName: {
												type: 'string',
												description:
													'The localized name of the annotation, e.g. Buffer. Required for each item.',
											},
											start: {
												type: 'number',
												description:
													'The start of the annotation, e.g. 5. Required for each item.',
											},
											vanityName: {
												type: 'string',
												description:
													'The vanity name of the annotation, e.g. bufferapp. Required for each item.',
											},
										},
										required: [],
									},
								},
								firstComment: {
									type: 'string',
									description:
										"Comment added to the post after it's published. Requires a paid Buffer plan.",
								},
								linkAttachment: {
									type: 'object',
									description:
										'Link attachment. Mutually exclusive with a non-empty `assets` array — input providing both is rejected.',
									properties: {
										description: {
											type: 'string',
											description: 'Description shown on the link card.',
										},
										thumbnail: {
											type: 'object',
											description: 'Thumbnail shown on the link card.',
											properties: {
												url: {
													type: 'string',
													description:
														'URL of the thumbnail image. Required when **Thumbnail** is provided.',
												},
											},
											required: [],
										},
										url: {
											type: 'string',
											description:
												'URL that the link asset has been built from. Required when **Link attachment** is provided.',
										},
									},
									required: [],
								},
							},
							required: [],
						},
						mastodon: {
							type: 'object',
							description: 'Metadata for Mastodon post.',
							properties: {
								spoilerText: {
									type: 'string',
									description: 'Spoiler text hiding the root text of this post.',
								},
								thread: {
									type: 'array',
									description:
										'The ordered list of posts that make up the thread (not paginated). This array is the source of truth for what gets published: every post in the thread, including the root post, must be provided here. Posts are published in order, each replying to the previous one. The first item is the root post and should match the top-level `text` on the post input.',
									items: {
										type: 'object',
										description:
											'A post authored by the user which is posted to a thread. This is commonly used for long-format twitter and meta threads posts to allow authored content to span multiple threads. Threads are represented as a list of replies, each replying to the previous one. The first item in the list is the root post of the thread and should match the top-level `text` on the post input; the remaining items are replies.',
										properties: {
											assets: {
												type: 'array',
												description:
													'Ordered list of assets on this threaded post.',
												items: {
													type: 'object',
													description:
														"A single entity's asset. Exactly one variant must be provided.",
													properties: {
														document: {
															type: 'object',
															description: 'Document asset.',
															properties: {
																thumbnailUrl: {
																	type: 'string',
																	description:
																		'Document thumbnail URL. Required when **Document** is provided.',
																},
																url: {
																	type: 'string',
																	description:
																		'Document URL. Required when **Document** is provided.',
																},
															},
															required: [],
														},
														image: {
															type: 'object',
															description: 'Image asset.',
															properties: {
																metadata: {
																	type: 'object',
																	description:
																		'Image specific metadata.',
																	properties: {
																		altText: {
																			type: 'string',
																			description:
																				'Alternative text for accessibility. Required when **Metadata** is provided.',
																		},
																		animatedThumbnail: {
																			type: 'string',
																			description:
																				'Animated thumbnail URL.',
																		},
																		userTags: {
																			type: 'array',
																			description:
																				"Accounts to tag at specific points on the image. Each tag's x/y position uses normalized 0.0-1.0 coordinates - see UserTagInput.",
																			items: {
																				type: 'object',
																				description:
																					'User tag in the image.',
																				properties: {
																					handle: {
																						type: 'string',
																						description:
																							'The handle (username) of the account to tag, without the leading @. Required for each item.',
																					},
																					x: {
																						type: 'number',
																						description:
																							'Horizontal position of the tag as a normalized decimal float between 0.0 and 1.0 - the fraction of the image width from the left edge (0.5 is the horizontal center). Pass a number, not a string, and do not use pixel coordinates; to convert, divide the pixel X by the image width. Required for each item.',
																					},
																					y: {
																						type: 'number',
																						description:
																							'Vertical position of the tag as a normalized decimal float between 0.0 and 1.0 - the fraction of the image height from the top edge (0.5 is the vertical center). Pass a number, not a string, and do not use pixel coordinates; to convert, divide the pixel Y by the image height. Required for each item.',
																					},
																				},
																				required: [],
																			},
																		},
																	},
																	required: [],
																},
																thumbnailUrl: {
																	type: 'string',
																	description:
																		'URL to the static thumbnail of the asset.',
																},
																url: {
																	type: 'string',
																	description:
																		'URL to the file source. Required when **Image** is provided.',
																},
															},
															required: [],
														},
														video: {
															type: 'object',
															description: 'Video asset.',
															properties: {
																metadata: {
																	type: 'object',
																	description:
																		'Video specific metadata.',
																	properties: {
																		thumbnailOffset: {
																			type: 'number',
																			description:
																				'Offset of the thumbnail chosen for the video, in ms.',
																		},
																	},
																	required: [],
																},
																thumbnailUrl: {
																	type: 'string',
																	description:
																		'Do not use: social networks do not accept custom video thumbnail images, and the API rejects video assets that set this field. To choose the video thumbnail, set `metadata.thumbnailOffset` to select a frame from the video (supported for Instagram, TikTok, and Pinterest only).',
																},
																url: {
																	type: 'string',
																	description:
																		'URL to the file source. Required when **Video** is provided.',
																},
															},
															required: [],
														},
													},
													required: [],
												},
											},
											metadata: {
												type: 'object',
												description:
													'Service-specific fields for this threaded post.',
												properties: {
													bluesky: {
														type: 'object',
														description:
															'Bluesky fields for this thread item.',
														properties: {
															linkAttachment: {
																type: 'object',
																description:
																	'Link attachment. Mutually exclusive with a non-empty `assets` array — input providing both is rejected.',
																properties: {
																	description: {
																		type: 'string',
																		description:
																			'Description shown on the link card.',
																	},
																	thumbnail: {
																		type: 'object',
																		description:
																			'Thumbnail shown on the link card.',
																		properties: {
																			url: {
																				type: 'string',
																				description:
																					'URL of the thumbnail image. Required when **Thumbnail** is provided.',
																			},
																		},
																		required: [],
																	},
																	url: {
																		type: 'string',
																		description:
																			'URL that the link asset has been built from. Required when **Link attachment** is provided.',
																	},
																},
																required: [],
															},
														},
														required: [],
													},
													threads: {
														type: 'object',
														description:
															'Threads fields for this thread item.',
														properties: {
															linkAttachment: {
																type: 'object',
																description:
																	'Link attachment. Mutually exclusive with a non-empty `assets` array — input providing both is rejected.',
																properties: {
																	description: {
																		type: 'string',
																		description:
																			'Description shown on the link card.',
																	},
																	thumbnail: {
																		type: 'object',
																		description:
																			'Thumbnail shown on the link card.',
																		properties: {
																			url: {
																				type: 'string',
																				description:
																					'URL of the thumbnail image. Required when **Thumbnail** is provided.',
																			},
																		},
																		required: [],
																	},
																	url: {
																		type: 'string',
																		description:
																			'URL that the link asset has been built from. Required when **Link attachment** is provided.',
																	},
																},
																required: [],
															},
														},
														required: [],
													},
												},
												required: [],
											},
											text: {
												type: 'string',
												description:
													'The text body content of the threaded post.',
											},
										},
										required: [],
									},
								},
							},
							required: [],
						},
						pinterest: {
							type: 'object',
							description: 'Metadata for Pinterest post. Needs an image in `assets`.',
							properties: {
								boardServiceId: {
									type: 'string',
									description:
										'The board ID of the Pin, can be obtained when fetching the channel details with the following query:\n```\nquery GetChannelWithSubprofiles {\nchannel(input: { id: "[CHANNEL_ID_HERE]" }) {\nmetadata {\n  ... on PinterestMetadata {\n    boards {\n      serviceId\n    }\n  }\n}\n}\n}\n```\nRequired on create; optional on edit (omitted preserves existing board).',
								},
								url: { type: 'string', description: 'The Pin destination link.' },
							},
							required: [],
						},
						substack: {
							type: 'object',
							description: 'Metadata for Substack post.',
							properties: {
								linkAttachment: {
									type: 'object',
									description:
										'Link attachment. Mutually exclusive with a non-empty `assets` array — input providing both is rejected.',
									properties: {
										description: {
											type: 'string',
											description: 'Description shown on the link card.',
										},
										thumbnail: {
											type: 'object',
											description: 'Thumbnail shown on the link card.',
											properties: {
												url: {
													type: 'string',
													description:
														'URL of the thumbnail image. Required when **Thumbnail** is provided.',
												},
											},
											required: [],
										},
										url: {
											type: 'string',
											description:
												'URL that the link asset has been built from. Required when **Link attachment** is provided.',
										},
									},
									required: [],
								},
							},
							required: [],
						},
						threads: {
							type: 'object',
							description: 'Metadata for Threads post.',
							properties: {
								linkAttachment: {
									type: 'object',
									description:
										'Link attachment. Mutually exclusive with a non-empty `assets` array — input providing both is rejected.',
									properties: {
										description: {
											type: 'string',
											description: 'Description shown on the link card.',
										},
										thumbnail: {
											type: 'object',
											description: 'Thumbnail shown on the link card.',
											properties: {
												url: {
													type: 'string',
													description:
														'URL of the thumbnail image. Required when **Thumbnail** is provided.',
												},
											},
											required: [],
										},
										url: {
											type: 'string',
											description:
												'URL that the link asset has been built from. Required when **Link attachment** is provided.',
										},
									},
									required: [],
								},
								locationId: {
									type: 'string',
									description: 'LocationId associated with the post.',
								},
								locationName: {
									type: 'string',
									description: 'Location name associated with the post.',
								},
								thread: {
									type: 'array',
									description:
										'The ordered list of posts that make up the thread (not paginated). This array is the source of truth for what gets published: every post in the thread, including the root post, must be provided here. Posts are published in order, each replying to the previous one. The first item is the root post and should match the top-level `text` on the post input.',
									items: {
										type: 'object',
										description:
											'A post authored by the user which is posted to a thread. This is commonly used for long-format twitter and meta threads posts to allow authored content to span multiple threads. Threads are represented as a list of replies, each replying to the previous one. The first item in the list is the root post of the thread and should match the top-level `text` on the post input; the remaining items are replies.',
										properties: {
											assets: {
												type: 'array',
												description:
													'Ordered list of assets on this threaded post.',
												items: {
													type: 'object',
													description:
														"A single entity's asset. Exactly one variant must be provided.",
													properties: {
														document: {
															type: 'object',
															description: 'Document asset.',
															properties: {
																thumbnailUrl: {
																	type: 'string',
																	description:
																		'Document thumbnail URL. Required when **Document** is provided.',
																},
																url: {
																	type: 'string',
																	description:
																		'Document URL. Required when **Document** is provided.',
																},
															},
															required: [],
														},
														image: {
															type: 'object',
															description: 'Image asset.',
															properties: {
																metadata: {
																	type: 'object',
																	description:
																		'Image specific metadata.',
																	properties: {
																		altText: {
																			type: 'string',
																			description:
																				'Alternative text for accessibility. Required when **Metadata** is provided.',
																		},
																		animatedThumbnail: {
																			type: 'string',
																			description:
																				'Animated thumbnail URL.',
																		},
																		userTags: {
																			type: 'array',
																			description:
																				"Accounts to tag at specific points on the image. Each tag's x/y position uses normalized 0.0-1.0 coordinates - see UserTagInput.",
																			items: {
																				type: 'object',
																				description:
																					'User tag in the image.',
																				properties: {
																					handle: {
																						type: 'string',
																						description:
																							'The handle (username) of the account to tag, without the leading @. Required for each item.',
																					},
																					x: {
																						type: 'number',
																						description:
																							'Horizontal position of the tag as a normalized decimal float between 0.0 and 1.0 - the fraction of the image width from the left edge (0.5 is the horizontal center). Pass a number, not a string, and do not use pixel coordinates; to convert, divide the pixel X by the image width. Required for each item.',
																					},
																					y: {
																						type: 'number',
																						description:
																							'Vertical position of the tag as a normalized decimal float between 0.0 and 1.0 - the fraction of the image height from the top edge (0.5 is the vertical center). Pass a number, not a string, and do not use pixel coordinates; to convert, divide the pixel Y by the image height. Required for each item.',
																					},
																				},
																				required: [],
																			},
																		},
																	},
																	required: [],
																},
																thumbnailUrl: {
																	type: 'string',
																	description:
																		'URL to the static thumbnail of the asset.',
																},
																url: {
																	type: 'string',
																	description:
																		'URL to the file source. Required when **Image** is provided.',
																},
															},
															required: [],
														},
														video: {
															type: 'object',
															description: 'Video asset.',
															properties: {
																metadata: {
																	type: 'object',
																	description:
																		'Video specific metadata.',
																	properties: {
																		thumbnailOffset: {
																			type: 'number',
																			description:
																				'Offset of the thumbnail chosen for the video, in ms.',
																		},
																	},
																	required: [],
																},
																thumbnailUrl: {
																	type: 'string',
																	description:
																		'Do not use: social networks do not accept custom video thumbnail images, and the API rejects video assets that set this field. To choose the video thumbnail, set `metadata.thumbnailOffset` to select a frame from the video (supported for Instagram, TikTok, and Pinterest only).',
																},
																url: {
																	type: 'string',
																	description:
																		'URL to the file source. Required when **Video** is provided.',
																},
															},
															required: [],
														},
													},
													required: [],
												},
											},
											metadata: {
												type: 'object',
												description:
													'Service-specific fields for this threaded post.',
												properties: {
													bluesky: {
														type: 'object',
														description:
															'Bluesky fields for this thread item.',
														properties: {
															linkAttachment: {
																type: 'object',
																description:
																	'Link attachment. Mutually exclusive with a non-empty `assets` array — input providing both is rejected.',
																properties: {
																	description: {
																		type: 'string',
																		description:
																			'Description shown on the link card.',
																	},
																	thumbnail: {
																		type: 'object',
																		description:
																			'Thumbnail shown on the link card.',
																		properties: {
																			url: {
																				type: 'string',
																				description:
																					'URL of the thumbnail image. Required when **Thumbnail** is provided.',
																			},
																		},
																		required: [],
																	},
																	url: {
																		type: 'string',
																		description:
																			'URL that the link asset has been built from. Required when **Link attachment** is provided.',
																	},
																},
																required: [],
															},
														},
														required: [],
													},
													threads: {
														type: 'object',
														description:
															'Threads fields for this thread item.',
														properties: {
															linkAttachment: {
																type: 'object',
																description:
																	'Link attachment. Mutually exclusive with a non-empty `assets` array — input providing both is rejected.',
																properties: {
																	description: {
																		type: 'string',
																		description:
																			'Description shown on the link card.',
																	},
																	thumbnail: {
																		type: 'object',
																		description:
																			'Thumbnail shown on the link card.',
																		properties: {
																			url: {
																				type: 'string',
																				description:
																					'URL of the thumbnail image. Required when **Thumbnail** is provided.',
																			},
																		},
																		required: [],
																	},
																	url: {
																		type: 'string',
																		description:
																			'URL that the link asset has been built from. Required when **Link attachment** is provided.',
																	},
																},
																required: [],
															},
														},
														required: [],
													},
												},
												required: [],
											},
											text: {
												type: 'string',
												description:
													'The text body content of the threaded post.',
											},
										},
										required: [],
									},
								},
								topic: {
									type: 'string',
									description: 'Topic associated with the post.',
								},
								type: {
									type: 'string',
									description: 'The type of the post.',
									default: '',
									enum: [
										'',
										'carousel',
										'event',
										'ghost_post',
										'offer',
										'post',
										'reel',
										'short',
										'story',
										'thread',
										'whats_new',
									],
								},
							},
							required: [],
						},
						tiktok: {
							type: 'object',
							description:
								'Metadata for TikTok post. Needs at least one image or video in `assets`.',
							properties: {
								isAiGenerated: {
									type: 'boolean',
									description:
										'Whether the post discloses AI-generated content. Applies to video posts only: photo posts reject `true`, `false` is accepted.',
								},
							},
							required: [],
						},
						twitter: {
							type: 'object',
							description: 'Metadata for Twitter post.',
							properties: {
								isAiGenerated: {
									type: 'boolean',
									description:
										'Whether the post discloses AI-generated content (original tweets only, never retweets)',
								},
								retweet: {
									type: 'object',
									description: 'The details of the tweet being retweeted.',
									properties: {
										id: {
											type: 'string',
											description:
												'Retweet ID. Required when **Retweet** is provided.',
										},
										comment: {
											type: 'string',
											description:
												'Optional user comment shown above the embedded retweet.',
										},
									},
									required: [],
								},
								thread: {
									type: 'array',
									description:
										'The ordered list of posts that make up the thread (not paginated). This array is the source of truth for what gets published: every post in the thread, including the root post, must be provided here. Posts are published in order, each replying to the previous one. The first item is the root post and should match the top-level `text` on the post input.',
									items: {
										type: 'object',
										description:
											'A post authored by the user which is posted to a thread. This is commonly used for long-format twitter and meta threads posts to allow authored content to span multiple threads. Threads are represented as a list of replies, each replying to the previous one. The first item in the list is the root post of the thread and should match the top-level `text` on the post input; the remaining items are replies.',
										properties: {
											assets: {
												type: 'array',
												description:
													'Ordered list of assets on this threaded post.',
												items: {
													type: 'object',
													description:
														"A single entity's asset. Exactly one variant must be provided.",
													properties: {
														document: {
															type: 'object',
															description: 'Document asset.',
															properties: {
																thumbnailUrl: {
																	type: 'string',
																	description:
																		'Document thumbnail URL. Required when **Document** is provided.',
																},
																url: {
																	type: 'string',
																	description:
																		'Document URL. Required when **Document** is provided.',
																},
															},
															required: [],
														},
														image: {
															type: 'object',
															description: 'Image asset.',
															properties: {
																metadata: {
																	type: 'object',
																	description:
																		'Image specific metadata.',
																	properties: {
																		altText: {
																			type: 'string',
																			description:
																				'Alternative text for accessibility. Required when **Metadata** is provided.',
																		},
																		animatedThumbnail: {
																			type: 'string',
																			description:
																				'Animated thumbnail URL.',
																		},
																		userTags: {
																			type: 'array',
																			description:
																				"Accounts to tag at specific points on the image. Each tag's x/y position uses normalized 0.0-1.0 coordinates - see UserTagInput.",
																			items: {
																				type: 'object',
																				description:
																					'User tag in the image.',
																				properties: {
																					handle: {
																						type: 'string',
																						description:
																							'The handle (username) of the account to tag, without the leading @. Required for each item.',
																					},
																					x: {
																						type: 'number',
																						description:
																							'Horizontal position of the tag as a normalized decimal float between 0.0 and 1.0 - the fraction of the image width from the left edge (0.5 is the horizontal center). Pass a number, not a string, and do not use pixel coordinates; to convert, divide the pixel X by the image width. Required for each item.',
																					},
																					y: {
																						type: 'number',
																						description:
																							'Vertical position of the tag as a normalized decimal float between 0.0 and 1.0 - the fraction of the image height from the top edge (0.5 is the vertical center). Pass a number, not a string, and do not use pixel coordinates; to convert, divide the pixel Y by the image height. Required for each item.',
																					},
																				},
																				required: [],
																			},
																		},
																	},
																	required: [],
																},
																thumbnailUrl: {
																	type: 'string',
																	description:
																		'URL to the static thumbnail of the asset.',
																},
																url: {
																	type: 'string',
																	description:
																		'URL to the file source. Required when **Image** is provided.',
																},
															},
															required: [],
														},
														video: {
															type: 'object',
															description: 'Video asset.',
															properties: {
																metadata: {
																	type: 'object',
																	description:
																		'Video specific metadata.',
																	properties: {
																		thumbnailOffset: {
																			type: 'number',
																			description:
																				'Offset of the thumbnail chosen for the video, in ms.',
																		},
																	},
																	required: [],
																},
																thumbnailUrl: {
																	type: 'string',
																	description:
																		'Do not use: social networks do not accept custom video thumbnail images, and the API rejects video assets that set this field. To choose the video thumbnail, set `metadata.thumbnailOffset` to select a frame from the video (supported for Instagram, TikTok, and Pinterest only).',
																},
																url: {
																	type: 'string',
																	description:
																		'URL to the file source. Required when **Video** is provided.',
																},
															},
															required: [],
														},
													},
													required: [],
												},
											},
											metadata: {
												type: 'object',
												description:
													'Service-specific fields for this threaded post.',
												properties: {
													bluesky: {
														type: 'object',
														description:
															'Bluesky fields for this thread item.',
														properties: {
															linkAttachment: {
																type: 'object',
																description:
																	'Link attachment. Mutually exclusive with a non-empty `assets` array — input providing both is rejected.',
																properties: {
																	description: {
																		type: 'string',
																		description:
																			'Description shown on the link card.',
																	},
																	thumbnail: {
																		type: 'object',
																		description:
																			'Thumbnail shown on the link card.',
																		properties: {
																			url: {
																				type: 'string',
																				description:
																					'URL of the thumbnail image. Required when **Thumbnail** is provided.',
																			},
																		},
																		required: [],
																	},
																	url: {
																		type: 'string',
																		description:
																			'URL that the link asset has been built from. Required when **Link attachment** is provided.',
																	},
																},
																required: [],
															},
														},
														required: [],
													},
													threads: {
														type: 'object',
														description:
															'Threads fields for this thread item.',
														properties: {
															linkAttachment: {
																type: 'object',
																description:
																	'Link attachment. Mutually exclusive with a non-empty `assets` array — input providing both is rejected.',
																properties: {
																	description: {
																		type: 'string',
																		description:
																			'Description shown on the link card.',
																	},
																	thumbnail: {
																		type: 'object',
																		description:
																			'Thumbnail shown on the link card.',
																		properties: {
																			url: {
																				type: 'string',
																				description:
																					'URL of the thumbnail image. Required when **Thumbnail** is provided.',
																			},
																		},
																		required: [],
																	},
																	url: {
																		type: 'string',
																		description:
																			'URL that the link asset has been built from. Required when **Link attachment** is provided.',
																	},
																},
																required: [],
															},
														},
														required: [],
													},
												},
												required: [],
											},
											text: {
												type: 'string',
												description:
													'The text body content of the threaded post.',
											},
										},
										required: [],
									},
								},
							},
							required: [],
						},
						youtube: {
							type: 'object',
							description: 'Metadata for YouTube post. Needs a video in `assets`.',
							properties: {
								categoryId: {
									type: 'string',
									description:
										'YouTube Category ID, one ID of this list: ID: 1 -> Film & Animation ID: 2 -> Autos & Vehicles ID: 10 -> Music ID: 15 -> Pets & Animals ID: 17 -> Sports ID: 19 -> Travel & Events ID: 20 -> Gaming ID: 22 -> People & Blogs ID: 23 -> Comedy ID: 24 -> Entertainment ID: 25 -> News & Politics ID: 26 -> Howto & Style ID: 27 -> Education ID: 28 -> Science & Technology ID: 29 -> Nonprofits & Activism\n\nRequired.',
								},
								embeddable: {
									type: 'boolean',
									description:
										'Indicates whether the video allows embedding (default: true)',
								},
								isAiGenerated: {
									type: 'boolean',
									description: 'Whether the post discloses AI-generated content.',
								},
								license: {
									type: 'string',
									description: 'Video license (default: youtube)',
									default: '',
									enum: ['', 'creativeCommon', 'youtube'],
								},
								madeForKids: {
									type: 'boolean',
									description:
										'Indicates whether the video is suitable for kids (default: false)',
								},
								notifySubscribers: {
									type: 'boolean',
									description:
										'Indicates whether to notify subscribers on publish video (default: true)',
								},
								privacy: {
									type: 'string',
									description: 'Privacy setting for post (default: public)',
									default: '',
									enum: ['', 'private', 'public', 'unlisted'],
								},
							},
							required: [],
						},
					},
					required: [],
				},
				mode: {
					type: 'string',
					description: 'How the post is being scheduled.',
					enum: ['addToQueue', 'customScheduled', 'shareNext', 'shareNow'],
				},
				needsApproval: {
					type: 'boolean',
					description:
						'Submit the post for approval instead of scheduling it. A post submitted for approval is always a draft, so this conflicts with turning `saveToDraft` off.\n\nOnly valid when your posting policy on the target channel requires approval. Buffer uses `false` when you leave it empty.',
				},
				saveToDraft: {
					type: 'boolean',
					description:
						"If true, saves the post as a draft instead of scheduling it. When saving as draft:\n- Post status will be 'draft' instead of 'buffer'\n- Posting limits are not checked\n- The post will not be published until explicitly scheduled.",
				},
				schedulingType: {
					type: 'string',
					description:
						'Automatic publishes the post at the scheduled time. Notification sends you a reminder to publish it manually. Instagram personal profiles only support `notification`.',
					enum: ['automatic', 'notification'],
				},
				tagIds: {
					type: 'array',
					description: 'List of tag IDs.',
					items: { type: 'string', description: 'A single tag id.' },
				},
				text: {
					type: 'string',
					description:
						'Content of the post. Optional when the post has an image or video. Text-only posts work on Bluesky, Facebook, Google Business Profile, LinkedIn, Mastodon, Threads and X. Instagram, TikTok, Pinterest and YouTube posts need media.\n\nNote: for threaded posts, this needs to match the first item in the `thread` array.',
				},
			},
			required: ['channelId', 'mode', 'schedulingType'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				__typename: {
					type: 'string',
					description:
						"Always `PostActionSuccess`. Buffer's typed errors fail the call instead of being returned.",
				},
				post: {
					type: 'object',
					description: 'The created post.',
					properties: {
						id: { type: 'string', description: 'The ID of the post.' },
						allowedActions: {
							type: 'array',
							description:
								'Indicates what actions the current account can perform on the post.',
							items: {
								type: 'string',
								description:
									'A single allowed action. One of: `addPostNote`, `addPostToQueue`, `approvePost`, `cancelPostRecurrence`, `copyPostLink`, `createPostRecurrence`, `deletePost`, `duplicatePost`, `editPostRecurrence`, `movePostToDraft`, `publishPostNext`, `publishPostNow`, `rejectPost`, `removePostScheduledTime`, `requestPostApproval`, `revertPostApprovalRequest`, `sharePostLink`, `updatePost`, `updatePostSchedule`, `updatePostTags`, `updateShopGridLink`, `viewPost`.',
							},
						},
						assets: {
							type: 'array',
							description: 'Assets.',
							items: {
								type: 'object',
								description: 'Asset interface with common fields.',
								properties: {
									__typename: {
										type: 'string',
										description:
											'Which variant this is: `ImageAsset`, `VideoAsset`, `DocumentAsset`.',
									},
									id: {
										type: 'string',
										description: 'The ID of the asset in the database.',
									},
									mimeType: {
										type: 'string',
										description: 'The MIME type of the asset.',
									},
									source: {
										type: 'string',
										description: 'URL to the file source.',
									},
									thumbnail: {
										type: 'string',
										description: 'URL to the static thumbnail of the asset.',
									},
									type: {
										type: 'string',
										description:
											'The type of the asset. One of: `document`, `image`, `video`.',
									},
									image: {
										type: 'object',
										description: 'Image specific metadata.',
										properties: {
											altText: {
												type: 'string',
												description: 'Alternative text for accessibility.',
											},
											animatedThumbnail: {
												type: 'string',
												description: 'Animated thumbnail URL.',
											},
											height: {
												type: 'number',
												description: 'Image height in pixels.',
											},
											isAnimated: {
												type: 'boolean',
												description: 'Is the image animated?',
											},
											userTags: {
												type: 'array',
												description: 'User tags in the image.',
												items: {
													type: 'object',
													description: 'User tag in the image.',
													properties: {
														handle: {
															type: 'string',
															description:
																'The handle (username) of the tagged account, without the leading @.',
														},
														x: {
															type: 'number',
															description:
																'Horizontal position of the tag as a normalized decimal float between 0.0 and 1.0 - the fraction of the image width from the left edge (0.5 is the horizontal center).',
														},
														y: {
															type: 'number',
															description:
																'Vertical position of the tag as a normalized decimal float between 0.0 and 1.0 - the fraction of the image height from the top edge (0.5 is the vertical center).',
														},
													},
													required: [],
												},
											},
											width: {
												type: 'number',
												description: 'Image width in pixels.',
											},
										},
										required: [],
									},
									video: {
										type: 'object',
										description: 'Video specific metadata.',
										properties: {
											audioCodec: {
												type: 'string',
												description: 'Audio codec.',
											},
											containerFormat: {
												type: 'string',
												description: 'Video container format.',
											},
											durationMs: {
												type: 'number',
												description: 'Video duration in seconds.',
											},
											fileSize: {
												type: 'number',
												description: 'Video fileSize in bytes.',
											},
											frameRate: {
												type: 'number',
												description: 'Video framerate.',
											},
											height: {
												type: 'number',
												description: 'Video height in pixels.',
											},
											isTranscodingRequired: {
												type: 'boolean',
												description:
													'Whether the video needs to be transcoded before it can be broadcasted.',
											},
											isVideoProcessing: {
												type: 'boolean',
												description:
													'Whether the video is currently being processed (transcoding in progress)',
											},
											rotationDegree: {
												type: 'number',
												description: 'Rotation degree.',
											},
											thumbnailOffset: {
												type: 'number',
												description:
													'Offset of the thumbnail chosen for the video, in ms.',
											},
											videoBitRate: {
												type: 'number',
												description: 'Video bitrate in kbps.',
											},
											videoCodec: {
												type: 'string',
												description: 'Video codec.',
											},
											width: {
												type: 'number',
												description: 'Video width in pixels.',
											},
										},
										required: [],
									},
									document: {
										type: 'object',
										description: 'Document specific metadata.',
										properties: {
											filesize: {
												type: 'number',
												description: 'Document fileSize in bytes.',
											},
											numPages: {
												type: 'number',
												description: 'Number of pages in the document.',
											},
											thumbnails: {
												type: 'array',
												description:
													'URLs to the static thumbnails of the document pages.',
												items: {
													type: 'string',
													description: 'A single thumbnail.',
												},
											},
										},
										required: [],
									},
								},
								required: [],
							},
						},
						author: {
							type: 'object',
							description: 'Represents the user who created the post.',
							properties: {
								id: {
									type: 'string',
									description: 'The unique identifier of the author.',
								},
								avatar: {
									type: 'string',
									description: 'The avatar URL of the author.',
								},
								email: {
									type: 'string',
									description: 'The email address of the author.',
								},
								isDeleted: {
									type: 'boolean',
									description: 'Indicates whether the author is a deleted.',
								},
								name: {
									type: 'string',
									description:
										'The name of the author. Null if the user has not yet set a name.',
								},
								urn: {
									type: 'string',
									description:
										'The Buffer account URN for this author, in the form `urn:buffer:account:<account-id>`. Null when the author is deleted or the account ID is missing or invalid. A URN identifies an account. It does not prove that the account exists, that the caller has access, or that the account can be mentioned.',
								},
							},
							required: [],
						},
						channelId: {
							type: 'string',
							description: 'Channel ID (faster than resolving the channnel.id)',
						},
						channelService: {
							type: 'string',
							description:
								'Channel service (faster than resolving the channnel.service) One of: `bluesky`, `facebook`, `googlebusiness`, `instagram`, `linkedin`, `mastodon`, `pinterest`, `startPage`, `substack`, `threads`, `tiktok`, `twitter`, `whatsapp`, `youtube`.',
						},
						contentItemId: {
							type: 'string',
							description:
								'The content item this post belongs to. Null when the post belongs to no content item.',
						},
						dueAt: {
							type: 'string',
							description: 'Date when the post is scheduled to be published.',
						},
						error: {
							type: 'object',
							description: 'Error.',
							properties: {
								message: {
									type: 'string',
									description: 'Error message to display.',
								},
								rawError: {
									type: 'string',
									description:
										'The original error from the publishing service (internal use only)',
								},
								supportUrl: {
									type: 'string',
									description:
										'Link to a help center article to help resolve the error.',
								},
							},
							required: [],
						},
						externalLink: {
							type: 'string',
							description: 'The external URL of the post at the destination service.',
						},
						ideaId: {
							type: 'string',
							description: 'Is set when the Post is generated from an Idea.',
						},
						isCustomScheduled: {
							type: 'boolean',
							description:
								'Indicates whether time to publish was manually selected by the user.',
						},
						metadata: {
							type: 'object',
							description:
								'Metadata of the post which differs based on the social network/service @see post.metadata.graphql.',
							properties: {
								__typename: {
									type: 'string',
									description:
										'Which variant of the result this is: `InstagramPostMetadata`, `FacebookPostMetadata`, `LinkedInPostMetadata`, `TwitterPostMetadata`, `PinterestPostMetadata`, `GoogleBusinessPostMetadata`, `YoutubePostMetadata`, `MastodonPostMetadata`, `TiktokPostMetadata`, `ThreadsPostMetadata`, `BlueskyPostMetadata`, `SubstackPostMetadata`.',
								},
								annotations: {
									type: 'array',
									description: 'Annotations representing entities in the text.',
									items: {
										type: 'object',
										description:
											'Annotation representing all the entities in the text.',
										properties: {
											content: {
												type: 'string',
												description:
													"The content of the annotation. Annotations can sometimes be different from the actual text content. E.g., Mastodon mentions have 'text: @buffer', but includes the server name in the content, 'content: @buffer@threads.net'.",
											},
											indices: {
												type: 'array',
												description:
													'The indices of the annotation in the text.',
												items: {
													type: 'number',
													description: 'A single indice.',
												},
											},
											text: {
												type: 'string',
												description:
													"The text representation of the annotation, eg '@buffer'.",
											},
											type: {
												type: 'string',
												description:
													'The type of the annotation. One of: `annotation`, `bold`, `bulletedListItem`, `cashtag`, `hashtag`, `heading`, `italic`, `mention`, `orderedListItem`, `strikethrough`, `url`.',
											},
											url: {
												type: 'string',
												description: 'The URL the annotation points to.',
											},
										},
										required: [],
									},
								},
								firstComment: {
									type: 'string',
									description: "Instagram post's first comment.",
								},
								geolocation: {
									type: 'object',
									description: 'Geolocation of the post.',
									properties: {
										id: {
											type: 'string',
											description: 'The id of this location.',
										},
										text: {
											type: 'string',
											description: 'The name of this location.',
										},
									},
									required: [],
								},
								isAiGenerated: {
									type: 'boolean',
									description: 'Whether the post discloses AI-generated content.',
								},
								link: {
									type: 'string',
									description: 'Shop Grid link for the post.',
								},
								shouldShareToFeed: {
									type: 'boolean',
									description: 'Indicates whether post should be shared to feed.',
								},
								stickerFields: {
									type: 'object',
									description: 'Sticker fields for reminder-based publishing.',
									properties: {
										music: {
											type: 'string',
											description: "Placeholder text for the post's music.",
										},
										other: {
											type: 'string',
											description:
												'Additional field for any other post content.',
										},
										products: {
											type: 'string',
											description:
												"Placeholder text for the post's linked products.",
										},
										text: {
											type: 'string',
											description: 'Text for the Story or Reel.',
										},
										topics: {
											type: 'string',
											description:
												"Placeholder text for the post's topics (Reels only)",
										},
									},
									required: [],
								},
								type: {
									type: 'string',
									description:
										'The channel-specific type of the post, eg, post, story, reel for Instagram. One of: `carousel`, `event`, `ghost_post`, `offer`, `post`, `reel`, `short`, `story`, `thread`, `whats_new`.',
								},
								linkAttachment: {
									type: 'object',
									description: 'Link attachment.',
									properties: {
										expandedUrl: {
											type: 'string',
											description:
												'Full URL that the link asset has been built from.',
										},
										text: {
											type: 'string',
											description: 'Description for the scraped link.',
										},
										thumbnail: {
											type: 'string',
											description:
												'Selected thumbnail for this link preview.',
										},
										thumbnails: {
											type: 'array',
											description:
												'Thumbnails of media available in the link.',
											items: {
												type: 'string',
												description: 'A single thumbnail.',
											},
										},
										url: {
											type: 'string',
											description:
												'URL that the link asset has been built from.',
										},
									},
									required: [],
								},
								retweet: {
									type: 'object',
									description: 'The details of the tweet being retweeted.',
									properties: {
										id: { type: 'string', description: 'Retweet ID.' },
										text: {
											type: 'string',
											description: 'Text of the original tweet.',
										},
										thumbnails: {
											type: 'array',
											description:
												'Thumbnails to media available in the link.',
											items: {
												type: 'string',
												description: 'A single thumbnail.',
											},
										},
										url: {
											type: 'string',
											description: 'Link to original tweet.',
										},
										user: {
											type: 'object',
											description: 'User who created the original tweet.',
											properties: {
												avatar: {
													type: 'string',
													description:
														'Avatar of the user who created the original Tweet.',
												},
												name: {
													type: 'string',
													description:
														'Name of the user who created the original Tweet.',
												},
												username: {
													type: 'string',
													description:
														'Username of the user who created the original Tweet.',
												},
											},
											required: [],
										},
										createdAt: {
											type: 'string',
											description:
												'Date when the original tweet was created.',
										},
									},
									required: [],
								},
								thread: {
									type: 'array',
									description: 'The list of threaded posts (not paginated)',
									items: {
										type: 'object',
										description:
											'A post authored by the user which is posted to a thread. This is commonly used for long-format twitter and meta threads posts to allow authored content to span multiple threads. Threads are represented as a list of replies, each replying to the previous one.',
										properties: {
											assets: {
												type: 'array',
												description: 'Media assets of the threaded post.',
												items: {
													type: 'object',
													description:
														'Asset interface with common fields.',
													properties: {
														__typename: {
															type: 'string',
															description:
																'Which variant this is: `ImageAsset`, `VideoAsset`, `DocumentAsset`.',
														},
														id: {
															type: 'string',
															description:
																'The ID of the asset in the database.',
														},
														mimeType: {
															type: 'string',
															description:
																'The MIME type of the asset.',
														},
														source: {
															type: 'string',
															description: 'URL to the file source.',
														},
														thumbnail: {
															type: 'string',
															description:
																'URL to the static thumbnail of the asset.',
														},
														type: {
															type: 'string',
															description:
																'The type of the asset. One of: `document`, `image`, `video`.',
														},
														image: {
															type: 'object',
															description: 'Image specific metadata.',
															properties: {
																altText: {
																	type: 'string',
																	description:
																		'Alternative text for accessibility.',
																},
																animatedThumbnail: {
																	type: 'string',
																	description:
																		'Animated thumbnail URL.',
																},
																height: {
																	type: 'number',
																	description:
																		'Image height in pixels.',
																},
																isAnimated: {
																	type: 'boolean',
																	description:
																		'Is the image animated?',
																},
																userTags: {
																	type: 'array',
																	description:
																		'User tags in the image.',
																	items: {
																		type: 'object',
																		description:
																			'User tag in the image.',
																		properties: {
																			handle: {
																				type: 'string',
																				description:
																					'The handle (username) of the tagged account, without the leading @.',
																			},
																			x: {
																				type: 'number',
																				description:
																					'Horizontal position of the tag as a normalized decimal float between 0.0 and 1.0 - the fraction of the image width from the left edge (0.5 is the horizontal center).',
																			},
																			y: {
																				type: 'number',
																				description:
																					'Vertical position of the tag as a normalized decimal float between 0.0 and 1.0 - the fraction of the image height from the top edge (0.5 is the vertical center).',
																			},
																		},
																		required: [],
																	},
																},
																width: {
																	type: 'number',
																	description:
																		'Image width in pixels.',
																},
															},
															required: [],
														},
														video: {
															type: 'object',
															description: 'Video specific metadata.',
															properties: {
																audioCodec: {
																	type: 'string',
																	description: 'Audio codec.',
																},
																containerFormat: {
																	type: 'string',
																	description:
																		'Video container format.',
																},
																durationMs: {
																	type: 'number',
																	description:
																		'Video duration in seconds.',
																},
																fileSize: {
																	type: 'number',
																	description:
																		'Video fileSize in bytes.',
																},
																frameRate: {
																	type: 'number',
																	description: 'Video framerate.',
																},
																height: {
																	type: 'number',
																	description:
																		'Video height in pixels.',
																},
																isTranscodingRequired: {
																	type: 'boolean',
																	description:
																		'Whether the video needs to be transcoded before it can be broadcasted.',
																},
																isVideoProcessing: {
																	type: 'boolean',
																	description:
																		'Whether the video is currently being processed (transcoding in progress)',
																},
																rotationDegree: {
																	type: 'number',
																	description: 'Rotation degree.',
																},
																thumbnailOffset: {
																	type: 'number',
																	description:
																		'Offset of the thumbnail chosen for the video, in ms.',
																},
																videoBitRate: {
																	type: 'number',
																	description:
																		'Video bitrate in kbps.',
																},
																videoCodec: {
																	type: 'string',
																	description: 'Video codec.',
																},
																width: {
																	type: 'number',
																	description:
																		'Video width in pixels.',
																},
															},
															required: [],
														},
														document: {
															type: 'object',
															description:
																'Document specific metadata.',
															properties: {
																filesize: {
																	type: 'number',
																	description:
																		'Document fileSize in bytes.',
																},
																numPages: {
																	type: 'number',
																	description:
																		'Number of pages in the document.',
																},
																thumbnails: {
																	type: 'array',
																	description:
																		'URLs to the static thumbnails of the document pages.',
																	items: {
																		type: 'string',
																		description:
																			'A single thumbnail.',
																	},
																},
															},
															required: [],
														},
													},
													required: [],
												},
											},
											metadata: {
												type: 'object',
												description:
													'Service-specific fields for this threaded post.',
												properties: {
													bluesky: {
														type: 'object',
														description:
															'Bluesky fields for this thread item.',
														properties: {
															linkAttachment: {
																type: 'object',
																description: 'Link attachment.',
																properties: {
																	expandedUrl: {
																		type: 'string',
																		description:
																			'Full URL that the link asset has been built from.',
																	},
																	text: {
																		type: 'string',
																		description:
																			'Description for the scraped link.',
																	},
																	thumbnail: {
																		type: 'string',
																		description:
																			'Selected thumbnail for this link preview.',
																	},
																	thumbnails: {
																		type: 'array',
																		description:
																			'Thumbnails of media available in the link.',
																		items: {
																			type: 'string',
																			description:
																				'A single thumbnail.',
																		},
																	},
																	url: {
																		type: 'string',
																		description:
																			'URL that the link asset has been built from.',
																	},
																},
																required: [],
															},
														},
														required: [],
													},
													threads: {
														type: 'object',
														description:
															'Threads fields for this thread item.',
														properties: {
															linkAttachment: {
																type: 'object',
																description: 'Link attachment.',
																properties: {
																	expandedUrl: {
																		type: 'string',
																		description:
																			'Full URL that the link asset has been built from.',
																	},
																	text: {
																		type: 'string',
																		description:
																			'Description for the scraped link.',
																	},
																	thumbnail: {
																		type: 'string',
																		description:
																			'Selected thumbnail for this link preview.',
																	},
																	thumbnails: {
																		type: 'array',
																		description:
																			'Thumbnails of media available in the link.',
																		items: {
																			type: 'string',
																			description:
																				'A single thumbnail.',
																		},
																	},
																	url: {
																		type: 'string',
																		description:
																			'URL that the link asset has been built from.',
																	},
																},
																required: [],
															},
														},
														required: [],
													},
												},
												required: [],
											},
											text: {
												type: 'string',
												description:
													'The text body content of the threaded post.',
											},
										},
										required: [],
									},
								},
								threadCount: {
									type: 'number',
									description: 'The number of threaded posts.',
								},
								board: {
									type: 'object',
									description: 'The board the Pin is saved to.',
									properties: {
										id: { type: 'string', description: 'The ID of the board.' },
										avatar: {
											type: 'string',
											description: 'The board avatar.',
										},
										description: {
											type: 'string',
											description: 'The board description.',
										},
										name: { type: 'string', description: 'The board name.' },
										serviceId: {
											type: 'string',
											description: 'The ID of the service.',
										},
										url: { type: 'string', description: 'The board URL.' },
									},
									required: [],
								},
								url: { type: 'string', description: 'The Pin destination link.' },
								details: {
									type: 'object',
									description: 'Details of the metadata.',
									properties: {
										__typename: {
											type: 'string',
											description:
												'Which variant of the result this is: `GoogleBusinessWhatsNewMetaData`, `GoogleBusinessOfferMetaData`, `GoogleBusinessEventMetaData`.',
										},
										button: {
											type: 'string',
											description:
												'Action button. One of: `book`, `call`, `learn_more`, `none`, `order`, `shop`, `signup`.',
										},
										link: {
											type: 'string',
											description: 'Link to the action.',
										},
										code: {
											type: 'string',
											description: 'Coupon code for the offer.',
										},
										endDate: {
											type: 'string',
											description: 'End date of the offer.',
										},
										startDate: {
											type: 'string',
											description: 'Start date of the offer.',
										},
										terms: {
											type: 'string',
											description: 'Terms and Conditions.',
										},
										isFullDayEvent: {
											type: 'boolean',
											description:
												'Indicate whether the event has a start or end time.',
										},
									},
									required: [],
								},
								category: {
									type: 'object',
									description: 'Post category.',
									properties: {
										categoryId: {
											type: 'string',
											description: 'ID of the YouTube video category.',
										},
									},
									required: [],
								},
								embeddable: {
									type: 'boolean',
									description: 'Indicates whether the video allows embedding.',
								},
								license: {
									type: 'string',
									description:
										'Video license. One of: `creativeCommon`, `youtube`.',
								},
								madeForKids: {
									type: 'boolean',
									description:
										'Indicates whether the video is suitable for kids.',
								},
								notifySubscribers: {
									type: 'boolean',
									description:
										'Indicates whether to notify subscribers on publish video.',
								},
								privacy: {
									type: 'string',
									description:
										'Privacy setting for post. One of: `private`, `public`, `unlisted`.',
								},
								spoilerText: {
									type: 'string',
									description: 'Spoiler text hiding the root text of this post.',
								},
								locationId: {
									type: 'string',
									description: 'LocationId associated with the post.',
								},
								locationName: {
									type: 'string',
									description: 'Location name associated with the post.',
								},
								topic: {
									type: 'string',
									description: 'Topic associated with the post.',
								},
							},
							required: [],
						},
						metrics: {
							type: 'array',
							description:
								'Metrics for the sent post. If post is not yet sent, this field will be null.',
							items: {
								type: 'object',
								description:
									'A single metric for a post (or an entry in an aggregated metrics response).',
								properties: {
									description: {
										type: 'string',
										description:
											'A human-readable description of what the metric represents.',
									},
									name: {
										type: 'string',
										description:
											'The human-readable name of the metric (e.g. "Reactions", "Eng. Rate").',
									},
									type: {
										type: 'string',
										description:
											"The type of metric. Cross-network metrics use unified naming (`reactions`, `comments`, etc.); network-specific metrics retain their network's vocabulary (`saves`, `quotes`, etc.). See `PostMetricType` for the full catalog including deprecated values. One of: `averageTimeWatched`, `clicks`, `comments`, `engagementRate`, `favorites`, `follows`, `freeSubscriptions`, `impressions`, `likes`, `link_clicks`, `other`, `paidSubscriptions`, `postCount`, `quotes`, `reach`, `reactions`, `reblogs`, `repins`, `replies`, `reposts`, `retweets`, `saves`, `shares`, `totalTimeWatched`, `viewers`, `views`.",
									},
									unit: {
										type: 'string',
										description:
											'The unit (count vs percentage) of `value`. One of: `count`, `percentage`.',
									},
									value: {
										type: 'number',
										description:
											'The metric value. Defaults to 0 when the network did not report the metric.',
									},
								},
								required: [],
							},
						},
						metricsUpdatedAt: {
							type: 'string',
							description:
								'Timestamp of when `metrics` were last refreshed from the network. Null until the daily ingestion job has processed the post. Buffer pulls fresh metrics once per day, so this can lag the network value by ~24h.',
						},
						notes: {
							type: 'array',
							description: 'Notes.',
							items: {
								type: 'object',
								description: 'Note entity.',
								properties: {
									id: {
										type: 'string',
										description: 'The unique identifier of the note.',
									},
									allowedActions: {
										type: 'array',
										description:
											'The allowed actions a user can perform on the note.',
										items: {
											type: 'string',
											description:
												'A single allowed action. One of: `deleteNote`, `reactToNote`, `updateNote`.',
										},
									},
									author: {
										type: 'object',
										description:
											'The author of the note - null if the user is deleted or left the organization.',
										properties: {
											id: {
												type: 'string',
												description: 'The unique identifier of the author.',
											},
											avatar: {
												type: 'string',
												description: 'The avatar URL of the author.',
											},
											email: {
												type: 'string',
												description: 'The email address of the author.',
											},
											isDeleted: {
												type: 'boolean',
												description:
													'Indicates whether the author is a deleted.',
											},
											name: {
												type: 'string',
												description:
													'The name of the author. Null if the user has not yet set a name.',
											},
											urn: {
												type: 'string',
												description:
													'The Buffer account URN for this author, in the form `urn:buffer:account:<account-id>`. Null when the author is deleted or the account ID is missing or invalid. A URN identifies an account. It does not prove that the account exists, that the caller has access, or that the account can be mentioned.',
											},
										},
										required: [],
									},
									text: {
										type: 'string',
										description: 'The content of the note.',
									},
									type: {
										type: 'string',
										description:
											'The type of the note. One of: `aiGenerated`, `bufferGenerated`, `userGenerated`.',
									},
									createdAt: {
										type: 'string',
										description: 'The date and time when the note was created.',
									},
									updatedAt: {
										type: 'string',
										description:
											'The date and time when the note was last edited.',
									},
								},
								required: [],
							},
						},
						notificationStatus: {
							type: 'string',
							description:
								'NotificationStatus: notified or markedAsPublished. One of: `markedAsPublished`, `notified`.',
						},
						schedulingType: {
							type: 'string',
							description:
								'How the post publishes: `notification` for a reminder that asks someone to publish it by hand, `automatic` for one the publishing workers send. One of: `automatic`, `notification`.',
						},
						sentAt: { type: 'string', description: 'Date when the post is published.' },
						sharedNow: {
							type: 'boolean',
							description:
								'Indicates whether the post was shared via publish now action.',
						},
						shareMode: {
							type: 'string',
							description:
								'Indicates the share mode of the post (e.g., addToQueue, shareNext, shareNow, customScheduled) One of: `addToQueue`, `customScheduled`, `shareNext`, `shareNow`.',
						},
						status: {
							type: 'string',
							description:
								'Status. One of: `draft`, `error`, `needs_approval`, `scheduled`, `sending`, `sent`.',
						},
						tags: {
							type: 'array',
							description: 'Tags - sorted by name in ascending order.',
							items: {
								type: 'object',
								description:
									'A label an organization applies to posts and ideas so they can be grouped and filtered together. Tags belong to the organization and are shared by everyone in it, rather than being per channel or per person.',
								properties: {
									id: {
										type: 'string',
										description: "The tag's unique identifier.",
									},
									color: {
										type: 'string',
										description:
											"The tag's color as a hex triplet, for example `#F523F1`. Use `colorName` where you need a stable identifier rather than a literal color.",
									},
									colorName: {
										type: 'string',
										description:
											'Stable Buffer palette identifier derived from `color`. Clients should map this value to platform- and theme-specific presentation, falling back to `color` when this field is null or unsupported. Returns null for custom or unrecognized colors. One of: `blue`, `blueLight`, `gray`, `grayLight`, `green`, `greenLight`, `orange`, `orangeLight`, `pink`, `pinkLight`, `purple`, `purpleLight`, `red`, `redLight`, `teal`, `tealLight`, `yellow`, `yellowLight`.',
									},
									isLocked: {
										type: 'boolean',
										description:
											"Whether the tag is locked.\n\nA tag locks when the organization holds more tags than its plan allows, typically after a downgrade. Buffer locks the excess rather than deleting it, so nothing is lost if the organization upgrades again.\n\nA locked tag **cannot be edited** — `updateTag` rejects it. It can still be read, deleted, and applied to posts through the API. Buffer's own apps also hide locked tags when picking a tag for a post; that is a client convention, not something the API enforces.\n\nLocking is recalculated when the organization's plan changes, and deleting an unlocked tag frees a slot for the oldest locked one.",
									},
									name: {
										type: 'string',
										description:
											"The tag's display name, for example `Summer sales`.",
									},
								},
								required: [],
							},
						},
						text: { type: 'string', description: 'Text content of the Post.' },
						via: {
							type: 'string',
							description:
								'Indicates if the post is created from Buffer or the API. One of: `api`, `buffer`, `network`.',
						},
						createdAt: {
							type: 'string',
							description: 'Date when the post was created.',
						},
						updatedAt: {
							type: 'string',
							description: 'Date when the post was updated.',
						},
					},
					required: [],
				},
			},
			required: [],
		},
	},
	{
		appName: 'buffer',
		appVersion: 3,
		endpointName: 'deletePost',
		label: 'Delete a post',
		description: 'Deletes a post.',
		context:
			"---\nname: deletePost\ndescription: Deletes a post.\n---\n\nDeletes a post.\n\nGet post IDs with `listPosts`. A post that doesn't exist fails the call with Buffer's error message.\n\nAPI reference: [Buffer API reference](https://developers.buffer.com/reference.html)\n",
		accounts: {
			'buffer-basic': { scope: ['posts:write'] },
			'buffer-oauth': { scope: ['posts:write'] },
		},
		annotations: {
			readOnlyHint: false,
			destructiveHint: true,
			idempotentHint: true,
			openWorldHint: false,
			arbitraryCallHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: { id: { type: 'string', description: 'Post id to delete.' } },
			required: ['id'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				__typename: {
					type: 'string',
					description:
						"Always `DeletePostSuccess`. Buffer's typed errors fail the call instead of being returned.",
				},
				id: { type: 'string', description: 'ID of the deleted post.' },
			},
			required: [],
		},
	},
	{
		appName: 'buffer',
		appVersion: 3,
		endpointName: 'editPost',
		label: 'Update a post',
		description: 'Updates a post. Fields left empty keep their current value.',
		context:
			"---\nname: editPost\ndescription: Updates a post. Every edit needs text or assets; other fields left empty keep their current value, except the network fields some channels require on every edit.\n---\n\nEdits an existing post. Call `getPost` first to read the current values.\n\n- Every edit needs `text` or `assets` in the call itself, on every network, even when only the tags, schedule, metadata or approval change. Buffer validates the edit input, not the stored post, and rejects the edit with `Post must have either text or media.` (Start Page and Pinterest say `… posts require text content.`). Send the current `text` from `getPost`; for a post without text, send its current `assets` (each `assets[].source` as the asset `url`, with `image.altText`, `video.title`, `video.thumbnailOffset` or `document.title` and `thumbnail` as needed).\n- Other fields you leave empty keep their current value, because empty values are not sent. This endpoint cannot clear the text.\n- `assets`, when filled in, replaces the whole media list. Send every asset the post should keep.\n- To remove all media or all tags, set `removeAllAssets` or `removeAllTags` to `true` and send `text` (or `assets`, for tags) with it. An empty `assets` or `tagIds` list keeps the current ones.\n- To change network options, send the full `metadata` object for the channel's service, as read from `getPost`.\n- YouTube, Instagram, Facebook and Google Business posts need their `metadata` on every edit, even when only the text or schedule changes: `youtube.title` and `youtube.categoryId`; `instagram.type` and `instagram.shouldShareToFeed`; `facebook.type`; `google.type` with `google.title` and the block for that type (`detailsEvent`, `detailsOffer` or `detailsWhatsNew`, built from `getPost` `metadata.details`), where a What's new post needs its `button`. A scheduled Instagram post also needs `assets`. Send the values from `getPost`, or Buffer rejects the edit (for example `YouTube posts require a category.`, `Facebook posts require a type (post, story, or reel).` or `Google Business Profiles posts require a type (event, offer, or whats_new).`). Metadata fields left out of the edit keep their current value (for example a Facebook `linkAttachment` when only `type` is sent). TikTok, Threads and Pinterest keep their settings when `metadata` is omitted; Pinterest keeps the board when `boardServiceId` is omitted.\n- `mode` and `dueAt` reschedule the post; leave `mode` empty to keep the current schedule.\n- `approvalChange` = `request` submits a draft for approval; `revert` withdraws a pending request. It applies only when the channel's posting policy requires approval.\n\nBuffer's typed errors (for example `NotFoundError` or `InvalidInputError`) fail the call with their message.\n\nAPI reference: [Buffer API reference](https://developers.buffer.com/reference.html)\n",
		accounts: {
			'buffer-basic': { scope: ['posts:write', 'posts:read'] },
			'buffer-oauth': { scope: ['posts:write', 'posts:read'] },
		},
		annotations: {
			readOnlyHint: false,
			destructiveHint: true,
			idempotentHint: true,
			openWorldHint: false,
			arbitraryCallHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				id: { type: 'string', description: 'ID of the post to edit.' },
				aiAssisted: {
					type: 'boolean',
					description: 'If this post was edited with the help of AI.',
				},
				approvalChange: {
					type: 'string',
					description:
						"Change the post's approval state alongside this edit. Leave unset to keep the post's current approval state.\n\nOnly valid when your posting policy on the post's channel requires approval, and only on your own drafts. Asking for the state the post is already in does nothing.",
					default: '',
					enum: ['', 'request', 'revert'],
				},
				assets: {
					type: 'array',
					description:
						'New ordered list of assets, replacing the current list. Leave empty to keep the current assets. To remove all assets, set `removeAllAssets` to `true`. Required when editing a scheduled Instagram post.',
					items: {
						type: 'object',
						description:
							"A single entity's asset. Exactly one variant must be provided.",
						properties: {
							document: {
								type: 'object',
								description: 'Document asset.',
								properties: {
									thumbnailUrl: {
										type: 'string',
										description:
											'Document thumbnail URL. Required when **Document** is provided.',
									},
									url: {
										type: 'string',
										description:
											'Document URL. Required when **Document** is provided.',
									},
								},
								required: [],
							},
							image: {
								type: 'object',
								description: 'Image asset.',
								properties: {
									metadata: {
										type: 'object',
										description: 'Image specific metadata.',
										properties: {
											altText: {
												type: 'string',
												description:
													'Alternative text for accessibility. Required when **Metadata** is provided.',
											},
											animatedThumbnail: {
												type: 'string',
												description: 'Animated thumbnail URL.',
											},
											userTags: {
												type: 'array',
												description:
													"Accounts to tag at specific points on the image. Each tag's x/y position uses normalized 0.0-1.0 coordinates - see UserTagInput.",
												items: {
													type: 'object',
													description: 'User tag in the image.',
													properties: {
														handle: {
															type: 'string',
															description:
																'The handle (username) of the account to tag, without the leading @. Required for each item.',
														},
														x: {
															type: 'number',
															description:
																'Horizontal position of the tag as a normalized decimal float between 0.0 and 1.0 - the fraction of the image width from the left edge (0.5 is the horizontal center). Pass a number, not a string, and do not use pixel coordinates; to convert, divide the pixel X by the image width. Required for each item.',
														},
														y: {
															type: 'number',
															description:
																'Vertical position of the tag as a normalized decimal float between 0.0 and 1.0 - the fraction of the image height from the top edge (0.5 is the vertical center). Pass a number, not a string, and do not use pixel coordinates; to convert, divide the pixel Y by the image height. Required for each item.',
														},
													},
													required: [],
												},
											},
										},
										required: [],
									},
									thumbnailUrl: {
										type: 'string',
										description: 'URL to the static thumbnail of the asset.',
									},
									url: {
										type: 'string',
										description:
											'URL to the file source. Required when **Image** is provided.',
									},
								},
								required: [],
							},
							video: {
								type: 'object',
								description: 'Video asset.',
								properties: {
									metadata: {
										type: 'object',
										description: 'Video specific metadata.',
										properties: {
											thumbnailOffset: {
												type: 'number',
												description:
													'Offset of the thumbnail chosen for the video, in ms.',
											},
										},
										required: [],
									},
									thumbnailUrl: {
										type: 'string',
										description:
											'Do not use: social networks do not accept custom video thumbnail images, and the API rejects video assets that set this field. To choose the video thumbnail, set `metadata.thumbnailOffset` to select a frame from the video (supported for Instagram, TikTok, and Pinterest only).',
									},
									url: {
										type: 'string',
										description:
											'URL to the file source. Required when **Video** is provided.',
									},
								},
								required: [],
							},
						},
						required: [],
					},
				},
				draftId: {
					type: 'string',
					description: 'Is set when the Post is generated from a Draft.',
				},
				dueAt: {
					type: 'string',
					description:
						'Date when the post is scheduled to be published. Use an ISO 8601 date-time with a time zone, for example `2026-12-01T10:00:00Z`. Buffer rejects date-only values and values without a time zone.',
				},
				ideaId: {
					type: 'string',
					description: 'Is set when the Post is generated from an Idea.',
				},
				metadata: {
					type: 'object',
					description:
						'Metadata of the post which differs based on the social network/service.',
					properties: {
						bluesky: {
							type: 'object',
							description: 'Metadata for Bluesky post.',
							properties: {
								linkAttachment: {
									type: 'object',
									description:
										'Link attachment. Mutually exclusive with a non-empty `assets` array — input providing both is rejected.',
									properties: {
										description: {
											type: 'string',
											description: 'Description shown on the link card.',
										},
										thumbnail: {
											type: 'object',
											description: 'Thumbnail shown on the link card.',
											properties: {
												url: {
													type: 'string',
													description:
														'URL of the thumbnail image. Required when **Thumbnail** is provided.',
												},
											},
											required: [],
										},
										url: {
											type: 'string',
											description:
												'URL that the link asset has been built from. Required when **Link attachment** is provided.',
										},
									},
									required: [],
								},
								thread: {
									type: 'array',
									description:
										'The ordered list of posts that make up the thread (not paginated). This array is the source of truth for what gets published: every post in the thread, including the root post, must be provided here. Posts are published in order, each replying to the previous one. The first item is the root post and should match the top-level `text` on the post input.',
									items: {
										type: 'object',
										description:
											'A post authored by the user which is posted to a thread. This is commonly used for long-format twitter and meta threads posts to allow authored content to span multiple threads. Threads are represented as a list of replies, each replying to the previous one. The first item in the list is the root post of the thread and should match the top-level `text` on the post input; the remaining items are replies.',
										properties: {
											assets: {
												type: 'array',
												description:
													'Ordered list of assets on this threaded post.',
												items: {
													type: 'object',
													description:
														"A single entity's asset. Exactly one variant must be provided.",
													properties: {
														document: {
															type: 'object',
															description: 'Document asset.',
															properties: {
																thumbnailUrl: {
																	type: 'string',
																	description:
																		'Document thumbnail URL. Required when **Document** is provided.',
																},
																url: {
																	type: 'string',
																	description:
																		'Document URL. Required when **Document** is provided.',
																},
															},
															required: [],
														},
														image: {
															type: 'object',
															description: 'Image asset.',
															properties: {
																metadata: {
																	type: 'object',
																	description:
																		'Image specific metadata.',
																	properties: {
																		altText: {
																			type: 'string',
																			description:
																				'Alternative text for accessibility. Required when **Metadata** is provided.',
																		},
																		animatedThumbnail: {
																			type: 'string',
																			description:
																				'Animated thumbnail URL.',
																		},
																		userTags: {
																			type: 'array',
																			description:
																				"Accounts to tag at specific points on the image. Each tag's x/y position uses normalized 0.0-1.0 coordinates - see UserTagInput.",
																			items: {
																				type: 'object',
																				description:
																					'User tag in the image.',
																				properties: {
																					handle: {
																						type: 'string',
																						description:
																							'The handle (username) of the account to tag, without the leading @. Required for each item.',
																					},
																					x: {
																						type: 'number',
																						description:
																							'Horizontal position of the tag as a normalized decimal float between 0.0 and 1.0 - the fraction of the image width from the left edge (0.5 is the horizontal center). Pass a number, not a string, and do not use pixel coordinates; to convert, divide the pixel X by the image width. Required for each item.',
																					},
																					y: {
																						type: 'number',
																						description:
																							'Vertical position of the tag as a normalized decimal float between 0.0 and 1.0 - the fraction of the image height from the top edge (0.5 is the vertical center). Pass a number, not a string, and do not use pixel coordinates; to convert, divide the pixel Y by the image height. Required for each item.',
																					},
																				},
																				required: [],
																			},
																		},
																	},
																	required: [],
																},
																thumbnailUrl: {
																	type: 'string',
																	description:
																		'URL to the static thumbnail of the asset.',
																},
																url: {
																	type: 'string',
																	description:
																		'URL to the file source. Required when **Image** is provided.',
																},
															},
															required: [],
														},
														video: {
															type: 'object',
															description: 'Video asset.',
															properties: {
																metadata: {
																	type: 'object',
																	description:
																		'Video specific metadata.',
																	properties: {
																		thumbnailOffset: {
																			type: 'number',
																			description:
																				'Offset of the thumbnail chosen for the video, in ms.',
																		},
																	},
																	required: [],
																},
																thumbnailUrl: {
																	type: 'string',
																	description:
																		'Do not use: social networks do not accept custom video thumbnail images, and the API rejects video assets that set this field. To choose the video thumbnail, set `metadata.thumbnailOffset` to select a frame from the video (supported for Instagram, TikTok, and Pinterest only).',
																},
																url: {
																	type: 'string',
																	description:
																		'URL to the file source. Required when **Video** is provided.',
																},
															},
															required: [],
														},
													},
													required: [],
												},
											},
											metadata: {
												type: 'object',
												description:
													'Service-specific fields for this threaded post.',
												properties: {
													bluesky: {
														type: 'object',
														description:
															'Bluesky fields for this thread item.',
														properties: {
															linkAttachment: {
																type: 'object',
																description:
																	'Link attachment. Mutually exclusive with a non-empty `assets` array — input providing both is rejected.',
																properties: {
																	description: {
																		type: 'string',
																		description:
																			'Description shown on the link card.',
																	},
																	thumbnail: {
																		type: 'object',
																		description:
																			'Thumbnail shown on the link card.',
																		properties: {
																			url: {
																				type: 'string',
																				description:
																					'URL of the thumbnail image. Required when **Thumbnail** is provided.',
																			},
																		},
																		required: [],
																	},
																	url: {
																		type: 'string',
																		description:
																			'URL that the link asset has been built from. Required when **Link attachment** is provided.',
																	},
																},
																required: [],
															},
														},
														required: [],
													},
													threads: {
														type: 'object',
														description:
															'Threads fields for this thread item.',
														properties: {
															linkAttachment: {
																type: 'object',
																description:
																	'Link attachment. Mutually exclusive with a non-empty `assets` array — input providing both is rejected.',
																properties: {
																	description: {
																		type: 'string',
																		description:
																			'Description shown on the link card.',
																	},
																	thumbnail: {
																		type: 'object',
																		description:
																			'Thumbnail shown on the link card.',
																		properties: {
																			url: {
																				type: 'string',
																				description:
																					'URL of the thumbnail image. Required when **Thumbnail** is provided.',
																			},
																		},
																		required: [],
																	},
																	url: {
																		type: 'string',
																		description:
																			'URL that the link asset has been built from. Required when **Link attachment** is provided.',
																	},
																},
																required: [],
															},
														},
														required: [],
													},
												},
												required: [],
											},
											text: {
												type: 'string',
												description:
													'The text body content of the threaded post.',
											},
										},
										required: [],
									},
								},
							},
							required: [],
						},
						facebook: {
							type: 'object',
							description:
								'Metadata for Facebook post. Required on every edit of a Facebook post, even when only the text or schedule changes: send `type` again, as read from `getPost`, or Buffer rejects the edit with `Facebook posts require a type (post, story, or reel).`. Other fields left out keep their current value.',
							properties: {
								annotations: {
									type: 'array',
									description: 'Annotations representing entities in the text.',
									items: {
										type: 'object',
										description:
											'Annotation representing all the entities in the text.',
										properties: {
											content: {
												type: 'string',
												description:
													"The content of the annotation, e.g. '107509875938399'. Required for each item.",
											},
											indices: {
												type: 'array',
												description:
													'The indices of the annotation in the text, e.g. [6, 9] (from 6 to 9 characters in the text) Required for each item.',
												items: {
													type: 'number',
													description: 'A single indice.',
												},
											},
											text: {
												type: 'string',
												description:
													"The text representation of the annotation, eg 'Buffer'. Required for each item.",
											},
											url: {
												type: 'string',
												description:
													'The URL the annotation points to, e.g. https://www.facebook.com/107509875938399. Required for each item.',
											},
										},
										required: [],
									},
								},
								firstComment: {
									type: 'string',
									description:
										"Comment added to the post after it's published. Requires a paid Buffer plan.",
								},
								linkAttachment: {
									type: 'object',
									description:
										'Link attachment. Mutually exclusive with a non-empty `assets` array — input providing both is rejected.',
									properties: {
										description: {
											type: 'string',
											description: 'Description shown on the link card.',
										},
										thumbnail: {
											type: 'object',
											description: 'Thumbnail shown on the link card.',
											properties: {
												url: {
													type: 'string',
													description:
														'URL of the thumbnail image. Required when **Thumbnail** is provided.',
												},
											},
											required: [],
										},
										url: {
											type: 'string',
											description:
												'URL that the link asset has been built from. Required when **Link attachment** is provided.',
										},
									},
									required: [],
								},
								type: {
									type: 'string',
									description:
										'The type of the Facebook post: `post`, `reel` or `story`. Stories need at least one image or video. Required when **Facebook** is provided.',
									default: '',
									enum: ['', 'post', 'reel', 'story'],
								},
							},
							required: [],
						},
						google: {
							type: 'object',
							description:
								"Metadata for Google Business Profile post. Required on every edit of a Google Business post, even when only the text or schedule changes: send `type`, `title` and the block for that type (`detailsEvent`, `detailsOffer` or `detailsWhatsNew`) again, with the values from `getPost` `metadata` and `metadata.details`; a What's new post is rejected without its `button`. Deprecated by Buffer: it will be replaced by metadata for specific post types (update, offer and event).",
							properties: {
								detailsEvent: {
									type: 'object',
									description: 'Details of the Event metadata.',
									properties: {
										button: {
											type: 'string',
											description:
												'Action button. `none` publishes without a call-to-action. On edit, send the current value from `getPost`.',
											default: '',
											enum: [
												'',
												'book',
												'call',
												'learn_more',
												'none',
												'order',
												'shop',
												'signup',
											],
										},
										endDate: {
											type: 'string',
											description:
												'End date of the event. Required on create; on edit, send the current value from `getPost`. Use an ISO 8601 date-time with a time zone, for example `2026-12-01T10:00:00Z`.',
										},
										isFullDayEvent: {
											type: 'boolean',
											description:
												'Indicate whether the event has a start or end time. Required when **Details event** is provided.',
										},
										link: {
											type: 'string',
											description: 'Link to the action.',
										},
										startDate: {
											type: 'string',
											description:
												'Start date of the event. Required on create; on edit, send the current value from `getPost`. Use an ISO 8601 date-time with a time zone, for example `2026-12-01T10:00:00Z`.',
										},
									},
									required: [],
								},
								detailsOffer: {
									type: 'object',
									description: 'Details of the Offer metadata.',
									properties: {
										code: {
											type: 'string',
											description: 'Coupon code for the offer.',
										},
										endDate: {
											type: 'string',
											description:
												'End date of the offer. Required on create; on edit, send the current value from `getPost`. Use an ISO 8601 date-time with a time zone, for example `2026-12-01T10:00:00Z`.',
										},
										link: { type: 'string', description: 'Link to the offer.' },
										startDate: {
											type: 'string',
											description:
												'Start date of the offer. Required on create; on edit, send the current value from `getPost`. Use an ISO 8601 date-time with a time zone, for example `2026-12-01T10:00:00Z`.',
										},
										terms: {
											type: 'string',
											description: 'Terms and Conditions.',
										},
									},
									required: [],
								},
								detailsWhatsNew: {
									type: 'object',
									description: 'Details of the Whats new metadata.',
									properties: {
										button: {
											type: 'string',
											description:
												"Action button. `none` publishes without a call-to-action. Required on every edit of a What's new post: send the current value from `getPost`, or Buffer rejects the edit with `Google Business whats-new posts require button`.",
											default: '',
											enum: [
												'',
												'book',
												'call',
												'learn_more',
												'none',
												'order',
												'shop',
												'signup',
											],
										},
										link: {
											type: 'string',
											description: 'Link to the action.',
										},
									},
									required: [],
								},
								type: {
									type: 'string',
									description:
										'The channel-specific type of the post, eg, post, offer, event for Google Business Profile. Required when **Google** is provided.',
									default: '',
									enum: ['', 'event', 'offer', 'whats_new'],
								},
							},
							required: [],
						},
						instagram: {
							type: 'object',
							description:
								'Metadata for Instagram post. Required on every edit of an Instagram post: send `type` and `shouldShareToFeed` again, as read from `getPost`. Editing a scheduled Instagram post also needs `assets`.',
							properties: {
								firstComment: {
									type: 'string',
									description:
										"Comment added to the post after it's published. Requires a paid Buffer plan.",
								},
								geolocation: {
									type: 'object',
									description: 'Geolocation of the post.',
									properties: {
										id: {
											type: 'string',
											description: 'The id of this location.',
										},
										text: {
											type: 'string',
											description: 'The name of this location.',
										},
									},
									required: [],
								},
								isAiGenerated: {
									type: 'boolean',
									description: 'Whether the post discloses AI-generated content.',
								},
								link: {
									type: 'string',
									description: 'Shop Grid link for the post.',
								},
								shouldShareToFeed: {
									type: 'boolean',
									description:
										'Indicates whether post should be shared to feed. Required when **Instagram** is provided.',
								},
								stickerFields: {
									type: 'object',
									description: 'Sticker fields for reminder-based publishing.',
									properties: {
										music: {
											type: 'string',
											description: "Placeholder text for the post's music.",
										},
										other: {
											type: 'string',
											description:
												'Additional field for any other post content.',
										},
										products: {
											type: 'string',
											description:
												"Placeholder text for the post's linked products.",
										},
										text: {
											type: 'string',
											description: 'Text for the Story or Reel.',
										},
										topics: {
											type: 'string',
											description:
												"Placeholder text for the post's topics (Reels only)",
										},
									},
									required: [],
								},
								type: {
									type: 'string',
									description:
										'The type of the Instagram post: `post`, `reel` or `story`. Other values, such as `carousel`, are rejected. Required when **Instagram** is provided.',
									default: '',
									enum: ['', 'post', 'reel', 'story'],
								},
							},
							required: [],
						},
						linkedin: {
							type: 'object',
							description: 'Metadata for LinkedIn post.',
							properties: {
								annotations: {
									type: 'array',
									description: 'Annotations representing entities in the text.',
									items: {
										type: 'object',
										description:
											'Annotation representing all the entities in the text.',
										properties: {
											id: {
												type: 'string',
												description:
													'The id of the annotation, e.g. 1521226. Required for each item.',
											},
											entity: {
												type: 'string',
												description:
													'The entity of the annotation, e.g. urn:li:organization:1521226. Required for each item.',
											},
											length: {
												type: 'number',
												description:
													'The length of the annotation, e.g. 6. Required for each item.',
											},
											link: {
												type: 'string',
												description:
													'The link of the annotation, e.g. https://www.linkedin.com/company/bufferapp. Required for each item.',
											},
											localizedName: {
												type: 'string',
												description:
													'The localized name of the annotation, e.g. Buffer. Required for each item.',
											},
											start: {
												type: 'number',
												description:
													'The start of the annotation, e.g. 5. Required for each item.',
											},
											vanityName: {
												type: 'string',
												description:
													'The vanity name of the annotation, e.g. bufferapp. Required for each item.',
											},
										},
										required: [],
									},
								},
								firstComment: {
									type: 'string',
									description:
										"Comment added to the post after it's published. Requires a paid Buffer plan.",
								},
								linkAttachment: {
									type: 'object',
									description:
										'Link attachment. Mutually exclusive with a non-empty `assets` array — input providing both is rejected.',
									properties: {
										description: {
											type: 'string',
											description: 'Description shown on the link card.',
										},
										thumbnail: {
											type: 'object',
											description: 'Thumbnail shown on the link card.',
											properties: {
												url: {
													type: 'string',
													description:
														'URL of the thumbnail image. Required when **Thumbnail** is provided.',
												},
											},
											required: [],
										},
										url: {
											type: 'string',
											description:
												'URL that the link asset has been built from. Required when **Link attachment** is provided.',
										},
									},
									required: [],
								},
							},
							required: [],
						},
						mastodon: {
							type: 'object',
							description: 'Metadata for Mastodon post.',
							properties: {
								spoilerText: {
									type: 'string',
									description: 'Spoiler text hiding the root text of this post.',
								},
								thread: {
									type: 'array',
									description:
										'The ordered list of posts that make up the thread (not paginated). This array is the source of truth for what gets published: every post in the thread, including the root post, must be provided here. Posts are published in order, each replying to the previous one. The first item is the root post and should match the top-level `text` on the post input.',
									items: {
										type: 'object',
										description:
											'A post authored by the user which is posted to a thread. This is commonly used for long-format twitter and meta threads posts to allow authored content to span multiple threads. Threads are represented as a list of replies, each replying to the previous one. The first item in the list is the root post of the thread and should match the top-level `text` on the post input; the remaining items are replies.',
										properties: {
											assets: {
												type: 'array',
												description:
													'Ordered list of assets on this threaded post.',
												items: {
													type: 'object',
													description:
														"A single entity's asset. Exactly one variant must be provided.",
													properties: {
														document: {
															type: 'object',
															description: 'Document asset.',
															properties: {
																thumbnailUrl: {
																	type: 'string',
																	description:
																		'Document thumbnail URL. Required when **Document** is provided.',
																},
																url: {
																	type: 'string',
																	description:
																		'Document URL. Required when **Document** is provided.',
																},
															},
															required: [],
														},
														image: {
															type: 'object',
															description: 'Image asset.',
															properties: {
																metadata: {
																	type: 'object',
																	description:
																		'Image specific metadata.',
																	properties: {
																		altText: {
																			type: 'string',
																			description:
																				'Alternative text for accessibility. Required when **Metadata** is provided.',
																		},
																		animatedThumbnail: {
																			type: 'string',
																			description:
																				'Animated thumbnail URL.',
																		},
																		userTags: {
																			type: 'array',
																			description:
																				"Accounts to tag at specific points on the image. Each tag's x/y position uses normalized 0.0-1.0 coordinates - see UserTagInput.",
																			items: {
																				type: 'object',
																				description:
																					'User tag in the image.',
																				properties: {
																					handle: {
																						type: 'string',
																						description:
																							'The handle (username) of the account to tag, without the leading @. Required for each item.',
																					},
																					x: {
																						type: 'number',
																						description:
																							'Horizontal position of the tag as a normalized decimal float between 0.0 and 1.0 - the fraction of the image width from the left edge (0.5 is the horizontal center). Pass a number, not a string, and do not use pixel coordinates; to convert, divide the pixel X by the image width. Required for each item.',
																					},
																					y: {
																						type: 'number',
																						description:
																							'Vertical position of the tag as a normalized decimal float between 0.0 and 1.0 - the fraction of the image height from the top edge (0.5 is the vertical center). Pass a number, not a string, and do not use pixel coordinates; to convert, divide the pixel Y by the image height. Required for each item.',
																					},
																				},
																				required: [],
																			},
																		},
																	},
																	required: [],
																},
																thumbnailUrl: {
																	type: 'string',
																	description:
																		'URL to the static thumbnail of the asset.',
																},
																url: {
																	type: 'string',
																	description:
																		'URL to the file source. Required when **Image** is provided.',
																},
															},
															required: [],
														},
														video: {
															type: 'object',
															description: 'Video asset.',
															properties: {
																metadata: {
																	type: 'object',
																	description:
																		'Video specific metadata.',
																	properties: {
																		thumbnailOffset: {
																			type: 'number',
																			description:
																				'Offset of the thumbnail chosen for the video, in ms.',
																		},
																	},
																	required: [],
																},
																thumbnailUrl: {
																	type: 'string',
																	description:
																		'Do not use: social networks do not accept custom video thumbnail images, and the API rejects video assets that set this field. To choose the video thumbnail, set `metadata.thumbnailOffset` to select a frame from the video (supported for Instagram, TikTok, and Pinterest only).',
																},
																url: {
																	type: 'string',
																	description:
																		'URL to the file source. Required when **Video** is provided.',
																},
															},
															required: [],
														},
													},
													required: [],
												},
											},
											metadata: {
												type: 'object',
												description:
													'Service-specific fields for this threaded post.',
												properties: {
													bluesky: {
														type: 'object',
														description:
															'Bluesky fields for this thread item.',
														properties: {
															linkAttachment: {
																type: 'object',
																description:
																	'Link attachment. Mutually exclusive with a non-empty `assets` array — input providing both is rejected.',
																properties: {
																	description: {
																		type: 'string',
																		description:
																			'Description shown on the link card.',
																	},
																	thumbnail: {
																		type: 'object',
																		description:
																			'Thumbnail shown on the link card.',
																		properties: {
																			url: {
																				type: 'string',
																				description:
																					'URL of the thumbnail image. Required when **Thumbnail** is provided.',
																			},
																		},
																		required: [],
																	},
																	url: {
																		type: 'string',
																		description:
																			'URL that the link asset has been built from. Required when **Link attachment** is provided.',
																	},
																},
																required: [],
															},
														},
														required: [],
													},
													threads: {
														type: 'object',
														description:
															'Threads fields for this thread item.',
														properties: {
															linkAttachment: {
																type: 'object',
																description:
																	'Link attachment. Mutually exclusive with a non-empty `assets` array — input providing both is rejected.',
																properties: {
																	description: {
																		type: 'string',
																		description:
																			'Description shown on the link card.',
																	},
																	thumbnail: {
																		type: 'object',
																		description:
																			'Thumbnail shown on the link card.',
																		properties: {
																			url: {
																				type: 'string',
																				description:
																					'URL of the thumbnail image. Required when **Thumbnail** is provided.',
																			},
																		},
																		required: [],
																	},
																	url: {
																		type: 'string',
																		description:
																			'URL that the link asset has been built from. Required when **Link attachment** is provided.',
																	},
																},
																required: [],
															},
														},
														required: [],
													},
												},
												required: [],
											},
											text: {
												type: 'string',
												description:
													'The text body content of the threaded post.',
											},
										},
										required: [],
									},
								},
							},
							required: [],
						},
						pinterest: {
							type: 'object',
							description: 'Metadata for Pinterest post.',
							properties: {
								boardServiceId: {
									type: 'string',
									description:
										'The board ID of the Pin, can be obtained when fetching the channel details with the following query:\n```\nquery GetChannelWithSubprofiles {\nchannel(input: { id: "[CHANNEL_ID_HERE]" }) {\nmetadata {\n  ... on PinterestMetadata {\n    boards {\n      serviceId\n    }\n  }\n}\n}\n}\n```\nRequired on create; optional on edit (omitted preserves existing board).',
								},
								url: { type: 'string', description: 'The Pin destination link.' },
							},
							required: [],
						},
						substack: {
							type: 'object',
							description: 'Metadata for Substack post.',
							properties: {
								linkAttachment: {
									type: 'object',
									description:
										'Link attachment. Mutually exclusive with a non-empty `assets` array — input providing both is rejected.',
									properties: {
										description: {
											type: 'string',
											description: 'Description shown on the link card.',
										},
										thumbnail: {
											type: 'object',
											description: 'Thumbnail shown on the link card.',
											properties: {
												url: {
													type: 'string',
													description:
														'URL of the thumbnail image. Required when **Thumbnail** is provided.',
												},
											},
											required: [],
										},
										url: {
											type: 'string',
											description:
												'URL that the link asset has been built from. Required when **Link attachment** is provided.',
										},
									},
									required: [],
								},
							},
							required: [],
						},
						threads: {
							type: 'object',
							description: 'Metadata for Threads post.',
							properties: {
								linkAttachment: {
									type: 'object',
									description:
										'Link attachment. Mutually exclusive with a non-empty `assets` array — input providing both is rejected.',
									properties: {
										description: {
											type: 'string',
											description: 'Description shown on the link card.',
										},
										thumbnail: {
											type: 'object',
											description: 'Thumbnail shown on the link card.',
											properties: {
												url: {
													type: 'string',
													description:
														'URL of the thumbnail image. Required when **Thumbnail** is provided.',
												},
											},
											required: [],
										},
										url: {
											type: 'string',
											description:
												'URL that the link asset has been built from. Required when **Link attachment** is provided.',
										},
									},
									required: [],
								},
								locationId: {
									type: 'string',
									description: 'LocationId associated with the post.',
								},
								locationName: {
									type: 'string',
									description: 'Location name associated with the post.',
								},
								thread: {
									type: 'array',
									description:
										'The ordered list of posts that make up the thread (not paginated). This array is the source of truth for what gets published: every post in the thread, including the root post, must be provided here. Posts are published in order, each replying to the previous one. The first item is the root post and should match the top-level `text` on the post input.',
									items: {
										type: 'object',
										description:
											'A post authored by the user which is posted to a thread. This is commonly used for long-format twitter and meta threads posts to allow authored content to span multiple threads. Threads are represented as a list of replies, each replying to the previous one. The first item in the list is the root post of the thread and should match the top-level `text` on the post input; the remaining items are replies.',
										properties: {
											assets: {
												type: 'array',
												description:
													'Ordered list of assets on this threaded post.',
												items: {
													type: 'object',
													description:
														"A single entity's asset. Exactly one variant must be provided.",
													properties: {
														document: {
															type: 'object',
															description: 'Document asset.',
															properties: {
																thumbnailUrl: {
																	type: 'string',
																	description:
																		'Document thumbnail URL. Required when **Document** is provided.',
																},
																url: {
																	type: 'string',
																	description:
																		'Document URL. Required when **Document** is provided.',
																},
															},
															required: [],
														},
														image: {
															type: 'object',
															description: 'Image asset.',
															properties: {
																metadata: {
																	type: 'object',
																	description:
																		'Image specific metadata.',
																	properties: {
																		altText: {
																			type: 'string',
																			description:
																				'Alternative text for accessibility. Required when **Metadata** is provided.',
																		},
																		animatedThumbnail: {
																			type: 'string',
																			description:
																				'Animated thumbnail URL.',
																		},
																		userTags: {
																			type: 'array',
																			description:
																				"Accounts to tag at specific points on the image. Each tag's x/y position uses normalized 0.0-1.0 coordinates - see UserTagInput.",
																			items: {
																				type: 'object',
																				description:
																					'User tag in the image.',
																				properties: {
																					handle: {
																						type: 'string',
																						description:
																							'The handle (username) of the account to tag, without the leading @. Required for each item.',
																					},
																					x: {
																						type: 'number',
																						description:
																							'Horizontal position of the tag as a normalized decimal float between 0.0 and 1.0 - the fraction of the image width from the left edge (0.5 is the horizontal center). Pass a number, not a string, and do not use pixel coordinates; to convert, divide the pixel X by the image width. Required for each item.',
																					},
																					y: {
																						type: 'number',
																						description:
																							'Vertical position of the tag as a normalized decimal float between 0.0 and 1.0 - the fraction of the image height from the top edge (0.5 is the vertical center). Pass a number, not a string, and do not use pixel coordinates; to convert, divide the pixel Y by the image height. Required for each item.',
																					},
																				},
																				required: [],
																			},
																		},
																	},
																	required: [],
																},
																thumbnailUrl: {
																	type: 'string',
																	description:
																		'URL to the static thumbnail of the asset.',
																},
																url: {
																	type: 'string',
																	description:
																		'URL to the file source. Required when **Image** is provided.',
																},
															},
															required: [],
														},
														video: {
															type: 'object',
															description: 'Video asset.',
															properties: {
																metadata: {
																	type: 'object',
																	description:
																		'Video specific metadata.',
																	properties: {
																		thumbnailOffset: {
																			type: 'number',
																			description:
																				'Offset of the thumbnail chosen for the video, in ms.',
																		},
																	},
																	required: [],
																},
																thumbnailUrl: {
																	type: 'string',
																	description:
																		'Do not use: social networks do not accept custom video thumbnail images, and the API rejects video assets that set this field. To choose the video thumbnail, set `metadata.thumbnailOffset` to select a frame from the video (supported for Instagram, TikTok, and Pinterest only).',
																},
																url: {
																	type: 'string',
																	description:
																		'URL to the file source. Required when **Video** is provided.',
																},
															},
															required: [],
														},
													},
													required: [],
												},
											},
											metadata: {
												type: 'object',
												description:
													'Service-specific fields for this threaded post.',
												properties: {
													bluesky: {
														type: 'object',
														description:
															'Bluesky fields for this thread item.',
														properties: {
															linkAttachment: {
																type: 'object',
																description:
																	'Link attachment. Mutually exclusive with a non-empty `assets` array — input providing both is rejected.',
																properties: {
																	description: {
																		type: 'string',
																		description:
																			'Description shown on the link card.',
																	},
																	thumbnail: {
																		type: 'object',
																		description:
																			'Thumbnail shown on the link card.',
																		properties: {
																			url: {
																				type: 'string',
																				description:
																					'URL of the thumbnail image. Required when **Thumbnail** is provided.',
																			},
																		},
																		required: [],
																	},
																	url: {
																		type: 'string',
																		description:
																			'URL that the link asset has been built from. Required when **Link attachment** is provided.',
																	},
																},
																required: [],
															},
														},
														required: [],
													},
													threads: {
														type: 'object',
														description:
															'Threads fields for this thread item.',
														properties: {
															linkAttachment: {
																type: 'object',
																description:
																	'Link attachment. Mutually exclusive with a non-empty `assets` array — input providing both is rejected.',
																properties: {
																	description: {
																		type: 'string',
																		description:
																			'Description shown on the link card.',
																	},
																	thumbnail: {
																		type: 'object',
																		description:
																			'Thumbnail shown on the link card.',
																		properties: {
																			url: {
																				type: 'string',
																				description:
																					'URL of the thumbnail image. Required when **Thumbnail** is provided.',
																			},
																		},
																		required: [],
																	},
																	url: {
																		type: 'string',
																		description:
																			'URL that the link asset has been built from. Required when **Link attachment** is provided.',
																	},
																},
																required: [],
															},
														},
														required: [],
													},
												},
												required: [],
											},
											text: {
												type: 'string',
												description:
													'The text body content of the threaded post.',
											},
										},
										required: [],
									},
								},
								topic: {
									type: 'string',
									description: 'Topic associated with the post.',
								},
								type: {
									type: 'string',
									description: 'The type of the post.',
									default: '',
									enum: [
										'',
										'carousel',
										'event',
										'ghost_post',
										'offer',
										'post',
										'reel',
										'short',
										'story',
										'thread',
										'whats_new',
									],
								},
							},
							required: [],
						},
						tiktok: {
							type: 'object',
							description: 'Metadata for TikTok post.',
							properties: {
								isAiGenerated: {
									type: 'boolean',
									description:
										'Whether the post discloses AI-generated content. Applies to video posts only: photo posts reject `true`, `false` is accepted.',
								},
							},
							required: [],
						},
						twitter: {
							type: 'object',
							description: 'Metadata for Twitter post.',
							properties: {
								isAiGenerated: {
									type: 'boolean',
									description:
										'Whether the post discloses AI-generated content (original tweets only, never retweets)',
								},
								retweet: {
									type: 'object',
									description: 'The details of the tweet being retweeted.',
									properties: {
										id: {
											type: 'string',
											description:
												'Retweet ID. Required when **Retweet** is provided.',
										},
										comment: {
											type: 'string',
											description:
												'Optional user comment shown above the embedded retweet.',
										},
									},
									required: [],
								},
								thread: {
									type: 'array',
									description:
										'The ordered list of posts that make up the thread (not paginated). This array is the source of truth for what gets published: every post in the thread, including the root post, must be provided here. Posts are published in order, each replying to the previous one. The first item is the root post and should match the top-level `text` on the post input.',
									items: {
										type: 'object',
										description:
											'A post authored by the user which is posted to a thread. This is commonly used for long-format twitter and meta threads posts to allow authored content to span multiple threads. Threads are represented as a list of replies, each replying to the previous one. The first item in the list is the root post of the thread and should match the top-level `text` on the post input; the remaining items are replies.',
										properties: {
											assets: {
												type: 'array',
												description:
													'Ordered list of assets on this threaded post.',
												items: {
													type: 'object',
													description:
														"A single entity's asset. Exactly one variant must be provided.",
													properties: {
														document: {
															type: 'object',
															description: 'Document asset.',
															properties: {
																thumbnailUrl: {
																	type: 'string',
																	description:
																		'Document thumbnail URL. Required when **Document** is provided.',
																},
																url: {
																	type: 'string',
																	description:
																		'Document URL. Required when **Document** is provided.',
																},
															},
															required: [],
														},
														image: {
															type: 'object',
															description: 'Image asset.',
															properties: {
																metadata: {
																	type: 'object',
																	description:
																		'Image specific metadata.',
																	properties: {
																		altText: {
																			type: 'string',
																			description:
																				'Alternative text for accessibility. Required when **Metadata** is provided.',
																		},
																		animatedThumbnail: {
																			type: 'string',
																			description:
																				'Animated thumbnail URL.',
																		},
																		userTags: {
																			type: 'array',
																			description:
																				"Accounts to tag at specific points on the image. Each tag's x/y position uses normalized 0.0-1.0 coordinates - see UserTagInput.",
																			items: {
																				type: 'object',
																				description:
																					'User tag in the image.',
																				properties: {
																					handle: {
																						type: 'string',
																						description:
																							'The handle (username) of the account to tag, without the leading @. Required for each item.',
																					},
																					x: {
																						type: 'number',
																						description:
																							'Horizontal position of the tag as a normalized decimal float between 0.0 and 1.0 - the fraction of the image width from the left edge (0.5 is the horizontal center). Pass a number, not a string, and do not use pixel coordinates; to convert, divide the pixel X by the image width. Required for each item.',
																					},
																					y: {
																						type: 'number',
																						description:
																							'Vertical position of the tag as a normalized decimal float between 0.0 and 1.0 - the fraction of the image height from the top edge (0.5 is the vertical center). Pass a number, not a string, and do not use pixel coordinates; to convert, divide the pixel Y by the image height. Required for each item.',
																					},
																				},
																				required: [],
																			},
																		},
																	},
																	required: [],
																},
																thumbnailUrl: {
																	type: 'string',
																	description:
																		'URL to the static thumbnail of the asset.',
																},
																url: {
																	type: 'string',
																	description:
																		'URL to the file source. Required when **Image** is provided.',
																},
															},
															required: [],
														},
														video: {
															type: 'object',
															description: 'Video asset.',
															properties: {
																metadata: {
																	type: 'object',
																	description:
																		'Video specific metadata.',
																	properties: {
																		thumbnailOffset: {
																			type: 'number',
																			description:
																				'Offset of the thumbnail chosen for the video, in ms.',
																		},
																	},
																	required: [],
																},
																thumbnailUrl: {
																	type: 'string',
																	description:
																		'Do not use: social networks do not accept custom video thumbnail images, and the API rejects video assets that set this field. To choose the video thumbnail, set `metadata.thumbnailOffset` to select a frame from the video (supported for Instagram, TikTok, and Pinterest only).',
																},
																url: {
																	type: 'string',
																	description:
																		'URL to the file source. Required when **Video** is provided.',
																},
															},
															required: [],
														},
													},
													required: [],
												},
											},
											metadata: {
												type: 'object',
												description:
													'Service-specific fields for this threaded post.',
												properties: {
													bluesky: {
														type: 'object',
														description:
															'Bluesky fields for this thread item.',
														properties: {
															linkAttachment: {
																type: 'object',
																description:
																	'Link attachment. Mutually exclusive with a non-empty `assets` array — input providing both is rejected.',
																properties: {
																	description: {
																		type: 'string',
																		description:
																			'Description shown on the link card.',
																	},
																	thumbnail: {
																		type: 'object',
																		description:
																			'Thumbnail shown on the link card.',
																		properties: {
																			url: {
																				type: 'string',
																				description:
																					'URL of the thumbnail image. Required when **Thumbnail** is provided.',
																			},
																		},
																		required: [],
																	},
																	url: {
																		type: 'string',
																		description:
																			'URL that the link asset has been built from. Required when **Link attachment** is provided.',
																	},
																},
																required: [],
															},
														},
														required: [],
													},
													threads: {
														type: 'object',
														description:
															'Threads fields for this thread item.',
														properties: {
															linkAttachment: {
																type: 'object',
																description:
																	'Link attachment. Mutually exclusive with a non-empty `assets` array — input providing both is rejected.',
																properties: {
																	description: {
																		type: 'string',
																		description:
																			'Description shown on the link card.',
																	},
																	thumbnail: {
																		type: 'object',
																		description:
																			'Thumbnail shown on the link card.',
																		properties: {
																			url: {
																				type: 'string',
																				description:
																					'URL of the thumbnail image. Required when **Thumbnail** is provided.',
																			},
																		},
																		required: [],
																	},
																	url: {
																		type: 'string',
																		description:
																			'URL that the link asset has been built from. Required when **Link attachment** is provided.',
																	},
																},
																required: [],
															},
														},
														required: [],
													},
												},
												required: [],
											},
											text: {
												type: 'string',
												description:
													'The text body content of the threaded post.',
											},
										},
										required: [],
									},
								},
							},
							required: [],
						},
						youtube: {
							type: 'object',
							description:
								'Metadata for YouTube post. Required on every edit of a YouTube post: send `title` and `categoryId` again, as read from `getPost`, even when only the text or schedule changes.',
							properties: {
								categoryId: {
									type: 'string',
									description:
										'Required on every edit, together with `title`. YouTube Category ID, one ID of this list: ID: 1 -> Film & Animation ID: 2 -> Autos & Vehicles ID: 10 -> Music ID: 15 -> Pets & Animals ID: 17 -> Sports ID: 19 -> Travel & Events ID: 20 -> Gaming ID: 22 -> People & Blogs ID: 23 -> Comedy ID: 24 -> Entertainment ID: 25 -> News & Politics ID: 26 -> Howto & Style ID: 27 -> Education ID: 28 -> Science & Technology ID: 29 -> Nonprofits & Activism',
								},
								embeddable: {
									type: 'boolean',
									description:
										'Indicates whether the video allows embedding (default: true)',
								},
								isAiGenerated: {
									type: 'boolean',
									description: 'Whether the post discloses AI-generated content.',
								},
								license: {
									type: 'string',
									description: 'Video license (default: youtube)',
									default: '',
									enum: ['', 'creativeCommon', 'youtube'],
								},
								madeForKids: {
									type: 'boolean',
									description:
										'Indicates whether the video is suitable for kids (default: false)',
								},
								notifySubscribers: {
									type: 'boolean',
									description:
										'Indicates whether to notify subscribers on publish video (default: true)',
								},
								privacy: {
									type: 'string',
									description: 'Privacy setting for post (default: public)',
									default: '',
									enum: ['', 'private', 'public', 'unlisted'],
								},
							},
							required: [],
						},
					},
					required: [],
				},
				mode: {
					type: 'string',
					description:
						'How the post is being scheduled. Omit the field or pass null to make no scheduling change — null does not clear or reset the schedule: a scheduled post keeps its current share mode, queue slot, and any custom time, and the edit applies only the other provided fields. Pass a non-null ShareMode to apply that mode.',
					default: '',
					enum: ['', 'addToQueue', 'customScheduled', 'shareNext', 'shareNow'],
				},
				removeAllAssets: {
					type: 'boolean',
					description:
						'If true, removes all assets from the post and ignores `assets`. Send `text` with it, because Buffer rejects an edit that has neither text nor assets.',
				},
				removeAllTags: {
					type: 'boolean',
					description:
						'If true, removes all tags from the post and ignores `tagIds`. Send `text` or `assets` with it, because Buffer rejects an edit that has neither.',
				},
				saveToDraft: {
					type: 'boolean',
					description:
						"If true, saves the post as a draft instead of keeping it scheduled. When saving as draft:\n- Post status will be 'draft' instead of 'buffer'\n- The post will not be published until explicitly scheduled.",
				},
				schedulingType: {
					type: 'string',
					description:
						'Scheduling type to indicate notification publishing or automatic publishing.\n\nOmit it, or send null, to leave the post publishing the way it already does.',
					default: '',
					enum: ['', 'automatic', 'notification'],
				},
				tagIds: {
					type: 'array',
					description:
						"IDs of the tags that replace the post's tags. Leave empty to keep the current tags. To remove all tags, set `removeAllTags` to `true`.",
					items: { type: 'string', description: 'A single tag id.' },
				},
				text: {
					type: 'string',
					description:
						'New text of the post. Buffer rejects an edit that has neither `text` nor `assets` (`Post must have either text or media.`), on every network, even when only the tags, schedule, metadata or other fields change. Send the current text from `getPost` on every edit unless you also send `assets`; for a post without text, send its current `assets` instead. Leave empty to keep the current text; this endpoint cannot clear the text.\n\nNote: for threaded posts, this needs to match the first item in the `thread` array.',
				},
			},
			required: ['id'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				__typename: {
					type: 'string',
					description:
						"Always `PostActionSuccess`. Buffer's typed errors fail the call instead of being returned.",
				},
				post: {
					type: 'object',
					description: 'The edited post.',
					properties: {
						id: { type: 'string', description: 'The ID of the post.' },
						allowedActions: {
							type: 'array',
							description:
								'Indicates what actions the current account can perform on the post.',
							items: {
								type: 'string',
								description:
									'A single allowed action. One of: `addPostNote`, `addPostToQueue`, `approvePost`, `cancelPostRecurrence`, `copyPostLink`, `createPostRecurrence`, `deletePost`, `duplicatePost`, `editPostRecurrence`, `movePostToDraft`, `publishPostNext`, `publishPostNow`, `rejectPost`, `removePostScheduledTime`, `requestPostApproval`, `revertPostApprovalRequest`, `sharePostLink`, `updatePost`, `updatePostSchedule`, `updatePostTags`, `updateShopGridLink`, `viewPost`.',
							},
						},
						assets: {
							type: 'array',
							description: 'Assets.',
							items: {
								type: 'object',
								description: 'Asset interface with common fields.',
								properties: {
									__typename: {
										type: 'string',
										description:
											'Which variant this is: `ImageAsset`, `VideoAsset`, `DocumentAsset`.',
									},
									id: {
										type: 'string',
										description: 'The ID of the asset in the database.',
									},
									mimeType: {
										type: 'string',
										description: 'The MIME type of the asset.',
									},
									source: {
										type: 'string',
										description: 'URL to the file source.',
									},
									thumbnail: {
										type: 'string',
										description: 'URL to the static thumbnail of the asset.',
									},
									type: {
										type: 'string',
										description:
											'The type of the asset. One of: `document`, `image`, `video`.',
									},
									image: {
										type: 'object',
										description: 'Image specific metadata.',
										properties: {
											altText: {
												type: 'string',
												description: 'Alternative text for accessibility.',
											},
											animatedThumbnail: {
												type: 'string',
												description: 'Animated thumbnail URL.',
											},
											height: {
												type: 'number',
												description: 'Image height in pixels.',
											},
											isAnimated: {
												type: 'boolean',
												description: 'Is the image animated?',
											},
											userTags: {
												type: 'array',
												description: 'User tags in the image.',
												items: {
													type: 'object',
													description: 'User tag in the image.',
													properties: {
														handle: {
															type: 'string',
															description:
																'The handle (username) of the tagged account, without the leading @.',
														},
														x: {
															type: 'number',
															description:
																'Horizontal position of the tag as a normalized decimal float between 0.0 and 1.0 - the fraction of the image width from the left edge (0.5 is the horizontal center).',
														},
														y: {
															type: 'number',
															description:
																'Vertical position of the tag as a normalized decimal float between 0.0 and 1.0 - the fraction of the image height from the top edge (0.5 is the vertical center).',
														},
													},
													required: [],
												},
											},
											width: {
												type: 'number',
												description: 'Image width in pixels.',
											},
										},
										required: [],
									},
									video: {
										type: 'object',
										description: 'Video specific metadata.',
										properties: {
											audioCodec: {
												type: 'string',
												description: 'Audio codec.',
											},
											containerFormat: {
												type: 'string',
												description: 'Video container format.',
											},
											durationMs: {
												type: 'number',
												description: 'Video duration in seconds.',
											},
											fileSize: {
												type: 'number',
												description: 'Video fileSize in bytes.',
											},
											frameRate: {
												type: 'number',
												description: 'Video framerate.',
											},
											height: {
												type: 'number',
												description: 'Video height in pixels.',
											},
											isTranscodingRequired: {
												type: 'boolean',
												description:
													'Whether the video needs to be transcoded before it can be broadcasted.',
											},
											isVideoProcessing: {
												type: 'boolean',
												description:
													'Whether the video is currently being processed (transcoding in progress)',
											},
											rotationDegree: {
												type: 'number',
												description: 'Rotation degree.',
											},
											thumbnailOffset: {
												type: 'number',
												description:
													'Offset of the thumbnail chosen for the video, in ms.',
											},
											videoBitRate: {
												type: 'number',
												description: 'Video bitrate in kbps.',
											},
											videoCodec: {
												type: 'string',
												description: 'Video codec.',
											},
											width: {
												type: 'number',
												description: 'Video width in pixels.',
											},
										},
										required: [],
									},
									document: {
										type: 'object',
										description: 'Document specific metadata.',
										properties: {
											filesize: {
												type: 'number',
												description: 'Document fileSize in bytes.',
											},
											numPages: {
												type: 'number',
												description: 'Number of pages in the document.',
											},
											thumbnails: {
												type: 'array',
												description:
													'URLs to the static thumbnails of the document pages.',
												items: {
													type: 'string',
													description: 'A single thumbnail.',
												},
											},
										},
										required: [],
									},
								},
								required: [],
							},
						},
						author: {
							type: 'object',
							description: 'Represents the user who created the post.',
							properties: {
								id: {
									type: 'string',
									description: 'The unique identifier of the author.',
								},
								avatar: {
									type: 'string',
									description: 'The avatar URL of the author.',
								},
								email: {
									type: 'string',
									description: 'The email address of the author.',
								},
								isDeleted: {
									type: 'boolean',
									description: 'Indicates whether the author is a deleted.',
								},
								name: {
									type: 'string',
									description:
										'The name of the author. Null if the user has not yet set a name.',
								},
								urn: {
									type: 'string',
									description:
										'The Buffer account URN for this author, in the form `urn:buffer:account:<account-id>`. Null when the author is deleted or the account ID is missing or invalid. A URN identifies an account. It does not prove that the account exists, that the caller has access, or that the account can be mentioned.',
								},
							},
							required: [],
						},
						channelId: {
							type: 'string',
							description: 'Channel ID (faster than resolving the channnel.id)',
						},
						channelService: {
							type: 'string',
							description:
								'Channel service (faster than resolving the channnel.service) One of: `bluesky`, `facebook`, `googlebusiness`, `instagram`, `linkedin`, `mastodon`, `pinterest`, `startPage`, `substack`, `threads`, `tiktok`, `twitter`, `whatsapp`, `youtube`.',
						},
						contentItemId: {
							type: 'string',
							description:
								'The content item this post belongs to. Null when the post belongs to no content item.',
						},
						dueAt: {
							type: 'string',
							description: 'Date when the post is scheduled to be published.',
						},
						error: {
							type: 'object',
							description: 'Error.',
							properties: {
								message: {
									type: 'string',
									description: 'Error message to display.',
								},
								rawError: {
									type: 'string',
									description:
										'The original error from the publishing service (internal use only)',
								},
								supportUrl: {
									type: 'string',
									description:
										'Link to a help center article to help resolve the error.',
								},
							},
							required: [],
						},
						externalLink: {
							type: 'string',
							description: 'The external URL of the post at the destination service.',
						},
						ideaId: {
							type: 'string',
							description: 'Is set when the Post is generated from an Idea.',
						},
						isCustomScheduled: {
							type: 'boolean',
							description:
								'Indicates whether time to publish was manually selected by the user.',
						},
						metadata: {
							type: 'object',
							description:
								'Metadata of the post which differs based on the social network/service @see post.metadata.graphql.',
							properties: {
								__typename: {
									type: 'string',
									description:
										'Which variant of the result this is: `InstagramPostMetadata`, `FacebookPostMetadata`, `LinkedInPostMetadata`, `TwitterPostMetadata`, `PinterestPostMetadata`, `GoogleBusinessPostMetadata`, `YoutubePostMetadata`, `MastodonPostMetadata`, `TiktokPostMetadata`, `ThreadsPostMetadata`, `BlueskyPostMetadata`, `SubstackPostMetadata`.',
								},
								annotations: {
									type: 'array',
									description: 'Annotations representing entities in the text.',
									items: {
										type: 'object',
										description:
											'Annotation representing all the entities in the text.',
										properties: {
											content: {
												type: 'string',
												description:
													"The content of the annotation. Annotations can sometimes be different from the actual text content. E.g., Mastodon mentions have 'text: @buffer', but includes the server name in the content, 'content: @buffer@threads.net'.",
											},
											indices: {
												type: 'array',
												description:
													'The indices of the annotation in the text.',
												items: {
													type: 'number',
													description: 'A single indice.',
												},
											},
											text: {
												type: 'string',
												description:
													"The text representation of the annotation, eg '@buffer'.",
											},
											type: {
												type: 'string',
												description:
													'The type of the annotation. One of: `annotation`, `bold`, `bulletedListItem`, `cashtag`, `hashtag`, `heading`, `italic`, `mention`, `orderedListItem`, `strikethrough`, `url`.',
											},
											url: {
												type: 'string',
												description: 'The URL the annotation points to.',
											},
										},
										required: [],
									},
								},
								firstComment: {
									type: 'string',
									description: "Instagram post's first comment.",
								},
								geolocation: {
									type: 'object',
									description: 'Geolocation of the post.',
									properties: {
										id: {
											type: 'string',
											description: 'The id of this location.',
										},
										text: {
											type: 'string',
											description: 'The name of this location.',
										},
									},
									required: [],
								},
								isAiGenerated: {
									type: 'boolean',
									description: 'Whether the post discloses AI-generated content.',
								},
								link: {
									type: 'string',
									description: 'Shop Grid link for the post.',
								},
								shouldShareToFeed: {
									type: 'boolean',
									description: 'Indicates whether post should be shared to feed.',
								},
								stickerFields: {
									type: 'object',
									description: 'Sticker fields for reminder-based publishing.',
									properties: {
										music: {
											type: 'string',
											description: "Placeholder text for the post's music.",
										},
										other: {
											type: 'string',
											description:
												'Additional field for any other post content.',
										},
										products: {
											type: 'string',
											description:
												"Placeholder text for the post's linked products.",
										},
										text: {
											type: 'string',
											description: 'Text for the Story or Reel.',
										},
										topics: {
											type: 'string',
											description:
												"Placeholder text for the post's topics (Reels only)",
										},
									},
									required: [],
								},
								type: {
									type: 'string',
									description:
										'The channel-specific type of the post, eg, post, story, reel for Instagram. One of: `carousel`, `event`, `ghost_post`, `offer`, `post`, `reel`, `short`, `story`, `thread`, `whats_new`.',
								},
								linkAttachment: {
									type: 'object',
									description: 'Link attachment.',
									properties: {
										expandedUrl: {
											type: 'string',
											description:
												'Full URL that the link asset has been built from.',
										},
										text: {
											type: 'string',
											description: 'Description for the scraped link.',
										},
										thumbnail: {
											type: 'string',
											description:
												'Selected thumbnail for this link preview.',
										},
										thumbnails: {
											type: 'array',
											description:
												'Thumbnails of media available in the link.',
											items: {
												type: 'string',
												description: 'A single thumbnail.',
											},
										},
										url: {
											type: 'string',
											description:
												'URL that the link asset has been built from.',
										},
									},
									required: [],
								},
								retweet: {
									type: 'object',
									description: 'The details of the tweet being retweeted.',
									properties: {
										id: { type: 'string', description: 'Retweet ID.' },
										text: {
											type: 'string',
											description: 'Text of the original tweet.',
										},
										thumbnails: {
											type: 'array',
											description:
												'Thumbnails to media available in the link.',
											items: {
												type: 'string',
												description: 'A single thumbnail.',
											},
										},
										url: {
											type: 'string',
											description: 'Link to original tweet.',
										},
										user: {
											type: 'object',
											description: 'User who created the original tweet.',
											properties: {
												avatar: {
													type: 'string',
													description:
														'Avatar of the user who created the original Tweet.',
												},
												name: {
													type: 'string',
													description:
														'Name of the user who created the original Tweet.',
												},
												username: {
													type: 'string',
													description:
														'Username of the user who created the original Tweet.',
												},
											},
											required: [],
										},
										createdAt: {
											type: 'string',
											description:
												'Date when the original tweet was created.',
										},
									},
									required: [],
								},
								thread: {
									type: 'array',
									description: 'The list of threaded posts (not paginated)',
									items: {
										type: 'object',
										description:
											'A post authored by the user which is posted to a thread. This is commonly used for long-format twitter and meta threads posts to allow authored content to span multiple threads. Threads are represented as a list of replies, each replying to the previous one.',
										properties: {
											assets: {
												type: 'array',
												description: 'Media assets of the threaded post.',
												items: {
													type: 'object',
													description:
														'Asset interface with common fields.',
													properties: {
														__typename: {
															type: 'string',
															description:
																'Which variant this is: `ImageAsset`, `VideoAsset`, `DocumentAsset`.',
														},
														id: {
															type: 'string',
															description:
																'The ID of the asset in the database.',
														},
														mimeType: {
															type: 'string',
															description:
																'The MIME type of the asset.',
														},
														source: {
															type: 'string',
															description: 'URL to the file source.',
														},
														thumbnail: {
															type: 'string',
															description:
																'URL to the static thumbnail of the asset.',
														},
														type: {
															type: 'string',
															description:
																'The type of the asset. One of: `document`, `image`, `video`.',
														},
														image: {
															type: 'object',
															description: 'Image specific metadata.',
															properties: {
																altText: {
																	type: 'string',
																	description:
																		'Alternative text for accessibility.',
																},
																animatedThumbnail: {
																	type: 'string',
																	description:
																		'Animated thumbnail URL.',
																},
																height: {
																	type: 'number',
																	description:
																		'Image height in pixels.',
																},
																isAnimated: {
																	type: 'boolean',
																	description:
																		'Is the image animated?',
																},
																userTags: {
																	type: 'array',
																	description:
																		'User tags in the image.',
																	items: {
																		type: 'object',
																		description:
																			'User tag in the image.',
																		properties: {
																			handle: {
																				type: 'string',
																				description:
																					'The handle (username) of the tagged account, without the leading @.',
																			},
																			x: {
																				type: 'number',
																				description:
																					'Horizontal position of the tag as a normalized decimal float between 0.0 and 1.0 - the fraction of the image width from the left edge (0.5 is the horizontal center).',
																			},
																			y: {
																				type: 'number',
																				description:
																					'Vertical position of the tag as a normalized decimal float between 0.0 and 1.0 - the fraction of the image height from the top edge (0.5 is the vertical center).',
																			},
																		},
																		required: [],
																	},
																},
																width: {
																	type: 'number',
																	description:
																		'Image width in pixels.',
																},
															},
															required: [],
														},
														video: {
															type: 'object',
															description: 'Video specific metadata.',
															properties: {
																audioCodec: {
																	type: 'string',
																	description: 'Audio codec.',
																},
																containerFormat: {
																	type: 'string',
																	description:
																		'Video container format.',
																},
																durationMs: {
																	type: 'number',
																	description:
																		'Video duration in seconds.',
																},
																fileSize: {
																	type: 'number',
																	description:
																		'Video fileSize in bytes.',
																},
																frameRate: {
																	type: 'number',
																	description: 'Video framerate.',
																},
																height: {
																	type: 'number',
																	description:
																		'Video height in pixels.',
																},
																isTranscodingRequired: {
																	type: 'boolean',
																	description:
																		'Whether the video needs to be transcoded before it can be broadcasted.',
																},
																isVideoProcessing: {
																	type: 'boolean',
																	description:
																		'Whether the video is currently being processed (transcoding in progress)',
																},
																rotationDegree: {
																	type: 'number',
																	description: 'Rotation degree.',
																},
																thumbnailOffset: {
																	type: 'number',
																	description:
																		'Offset of the thumbnail chosen for the video, in ms.',
																},
																videoBitRate: {
																	type: 'number',
																	description:
																		'Video bitrate in kbps.',
																},
																videoCodec: {
																	type: 'string',
																	description: 'Video codec.',
																},
																width: {
																	type: 'number',
																	description:
																		'Video width in pixels.',
																},
															},
															required: [],
														},
														document: {
															type: 'object',
															description:
																'Document specific metadata.',
															properties: {
																filesize: {
																	type: 'number',
																	description:
																		'Document fileSize in bytes.',
																},
																numPages: {
																	type: 'number',
																	description:
																		'Number of pages in the document.',
																},
																thumbnails: {
																	type: 'array',
																	description:
																		'URLs to the static thumbnails of the document pages.',
																	items: {
																		type: 'string',
																		description:
																			'A single thumbnail.',
																	},
																},
															},
															required: [],
														},
													},
													required: [],
												},
											},
											metadata: {
												type: 'object',
												description:
													'Service-specific fields for this threaded post.',
												properties: {
													bluesky: {
														type: 'object',
														description:
															'Bluesky fields for this thread item.',
														properties: {
															linkAttachment: {
																type: 'object',
																description: 'Link attachment.',
																properties: {
																	expandedUrl: {
																		type: 'string',
																		description:
																			'Full URL that the link asset has been built from.',
																	},
																	text: {
																		type: 'string',
																		description:
																			'Description for the scraped link.',
																	},
																	thumbnail: {
																		type: 'string',
																		description:
																			'Selected thumbnail for this link preview.',
																	},
																	thumbnails: {
																		type: 'array',
																		description:
																			'Thumbnails of media available in the link.',
																		items: {
																			type: 'string',
																			description:
																				'A single thumbnail.',
																		},
																	},
																	url: {
																		type: 'string',
																		description:
																			'URL that the link asset has been built from.',
																	},
																},
																required: [],
															},
														},
														required: [],
													},
													threads: {
														type: 'object',
														description:
															'Threads fields for this thread item.',
														properties: {
															linkAttachment: {
																type: 'object',
																description: 'Link attachment.',
																properties: {
																	expandedUrl: {
																		type: 'string',
																		description:
																			'Full URL that the link asset has been built from.',
																	},
																	text: {
																		type: 'string',
																		description:
																			'Description for the scraped link.',
																	},
																	thumbnail: {
																		type: 'string',
																		description:
																			'Selected thumbnail for this link preview.',
																	},
																	thumbnails: {
																		type: 'array',
																		description:
																			'Thumbnails of media available in the link.',
																		items: {
																			type: 'string',
																			description:
																				'A single thumbnail.',
																		},
																	},
																	url: {
																		type: 'string',
																		description:
																			'URL that the link asset has been built from.',
																	},
																},
																required: [],
															},
														},
														required: [],
													},
												},
												required: [],
											},
											text: {
												type: 'string',
												description:
													'The text body content of the threaded post.',
											},
										},
										required: [],
									},
								},
								threadCount: {
									type: 'number',
									description: 'The number of threaded posts.',
								},
								board: {
									type: 'object',
									description: 'The board the Pin is saved to.',
									properties: {
										id: { type: 'string', description: 'The ID of the board.' },
										avatar: {
											type: 'string',
											description: 'The board avatar.',
										},
										description: {
											type: 'string',
											description: 'The board description.',
										},
										name: { type: 'string', description: 'The board name.' },
										serviceId: {
											type: 'string',
											description: 'The ID of the service.',
										},
										url: { type: 'string', description: 'The board URL.' },
									},
									required: [],
								},
								url: { type: 'string', description: 'The Pin destination link.' },
								details: {
									type: 'object',
									description: 'Details of the metadata.',
									properties: {
										__typename: {
											type: 'string',
											description:
												'Which variant of the result this is: `GoogleBusinessWhatsNewMetaData`, `GoogleBusinessOfferMetaData`, `GoogleBusinessEventMetaData`.',
										},
										button: {
											type: 'string',
											description:
												'Action button. One of: `book`, `call`, `learn_more`, `none`, `order`, `shop`, `signup`.',
										},
										link: {
											type: 'string',
											description: 'Link to the action.',
										},
										code: {
											type: 'string',
											description: 'Coupon code for the offer.',
										},
										endDate: {
											type: 'string',
											description: 'End date of the offer.',
										},
										startDate: {
											type: 'string',
											description: 'Start date of the offer.',
										},
										terms: {
											type: 'string',
											description: 'Terms and Conditions.',
										},
										isFullDayEvent: {
											type: 'boolean',
											description:
												'Indicate whether the event has a start or end time.',
										},
									},
									required: [],
								},
								category: {
									type: 'object',
									description: 'Post category.',
									properties: {
										categoryId: {
											type: 'string',
											description: 'ID of the YouTube video category.',
										},
									},
									required: [],
								},
								embeddable: {
									type: 'boolean',
									description: 'Indicates whether the video allows embedding.',
								},
								license: {
									type: 'string',
									description:
										'Video license. One of: `creativeCommon`, `youtube`.',
								},
								madeForKids: {
									type: 'boolean',
									description:
										'Indicates whether the video is suitable for kids.',
								},
								notifySubscribers: {
									type: 'boolean',
									description:
										'Indicates whether to notify subscribers on publish video.',
								},
								privacy: {
									type: 'string',
									description:
										'Privacy setting for post. One of: `private`, `public`, `unlisted`.',
								},
								spoilerText: {
									type: 'string',
									description: 'Spoiler text hiding the root text of this post.',
								},
								locationId: {
									type: 'string',
									description: 'LocationId associated with the post.',
								},
								locationName: {
									type: 'string',
									description: 'Location name associated with the post.',
								},
								topic: {
									type: 'string',
									description: 'Topic associated with the post.',
								},
							},
							required: [],
						},
						metrics: {
							type: 'array',
							description:
								'Metrics for the sent post. If post is not yet sent, this field will be null.',
							items: {
								type: 'object',
								description:
									'A single metric for a post (or an entry in an aggregated metrics response).',
								properties: {
									description: {
										type: 'string',
										description:
											'A human-readable description of what the metric represents.',
									},
									name: {
										type: 'string',
										description:
											'The human-readable name of the metric (e.g. "Reactions", "Eng. Rate").',
									},
									type: {
										type: 'string',
										description:
											"The type of metric. Cross-network metrics use unified naming (`reactions`, `comments`, etc.); network-specific metrics retain their network's vocabulary (`saves`, `quotes`, etc.). See `PostMetricType` for the full catalog including deprecated values. One of: `averageTimeWatched`, `clicks`, `comments`, `engagementRate`, `favorites`, `follows`, `freeSubscriptions`, `impressions`, `likes`, `link_clicks`, `other`, `paidSubscriptions`, `postCount`, `quotes`, `reach`, `reactions`, `reblogs`, `repins`, `replies`, `reposts`, `retweets`, `saves`, `shares`, `totalTimeWatched`, `viewers`, `views`.",
									},
									unit: {
										type: 'string',
										description:
											'The unit (count vs percentage) of `value`. One of: `count`, `percentage`.',
									},
									value: {
										type: 'number',
										description:
											'The metric value. Defaults to 0 when the network did not report the metric.',
									},
								},
								required: [],
							},
						},
						metricsUpdatedAt: {
							type: 'string',
							description:
								'Timestamp of when `metrics` were last refreshed from the network. Null until the daily ingestion job has processed the post. Buffer pulls fresh metrics once per day, so this can lag the network value by ~24h.',
						},
						notes: {
							type: 'array',
							description: 'Notes.',
							items: {
								type: 'object',
								description: 'Note entity.',
								properties: {
									id: {
										type: 'string',
										description: 'The unique identifier of the note.',
									},
									allowedActions: {
										type: 'array',
										description:
											'The allowed actions a user can perform on the note.',
										items: {
											type: 'string',
											description:
												'A single allowed action. One of: `deleteNote`, `reactToNote`, `updateNote`.',
										},
									},
									author: {
										type: 'object',
										description:
											'The author of the note - null if the user is deleted or left the organization.',
										properties: {
											id: {
												type: 'string',
												description: 'The unique identifier of the author.',
											},
											avatar: {
												type: 'string',
												description: 'The avatar URL of the author.',
											},
											email: {
												type: 'string',
												description: 'The email address of the author.',
											},
											isDeleted: {
												type: 'boolean',
												description:
													'Indicates whether the author is a deleted.',
											},
											name: {
												type: 'string',
												description:
													'The name of the author. Null if the user has not yet set a name.',
											},
											urn: {
												type: 'string',
												description:
													'The Buffer account URN for this author, in the form `urn:buffer:account:<account-id>`. Null when the author is deleted or the account ID is missing or invalid. A URN identifies an account. It does not prove that the account exists, that the caller has access, or that the account can be mentioned.',
											},
										},
										required: [],
									},
									text: {
										type: 'string',
										description: 'The content of the note.',
									},
									type: {
										type: 'string',
										description:
											'The type of the note. One of: `aiGenerated`, `bufferGenerated`, `userGenerated`.',
									},
									createdAt: {
										type: 'string',
										description: 'The date and time when the note was created.',
									},
									updatedAt: {
										type: 'string',
										description:
											'The date and time when the note was last edited.',
									},
								},
								required: [],
							},
						},
						notificationStatus: {
							type: 'string',
							description:
								'NotificationStatus: notified or markedAsPublished. One of: `markedAsPublished`, `notified`.',
						},
						schedulingType: {
							type: 'string',
							description:
								'How the post publishes: `notification` for a reminder that asks someone to publish it by hand, `automatic` for one the publishing workers send. One of: `automatic`, `notification`.',
						},
						sentAt: { type: 'string', description: 'Date when the post is published.' },
						sharedNow: {
							type: 'boolean',
							description:
								'Indicates whether the post was shared via publish now action.',
						},
						shareMode: {
							type: 'string',
							description:
								'Indicates the share mode of the post (e.g., addToQueue, shareNext, shareNow, customScheduled) One of: `addToQueue`, `customScheduled`, `shareNext`, `shareNow`.',
						},
						status: {
							type: 'string',
							description:
								'Status. One of: `draft`, `error`, `needs_approval`, `scheduled`, `sending`, `sent`.',
						},
						tags: {
							type: 'array',
							description: 'Tags - sorted by name in ascending order.',
							items: {
								type: 'object',
								description:
									'A label an organization applies to posts and ideas so they can be grouped and filtered together. Tags belong to the organization and are shared by everyone in it, rather than being per channel or per person.',
								properties: {
									id: {
										type: 'string',
										description: "The tag's unique identifier.",
									},
									color: {
										type: 'string',
										description:
											"The tag's color as a hex triplet, for example `#F523F1`. Use `colorName` where you need a stable identifier rather than a literal color.",
									},
									colorName: {
										type: 'string',
										description:
											'Stable Buffer palette identifier derived from `color`. Clients should map this value to platform- and theme-specific presentation, falling back to `color` when this field is null or unsupported. Returns null for custom or unrecognized colors. One of: `blue`, `blueLight`, `gray`, `grayLight`, `green`, `greenLight`, `orange`, `orangeLight`, `pink`, `pinkLight`, `purple`, `purpleLight`, `red`, `redLight`, `teal`, `tealLight`, `yellow`, `yellowLight`.',
									},
									isLocked: {
										type: 'boolean',
										description:
											"Whether the tag is locked.\n\nA tag locks when the organization holds more tags than its plan allows, typically after a downgrade. Buffer locks the excess rather than deleting it, so nothing is lost if the organization upgrades again.\n\nA locked tag **cannot be edited** — `updateTag` rejects it. It can still be read, deleted, and applied to posts through the API. Buffer's own apps also hide locked tags when picking a tag for a post; that is a client convention, not something the API enforces.\n\nLocking is recalculated when the organization's plan changes, and deleting an unlocked tag frees a slot for the oldest locked one.",
									},
									name: {
										type: 'string',
										description:
											"The tag's display name, for example `Summer sales`.",
									},
								},
								required: [],
							},
						},
						text: { type: 'string', description: 'Text content of the Post.' },
						via: {
							type: 'string',
							description:
								'Indicates if the post is created from Buffer or the API. One of: `api`, `buffer`, `network`.',
						},
						createdAt: {
							type: 'string',
							description: 'Date when the post was created.',
						},
						updatedAt: {
							type: 'string',
							description: 'Date when the post was updated.',
						},
					},
					required: [],
				},
			},
			required: [],
		},
	},
	{
		appName: 'buffer',
		appVersion: 3,
		endpointName: 'getChannel',
		label: 'Get a channel',
		description: 'Returns information about a specific channel by its ID.',
		context:
			'---\nname: getChannel\ndescription: Returns information about a specific channel by its ID.\n---\n\nRetrieves one channel with its posting schedule, posting goal and network-specific `metadata` (for example Pinterest boards). Get channel IDs with `listChannels`.\n\nAPI reference: [Buffer API reference](https://developers.buffer.com/reference.html)\n',
		accounts: {
			'buffer-basic': { scope: ['account:read'] },
			'buffer-oauth': { scope: ['account:read'] },
		},
		annotations: {
			readOnlyHint: true,
			destructiveHint: false,
			idempotentHint: true,
			openWorldHint: false,
			arbitraryCallHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				id: { type: 'string', description: 'The ID of the channel to be retrieved.' },
			},
			required: ['id'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description:
						'The ID of the channel Source: mapper from channel collection - channel._id Defined in: both proposals.',
				},
				allowedActions: {
					type: 'array',
					description:
						'The allowed actions for the current user Source: field resolver Defined in: new proposal.',
					items: {
						type: 'string',
						description:
							'A single allowed action. One of: `approvePosts`, `backfillChannel`, `exportInsights`, `interactWithTakeaways`, `manageCapabilities`, `manageChannelSettings`, `manageComments`, `manageDms`, `manageIntegrations`, `managePostingSchedule`, `manageUpdates`, `publishStartPage`, `readUpdates`, `reconnectChannel`, `removeChannel`, `scheduleUpdates`, `viewCapabilities`, `viewChannel`, `viewComments`, `viewDms`, `viewInsights`, `viewPublish`, `viewUpdates`.',
					},
				},
				avatar: {
					type: 'string',
					description:
						'The avatar URL of the channel Source: mapper from channel collection - channel.avatar Defined in: both proposals.',
				},
				descriptor: {
					type: 'string',
					description:
						"Formatted name of the channel service and type: e.g. 'Twitter Profile' or 'Facebook Page' Source: mapper from channel collection - channel.service and channel.type Defined in: current implementation.",
				},
				displayName: {
					type: 'string',
					description:
						'The display name of the channel - nullable (reason?) Source: mapper from channel collection - channel.displayName Defined in: current implementation.',
				},
				externalLink: {
					type: 'string',
					description:
						"The channel's URL on the social network (e.g. instagram.com/username or facebook.com/page) Source: field resolver Returns null if the channel is not supported.",
				},
				hasActiveMemberDevice: {
					type: 'boolean',
					description:
						'Whether at least one member of the orginization who have access to this channel also has a user device registered for push notifications.',
				},
				isDisconnected: {
					type: 'boolean',
					description:
						'Indicates if the channel is properly connected to Buffer Source: mapper from channel collection - channel.credentials.invalid Defined in: both proposals.',
				},
				isLocked: {
					type: 'boolean',
					description:
						"Indicates if the channel is locked - Locked channels can't be used for posting. A channel can be locked when the organization downgrades and reduces the channel quantity of their plan. Source: mapper from channel collection - channel.isLocked Defined in: both proposals.",
				},
				isNew: {
					type: 'boolean',
					description:
						'Indicates if the channel was recently created (in less than 10 seconds). This is used to determine the redirect modal after channel authorization Source: mapper from channel collection - channel.createdAt comparison with current time Defined in: current implementation.',
				},
				isQueuePaused: {
					type: 'boolean',
					description:
						"Indicates is the queue is paused for the channel. A paused queue means schedules posts won't be published. Source: Field resolver - From profiles collection - profile.paused Defined in: new proposal.",
				},
				linkShortening: {
					type: 'object',
					description: 'Link Shortening settings for the channel.',
					properties: {
						config: {
							type: 'object',
							description:
								'Configuration of link shortening integration. Null if disabled.',
							properties: {
								domain: {
									type: 'string',
									description:
										"Domain of the link shortener - eg buff.ly, dub.co, or the user's custom domain.",
								},
								name: {
									type: 'string',
									description:
										'Human readable string to describe the link shortening service.',
								},
							},
							required: [],
						},
						isEnabled: {
							type: 'boolean',
							description: 'If link shortening is enabled for the channel.',
						},
					},
					required: [],
				},
				metadata: {
					type: 'object',
					description:
						'Metadata or settings depending on the service type - such as the server URL for Mastodon or Location data for Facebook/GPB Source: Field resolver - From channel collection: channel.locationData + channel.serverURL | profile collection: profile.default_to_reminder Defined in: new proposal.',
					properties: {
						__typename: {
							type: 'string',
							description:
								'Which variant of the result this is: `InstagramMetadata`, `TiktokMetadata`, `YoutubeMetadata`, `PinterestMetadata`, `MastodonMetadata`, `BlueskyMetadata`, `GoogleBusinessMetadata`, `FacebookMetadata`, `TwitterMetadata`, `LinkedInMetadata`, `WhatsAppMetadata`.',
						},
						defaultToReminders: {
							type: 'boolean',
							description:
								'Indicates if we should default to reminder for Instagram Source: field resolver: profile.default_to_reminders.',
						},
						boards: {
							type: 'array',
							description: 'The list of boards the user has on Pinterest.',
							items: {
								type: 'object',
								description: 'A Pinterest board.',
								properties: {
									id: { type: 'string', description: 'The ID of the board.' },
									avatar: { type: 'string', description: 'The board avatar.' },
									description: {
										type: 'string',
										description: 'The board description.',
									},
									name: { type: 'string', description: 'The board name.' },
									serviceId: {
										type: 'string',
										description: 'The ID of the service.',
									},
									url: { type: 'string', description: 'The board URL.' },
								},
								required: [],
							},
						},
						maxCharacters: {
							type: 'number',
							description:
								"Maximum character limit allowed for this channel's server instance.",
						},
						serverUrl: {
							type: 'string',
							description: 'The instance of mastodon of the channel.',
						},
						locationData: {
							type: 'object',
							description:
								'Metadata about the location of the business associated with the channel. Only available for Facebook and GPB.',
							properties: {
								googleAccountId: {
									type: 'string',
									description: 'Google Account Id of the business.',
								},
								location: {
									type: 'string',
									description:
										'Location of the business associated with the channel.',
								},
								mapsLink: { type: 'string', description: 'Link to the map.' },
							},
							required: [],
						},
						subscriptionType: {
							type: 'string',
							description:
								'Indicates the type of subscription the user has on Twitter.',
						},
						shouldShowLinkedinAnalyticsRefreshBanner: {
							type: 'boolean',
							description:
								'Property parsed from scopes indicating whether the client should show the LinkedIn analytics refresh banner.',
						},
						businessPortfolioId: {
							type: 'string',
							description:
								'The Meta business portfolio that owns the WhatsApp Business Account.',
						},
						lastSubscribedAt: {
							type: 'string',
							description:
								'When Buffer last confirmed the WABA subscription. Null before confirmation.',
						},
						phoneNumberId: {
							type: 'string',
							description: "Meta's ID for the business phone.",
						},
						wabaId: {
							type: 'string',
							description: 'The WhatsApp Business Account that owns the phone.',
						},
					},
					required: [],
				},
				name: {
					type: 'string',
					description:
						'The name of the channel - the handle name, username, etc. Source: mapper from channel collection - channel.name Defined in: both proposals.',
				},
				organizationId: {
					type: 'string',
					description:
						'The organization ID of the channel Source: mapper from channel collection - channel.organizationId Defined in: both proposals.',
				},
				postingGoal: {
					type: 'object',
					description: 'The posting goal for the channel.',
					properties: {
						goal: {
							type: 'number',
							description: 'The target number of posts for this goal.',
						},
						periodEnd: {
							type: 'string',
							description: 'The end date of the period for this posting goal.',
						},
						periodStart: {
							type: 'string',
							description: 'The start date of the period for this posting goal.',
						},
						scheduledCount: {
							type: 'number',
							description:
								'The number of posts that are scheduled to be sent for this goal.',
						},
						sentCount: {
							type: 'number',
							description:
								'The number of posts that have been sent (published or ingested) for this goal.',
						},
						status: {
							type: 'string',
							description:
								'The current status of the posting goal. One of: `AtRisk`, `Hit`, `OnTrack`.',
						},
					},
					required: [],
				},
				postingSchedule: {
					type: 'array',
					description:
						'Provides the posting slots for each day of the week Source: field resolver based on profiles collection - getPostingSchedule.',
					items: {
						type: 'object',
						description: 'Posting schedule for a specific day of the week.',
						properties: {
							day: {
								type: 'string',
								description:
									'The day of the week: mon, tue, wed, thu, fri, sat, sun. One of: `fri`, `mon`, `sat`, `sun`, `thu`, `tue`, `wed`.',
							},
							paused: {
								type: 'boolean',
								description:
									'Indicates if this day is paused in the posting schedule.',
							},
							times: {
								type: 'array',
								description:
									'The times the channel is scheduled to post on the day: HH:MM.',
								items: { type: 'string', description: 'A single time.' },
							},
						},
						required: [],
					},
				},
				products: {
					type: 'array',
					description: 'Products that support a given channel.',
					items: {
						type: 'string',
						description:
							'A single product. One of: `analyze`, `buffer`, `comments`, `engage`, `publish`, `startPage`.',
					},
				},
				scopes: {
					type: 'array',
					description:
						"Scopes requested for a given channel - empty array if we don't have them tracked Source: mapper from channel collection - channel.credentials.scopes Defined in: current implementation.",
					items: { type: 'string', description: 'A single scope.' },
				},
				service: {
					type: 'string',
					description:
						'Represents the social network Source: mapper from channel collection - channel.serviceType Defined in: both proposals. One of: `bluesky`, `facebook`, `googlebusiness`, `instagram`, `linkedin`, `mastodon`, `pinterest`, `startPage`, `substack`, `threads`, `tiktok`, `twitter`, `whatsapp`, `youtube`.',
				},
				serviceId: {
					type: 'string',
					description:
						'Represents the external ID of the channel on social network API Source: mapper from channel collection - channel.serviceId Defined in: both proposals.',
				},
				showTrendingTopicSuggestions: {
					type: 'boolean',
					description:
						'Indicates if trending topic suggestions should be shown in the composer. When false, users can still access trends via the trending icon button. Defaults to true for backward compatibility. Source: Field resolver - From profiles collection - profile.show_trending_topic_suggestions.',
				},
				timezone: {
					type: 'string',
					description:
						'The timezone of the channel - Default if not set is Europe/London Source: field resolver based on profiles collection - timezone Defined in: both proposals.',
				},
				type: {
					type: 'string',
					description:
						'The type of the channel - Page, Profile, Business, Group, Account, etc. Source: mapper from channel collection - channel.type Defined in: both proposals. One of: `account`, `business`, `channel`, `group`, `page`, `profile`.',
				},
				createdAt: {
					type: 'string',
					description:
						'The creation date of the channel Source: mapper from channel collection - channel.createdAt Defined in: both proposals.',
				},
				updatedAt: {
					type: 'string',
					description:
						'The last time the channel was updated Source: mapper from channel collection - channel.updatedAt Defined in: both proposals.',
				},
			},
			required: [],
		},
	},
	{
		appName: 'buffer',
		appVersion: 3,
		endpointName: 'getDailyPostingLimits',
		label: 'List daily posting limits',
		description:
			'Returns a list of daily posting limits for the specified channels, showing how many posts each channel can still schedule on a day.',
		context:
			'---\nname: getDailyPostingLimits\ndescription: Returns a list of daily posting limits for the specified channels, showing how many posts each channel can still schedule on a day.\n---\n\nReturns, for each channel, how many posts are scheduled and sent on a day and whether the daily limit is reached. Get channel IDs with `listChannels`; all channels in one call must belong to the same organization.\n\n`date` defaults to today. `limit` is empty when the channel has no daily limit.\n\nAPI reference: [Buffer API reference](https://developers.buffer.com/reference.html)\n',
		accounts: {
			'buffer-basic': { scope: ['account:read', 'posts:read'] },
			'buffer-oauth': { scope: ['account:read', 'posts:read'] },
		},
		annotations: {
			readOnlyHint: true,
			destructiveHint: false,
			idempotentHint: true,
			openWorldHint: false,
			arbitraryCallHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				channelIds: {
					type: 'array',
					description:
						'List of channel IDs to check limits for. All channels must belong to the same organization.',
					items: { type: 'string', description: 'A single channel id.' },
				},
				date: {
					type: 'string',
					description:
						'The date to check limits for. Defaults to today if not provided. Use an ISO 8601 date-time with a time zone, for example `2026-12-01T10:00:00Z`. Buffer rejects date-only values and values without a time zone.',
				},
			},
			required: ['channelIds'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				dailyPostingLimits: {
					type: 'array',
					description: 'Posting limit status for each requested channel.',
					items: {
						type: 'object',
						description: 'Status of daily posting limits for a channel on a given day.',
						properties: {
							channelId: {
								type: 'string',
								description: 'The channel ID this status refers to.',
							},
							isAtLimit: {
								type: 'boolean',
								description:
									'Whether the channel has reached its daily posting limit.',
							},
							limit: {
								type: 'number',
								description:
									'The network daily posting limit. Null means unlimited.',
							},
							scheduled: {
								type: 'number',
								description: 'Number of posts scheduled for this day.',
							},
							sent: {
								type: 'number',
								description: 'Number of posts already sent on this day.',
							},
						},
						required: [],
					},
				},
			},
			required: [],
		},
	},
	{
		appName: 'buffer',
		appVersion: 3,
		endpointName: 'getPost',
		label: 'Get a post',
		description: 'Returns information about a specific post by its ID.',
		context:
			"---\nname: getPost\ndescription: Returns information about a specific post by its ID.\n---\n\nRetrieves one post with its assets, network options (`metadata`), tags, notes and, for sent posts, metrics.\n\n`metadata` contains the fields of the post's network only; `metadata.__typename` tells which one (for example `InstagramPostMetadata`). Get post IDs with `listPosts`.\n\nThe post's channel is returned as `channelId` and `channelService`; use `getChannel` for the channel details.\n\nAPI reference: [Buffer API reference](https://developers.buffer.com/reference.html)\n",
		accounts: {
			'buffer-basic': { scope: ['posts:read'] },
			'buffer-oauth': { scope: ['posts:read'] },
		},
		annotations: {
			readOnlyHint: true,
			destructiveHint: false,
			idempotentHint: true,
			openWorldHint: false,
			arbitraryCallHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				id: { type: 'string', description: 'The ID of the post to be retrieved.' },
			},
			required: ['id'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				id: { type: 'string', description: 'The ID of the post.' },
				allowedActions: {
					type: 'array',
					description:
						'Indicates what actions the current account can perform on the post.',
					items: {
						type: 'string',
						description:
							'A single allowed action. One of: `addPostNote`, `addPostToQueue`, `approvePost`, `cancelPostRecurrence`, `copyPostLink`, `createPostRecurrence`, `deletePost`, `duplicatePost`, `editPostRecurrence`, `movePostToDraft`, `publishPostNext`, `publishPostNow`, `rejectPost`, `removePostScheduledTime`, `requestPostApproval`, `revertPostApprovalRequest`, `sharePostLink`, `updatePost`, `updatePostSchedule`, `updatePostTags`, `updateShopGridLink`, `viewPost`.',
					},
				},
				assets: {
					type: 'array',
					description: 'Assets.',
					items: {
						type: 'object',
						description: 'Asset interface with common fields.',
						properties: {
							__typename: {
								type: 'string',
								description:
									'Which variant this is: `ImageAsset`, `VideoAsset`, `DocumentAsset`.',
							},
							id: {
								type: 'string',
								description: 'The ID of the asset in the database.',
							},
							mimeType: {
								type: 'string',
								description: 'The MIME type of the asset.',
							},
							source: { type: 'string', description: 'URL to the file source.' },
							thumbnail: {
								type: 'string',
								description: 'URL to the static thumbnail of the asset.',
							},
							type: {
								type: 'string',
								description:
									'The type of the asset. One of: `document`, `image`, `video`.',
							},
							image: {
								type: 'object',
								description: 'Image specific metadata.',
								properties: {
									altText: {
										type: 'string',
										description: 'Alternative text for accessibility.',
									},
									animatedThumbnail: {
										type: 'string',
										description: 'Animated thumbnail URL.',
									},
									height: {
										type: 'number',
										description: 'Image height in pixels.',
									},
									isAnimated: {
										type: 'boolean',
										description: 'Is the image animated?',
									},
									userTags: {
										type: 'array',
										description: 'User tags in the image.',
										items: {
											type: 'object',
											description: 'User tag in the image.',
											properties: {
												handle: {
													type: 'string',
													description:
														'The handle (username) of the tagged account, without the leading @.',
												},
												x: {
													type: 'number',
													description:
														'Horizontal position of the tag as a normalized decimal float between 0.0 and 1.0 - the fraction of the image width from the left edge (0.5 is the horizontal center).',
												},
												y: {
													type: 'number',
													description:
														'Vertical position of the tag as a normalized decimal float between 0.0 and 1.0 - the fraction of the image height from the top edge (0.5 is the vertical center).',
												},
											},
											required: [],
										},
									},
									width: {
										type: 'number',
										description: 'Image width in pixels.',
									},
								},
								required: [],
							},
							video: {
								type: 'object',
								description: 'Video specific metadata.',
								properties: {
									audioCodec: { type: 'string', description: 'Audio codec.' },
									containerFormat: {
										type: 'string',
										description: 'Video container format.',
									},
									durationMs: {
										type: 'number',
										description: 'Video duration in seconds.',
									},
									fileSize: {
										type: 'number',
										description: 'Video fileSize in bytes.',
									},
									frameRate: { type: 'number', description: 'Video framerate.' },
									height: {
										type: 'number',
										description: 'Video height in pixels.',
									},
									isTranscodingRequired: {
										type: 'boolean',
										description:
											'Whether the video needs to be transcoded before it can be broadcasted.',
									},
									isVideoProcessing: {
										type: 'boolean',
										description:
											'Whether the video is currently being processed (transcoding in progress)',
									},
									rotationDegree: {
										type: 'number',
										description: 'Rotation degree.',
									},
									thumbnailOffset: {
										type: 'number',
										description:
											'Offset of the thumbnail chosen for the video, in ms.',
									},
									videoBitRate: {
										type: 'number',
										description: 'Video bitrate in kbps.',
									},
									videoCodec: { type: 'string', description: 'Video codec.' },
									width: {
										type: 'number',
										description: 'Video width in pixels.',
									},
								},
								required: [],
							},
							document: {
								type: 'object',
								description: 'Document specific metadata.',
								properties: {
									filesize: {
										type: 'number',
										description: 'Document fileSize in bytes.',
									},
									numPages: {
										type: 'number',
										description: 'Number of pages in the document.',
									},
									thumbnails: {
										type: 'array',
										description:
											'URLs to the static thumbnails of the document pages.',
										items: {
											type: 'string',
											description: 'A single thumbnail.',
										},
									},
								},
								required: [],
							},
						},
						required: [],
					},
				},
				author: {
					type: 'object',
					description: 'Represents the user who created the post.',
					properties: {
						id: { type: 'string', description: 'The unique identifier of the author.' },
						avatar: { type: 'string', description: 'The avatar URL of the author.' },
						email: { type: 'string', description: 'The email address of the author.' },
						isDeleted: {
							type: 'boolean',
							description: 'Indicates whether the author is a deleted.',
						},
						name: {
							type: 'string',
							description:
								'The name of the author. Null if the user has not yet set a name.',
						},
						urn: {
							type: 'string',
							description:
								'The Buffer account URN for this author, in the form `urn:buffer:account:<account-id>`. Null when the author is deleted or the account ID is missing or invalid. A URN identifies an account. It does not prove that the account exists, that the caller has access, or that the account can be mentioned.',
						},
					},
					required: [],
				},
				channelId: {
					type: 'string',
					description: 'Channel ID (faster than resolving the channnel.id)',
				},
				channelService: {
					type: 'string',
					description:
						'Channel service (faster than resolving the channnel.service) One of: `bluesky`, `facebook`, `googlebusiness`, `instagram`, `linkedin`, `mastodon`, `pinterest`, `startPage`, `substack`, `threads`, `tiktok`, `twitter`, `whatsapp`, `youtube`.',
				},
				contentItemId: {
					type: 'string',
					description:
						'The content item this post belongs to. Null when the post belongs to no content item.',
				},
				dueAt: {
					type: 'string',
					description: 'Date when the post is scheduled to be published.',
				},
				error: {
					type: 'object',
					description: 'Error.',
					properties: {
						message: { type: 'string', description: 'Error message to display.' },
						rawError: {
							type: 'string',
							description:
								'The original error from the publishing service (internal use only)',
						},
						supportUrl: {
							type: 'string',
							description: 'Link to a help center article to help resolve the error.',
						},
					},
					required: [],
				},
				externalLink: {
					type: 'string',
					description: 'The external URL of the post at the destination service.',
				},
				ideaId: {
					type: 'string',
					description: 'Is set when the Post is generated from an Idea.',
				},
				isCustomScheduled: {
					type: 'boolean',
					description:
						'Indicates whether time to publish was manually selected by the user.',
				},
				metadata: {
					type: 'object',
					description:
						'Metadata of the post which differs based on the social network/service @see post.metadata.graphql.',
					properties: {
						__typename: {
							type: 'string',
							description:
								'Which variant of the result this is: `InstagramPostMetadata`, `FacebookPostMetadata`, `LinkedInPostMetadata`, `TwitterPostMetadata`, `PinterestPostMetadata`, `GoogleBusinessPostMetadata`, `YoutubePostMetadata`, `MastodonPostMetadata`, `TiktokPostMetadata`, `ThreadsPostMetadata`, `BlueskyPostMetadata`, `SubstackPostMetadata`.',
						},
						annotations: {
							type: 'array',
							description: 'Annotations representing entities in the text.',
							items: {
								type: 'object',
								description:
									'Annotation representing all the entities in the text.',
								properties: {
									content: {
										type: 'string',
										description:
											"The content of the annotation. Annotations can sometimes be different from the actual text content. E.g., Mastodon mentions have 'text: @buffer', but includes the server name in the content, 'content: @buffer@threads.net'.",
									},
									indices: {
										type: 'array',
										description: 'The indices of the annotation in the text.',
										items: { type: 'number', description: 'A single indice.' },
									},
									text: {
										type: 'string',
										description:
											"The text representation of the annotation, eg '@buffer'.",
									},
									type: {
										type: 'string',
										description:
											'The type of the annotation. One of: `annotation`, `bold`, `bulletedListItem`, `cashtag`, `hashtag`, `heading`, `italic`, `mention`, `orderedListItem`, `strikethrough`, `url`.',
									},
									url: {
										type: 'string',
										description: 'The URL the annotation points to.',
									},
								},
								required: [],
							},
						},
						firstComment: {
							type: 'string',
							description: "Instagram post's first comment.",
						},
						geolocation: {
							type: 'object',
							description: 'Geolocation of the post.',
							properties: {
								id: { type: 'string', description: 'The id of this location.' },
								text: { type: 'string', description: 'The name of this location.' },
							},
							required: [],
						},
						isAiGenerated: {
							type: 'boolean',
							description: 'Whether the post discloses AI-generated content.',
						},
						link: { type: 'string', description: 'Shop Grid link for the post.' },
						shouldShareToFeed: {
							type: 'boolean',
							description: 'Indicates whether post should be shared to feed.',
						},
						stickerFields: {
							type: 'object',
							description: 'Sticker fields for reminder-based publishing.',
							properties: {
								music: {
									type: 'string',
									description: "Placeholder text for the post's music.",
								},
								other: {
									type: 'string',
									description: 'Additional field for any other post content.',
								},
								products: {
									type: 'string',
									description: "Placeholder text for the post's linked products.",
								},
								text: {
									type: 'string',
									description: 'Text for the Story or Reel.',
								},
								topics: {
									type: 'string',
									description:
										"Placeholder text for the post's topics (Reels only)",
								},
							},
							required: [],
						},
						type: {
							type: 'string',
							description:
								'The channel-specific type of the post, eg, post, story, reel for Instagram. One of: `carousel`, `event`, `ghost_post`, `offer`, `post`, `reel`, `short`, `story`, `thread`, `whats_new`.',
						},
						linkAttachment: {
							type: 'object',
							description: 'Link attachment.',
							properties: {
								expandedUrl: {
									type: 'string',
									description:
										'Full URL that the link asset has been built from.',
								},
								text: {
									type: 'string',
									description: 'Description for the scraped link.',
								},
								thumbnail: {
									type: 'string',
									description: 'Selected thumbnail for this link preview.',
								},
								thumbnails: {
									type: 'array',
									description: 'Thumbnails of media available in the link.',
									items: { type: 'string', description: 'A single thumbnail.' },
								},
								url: {
									type: 'string',
									description: 'URL that the link asset has been built from.',
								},
							},
							required: [],
						},
						retweet: {
							type: 'object',
							description: 'The details of the tweet being retweeted.',
							properties: {
								id: { type: 'string', description: 'Retweet ID.' },
								text: {
									type: 'string',
									description: 'Text of the original tweet.',
								},
								thumbnails: {
									type: 'array',
									description: 'Thumbnails to media available in the link.',
									items: { type: 'string', description: 'A single thumbnail.' },
								},
								url: { type: 'string', description: 'Link to original tweet.' },
								user: {
									type: 'object',
									description: 'User who created the original tweet.',
									properties: {
										avatar: {
											type: 'string',
											description:
												'Avatar of the user who created the original Tweet.',
										},
										name: {
											type: 'string',
											description:
												'Name of the user who created the original Tweet.',
										},
										username: {
											type: 'string',
											description:
												'Username of the user who created the original Tweet.',
										},
									},
									required: [],
								},
								createdAt: {
									type: 'string',
									description: 'Date when the original tweet was created.',
								},
							},
							required: [],
						},
						thread: {
							type: 'array',
							description: 'The list of threaded posts (not paginated)',
							items: {
								type: 'object',
								description:
									'A post authored by the user which is posted to a thread. This is commonly used for long-format twitter and meta threads posts to allow authored content to span multiple threads. Threads are represented as a list of replies, each replying to the previous one.',
								properties: {
									assets: {
										type: 'array',
										description: 'Media assets of the threaded post.',
										items: {
											type: 'object',
											description: 'Asset interface with common fields.',
											properties: {
												__typename: {
													type: 'string',
													description:
														'Which variant this is: `ImageAsset`, `VideoAsset`, `DocumentAsset`.',
												},
												id: {
													type: 'string',
													description:
														'The ID of the asset in the database.',
												},
												mimeType: {
													type: 'string',
													description: 'The MIME type of the asset.',
												},
												source: {
													type: 'string',
													description: 'URL to the file source.',
												},
												thumbnail: {
													type: 'string',
													description:
														'URL to the static thumbnail of the asset.',
												},
												type: {
													type: 'string',
													description:
														'The type of the asset. One of: `document`, `image`, `video`.',
												},
												image: {
													type: 'object',
													description: 'Image specific metadata.',
													properties: {
														altText: {
															type: 'string',
															description:
																'Alternative text for accessibility.',
														},
														animatedThumbnail: {
															type: 'string',
															description: 'Animated thumbnail URL.',
														},
														height: {
															type: 'number',
															description: 'Image height in pixels.',
														},
														isAnimated: {
															type: 'boolean',
															description: 'Is the image animated?',
														},
														userTags: {
															type: 'array',
															description: 'User tags in the image.',
															items: {
																type: 'object',
																description:
																	'User tag in the image.',
																properties: {
																	handle: {
																		type: 'string',
																		description:
																			'The handle (username) of the tagged account, without the leading @.',
																	},
																	x: {
																		type: 'number',
																		description:
																			'Horizontal position of the tag as a normalized decimal float between 0.0 and 1.0 - the fraction of the image width from the left edge (0.5 is the horizontal center).',
																	},
																	y: {
																		type: 'number',
																		description:
																			'Vertical position of the tag as a normalized decimal float between 0.0 and 1.0 - the fraction of the image height from the top edge (0.5 is the vertical center).',
																	},
																},
																required: [],
															},
														},
														width: {
															type: 'number',
															description: 'Image width in pixels.',
														},
													},
													required: [],
												},
												video: {
													type: 'object',
													description: 'Video specific metadata.',
													properties: {
														audioCodec: {
															type: 'string',
															description: 'Audio codec.',
														},
														containerFormat: {
															type: 'string',
															description: 'Video container format.',
														},
														durationMs: {
															type: 'number',
															description:
																'Video duration in seconds.',
														},
														fileSize: {
															type: 'number',
															description: 'Video fileSize in bytes.',
														},
														frameRate: {
															type: 'number',
															description: 'Video framerate.',
														},
														height: {
															type: 'number',
															description: 'Video height in pixels.',
														},
														isTranscodingRequired: {
															type: 'boolean',
															description:
																'Whether the video needs to be transcoded before it can be broadcasted.',
														},
														isVideoProcessing: {
															type: 'boolean',
															description:
																'Whether the video is currently being processed (transcoding in progress)',
														},
														rotationDegree: {
															type: 'number',
															description: 'Rotation degree.',
														},
														thumbnailOffset: {
															type: 'number',
															description:
																'Offset of the thumbnail chosen for the video, in ms.',
														},
														videoBitRate: {
															type: 'number',
															description: 'Video bitrate in kbps.',
														},
														videoCodec: {
															type: 'string',
															description: 'Video codec.',
														},
														width: {
															type: 'number',
															description: 'Video width in pixels.',
														},
													},
													required: [],
												},
												document: {
													type: 'object',
													description: 'Document specific metadata.',
													properties: {
														filesize: {
															type: 'number',
															description:
																'Document fileSize in bytes.',
														},
														numPages: {
															type: 'number',
															description:
																'Number of pages in the document.',
														},
														thumbnails: {
															type: 'array',
															description:
																'URLs to the static thumbnails of the document pages.',
															items: {
																type: 'string',
																description: 'A single thumbnail.',
															},
														},
													},
													required: [],
												},
											},
											required: [],
										},
									},
									metadata: {
										type: 'object',
										description:
											'Service-specific fields for this threaded post.',
										properties: {
											bluesky: {
												type: 'object',
												description: 'Bluesky fields for this thread item.',
												properties: {
													linkAttachment: {
														type: 'object',
														description: 'Link attachment.',
														properties: {
															expandedUrl: {
																type: 'string',
																description:
																	'Full URL that the link asset has been built from.',
															},
															text: {
																type: 'string',
																description:
																	'Description for the scraped link.',
															},
															thumbnail: {
																type: 'string',
																description:
																	'Selected thumbnail for this link preview.',
															},
															thumbnails: {
																type: 'array',
																description:
																	'Thumbnails of media available in the link.',
																items: {
																	type: 'string',
																	description:
																		'A single thumbnail.',
																},
															},
															url: {
																type: 'string',
																description:
																	'URL that the link asset has been built from.',
															},
														},
														required: [],
													},
												},
												required: [],
											},
											threads: {
												type: 'object',
												description: 'Threads fields for this thread item.',
												properties: {
													linkAttachment: {
														type: 'object',
														description: 'Link attachment.',
														properties: {
															expandedUrl: {
																type: 'string',
																description:
																	'Full URL that the link asset has been built from.',
															},
															text: {
																type: 'string',
																description:
																	'Description for the scraped link.',
															},
															thumbnail: {
																type: 'string',
																description:
																	'Selected thumbnail for this link preview.',
															},
															thumbnails: {
																type: 'array',
																description:
																	'Thumbnails of media available in the link.',
																items: {
																	type: 'string',
																	description:
																		'A single thumbnail.',
																},
															},
															url: {
																type: 'string',
																description:
																	'URL that the link asset has been built from.',
															},
														},
														required: [],
													},
												},
												required: [],
											},
										},
										required: [],
									},
									text: {
										type: 'string',
										description: 'The text body content of the threaded post.',
									},
								},
								required: [],
							},
						},
						threadCount: {
							type: 'number',
							description: 'The number of threaded posts.',
						},
						board: {
							type: 'object',
							description: 'The board the Pin is saved to.',
							properties: {
								id: { type: 'string', description: 'The ID of the board.' },
								avatar: { type: 'string', description: 'The board avatar.' },
								description: {
									type: 'string',
									description: 'The board description.',
								},
								name: { type: 'string', description: 'The board name.' },
								serviceId: {
									type: 'string',
									description: 'The ID of the service.',
								},
								url: { type: 'string', description: 'The board URL.' },
							},
							required: [],
						},
						url: { type: 'string', description: 'The Pin destination link.' },
						details: {
							type: 'object',
							description: 'Details of the metadata.',
							properties: {
								__typename: {
									type: 'string',
									description:
										'Which variant of the result this is: `GoogleBusinessWhatsNewMetaData`, `GoogleBusinessOfferMetaData`, `GoogleBusinessEventMetaData`.',
								},
								button: {
									type: 'string',
									description:
										'Action button. One of: `book`, `call`, `learn_more`, `none`, `order`, `shop`, `signup`.',
								},
								link: { type: 'string', description: 'Link to the action.' },
								code: { type: 'string', description: 'Coupon code for the offer.' },
								endDate: { type: 'string', description: 'End date of the offer.' },
								startDate: {
									type: 'string',
									description: 'Start date of the offer.',
								},
								terms: { type: 'string', description: 'Terms and Conditions.' },
								isFullDayEvent: {
									type: 'boolean',
									description:
										'Indicate whether the event has a start or end time.',
								},
							},
							required: [],
						},
						category: {
							type: 'object',
							description: 'Post category.',
							properties: {
								categoryId: {
									type: 'string',
									description: 'ID of the YouTube video category.',
								},
							},
							required: [],
						},
						embeddable: {
							type: 'boolean',
							description: 'Indicates whether the video allows embedding.',
						},
						license: {
							type: 'string',
							description: 'Video license. One of: `creativeCommon`, `youtube`.',
						},
						madeForKids: {
							type: 'boolean',
							description: 'Indicates whether the video is suitable for kids.',
						},
						notifySubscribers: {
							type: 'boolean',
							description:
								'Indicates whether to notify subscribers on publish video.',
						},
						privacy: {
							type: 'string',
							description:
								'Privacy setting for post. One of: `private`, `public`, `unlisted`.',
						},
						spoilerText: {
							type: 'string',
							description: 'Spoiler text hiding the root text of this post.',
						},
						locationId: {
							type: 'string',
							description: 'LocationId associated with the post.',
						},
						locationName: {
							type: 'string',
							description: 'Location name associated with the post.',
						},
						topic: { type: 'string', description: 'Topic associated with the post.' },
					},
					required: [],
				},
				metrics: {
					type: 'array',
					description:
						'Metrics for the sent post. If post is not yet sent, this field will be null.',
					items: {
						type: 'object',
						description:
							'A single metric for a post (or an entry in an aggregated metrics response).',
						properties: {
							description: {
								type: 'string',
								description:
									'A human-readable description of what the metric represents.',
							},
							name: {
								type: 'string',
								description:
									'The human-readable name of the metric (e.g. "Reactions", "Eng. Rate").',
							},
							type: {
								type: 'string',
								description:
									"The type of metric. Cross-network metrics use unified naming (`reactions`, `comments`, etc.); network-specific metrics retain their network's vocabulary (`saves`, `quotes`, etc.). See `PostMetricType` for the full catalog including deprecated values. One of: `averageTimeWatched`, `clicks`, `comments`, `engagementRate`, `favorites`, `follows`, `freeSubscriptions`, `impressions`, `likes`, `link_clicks`, `other`, `paidSubscriptions`, `postCount`, `quotes`, `reach`, `reactions`, `reblogs`, `repins`, `replies`, `reposts`, `retweets`, `saves`, `shares`, `totalTimeWatched`, `viewers`, `views`.",
							},
							unit: {
								type: 'string',
								description:
									'The unit (count vs percentage) of `value`. One of: `count`, `percentage`.',
							},
							value: {
								type: 'number',
								description:
									'The metric value. Defaults to 0 when the network did not report the metric.',
							},
						},
						required: [],
					},
				},
				metricsUpdatedAt: {
					type: 'string',
					description:
						'Timestamp of when `metrics` were last refreshed from the network. Null until the daily ingestion job has processed the post. Buffer pulls fresh metrics once per day, so this can lag the network value by ~24h.',
				},
				notes: {
					type: 'array',
					description: 'Notes.',
					items: {
						type: 'object',
						description: 'Note entity.',
						properties: {
							id: {
								type: 'string',
								description: 'The unique identifier of the note.',
							},
							allowedActions: {
								type: 'array',
								description: 'The allowed actions a user can perform on the note.',
								items: {
									type: 'string',
									description:
										'A single allowed action. One of: `deleteNote`, `reactToNote`, `updateNote`.',
								},
							},
							author: {
								type: 'object',
								description:
									'The author of the note - null if the user is deleted or left the organization.',
								properties: {
									id: {
										type: 'string',
										description: 'The unique identifier of the author.',
									},
									avatar: {
										type: 'string',
										description: 'The avatar URL of the author.',
									},
									email: {
										type: 'string',
										description: 'The email address of the author.',
									},
									isDeleted: {
										type: 'boolean',
										description: 'Indicates whether the author is a deleted.',
									},
									name: {
										type: 'string',
										description:
											'The name of the author. Null if the user has not yet set a name.',
									},
									urn: {
										type: 'string',
										description:
											'The Buffer account URN for this author, in the form `urn:buffer:account:<account-id>`. Null when the author is deleted or the account ID is missing or invalid. A URN identifies an account. It does not prove that the account exists, that the caller has access, or that the account can be mentioned.',
									},
								},
								required: [],
							},
							text: { type: 'string', description: 'The content of the note.' },
							type: {
								type: 'string',
								description:
									'The type of the note. One of: `aiGenerated`, `bufferGenerated`, `userGenerated`.',
							},
							createdAt: {
								type: 'string',
								description: 'The date and time when the note was created.',
							},
							updatedAt: {
								type: 'string',
								description: 'The date and time when the note was last edited.',
							},
						},
						required: [],
					},
				},
				notificationStatus: {
					type: 'string',
					description:
						'NotificationStatus: notified or markedAsPublished. One of: `markedAsPublished`, `notified`.',
				},
				schedulingType: {
					type: 'string',
					description:
						'How the post publishes: `notification` for a reminder that asks someone to publish it by hand, `automatic` for one the publishing workers send. One of: `automatic`, `notification`.',
				},
				sentAt: { type: 'string', description: 'Date when the post is published.' },
				sharedNow: {
					type: 'boolean',
					description: 'Indicates whether the post was shared via publish now action.',
				},
				shareMode: {
					type: 'string',
					description:
						'Indicates the share mode of the post (e.g., addToQueue, shareNext, shareNow, customScheduled) One of: `addToQueue`, `customScheduled`, `shareNext`, `shareNow`.',
				},
				status: {
					type: 'string',
					description:
						'Status. One of: `draft`, `error`, `needs_approval`, `scheduled`, `sending`, `sent`.',
				},
				tags: {
					type: 'array',
					description: 'Tags - sorted by name in ascending order.',
					items: {
						type: 'object',
						description:
							'A label an organization applies to posts and ideas so they can be grouped and filtered together. Tags belong to the organization and are shared by everyone in it, rather than being per channel or per person.',
						properties: {
							id: { type: 'string', description: "The tag's unique identifier." },
							color: {
								type: 'string',
								description:
									"The tag's color as a hex triplet, for example `#F523F1`. Use `colorName` where you need a stable identifier rather than a literal color.",
							},
							colorName: {
								type: 'string',
								description:
									'Stable Buffer palette identifier derived from `color`. Clients should map this value to platform- and theme-specific presentation, falling back to `color` when this field is null or unsupported. Returns null for custom or unrecognized colors. One of: `blue`, `blueLight`, `gray`, `grayLight`, `green`, `greenLight`, `orange`, `orangeLight`, `pink`, `pinkLight`, `purple`, `purpleLight`, `red`, `redLight`, `teal`, `tealLight`, `yellow`, `yellowLight`.',
							},
							isLocked: {
								type: 'boolean',
								description:
									"Whether the tag is locked.\n\nA tag locks when the organization holds more tags than its plan allows, typically after a downgrade. Buffer locks the excess rather than deleting it, so nothing is lost if the organization upgrades again.\n\nA locked tag **cannot be edited** — `updateTag` rejects it. It can still be read, deleted, and applied to posts through the API. Buffer's own apps also hide locked tags when picking a tag for a post; that is a client convention, not something the API enforces.\n\nLocking is recalculated when the organization's plan changes, and deleting an unlocked tag frees a slot for the oldest locked one.",
							},
							name: {
								type: 'string',
								description: "The tag's display name, for example `Summer sales`.",
							},
						},
						required: [],
					},
				},
				text: { type: 'string', description: 'Text content of the Post.' },
				via: {
					type: 'string',
					description:
						'Indicates if the post is created from Buffer or the API. One of: `api`, `buffer`, `network`.',
				},
				createdAt: { type: 'string', description: 'Date when the post was created.' },
				updatedAt: { type: 'string', description: 'Date when the post was updated.' },
			},
			required: [],
		},
	},
	{
		appName: 'buffer',
		appVersion: 3,
		endpointName: 'listChannels',
		label: 'Search channels',
		description:
			'Returns a list of channels in an organization filtered by lock status or product.',
		context:
			"---\nname: listChannels\ndescription: Returns a list of channels in an organization filtered by lock status or product.\n---\n\nLists the channels (connected social accounts) of an organization. Get organization IDs with `listOrganizations`.\n\n- `filter.isLocked` = `false` returns only channels that can be posted to. Buffer locks channels it can't post to, for example after the organization downgrades to a plan with fewer channels.\n- `filter.product` returns channels that support a Buffer product, for example `publish`.\n\nEach channel's `service` tells which `metadata` key `createPost` expects for it. All channels are returned in one response; there is no paging.\n\nAPI reference: [Buffer API reference](https://developers.buffer.com/reference.html)\n",
		accounts: {
			'buffer-basic': { scope: ['account:read'] },
			'buffer-oauth': { scope: ['account:read'] },
		},
		annotations: {
			readOnlyHint: true,
			destructiveHint: false,
			idempotentHint: true,
			openWorldHint: false,
			arbitraryCallHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				filter: {
					type: 'object',
					description:
						"A list of option filters - passing null means we don't want to filter.",
					properties: {
						isLocked: {
							type: 'boolean',
							description:
								'If not defined, it returns all channels Else, if true, it only returns locked channels if false, it only returns not locked channels.',
						},
						product: {
							type: 'string',
							description:
								'If not passed, it return all channels Else, it filters the channels based on what the product supports.',
							default: '',
							enum: [
								'',
								'analyze',
								'buffer',
								'comments',
								'engage',
								'publish',
								'startPage',
							],
						},
					},
					required: [],
				},
				organizationId: {
					type: 'string',
					description: 'The Organization id to fetch channels for.',
				},
			},
			required: ['organizationId'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				channels: {
					type: 'array',
					description: 'Channels of the organization.',
					items: {
						type: 'object',
						description: 'Channel entity.',
						properties: {
							id: {
								type: 'string',
								description:
									'The ID of the channel Source: mapper from channel collection - channel._id Defined in: both proposals.',
							},
							allowedActions: {
								type: 'array',
								description:
									'The allowed actions for the current user Source: field resolver Defined in: new proposal.',
								items: {
									type: 'string',
									description:
										'A single allowed action. One of: `approvePosts`, `backfillChannel`, `exportInsights`, `interactWithTakeaways`, `manageCapabilities`, `manageChannelSettings`, `manageComments`, `manageDms`, `manageIntegrations`, `managePostingSchedule`, `manageUpdates`, `publishStartPage`, `readUpdates`, `reconnectChannel`, `removeChannel`, `scheduleUpdates`, `viewCapabilities`, `viewChannel`, `viewComments`, `viewDms`, `viewInsights`, `viewPublish`, `viewUpdates`.',
								},
							},
							avatar: {
								type: 'string',
								description:
									'The avatar URL of the channel Source: mapper from channel collection - channel.avatar Defined in: both proposals.',
							},
							descriptor: {
								type: 'string',
								description:
									"Formatted name of the channel service and type: e.g. 'Twitter Profile' or 'Facebook Page' Source: mapper from channel collection - channel.service and channel.type Defined in: current implementation.",
							},
							displayName: {
								type: 'string',
								description:
									'The display name of the channel - nullable (reason?) Source: mapper from channel collection - channel.displayName Defined in: current implementation.',
							},
							externalLink: {
								type: 'string',
								description:
									"The channel's URL on the social network (e.g. instagram.com/username or facebook.com/page) Source: field resolver Returns null if the channel is not supported.",
							},
							hasActiveMemberDevice: {
								type: 'boolean',
								description:
									'Whether at least one member of the orginization who have access to this channel also has a user device registered for push notifications.',
							},
							isDisconnected: {
								type: 'boolean',
								description:
									'Indicates if the channel is properly connected to Buffer Source: mapper from channel collection - channel.credentials.invalid Defined in: both proposals.',
							},
							isLocked: {
								type: 'boolean',
								description:
									"Indicates if the channel is locked - Locked channels can't be used for posting. A channel can be locked when the organization downgrades and reduces the channel quantity of their plan. Source: mapper from channel collection - channel.isLocked Defined in: both proposals.",
							},
							isNew: {
								type: 'boolean',
								description:
									'Indicates if the channel was recently created (in less than 10 seconds). This is used to determine the redirect modal after channel authorization Source: mapper from channel collection - channel.createdAt comparison with current time Defined in: current implementation.',
							},
							isQueuePaused: {
								type: 'boolean',
								description:
									"Indicates is the queue is paused for the channel. A paused queue means schedules posts won't be published. Source: Field resolver - From profiles collection - profile.paused Defined in: new proposal.",
							},
							linkShortening: {
								type: 'object',
								description: 'Link Shortening settings for the channel.',
								properties: {
									config: {
										type: 'object',
										description:
											'Configuration of link shortening integration. Null if disabled.',
										properties: {
											domain: {
												type: 'string',
												description:
													"Domain of the link shortener - eg buff.ly, dub.co, or the user's custom domain.",
											},
											name: {
												type: 'string',
												description:
													'Human readable string to describe the link shortening service.',
											},
										},
										required: [],
									},
									isEnabled: {
										type: 'boolean',
										description:
											'If link shortening is enabled for the channel.',
									},
								},
								required: [],
							},
							metadata: {
								type: 'object',
								description:
									'Metadata or settings depending on the service type - such as the server URL for Mastodon or Location data for Facebook/GPB Source: Field resolver - From channel collection: channel.locationData + channel.serverURL | profile collection: profile.default_to_reminder Defined in: new proposal.',
								properties: {
									__typename: {
										type: 'string',
										description:
											'Which variant of the result this is: `InstagramMetadata`, `TiktokMetadata`, `YoutubeMetadata`, `PinterestMetadata`, `MastodonMetadata`, `BlueskyMetadata`, `GoogleBusinessMetadata`, `FacebookMetadata`, `TwitterMetadata`, `LinkedInMetadata`, `WhatsAppMetadata`.',
									},
									defaultToReminders: {
										type: 'boolean',
										description:
											'Indicates if we should default to reminder for Instagram Source: field resolver: profile.default_to_reminders.',
									},
									boards: {
										type: 'array',
										description:
											'The list of boards the user has on Pinterest.',
										items: {
											type: 'object',
											description: 'A Pinterest board.',
											properties: {
												id: {
													type: 'string',
													description: 'The ID of the board.',
												},
												avatar: {
													type: 'string',
													description: 'The board avatar.',
												},
												description: {
													type: 'string',
													description: 'The board description.',
												},
												name: {
													type: 'string',
													description: 'The board name.',
												},
												serviceId: {
													type: 'string',
													description: 'The ID of the service.',
												},
												url: {
													type: 'string',
													description: 'The board URL.',
												},
											},
											required: [],
										},
									},
									maxCharacters: {
										type: 'number',
										description:
											"Maximum character limit allowed for this channel's server instance.",
									},
									serverUrl: {
										type: 'string',
										description: 'The instance of mastodon of the channel.',
									},
									locationData: {
										type: 'object',
										description:
											'Metadata about the location of the business associated with the channel. Only available for Facebook and GPB.',
										properties: {
											googleAccountId: {
												type: 'string',
												description: 'Google Account Id of the business.',
											},
											location: {
												type: 'string',
												description:
													'Location of the business associated with the channel.',
											},
											mapsLink: {
												type: 'string',
												description: 'Link to the map.',
											},
										},
										required: [],
									},
									subscriptionType: {
										type: 'string',
										description:
											'Indicates the type of subscription the user has on Twitter.',
									},
									shouldShowLinkedinAnalyticsRefreshBanner: {
										type: 'boolean',
										description:
											'Property parsed from scopes indicating whether the client should show the LinkedIn analytics refresh banner.',
									},
									businessPortfolioId: {
										type: 'string',
										description:
											'The Meta business portfolio that owns the WhatsApp Business Account.',
									},
									lastSubscribedAt: {
										type: 'string',
										description:
											'When Buffer last confirmed the WABA subscription. Null before confirmation.',
									},
									phoneNumberId: {
										type: 'string',
										description: "Meta's ID for the business phone.",
									},
									wabaId: {
										type: 'string',
										description:
											'The WhatsApp Business Account that owns the phone.',
									},
								},
								required: [],
							},
							name: {
								type: 'string',
								description:
									'The name of the channel - the handle name, username, etc. Source: mapper from channel collection - channel.name Defined in: both proposals.',
							},
							organizationId: {
								type: 'string',
								description:
									'The organization ID of the channel Source: mapper from channel collection - channel.organizationId Defined in: both proposals.',
							},
							postingGoal: {
								type: 'object',
								description: 'The posting goal for the channel.',
								properties: {
									goal: {
										type: 'number',
										description: 'The target number of posts for this goal.',
									},
									periodEnd: {
										type: 'string',
										description:
											'The end date of the period for this posting goal.',
									},
									periodStart: {
										type: 'string',
										description:
											'The start date of the period for this posting goal.',
									},
									scheduledCount: {
										type: 'number',
										description:
											'The number of posts that are scheduled to be sent for this goal.',
									},
									sentCount: {
										type: 'number',
										description:
											'The number of posts that have been sent (published or ingested) for this goal.',
									},
									status: {
										type: 'string',
										description:
											'The current status of the posting goal. One of: `AtRisk`, `Hit`, `OnTrack`.',
									},
								},
								required: [],
							},
							postingSchedule: {
								type: 'array',
								description:
									'Provides the posting slots for each day of the week Source: field resolver based on profiles collection - getPostingSchedule.',
								items: {
									type: 'object',
									description: 'Posting schedule for a specific day of the week.',
									properties: {
										day: {
											type: 'string',
											description:
												'The day of the week: mon, tue, wed, thu, fri, sat, sun. One of: `fri`, `mon`, `sat`, `sun`, `thu`, `tue`, `wed`.',
										},
										paused: {
											type: 'boolean',
											description:
												'Indicates if this day is paused in the posting schedule.',
										},
										times: {
											type: 'array',
											description:
												'The times the channel is scheduled to post on the day: HH:MM.',
											items: {
												type: 'string',
												description: 'A single time.',
											},
										},
									},
									required: [],
								},
							},
							products: {
								type: 'array',
								description: 'Products that support a given channel.',
								items: {
									type: 'string',
									description:
										'A single product. One of: `analyze`, `buffer`, `comments`, `engage`, `publish`, `startPage`.',
								},
							},
							scopes: {
								type: 'array',
								description:
									"Scopes requested for a given channel - empty array if we don't have them tracked Source: mapper from channel collection - channel.credentials.scopes Defined in: current implementation.",
								items: { type: 'string', description: 'A single scope.' },
							},
							service: {
								type: 'string',
								description:
									'Represents the social network Source: mapper from channel collection - channel.serviceType Defined in: both proposals. One of: `bluesky`, `facebook`, `googlebusiness`, `instagram`, `linkedin`, `mastodon`, `pinterest`, `startPage`, `substack`, `threads`, `tiktok`, `twitter`, `whatsapp`, `youtube`.',
							},
							serviceId: {
								type: 'string',
								description:
									'Represents the external ID of the channel on social network API Source: mapper from channel collection - channel.serviceId Defined in: both proposals.',
							},
							showTrendingTopicSuggestions: {
								type: 'boolean',
								description:
									'Indicates if trending topic suggestions should be shown in the composer. When false, users can still access trends via the trending icon button. Defaults to true for backward compatibility. Source: Field resolver - From profiles collection - profile.show_trending_topic_suggestions.',
							},
							timezone: {
								type: 'string',
								description:
									'The timezone of the channel - Default if not set is Europe/London Source: field resolver based on profiles collection - timezone Defined in: both proposals.',
							},
							type: {
								type: 'string',
								description:
									'The type of the channel - Page, Profile, Business, Group, Account, etc. Source: mapper from channel collection - channel.type Defined in: both proposals. One of: `account`, `business`, `channel`, `group`, `page`, `profile`.',
							},
							createdAt: {
								type: 'string',
								description:
									'The creation date of the channel Source: mapper from channel collection - channel.createdAt Defined in: both proposals.',
							},
							updatedAt: {
								type: 'string',
								description:
									'The last time the channel was updated Source: mapper from channel collection - channel.updatedAt Defined in: both proposals.',
							},
						},
						required: [],
					},
				},
			},
			required: [],
		},
	},
	{
		appName: 'buffer',
		appVersion: 3,
		endpointName: 'listOrganizations',
		label: 'List organizations',
		description: 'Returns a list of organizations the connected account belongs to.',
		context:
			'---\nname: listOrganizations\ndescription: Returns a list of organizations the connected account belongs to.\n---\n\nLists the organizations the connected Buffer account belongs to, with their plan limits and member count. Most other endpoints need an organization ID from here.\n\nSet `filter.organizationId` to return a single organization; an unknown ID returns an empty list.\n\nAPI reference: [Buffer API reference](https://developers.buffer.com/reference.html)\n',
		accounts: {
			'buffer-basic': { scope: ['account:read'] },
			'buffer-oauth': { scope: ['account:read'] },
		},
		annotations: {
			readOnlyHint: true,
			destructiveHint: false,
			idempotentHint: true,
			openWorldHint: false,
			arbitraryCallHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				filter: {
					type: 'object',
					description: 'Return only a specific organization.',
					properties: {
						organizationId: {
							type: 'string',
							description:
								'ID of the organization to return. Required when **Filter** is provided.',
						},
					},
					required: [],
				},
			},
			required: [],
		},
		outputSchema: {
			type: 'object',
			properties: {
				organizations: {
					type: 'array',
					description: 'Organizations the account belongs to.',
					items: {
						type: 'object',
						description: 'Organization is a representation of a Buffer Organization.',
						properties: {
							id: { type: 'string', description: 'The ID of the organization.' },
							channelCount: {
								type: 'number',
								description:
									'The total number of channels connected to the organization.',
							},
							limits: {
								type: 'object',
								description:
									'The limits of the organization. Can be used to check if the organization has reached the limit of channels, members, etc.',
								properties: {
									channels: {
										type: 'number',
										description:
											'The maximum number of channels allowed for the organization.',
									},
									generateContent: {
										type: 'number',
										description:
											'The maximum number of content generations allowed for the organization.',
									},
									ideaGroups: {
										type: 'number',
										description:
											'The maximum number of idea groups allowed for the organization.',
									},
									ideas: {
										type: 'number',
										description:
											'The maximum number of ideas allowed for the organization.',
									},
									members: {
										type: 'number',
										description:
											'The maximum number of members allowed for the organization.',
									},
									postTemplates: {
										type: 'number',
										description:
											'The maximum number of post templates allowed for the organization.',
									},
									savedReplies: {
										type: 'number',
										description:
											'The maximum number of saved replies allowed for the organization.',
									},
									scheduledPosts: {
										type: 'number',
										description:
											'The maximum number of scheduled posts allowed for the organization.',
									},
									scheduledStoriesPerChannel: {
										type: 'number',
										description:
											'The maximum number of scheduled stories allowed per channel.',
									},
									scheduledThreadsPerChannel: {
										type: 'number',
										description:
											'The maximum number of scheduled threads allowed per channel.',
									},
									tags: {
										type: 'number',
										description:
											'The maximum number of tags allowed for the organization.',
									},
								},
								required: [],
							},
							members: {
								type: 'object',
								description:
									'The members of the organization. Can be used to check the total number of members in the organization. In the future, it might contain more information about the members.',
								properties: {
									totalCount: {
										type: 'number',
										description:
											'The total count of team members counting the org owner and team members from the Publish DB.',
									},
								},
								required: [],
							},
							name: { type: 'string', description: 'The name of the organization.' },
							ownerEmail: {
								type: 'string',
								description: 'The owner email of the organization.',
							},
							shouldEnforce2FASetup: {
								type: 'boolean',
								description:
									"Whether the requesting actor should be sent through 2FA setup before they can use this organization. Derived: true only when the org has `settings.enforce2FA` ON and the actor has no 2FA configured on their own account.\n\nThis is the single source of truth for the forced-2FA gate; app-shell and publish-frontend redirect to the setup flow when it's true. Exposed to the API gateway so any stitched consumer reads the same value.",
							},
						},
						required: [],
					},
				},
			},
			required: [],
		},
	},
	{
		appName: 'buffer',
		appVersion: 3,
		endpointName: 'listPosts',
		label: 'Search posts',
		description:
			'Returns a list of posts in an organization filtered by channel, status, tag, or date, one page at a time.',
		context:
			"---\nname: listPosts\ndescription: Returns a list of posts in an organization filtered by channel, status, tag, or date, one page at a time.\n---\n\nLists the posts of an organization one page at a time. Get organization IDs with `listOrganizations` and channel IDs with `listChannels`.\n\n## Paging\n\nSet `first` to the page size; Buffer's examples use `20` and the maximum is `100`. When `pageInfo.hasNextPage` is `true`, call again with `after` set to `pageInfo.endCursor`. Each post is in `edges[].node`.\n\n## Filters\n\n- `filter.channelIds` and `filter.status` narrow the posts to channels and statuses.\n- `filter.createdAt` and `filter.dueAt` take a `start` and/or `end` date (inclusive).\n- `filter.dueAtPresence` = `absent` returns posts without a scheduled date and can't be combined with `filter.dueAt`.\n- `filter.tags.in` lists tag IDs; `filter.tags.isEmpty` = `true` also includes untagged posts.\n- `sort` takes one or more `{field, direction}` pairs; later pairs break ties.\n\nEvery page counts against Buffer's rate limit, so prefer filters over reading every page.\n\nAPI reference: [Buffer API reference](https://developers.buffer.com/reference.html)\n",
		accounts: {
			'buffer-basic': { scope: ['posts:read'] },
			'buffer-oauth': { scope: ['posts:read'] },
		},
		annotations: {
			readOnlyHint: true,
			destructiveHint: false,
			idempotentHint: true,
			openWorldHint: false,
			arbitraryCallHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				filter: {
					type: 'object',
					description: 'The filters to apply to the posts query.',
					properties: {
						channelIds: {
							type: 'array',
							description: 'When set, it will filter posts by channel.',
							items: { type: 'string', description: 'A single channel id.' },
						},
						dueAt: {
							type: 'object',
							description:
								'When set, it will filter posts by their scheduled posting date.',
							properties: {
								end: {
									type: 'string',
									description:
										'Include results with dates equal to or before the specified date. Use an ISO 8601 date-time with a time zone, for example `2026-12-01T10:00:00Z`. Buffer rejects date-only values and values without a time zone.',
								},
								start: {
									type: 'string',
									description:
										'Include results with dates equal to or after the specified date. Use an ISO 8601 date-time with a time zone, for example `2026-12-01T10:00:00Z`. Buffer rejects date-only values and values without a time zone.',
								},
							},
							required: [],
						},
						dueAtPresence: {
							type: 'string',
							description:
								'When set, it will filter posts by whether their scheduled posting date exists. `absent` cannot be combined with `dueAt`, because absent dates cannot also match a date range.',
							default: '',
							enum: ['', 'absent', 'present'],
						},
						postTypes: {
							type: 'string',
							description:
								'When set, it will filter posts by format.\n\n`post` is a fallback bucket rather than one stored format: it matches every post the other formats do not claim, which is what `Post.metadata.type` reports for the same post. `carousel` and `thread` are rejected, because no stored value resolves to them.',
							default: '',
							enum: [
								'',
								'carousel',
								'event',
								'ghost_post',
								'offer',
								'post',
								'reel',
								'short',
								'story',
								'thread',
								'whats_new',
							],
						},
						status: {
							type: 'string',
							description: 'When set, it will filter posts by status.',
							default: '',
							enum: [
								'',
								'draft',
								'error',
								'needs_approval',
								'scheduled',
								'sending',
								'sent',
							],
						},
						tags: {
							type: 'object',
							description:
								'Filter posts by tags. Supports specific tags, untagged posts, or union of both.',
							properties: {
								in: {
									type: 'array',
									description:
										'Include results that have any of the specified tags (union/OR). Required when **Tags** is provided.',
									items: { type: 'string', description: 'A single in.' },
								},
								isEmpty: {
									type: 'boolean',
									description:
										"When true, include results that have no tags assigned. Can be combined with 'in' for union filtering. Defaults to false if not specified. Buffer uses `false` when you leave it empty.",
								},
							},
							required: [],
						},
						createdAt: {
							type: 'object',
							description:
								'When set, it will filter posts by the date they were created.',
							properties: {
								end: {
									type: 'string',
									description:
										'Include results with dates equal to or before the specified date. Use an ISO 8601 date-time with a time zone, for example `2026-12-01T10:00:00Z`. Buffer rejects date-only values and values without a time zone.',
								},
								start: {
									type: 'string',
									description:
										'Include results with dates equal to or after the specified date. Use an ISO 8601 date-time with a time zone, for example `2026-12-01T10:00:00Z`. Buffer rejects date-only values and values without a time zone.',
								},
							},
							required: [],
						},
					},
					required: [],
				},
				organizationId: {
					type: 'string',
					description: 'The Organization id to fetch posts for.',
				},
				sort: {
					type: 'array',
					description: 'The sort to apply to the posts results.',
					items: {
						type: 'object',
						description:
							'Sort order of post results. List multiple to create tie-breaking order.',
						properties: {
							direction: {
								type: 'string',
								description: 'The direction to sort by. Required for each item.',
								default: '',
								enum: ['', 'asc', 'desc'],
							},
							field: {
								type: 'string',
								description: 'The field to sort by. Required for each item.',
								default: '',
								enum: ['', 'dueAt', 'createdAt'],
							},
						},
						required: [],
					},
				},
				first: {
					type: 'number',
					description: 'Number of posts to return in this page. Maximum 100.',
					minimum: 1,
					maximum: 100,
				},
				after: {
					type: 'string',
					description:
						'Cursor to start after. Use `pageInfo.endCursor` from the previous page to get the next one.',
				},
			},
			required: ['organizationId'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				edges: {
					type: 'array',
					description: 'The list of posts that match the query.',
					items: {
						type: 'object',
						description:
							'Represent a node in the pagination result using the Connect Relay convention.',
						properties: {
							cursor: {
								type: 'string',
								description:
									'Opaque cursor to be used in pagination to fetch from current node.',
							},
							node: {
								type: 'object',
								description: 'Represents the current post in the list.',
								properties: {
									id: { type: 'string', description: 'The ID of the post.' },
									allowedActions: {
										type: 'array',
										description:
											'Indicates what actions the current account can perform on the post.',
										items: {
											type: 'string',
											description:
												'A single allowed action. One of: `addPostNote`, `addPostToQueue`, `approvePost`, `cancelPostRecurrence`, `copyPostLink`, `createPostRecurrence`, `deletePost`, `duplicatePost`, `editPostRecurrence`, `movePostToDraft`, `publishPostNext`, `publishPostNow`, `rejectPost`, `removePostScheduledTime`, `requestPostApproval`, `revertPostApprovalRequest`, `sharePostLink`, `updatePost`, `updatePostSchedule`, `updatePostTags`, `updateShopGridLink`, `viewPost`.',
										},
									},
									assets: {
										type: 'array',
										description: 'Assets.',
										items: {
											type: 'object',
											description: 'Asset interface with common fields.',
											properties: {
												__typename: {
													type: 'string',
													description:
														'Which variant this is: `ImageAsset`, `VideoAsset`, `DocumentAsset`.',
												},
												id: {
													type: 'string',
													description:
														'The ID of the asset in the database.',
												},
												mimeType: {
													type: 'string',
													description: 'The MIME type of the asset.',
												},
												source: {
													type: 'string',
													description: 'URL to the file source.',
												},
												thumbnail: {
													type: 'string',
													description:
														'URL to the static thumbnail of the asset.',
												},
												type: {
													type: 'string',
													description:
														'The type of the asset. One of: `document`, `image`, `video`.',
												},
												image: {
													type: 'object',
													description: 'Image specific metadata.',
													properties: {
														altText: {
															type: 'string',
															description:
																'Alternative text for accessibility.',
														},
														animatedThumbnail: {
															type: 'string',
															description: 'Animated thumbnail URL.',
														},
														height: {
															type: 'number',
															description: 'Image height in pixels.',
														},
														isAnimated: {
															type: 'boolean',
															description: 'Is the image animated?',
														},
														userTags: {
															type: 'array',
															description: 'User tags in the image.',
															items: {
																type: 'object',
																description:
																	'User tag in the image.',
																properties: {
																	handle: {
																		type: 'string',
																		description:
																			'The handle (username) of the tagged account, without the leading @.',
																	},
																	x: {
																		type: 'number',
																		description:
																			'Horizontal position of the tag as a normalized decimal float between 0.0 and 1.0 - the fraction of the image width from the left edge (0.5 is the horizontal center).',
																	},
																	y: {
																		type: 'number',
																		description:
																			'Vertical position of the tag as a normalized decimal float between 0.0 and 1.0 - the fraction of the image height from the top edge (0.5 is the vertical center).',
																	},
																},
																required: [],
															},
														},
														width: {
															type: 'number',
															description: 'Image width in pixels.',
														},
													},
													required: [],
												},
												video: {
													type: 'object',
													description: 'Video specific metadata.',
													properties: {
														audioCodec: {
															type: 'string',
															description: 'Audio codec.',
														},
														containerFormat: {
															type: 'string',
															description: 'Video container format.',
														},
														durationMs: {
															type: 'number',
															description:
																'Video duration in seconds.',
														},
														fileSize: {
															type: 'number',
															description: 'Video fileSize in bytes.',
														},
														frameRate: {
															type: 'number',
															description: 'Video framerate.',
														},
														height: {
															type: 'number',
															description: 'Video height in pixels.',
														},
														isTranscodingRequired: {
															type: 'boolean',
															description:
																'Whether the video needs to be transcoded before it can be broadcasted.',
														},
														isVideoProcessing: {
															type: 'boolean',
															description:
																'Whether the video is currently being processed (transcoding in progress)',
														},
														rotationDegree: {
															type: 'number',
															description: 'Rotation degree.',
														},
														thumbnailOffset: {
															type: 'number',
															description:
																'Offset of the thumbnail chosen for the video, in ms.',
														},
														videoBitRate: {
															type: 'number',
															description: 'Video bitrate in kbps.',
														},
														videoCodec: {
															type: 'string',
															description: 'Video codec.',
														},
														width: {
															type: 'number',
															description: 'Video width in pixels.',
														},
													},
													required: [],
												},
												document: {
													type: 'object',
													description: 'Document specific metadata.',
													properties: {
														filesize: {
															type: 'number',
															description:
																'Document fileSize in bytes.',
														},
														numPages: {
															type: 'number',
															description:
																'Number of pages in the document.',
														},
														thumbnails: {
															type: 'array',
															description:
																'URLs to the static thumbnails of the document pages.',
															items: {
																type: 'string',
																description: 'A single thumbnail.',
															},
														},
													},
													required: [],
												},
											},
											required: [],
										},
									},
									author: {
										type: 'object',
										description: 'Represents the user who created the post.',
										properties: {
											id: {
												type: 'string',
												description: 'The unique identifier of the author.',
											},
											avatar: {
												type: 'string',
												description: 'The avatar URL of the author.',
											},
											email: {
												type: 'string',
												description: 'The email address of the author.',
											},
											isDeleted: {
												type: 'boolean',
												description:
													'Indicates whether the author is a deleted.',
											},
											name: {
												type: 'string',
												description:
													'The name of the author. Null if the user has not yet set a name.',
											},
											urn: {
												type: 'string',
												description:
													'The Buffer account URN for this author, in the form `urn:buffer:account:<account-id>`. Null when the author is deleted or the account ID is missing or invalid. A URN identifies an account. It does not prove that the account exists, that the caller has access, or that the account can be mentioned.',
											},
										},
										required: [],
									},
									channelId: {
										type: 'string',
										description:
											'Channel ID (faster than resolving the channnel.id)',
									},
									channelService: {
										type: 'string',
										description:
											'Channel service (faster than resolving the channnel.service) One of: `bluesky`, `facebook`, `googlebusiness`, `instagram`, `linkedin`, `mastodon`, `pinterest`, `startPage`, `substack`, `threads`, `tiktok`, `twitter`, `whatsapp`, `youtube`.',
									},
									contentItemId: {
										type: 'string',
										description:
											'The content item this post belongs to. Null when the post belongs to no content item.',
									},
									dueAt: {
										type: 'string',
										description:
											'Date when the post is scheduled to be published.',
									},
									error: {
										type: 'object',
										description: 'Error.',
										properties: {
											message: {
												type: 'string',
												description: 'Error message to display.',
											},
											rawError: {
												type: 'string',
												description:
													'The original error from the publishing service (internal use only)',
											},
											supportUrl: {
												type: 'string',
												description:
													'Link to a help center article to help resolve the error.',
											},
										},
										required: [],
									},
									externalLink: {
										type: 'string',
										description:
											'The external URL of the post at the destination service.',
									},
									ideaId: {
										type: 'string',
										description:
											'Is set when the Post is generated from an Idea.',
									},
									isCustomScheduled: {
										type: 'boolean',
										description:
											'Indicates whether time to publish was manually selected by the user.',
									},
									metadata: {
										type: 'object',
										description:
											'Metadata of the post which differs based on the social network/service @see post.metadata.graphql.',
										properties: {
											__typename: {
												type: 'string',
												description:
													'Which variant of the result this is: `InstagramPostMetadata`, `FacebookPostMetadata`, `LinkedInPostMetadata`, `TwitterPostMetadata`, `PinterestPostMetadata`, `GoogleBusinessPostMetadata`, `YoutubePostMetadata`, `MastodonPostMetadata`, `TiktokPostMetadata`, `ThreadsPostMetadata`, `BlueskyPostMetadata`, `SubstackPostMetadata`.',
											},
											annotations: {
												type: 'array',
												description:
													'Annotations representing entities in the text.',
												items: {
													type: 'object',
													description:
														'Annotation representing all the entities in the text.',
													properties: {
														content: {
															type: 'string',
															description:
																"The content of the annotation. Annotations can sometimes be different from the actual text content. E.g., Mastodon mentions have 'text: @buffer', but includes the server name in the content, 'content: @buffer@threads.net'.",
														},
														indices: {
															type: 'array',
															description:
																'The indices of the annotation in the text.',
															items: {
																type: 'number',
																description: 'A single indice.',
															},
														},
														text: {
															type: 'string',
															description:
																"The text representation of the annotation, eg '@buffer'.",
														},
														type: {
															type: 'string',
															description:
																'The type of the annotation. One of: `annotation`, `bold`, `bulletedListItem`, `cashtag`, `hashtag`, `heading`, `italic`, `mention`, `orderedListItem`, `strikethrough`, `url`.',
														},
														url: {
															type: 'string',
															description:
																'The URL the annotation points to.',
														},
													},
													required: [],
												},
											},
											firstComment: {
												type: 'string',
												description: "Instagram post's first comment.",
											},
											geolocation: {
												type: 'object',
												description: 'Geolocation of the post.',
												properties: {
													id: {
														type: 'string',
														description: 'The id of this location.',
													},
													text: {
														type: 'string',
														description: 'The name of this location.',
													},
												},
												required: [],
											},
											isAiGenerated: {
												type: 'boolean',
												description:
													'Whether the post discloses AI-generated content.',
											},
											link: {
												type: 'string',
												description: 'Shop Grid link for the post.',
											},
											shouldShareToFeed: {
												type: 'boolean',
												description:
													'Indicates whether post should be shared to feed.',
											},
											stickerFields: {
												type: 'object',
												description:
													'Sticker fields for reminder-based publishing.',
												properties: {
													music: {
														type: 'string',
														description:
															"Placeholder text for the post's music.",
													},
													other: {
														type: 'string',
														description:
															'Additional field for any other post content.',
													},
													products: {
														type: 'string',
														description:
															"Placeholder text for the post's linked products.",
													},
													text: {
														type: 'string',
														description: 'Text for the Story or Reel.',
													},
													topics: {
														type: 'string',
														description:
															"Placeholder text for the post's topics (Reels only)",
													},
												},
												required: [],
											},
											type: {
												type: 'string',
												description:
													'The channel-specific type of the post, eg, post, story, reel for Instagram. One of: `carousel`, `event`, `ghost_post`, `offer`, `post`, `reel`, `short`, `story`, `thread`, `whats_new`.',
											},
											linkAttachment: {
												type: 'object',
												description: 'Link attachment.',
												properties: {
													expandedUrl: {
														type: 'string',
														description:
															'Full URL that the link asset has been built from.',
													},
													text: {
														type: 'string',
														description:
															'Description for the scraped link.',
													},
													thumbnail: {
														type: 'string',
														description:
															'Selected thumbnail for this link preview.',
													},
													thumbnails: {
														type: 'array',
														description:
															'Thumbnails of media available in the link.',
														items: {
															type: 'string',
															description: 'A single thumbnail.',
														},
													},
													url: {
														type: 'string',
														description:
															'URL that the link asset has been built from.',
													},
												},
												required: [],
											},
											retweet: {
												type: 'object',
												description:
													'The details of the tweet being retweeted.',
												properties: {
													id: {
														type: 'string',
														description: 'Retweet ID.',
													},
													text: {
														type: 'string',
														description: 'Text of the original tweet.',
													},
													thumbnails: {
														type: 'array',
														description:
															'Thumbnails to media available in the link.',
														items: {
															type: 'string',
															description: 'A single thumbnail.',
														},
													},
													url: {
														type: 'string',
														description: 'Link to original tweet.',
													},
													user: {
														type: 'object',
														description:
															'User who created the original tweet.',
														properties: {
															avatar: {
																type: 'string',
																description:
																	'Avatar of the user who created the original Tweet.',
															},
															name: {
																type: 'string',
																description:
																	'Name of the user who created the original Tweet.',
															},
															username: {
																type: 'string',
																description:
																	'Username of the user who created the original Tweet.',
															},
														},
														required: [],
													},
													createdAt: {
														type: 'string',
														description:
															'Date when the original tweet was created.',
													},
												},
												required: [],
											},
											thread: {
												type: 'array',
												description:
													'The list of threaded posts (not paginated)',
												items: {
													type: 'object',
													description:
														'A post authored by the user which is posted to a thread. This is commonly used for long-format twitter and meta threads posts to allow authored content to span multiple threads. Threads are represented as a list of replies, each replying to the previous one.',
													properties: {
														assets: {
															type: 'array',
															description:
																'Media assets of the threaded post.',
															items: {
																type: 'object',
																description:
																	'Asset interface with common fields.',
																properties: {
																	__typename: {
																		type: 'string',
																		description:
																			'Which variant this is: `ImageAsset`, `VideoAsset`, `DocumentAsset`.',
																	},
																	id: {
																		type: 'string',
																		description:
																			'The ID of the asset in the database.',
																	},
																	mimeType: {
																		type: 'string',
																		description:
																			'The MIME type of the asset.',
																	},
																	source: {
																		type: 'string',
																		description:
																			'URL to the file source.',
																	},
																	thumbnail: {
																		type: 'string',
																		description:
																			'URL to the static thumbnail of the asset.',
																	},
																	type: {
																		type: 'string',
																		description:
																			'The type of the asset. One of: `document`, `image`, `video`.',
																	},
																	image: {
																		type: 'object',
																		description:
																			'Image specific metadata.',
																		properties: {
																			altText: {
																				type: 'string',
																				description:
																					'Alternative text for accessibility.',
																			},
																			animatedThumbnail: {
																				type: 'string',
																				description:
																					'Animated thumbnail URL.',
																			},
																			height: {
																				type: 'number',
																				description:
																					'Image height in pixels.',
																			},
																			isAnimated: {
																				type: 'boolean',
																				description:
																					'Is the image animated?',
																			},
																			userTags: {
																				type: 'array',
																				description:
																					'User tags in the image.',
																				items: {
																					type: 'object',
																					description:
																						'User tag in the image.',
																					properties: {
																						handle: {
																							type: 'string',
																							description:
																								'The handle (username) of the tagged account, without the leading @.',
																						},
																						x: {
																							type: 'number',
																							description:
																								'Horizontal position of the tag as a normalized decimal float between 0.0 and 1.0 - the fraction of the image width from the left edge (0.5 is the horizontal center).',
																						},
																						y: {
																							type: 'number',
																							description:
																								'Vertical position of the tag as a normalized decimal float between 0.0 and 1.0 - the fraction of the image height from the top edge (0.5 is the vertical center).',
																						},
																					},
																					required: [],
																				},
																			},
																			width: {
																				type: 'number',
																				description:
																					'Image width in pixels.',
																			},
																		},
																		required: [],
																	},
																	video: {
																		type: 'object',
																		description:
																			'Video specific metadata.',
																		properties: {
																			audioCodec: {
																				type: 'string',
																				description:
																					'Audio codec.',
																			},
																			containerFormat: {
																				type: 'string',
																				description:
																					'Video container format.',
																			},
																			durationMs: {
																				type: 'number',
																				description:
																					'Video duration in seconds.',
																			},
																			fileSize: {
																				type: 'number',
																				description:
																					'Video fileSize in bytes.',
																			},
																			frameRate: {
																				type: 'number',
																				description:
																					'Video framerate.',
																			},
																			height: {
																				type: 'number',
																				description:
																					'Video height in pixels.',
																			},
																			isTranscodingRequired: {
																				type: 'boolean',
																				description:
																					'Whether the video needs to be transcoded before it can be broadcasted.',
																			},
																			isVideoProcessing: {
																				type: 'boolean',
																				description:
																					'Whether the video is currently being processed (transcoding in progress)',
																			},
																			rotationDegree: {
																				type: 'number',
																				description:
																					'Rotation degree.',
																			},
																			thumbnailOffset: {
																				type: 'number',
																				description:
																					'Offset of the thumbnail chosen for the video, in ms.',
																			},
																			videoBitRate: {
																				type: 'number',
																				description:
																					'Video bitrate in kbps.',
																			},
																			videoCodec: {
																				type: 'string',
																				description:
																					'Video codec.',
																			},
																			width: {
																				type: 'number',
																				description:
																					'Video width in pixels.',
																			},
																		},
																		required: [],
																	},
																	document: {
																		type: 'object',
																		description:
																			'Document specific metadata.',
																		properties: {
																			filesize: {
																				type: 'number',
																				description:
																					'Document fileSize in bytes.',
																			},
																			numPages: {
																				type: 'number',
																				description:
																					'Number of pages in the document.',
																			},
																			thumbnails: {
																				type: 'array',
																				description:
																					'URLs to the static thumbnails of the document pages.',
																				items: {
																					type: 'string',
																					description:
																						'A single thumbnail.',
																				},
																			},
																		},
																		required: [],
																	},
																},
																required: [],
															},
														},
														metadata: {
															type: 'object',
															description:
																'Service-specific fields for this threaded post.',
															properties: {
																bluesky: {
																	type: 'object',
																	description:
																		'Bluesky fields for this thread item.',
																	properties: {
																		linkAttachment: {
																			type: 'object',
																			description:
																				'Link attachment.',
																			properties: {
																				expandedUrl: {
																					type: 'string',
																					description:
																						'Full URL that the link asset has been built from.',
																				},
																				text: {
																					type: 'string',
																					description:
																						'Description for the scraped link.',
																				},
																				thumbnail: {
																					type: 'string',
																					description:
																						'Selected thumbnail for this link preview.',
																				},
																				thumbnails: {
																					type: 'array',
																					description:
																						'Thumbnails of media available in the link.',
																					items: {
																						type: 'string',
																						description:
																							'A single thumbnail.',
																					},
																				},
																				url: {
																					type: 'string',
																					description:
																						'URL that the link asset has been built from.',
																				},
																			},
																			required: [],
																		},
																	},
																	required: [],
																},
																threads: {
																	type: 'object',
																	description:
																		'Threads fields for this thread item.',
																	properties: {
																		linkAttachment: {
																			type: 'object',
																			description:
																				'Link attachment.',
																			properties: {
																				expandedUrl: {
																					type: 'string',
																					description:
																						'Full URL that the link asset has been built from.',
																				},
																				text: {
																					type: 'string',
																					description:
																						'Description for the scraped link.',
																				},
																				thumbnail: {
																					type: 'string',
																					description:
																						'Selected thumbnail for this link preview.',
																				},
																				thumbnails: {
																					type: 'array',
																					description:
																						'Thumbnails of media available in the link.',
																					items: {
																						type: 'string',
																						description:
																							'A single thumbnail.',
																					},
																				},
																				url: {
																					type: 'string',
																					description:
																						'URL that the link asset has been built from.',
																				},
																			},
																			required: [],
																		},
																	},
																	required: [],
																},
															},
															required: [],
														},
														text: {
															type: 'string',
															description:
																'The text body content of the threaded post.',
														},
													},
													required: [],
												},
											},
											threadCount: {
												type: 'number',
												description: 'The number of threaded posts.',
											},
											board: {
												type: 'object',
												description: 'The board the Pin is saved to.',
												properties: {
													id: {
														type: 'string',
														description: 'The ID of the board.',
													},
													avatar: {
														type: 'string',
														description: 'The board avatar.',
													},
													description: {
														type: 'string',
														description: 'The board description.',
													},
													name: {
														type: 'string',
														description: 'The board name.',
													},
													serviceId: {
														type: 'string',
														description: 'The ID of the service.',
													},
													url: {
														type: 'string',
														description: 'The board URL.',
													},
												},
												required: [],
											},
											url: {
												type: 'string',
												description: 'The Pin destination link.',
											},
											details: {
												type: 'object',
												description: 'Details of the metadata.',
												properties: {
													__typename: {
														type: 'string',
														description:
															'Which variant of the result this is: `GoogleBusinessWhatsNewMetaData`, `GoogleBusinessOfferMetaData`, `GoogleBusinessEventMetaData`.',
													},
													button: {
														type: 'string',
														description:
															'Action button. One of: `book`, `call`, `learn_more`, `none`, `order`, `shop`, `signup`.',
													},
													link: {
														type: 'string',
														description: 'Link to the action.',
													},
													code: {
														type: 'string',
														description: 'Coupon code for the offer.',
													},
													endDate: {
														type: 'string',
														description: 'End date of the offer.',
													},
													startDate: {
														type: 'string',
														description: 'Start date of the offer.',
													},
													terms: {
														type: 'string',
														description: 'Terms and Conditions.',
													},
													isFullDayEvent: {
														type: 'boolean',
														description:
															'Indicate whether the event has a start or end time.',
													},
												},
												required: [],
											},
											category: {
												type: 'object',
												description: 'Post category.',
												properties: {
													categoryId: {
														type: 'string',
														description:
															'ID of the YouTube video category.',
													},
												},
												required: [],
											},
											embeddable: {
												type: 'boolean',
												description:
													'Indicates whether the video allows embedding.',
											},
											license: {
												type: 'string',
												description:
													'Video license. One of: `creativeCommon`, `youtube`.',
											},
											madeForKids: {
												type: 'boolean',
												description:
													'Indicates whether the video is suitable for kids.',
											},
											notifySubscribers: {
												type: 'boolean',
												description:
													'Indicates whether to notify subscribers on publish video.',
											},
											privacy: {
												type: 'string',
												description:
													'Privacy setting for post. One of: `private`, `public`, `unlisted`.',
											},
											spoilerText: {
												type: 'string',
												description:
													'Spoiler text hiding the root text of this post.',
											},
											locationId: {
												type: 'string',
												description: 'LocationId associated with the post.',
											},
											locationName: {
												type: 'string',
												description:
													'Location name associated with the post.',
											},
											topic: {
												type: 'string',
												description: 'Topic associated with the post.',
											},
										},
										required: [],
									},
									metrics: {
										type: 'array',
										description:
											'Metrics for the sent post. If post is not yet sent, this field will be null.',
										items: {
											type: 'object',
											description:
												'A single metric for a post (or an entry in an aggregated metrics response).',
											properties: {
												description: {
													type: 'string',
													description:
														'A human-readable description of what the metric represents.',
												},
												name: {
													type: 'string',
													description:
														'The human-readable name of the metric (e.g. "Reactions", "Eng. Rate").',
												},
												type: {
													type: 'string',
													description:
														"The type of metric. Cross-network metrics use unified naming (`reactions`, `comments`, etc.); network-specific metrics retain their network's vocabulary (`saves`, `quotes`, etc.). See `PostMetricType` for the full catalog including deprecated values. One of: `averageTimeWatched`, `clicks`, `comments`, `engagementRate`, `favorites`, `follows`, `freeSubscriptions`, `impressions`, `likes`, `link_clicks`, `other`, `paidSubscriptions`, `postCount`, `quotes`, `reach`, `reactions`, `reblogs`, `repins`, `replies`, `reposts`, `retweets`, `saves`, `shares`, `totalTimeWatched`, `viewers`, `views`.",
												},
												unit: {
													type: 'string',
													description:
														'The unit (count vs percentage) of `value`. One of: `count`, `percentage`.',
												},
												value: {
													type: 'number',
													description:
														'The metric value. Defaults to 0 when the network did not report the metric.',
												},
											},
											required: [],
										},
									},
									metricsUpdatedAt: {
										type: 'string',
										description:
											'Timestamp of when `metrics` were last refreshed from the network. Null until the daily ingestion job has processed the post. Buffer pulls fresh metrics once per day, so this can lag the network value by ~24h.',
									},
									notes: {
										type: 'array',
										description: 'Notes.',
										items: {
											type: 'object',
											description: 'Note entity.',
											properties: {
												id: {
													type: 'string',
													description:
														'The unique identifier of the note.',
												},
												allowedActions: {
													type: 'array',
													description:
														'The allowed actions a user can perform on the note.',
													items: {
														type: 'string',
														description:
															'A single allowed action. One of: `deleteNote`, `reactToNote`, `updateNote`.',
													},
												},
												author: {
													type: 'object',
													description:
														'The author of the note - null if the user is deleted or left the organization.',
													properties: {
														id: {
															type: 'string',
															description:
																'The unique identifier of the author.',
														},
														avatar: {
															type: 'string',
															description:
																'The avatar URL of the author.',
														},
														email: {
															type: 'string',
															description:
																'The email address of the author.',
														},
														isDeleted: {
															type: 'boolean',
															description:
																'Indicates whether the author is a deleted.',
														},
														name: {
															type: 'string',
															description:
																'The name of the author. Null if the user has not yet set a name.',
														},
														urn: {
															type: 'string',
															description:
																'The Buffer account URN for this author, in the form `urn:buffer:account:<account-id>`. Null when the author is deleted or the account ID is missing or invalid. A URN identifies an account. It does not prove that the account exists, that the caller has access, or that the account can be mentioned.',
														},
													},
													required: [],
												},
												text: {
													type: 'string',
													description: 'The content of the note.',
												},
												type: {
													type: 'string',
													description:
														'The type of the note. One of: `aiGenerated`, `bufferGenerated`, `userGenerated`.',
												},
												createdAt: {
													type: 'string',
													description:
														'The date and time when the note was created.',
												},
												updatedAt: {
													type: 'string',
													description:
														'The date and time when the note was last edited.',
												},
											},
											required: [],
										},
									},
									notificationStatus: {
										type: 'string',
										description:
											'NotificationStatus: notified or markedAsPublished. One of: `markedAsPublished`, `notified`.',
									},
									schedulingType: {
										type: 'string',
										description:
											'How the post publishes: `notification` for a reminder that asks someone to publish it by hand, `automatic` for one the publishing workers send. One of: `automatic`, `notification`.',
									},
									sentAt: {
										type: 'string',
										description: 'Date when the post is published.',
									},
									sharedNow: {
										type: 'boolean',
										description:
											'Indicates whether the post was shared via publish now action.',
									},
									shareMode: {
										type: 'string',
										description:
											'Indicates the share mode of the post (e.g., addToQueue, shareNext, shareNow, customScheduled) One of: `addToQueue`, `customScheduled`, `shareNext`, `shareNow`.',
									},
									status: {
										type: 'string',
										description:
											'Status. One of: `draft`, `error`, `needs_approval`, `scheduled`, `sending`, `sent`.',
									},
									tags: {
										type: 'array',
										description: 'Tags - sorted by name in ascending order.',
										items: {
											type: 'object',
											description:
												'A label an organization applies to posts and ideas so they can be grouped and filtered together. Tags belong to the organization and are shared by everyone in it, rather than being per channel or per person.',
											properties: {
												id: {
													type: 'string',
													description: "The tag's unique identifier.",
												},
												color: {
													type: 'string',
													description:
														"The tag's color as a hex triplet, for example `#F523F1`. Use `colorName` where you need a stable identifier rather than a literal color.",
												},
												colorName: {
													type: 'string',
													description:
														'Stable Buffer palette identifier derived from `color`. Clients should map this value to platform- and theme-specific presentation, falling back to `color` when this field is null or unsupported. Returns null for custom or unrecognized colors. One of: `blue`, `blueLight`, `gray`, `grayLight`, `green`, `greenLight`, `orange`, `orangeLight`, `pink`, `pinkLight`, `purple`, `purpleLight`, `red`, `redLight`, `teal`, `tealLight`, `yellow`, `yellowLight`.',
												},
												isLocked: {
													type: 'boolean',
													description:
														"Whether the tag is locked.\n\nA tag locks when the organization holds more tags than its plan allows, typically after a downgrade. Buffer locks the excess rather than deleting it, so nothing is lost if the organization upgrades again.\n\nA locked tag **cannot be edited** — `updateTag` rejects it. It can still be read, deleted, and applied to posts through the API. Buffer's own apps also hide locked tags when picking a tag for a post; that is a client convention, not something the API enforces.\n\nLocking is recalculated when the organization's plan changes, and deleting an unlocked tag frees a slot for the oldest locked one.",
												},
												name: {
													type: 'string',
													description:
														"The tag's display name, for example `Summer sales`.",
												},
											},
											required: [],
										},
									},
									text: {
										type: 'string',
										description: 'Text content of the Post.',
									},
									via: {
										type: 'string',
										description:
											'Indicates if the post is created from Buffer or the API. One of: `api`, `buffer`, `network`.',
									},
									createdAt: {
										type: 'string',
										description: 'Date when the post was created.',
									},
									updatedAt: {
										type: 'string',
										description: 'Date when the post was updated.',
									},
								},
								required: [],
							},
						},
						required: [],
					},
				},
				pageInfo: {
					type: 'object',
					description: 'Information to aid in pagination.',
					properties: {
						endCursor: {
							type: 'string',
							description:
								'The last cursor in the list. It can be used to fetch the next page.',
						},
						hasNextPage: {
							type: 'boolean',
							description:
								'When set to true, it means there is a next page available.',
						},
						hasPreviousPage: {
							type: 'boolean',
							description:
								'When set to true, it means there is a previous page available. Will always return false for now as we only support forward pagination.',
						},
						startCursor: {
							type: 'string',
							description:
								'The first cursor in the list. It can be used to fetch the previous page.',
						},
					},
					required: [],
				},
			},
			required: [],
		},
	},
];
