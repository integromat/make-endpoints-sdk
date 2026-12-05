// Generated file. Do not edit by hand.
import type { EndpointDefinition } from '../../../shared.ts';

export const definitions: EndpointDefinition[] = [
	{
		appName: 'instagram-business',
		appVersion: 1,
		endpointName: 'createCarouselPhoto',
		label: 'Create a media container',
		description:
			'Creates a media container for an image, video carousel item, carousel, reel, or story, to be published with publishMedia.',
		context:
			'---\nname: createCarouselPhoto\ndescription: Creates a media container for an image, video carousel item, carousel, reel, or story, to be published with publishMedia.\n---\n\nCreates a media container on your own Instagram professional account `ig_user_id`. The container is not visible until it is published with the publishMedia endpoint.\n\n## Publishing flow\n\n1. Single image, video story, image story, or reel: create one container with `image_url` or `video_url` (and `media_type` `REELS` / `STORIES` where needed).\n2. Carousel: create 2 to 20 item containers with `is_carousel_item` `true` (`media_type` `VIDEO` for videos), then a `CAROUSEL` container with their IDs in `children`. Caption, location, collaborators, and polls go on the carousel container, not on the items.\n3. Videos are processed asynchronously. Check with the getContainerStatus endpoint until `status_code` is `FINISHED`, then publish with publishMedia.\n\n## Limitations\n\n- Media must be on a public URL; Instagram downloads it. Uploading file bytes is not supported by this endpoint.\n- Containers expire after 24 hours. An account can create at most 400 containers in a rolling 24-hour window.\n- If the Page connected to the account requires Page Publishing Authorization or two-factor authentication, the request fails until it is completed.\n- Product tagging is not supported.\n\nAPI reference: [IG User Media](https://developers.facebook.com/docs/instagram-platform/instagram-graph-api/reference/ig-user/media)\n',
		accounts: {
			facebook: {
				scope: [
					'ads_management',
					'business_management',
					'instagram_basic',
					'instagram_content_publish',
					'instagram_manage_insights',
					'pages_show_list',
					'pages_read_engagement',
				],
			},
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
				ig_user_id: {
					type: 'string',
					description:
						'The ID of the Instagram professional account (IG user) connected to a Facebook page that the connected user manages. Get it from `instagram_business_account.id` in listInstagramAccounts. The container is created for this account. If the connected page requires [Page Publishing Authorization (PPA)](https://www.facebook.com/help/1939753742723975/), PPA must be completed first.',
				},
				media_type: {
					type: 'string',
					description:
						'The container type. Leave empty for a single image or an image carousel item. `VIDEO` is a video carousel item (use with `is_carousel_item` `true`). `CAROUSEL` needs `children`. `REELS` and `STORIES` need `video_url` (stories also accept `image_url`).',
					default: '',
					enum: ['', 'CAROUSEL', 'REELS', 'STORIES', 'VIDEO'],
				},
				image_url: {
					type: 'string',
					description:
						'Required for images and image stories. A public URL of a JPEG image; Instagram downloads it. Maximum 8 MB, aspect ratio 4:5 to 1.91:1, width 320 to 1440 px. Files shared from Google Drive do not work.',
				},
				video_url: {
					type: 'string',
					description:
						'Required for videos, reels, and video stories. A public URL of a MOV or MP4 video; Instagram downloads it. Reels: 3 s to 15 min, up to 300 MB. Stories: 3 to 60 s, up to 100 MB.',
				},
				is_carousel_item: {
					type: 'boolean',
					description:
						'Images and videos only. Set to `true` when the container will be one item of a carousel.',
				},
				children: {
					type: 'array',
					description:
						'Required for `CAROUSEL`. The IDs of up to 20 image or video containers created with `is_carousel_item` `true`. Reels cannot be carousel items.',
					items: { type: 'string', description: 'The ID of a carousel item container.' },
					maxItems: 20,
				},
				caption: {
					type: 'string',
					description:
						'The caption of an image, video, carousel, or reel. Can include hashtags and @mentions; mentioned users are notified on publish. Maximum 2,200 characters, 30 hashtags, and 20 @ tags. Not supported on carousel items.',
					maximum: 2200,
				},
				alt_text: {
					type: 'string',
					description:
						'Images only (single image or image carousel item). Alternative text for accessibility, up to 1,000 characters. Not supported on reels and stories.',
					maximum: 1000,
				},
				location_id: {
					type: 'string',
					description:
						'The ID of a Facebook page with location data to tag the media with. A Page without location data makes the request fail. Not supported on carousel items.',
				},
				user_tags: {
					type: 'array',
					description: 'Images, videos, and stories. Public Instagram users to tag.',
					items: {
						type: 'object',
						description: 'One tagged user.',
						properties: {
							username: {
								type: 'string',
								description:
									'The username of a public Instagram user, without the `@`.',
							},
							x: {
								type: 'number',
								description:
									'The distance from the left edge of the image, as a fraction from `0.0` to `1.0`. Required for images, optional for stories.',
								minimum: 0,
								maximum: 1,
							},
							y: {
								type: 'number',
								description:
									'The distance from the top edge of the image, as a fraction from `0.0` to `1.0`. Required for images, optional for stories.',
								minimum: 0,
								maximum: 1,
							},
						},
						required: ['username'],
					},
				},
				collaborators: {
					type: 'array',
					description:
						'Feed images, reels, and carousels only. Up to 3 Instagram usernames to invite as collaborators. Not supported on stories.',
					items: { type: 'string', description: 'An Instagram username.' },
					maxItems: 3,
				},
				cover_url: {
					type: 'string',
					description:
						'Reels only. A public URL of a JPEG image to use as the cover in the Reels tab. Takes precedence over `thumb_offset`.',
				},
				thumb_offset: {
					type: 'number',
					description:
						'Videos and reels. The position, in milliseconds, of the frame to use as the cover thumbnail. Default: `0` (first frame). Ignored for reels when `cover_url` is set.',
				},
				audio_name: {
					type: 'string',
					description:
						'Reels only. The name of the audio of the reel. It can be renamed only once.',
				},
				share_to_feed: {
					type: 'boolean',
					description:
						'Reels only. `true` lets the reel appear in both the Feed and Reels tabs; `false` only in the Reels tab.',
				},
				trial_params: {
					type: 'object',
					description:
						'Reels only (`media_type` `REELS`). Publishes the reel as a trial reel shown to non-followers first.',
					properties: {
						graduation_strategy: {
							type: 'string',
							description:
								'When the trial reel is shared with followers. `MANUAL`: graduated manually in the Instagram app. `SS_PERFORMANCE`: graduated automatically when it performs well.',
							default: '',
							enum: ['', 'MANUAL', 'SS_PERFORMANCE'],
						},
					},
					required: [],
				},
				branded_content_sponsor_ids: {
					type: 'array',
					description:
						'Up to 2 Instagram user IDs of brands to tag as partners in a partnership ads label. Not supported on remixed media or close-friends-only posts.',
					items: {
						type: 'string',
						description:
							'The Instagram user ID of a brand. Look it up with the getUserData endpoint.',
					},
					maxItems: 2,
				},
				is_paid_partnership: {
					type: 'boolean',
					description:
						'Adds the "Paid partnership" label. Set automatically to `true` when `branded_content_sponsor_ids` is provided.',
				},
				is_ai_generated: {
					type: 'boolean',
					description:
						'Discloses that the post was made with AI. Not available for carousel items.',
				},
				poll_attachment: {
					type: 'object',
					description:
						'Attaches a caption poll; the `caption` becomes the poll question, so a caption is required. Cannot be combined with `is_comment_prompt_used`. Not supported on stories or carousel items; set it on the carousel container.',
					properties: {
						option_a: {
							type: 'string',
							description:
								'The first answer, 1 to 25 characters. Required for a poll.',
							maximum: 25,
						},
						option_b: {
							type: 'string',
							description:
								'The second answer, 1 to 25 characters. Required for a poll.',
							maximum: 25,
						},
						option_c: {
							type: 'string',
							description: 'The optional third answer, 1 to 25 characters.',
							maximum: 25,
						},
						option_d: {
							type: 'string',
							description:
								'The optional fourth answer, 1 to 25 characters. Requires `option_c`.',
							maximum: 25,
						},
					},
					required: [],
				},
				is_poll_duration_extended: {
					type: 'boolean',
					description:
						'Keeps the poll open indefinitely instead of 3 days. Only with `poll_attachment`.',
				},
				is_comment_prompt_used: {
					type: 'boolean',
					description:
						'Attaches a comment prompt; the `caption` becomes the prompt, so a caption is required. Cannot be combined with `poll_attachment`. Not supported on stories or carousel items.',
				},
			},
			required: ['ig_user_id'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description:
						'The ID of the created media container. Pass it to publishMedia as `creation_id`, or to createCarouselPhoto as an item of `children`.',
				},
			},
			required: [],
		},
	},
	{
		appName: 'instagram-business',
		appVersion: 1,
		endpointName: 'createReply',
		label: 'Create a reply',
		description: 'Replies to a comment on Instagram media.',
		context:
			'---\nname: createReply\ndescription: Replies to a comment on Instagram media.\n---\n\nPosts a public reply with the text `message` to the comment `ig_comment_id` as the connected Instagram account, and returns the ID of the new reply.\n\n## Limitations\n\n- Only top-level comments can be replied to. A reply to a reply is added to the top-level comment.\n- Hidden comments and comments on live videos cannot be replied to.\n\nAPI reference: [IG Comment Replies](https://developers.facebook.com/docs/instagram-platform/instagram-graph-api/reference/ig-comment/replies)\n',
		accounts: {
			facebook: {
				scope: [
					'pages_show_list',
					'instagram_basic',
					'pages_manage_metadata',
					'pages_read_engagement',
					'instagram_manage_comments',
				],
			},
		},
		annotations: {
			readOnlyHint: false,
			destructiveHint: false,
			idempotentHint: false,
			openWorldHint: true,
		},
		inputSchema: {
			type: 'object',
			properties: {
				ig_comment_id: {
					type: 'string',
					description:
						'The ID of a top-level comment on media of the connected account. Get it with listMediaComments. Hidden comments and comments on live videos cannot be replied to.',
				},
				message: { type: 'string', description: 'The text of the reply.' },
			},
			required: ['ig_comment_id', 'message'],
		},
		outputSchema: {
			type: 'object',
			properties: { id: { type: 'string', description: 'The ID of the new reply.' } },
			required: [],
		},
	},
	{
		appName: 'instagram-business',
		appVersion: 1,
		endpointName: 'downloadMedia',
		label: 'Get a media object',
		description: 'Gets an Instagram media object, including the URL of its media file.',
		context:
			'---\nname: downloadMedia\ndescription: Gets an Instagram media object, including the URL of its media file.\n---\n\nGets the media object `ig_media_id` with its metrics and the URL of the media file (`media_url`). The file itself is not downloaded; fetch `media_url` separately.\n\n## Notes\n\n- `fields` limits the returned fields. If empty, Instagram returns its default fields.\n- `media_url` is missing for videos with copyrighted or licensed audio or flagged for a copyright violation. Use `permalink` or `thumbnail_url` instead.\n- `permalink` and the engagement counts are not available for carousel children.\n- Carousel items are not included; `media_type` `CAROUSEL_ALBUM` marks a carousel.\n\nAPI reference: [IG Media](https://developers.facebook.com/docs/instagram-platform/instagram-graph-api/reference/ig-media)\n',
		accounts: {
			facebook: {
				scope: [
					'instagram_basic',
					'pages_show_list',
					'instagram_manage_insights',
					'ads_management',
					'business_management',
					'pages_read_engagement',
				],
			},
		},
		annotations: {
			readOnlyHint: true,
			destructiveHint: false,
			idempotentHint: true,
			openWorldHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				ig_media_id: {
					type: 'string',
					description:
						'The ID of a post, reel, story, or carousel item of the connected account.',
				},
				fields: {
					type: 'string',
					description:
						'The fields of the media object to return. If empty, Instagram returns its default fields.',
					default: '',
					enum: [
						'',
						'alt_text',
						'boost_ads_list',
						'boost_eligibility_info',
						'caption',
						'comments_count',
						'copyright_check_information',
						'id',
						'is_ai_generated',
						'is_comment_enabled',
						'is_shared_to_feed',
						'legacy_instagram_media_id',
						'like_count',
						'media_audio_type',
						'media_product_type',
						'media_type',
						'media_url',
						'owner',
						'permalink',
						'reposts_count',
						'saved_count',
						'shares_count',
						'shortcode',
						'thumbnail_url',
						'timestamp',
						'total_comments_count',
						'total_like_count',
						'total_views_count',
						'username',
					],
				},
			},
			required: ['ig_media_id'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				alt_text: {
					type: 'string',
					description: 'Descriptive text for images, for accessibility.',
				},
				boost_ads_list: {
					type: 'array',
					description:
						'The Instagram ads with `ACTIVE` status that were created from this organic media.',
					items: {
						type: 'object',
						description: 'One ad created from the media.',
						properties: {
							ad_id: { type: 'string', description: 'The ID of the ad.' },
							ad_status: {
								type: 'string',
								description: 'The delivery status of the ad.',
							},
						},
						required: [],
					},
				},
				boost_eligibility_info: {
					type: 'object',
					description:
						'Whether the media can be boosted as an ad, and why not if it cannot.',
					properties: {
						eligible_to_boost: {
							type: 'boolean',
							description: 'Whether the media can be boosted as an ad.',
						},
						boost_ineligible_reason: {
							type: 'string',
							description: 'Why the media cannot be boosted.',
						},
					},
					required: [],
				},
				caption: {
					type: 'string',
					description:
						'The caption. Not returned for carousel children. The `@` symbol is removed unless the connected user can perform admin-equivalent tasks on the Page.',
				},
				comments_count: {
					type: 'number',
					description:
						'The number of comments on the media, including replies. Excludes comments on carousel children and the caption.',
				},
				copyright_check_information: {
					type: 'object',
					description: 'The result of the copyright check of a video.',
					properties: {
						status: {
							type: 'object',
							description: 'The status of the copyright check.',
							properties: {
								status: {
									type: 'string',
									description:
										'The status of the detection process: `completed`, `error`, `in_progress`, or `not_started`.',
								},
								matches_found: {
									type: 'boolean',
									description: 'Whether the video violates copyright.',
								},
							},
							required: [],
						},
						copyright_matches: {
							type: 'array',
							description:
								'Details of the copyrighted material found in the video. Returned only when the video violates copyright.',
							items: {
								type: 'object',
								description: 'One copyright match.',
								properties: {
									author: {
										type: 'string',
										description: 'The author of the copyrighted content.',
									},
									content_title: {
										type: 'string',
										description: 'The name of the copyrighted content.',
									},
									matched_segments: {
										type: 'array',
										description:
											'The parts of the video that match the copyrighted content.',
										items: {
											type: 'object',
											description: 'One matched segment.',
											properties: {
												duration_in_seconds: {
													type: 'number',
													description:
														'How many seconds of the video match the copyrighted content.',
												},
												segment_type: {
													type: 'string',
													description:
														'The type of the segment: `AUDIO` or `VIDEO`.',
												},
												start_time_in_seconds: {
													type: 'number',
													description:
														'The second of the video where the match starts.',
												},
											},
											required: [],
										},
									},
									owner_copyright_policy: {
										type: 'object',
										description: "The copyright owner's policy.",
										properties: {
											name: {
												type: 'string',
												description: 'The name of the policy.',
											},
											actions: {
												type: 'array',
												description:
													'The mitigation actions taken under the policy.',
												items: {
													type: 'object',
													description: 'One mitigation action.',
													properties: {
														action: {
															type: 'string',
															description:
																'The mitigation action: `BLOCK` or `MUTE`.',
														},
														geos: {
															type: 'array',
															description:
																'The locations where the action applies.',
															items: {
																type: 'string',
																description:
																	'A location where the action applies.',
															},
														},
													},
													required: [],
												},
											},
										},
										required: [],
									},
								},
								required: [],
							},
						},
					},
					required: [],
				},
				id: { type: 'string', description: 'The ID of the media.' },
				is_ai_generated: {
					type: 'boolean',
					description:
						'Whether the media has an AI label. Not returned for carousel children.',
				},
				is_comment_enabled: {
					type: 'boolean',
					description:
						'Whether comments are enabled. Not returned for carousel children.',
				},
				is_shared_to_feed: {
					type: 'boolean',
					description:
						'Reels only. Whether the reel can appear in both the Feed and Reels tabs (`true`) or only in the Reels tab (`false`).',
				},
				legacy_instagram_media_id: {
					type: 'string',
					description:
						'The ID of the media used by Marketing API endpoints in v21.0 and older.',
				},
				like_count: {
					type: 'number',
					description:
						'The number of likes on the media. Missing when the owner hides like counts and the media is read through another endpoint or field expansion.',
				},
				media_audio_type: {
					type: 'string',
					description:
						'The type of audio in a video, such as a reel: `MUSIC` or `ORIGINAL_SOUND`.',
				},
				media_product_type: {
					type: 'string',
					description:
						'The surface where the media is published: `AD`, `FEED`, `STORY`, or `REELS`.',
				},
				media_type: {
					type: 'string',
					description: 'The media type: `CAROUSEL_ALBUM`, `IMAGE`, or `VIDEO`.',
				},
				media_url: {
					type: 'string',
					description:
						'The URL of the media file. Missing for videos with copyrighted or licensed audio, or flagged for a copyright violation; use `permalink` or `thumbnail_url` instead.',
				},
				owner: {
					type: 'object',
					description:
						'The Instagram user who created the media. Returned only when the connected account created the media; otherwise `username` is returned.',
					properties: {
						id: { type: 'string', description: 'The ID of the Instagram user.' },
					},
					required: [],
				},
				permalink: {
					type: 'string',
					description:
						'The permanent URL of the media on Instagram. Not available for carousel children.',
				},
				reposts_count: {
					type: 'number',
					description: 'The number of reposts. Feed and reels media only.',
				},
				saved_count: {
					type: 'number',
					description:
						'The number of saves. Feed and reels media only; visible to the owner and accepted collaborators.',
				},
				shares_count: {
					type: 'number',
					description: 'The number of shares. Feed and reels media only.',
				},
				shortcode: { type: 'string', description: 'The shortcode of the media.' },
				thumbnail_url: { type: 'string', description: 'The thumbnail URL. Videos only.' },
				timestamp: {
					type: 'string',
					description: 'The creation time of the media (ISO 8601, UTC).',
				},
				total_comments_count: {
					type: 'number',
					description:
						'The number of comments across all surfaces, including promoted and boosted media.',
				},
				total_like_count: {
					type: 'number',
					description:
						'The number of likes across all surfaces, including promoted and boosted media.',
				},
				total_views_count: {
					type: 'number',
					description:
						'The number of views of a video across all surfaces, including promoted and boosted media and replays. Videos only.',
				},
				username: {
					type: 'string',
					description: 'The username of the user who created the media.',
				},
			},
			required: [],
		},
	},
	{
		appName: 'instagram-business',
		appVersion: 1,
		endpointName: 'getAlbumMedia',
		label: 'Get carousel media',
		description: 'Lists the images and videos in an Instagram carousel post.',
		context:
			'---\nname: getAlbumMedia\ndescription: Lists the images and videos in an Instagram carousel post.\n---\n\nLists the items (images and videos) of the carousel post `ig_media_id`. Each item is an IG media object with its own `id`.\n\n## Fields\n\n- `fields` limits the fields returned for each item. If empty, Instagram returns only `id`.\n- Captions, comment settings, and engagement counts belong to the carousel itself, not to its items. Get them with downloadMedia on the carousel ID.\n\n## Limitations\n\n- `permalink` cannot be used on photos within a carousel.\n- `media_url` is missing for videos with copyrighted or licensed audio or flagged for a copyright violation.\n- Insights are not available for carousel items.\n\nAPI reference: [IG Media Children](https://developers.facebook.com/docs/instagram-platform/instagram-graph-api/reference/ig-media/children), [IG Media](https://developers.facebook.com/docs/instagram-platform/instagram-graph-api/reference/ig-media)\n',
		accounts: {
			facebook: {
				scope: [
					'instagram_basic',
					'pages_show_list',
					'ads_management',
					'business_management',
					'pages_read_engagement',
				],
			},
		},
		annotations: {
			readOnlyHint: true,
			destructiveHint: false,
			idempotentHint: true,
			openWorldHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				ig_media_id: {
					type: 'string',
					description:
						'The ID of a carousel post (`media_type` `CAROUSEL_ALBUM`) of the connected account.',
				},
				fields: {
					type: 'string',
					description:
						'The fields to return for each carousel item. If empty, Instagram returns only `id`.',
					default: '',
					enum: [
						'',
						'alt_text',
						'id',
						'legacy_instagram_media_id',
						'media_type',
						'media_url',
						'owner',
						'permalink',
						'shortcode',
						'thumbnail_url',
						'timestamp',
						'username',
					],
				},
			},
			required: ['ig_media_id'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				data: {
					type: 'array',
					description: 'The images and videos of the carousel, in carousel order.',
					items: {
						type: 'object',
						description: 'One image or video of the carousel.',
						properties: {
							alt_text: {
								type: 'string',
								description: 'Descriptive text for images, for accessibility.',
							},
							id: { type: 'string', description: 'The ID of the carousel item.' },
							legacy_instagram_media_id: {
								type: 'string',
								description:
									'The ID of the media used by Marketing API endpoints in v21.0 and older.',
							},
							media_type: {
								type: 'string',
								description:
									'The media type: `CAROUSEL_ALBUM`, `IMAGE`, or `VIDEO`.',
							},
							media_url: {
								type: 'string',
								description:
									'The URL of the media file. Missing for videos with copyrighted or licensed audio, or flagged for a copyright violation; use `permalink` or `thumbnail_url` instead.',
							},
							owner: {
								type: 'object',
								description:
									'The Instagram user who created the media. Returned only when the connected account created the media; otherwise `username` is returned.',
								properties: {
									id: {
										type: 'string',
										description: 'The ID of the Instagram user.',
									},
								},
								required: [],
							},
							permalink: {
								type: 'string',
								description:
									'The permanent URL of the media on Instagram. Not available for carousel children.',
							},
							shortcode: {
								type: 'string',
								description: 'The shortcode of the media.',
							},
							thumbnail_url: {
								type: 'string',
								description: 'The thumbnail URL. Videos only.',
							},
							timestamp: {
								type: 'string',
								description: 'The creation time of the media (ISO 8601, UTC).',
							},
							username: {
								type: 'string',
								description: 'The username of the user who created the media.',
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
		appName: 'instagram-business',
		appVersion: 1,
		endpointName: 'getContainerStatus',
		label: 'Get a media container status',
		description: 'Gets the publishing status of an Instagram media container.',
		context:
			'---\nname: getContainerStatus\ndescription: Gets the publishing status of an Instagram media container.\n---\n\nGets the status of the media container `ig_container_id` created with the createCarouselPhoto endpoint.\n\nVideo containers are processed asynchronously. Call this endpoint until `status_code` is `FINISHED` (about once a minute, for up to 5 minutes), then publish the container with the publishMedia endpoint. `ERROR` and `EXPIRED` containers cannot be published; create a new one.\n\n`fields` limits the returned fields. If empty, Instagram returns its default fields. Include `status_code` in `fields` when polling.\n\nAPI reference: [IG Container](https://developers.facebook.com/docs/instagram-platform/instagram-graph-api/reference/ig-container)\n',
		accounts: {
			facebook: {
				scope: [
					'ads_management',
					'business_management',
					'instagram_basic',
					'instagram_content_publish',
					'instagram_manage_insights',
					'pages_show_list',
					'pages_read_engagement',
				],
			},
		},
		annotations: {
			readOnlyHint: true,
			destructiveHint: false,
			idempotentHint: true,
			openWorldHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				ig_container_id: {
					type: 'string',
					description: 'The ID of a media container returned by createCarouselPhoto.',
				},
				fields: {
					type: 'string',
					description:
						'The fields of the container to return. If empty, Instagram returns its default fields.',
					default: '',
					enum: ['', 'copyright_check_status', 'id', 'status', 'status_code'],
				},
			},
			required: ['ig_container_id'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				copyright_check_status: {
					type: 'object',
					description: 'The copyright check of an uploaded video.',
					properties: {
						matches_found: {
							type: 'boolean',
							description: 'Whether the video violates copyright.',
						},
						status: {
							type: 'string',
							description:
								'The status of the detection process: `completed`, `error`, `in_progress`, or `not_started`.',
						},
					},
					required: [],
				},
				id: { type: 'string', description: 'The ID of the container.' },
				status: {
					type: 'string',
					description:
						'The publishing status. When `status_code` is `ERROR`, this is an [error subcode](https://developers.facebook.com/docs/instagram-platform/instagram-graph-api/reference/error-codes).',
				},
				status_code: {
					type: 'string',
					description:
						'The publishing status: `EXPIRED` (not published within 24 hours), `ERROR`, `FINISHED` (ready to publish), `IN_PROGRESS`, or `PUBLISHED`.',
				},
			},
			required: [],
		},
	},
	{
		appName: 'instagram-business',
		appVersion: 1,
		endpointName: 'getMediaInsights',
		label: 'Get media insights',
		description: 'Gets interaction metrics of an Instagram post, reel, or story.',
		context:
			'---\nname: getMediaInsights\ndescription: Gets interaction metrics of an Instagram post, reel, or story.\n---\n\nGets lifetime insights of the media `ig_media_id` owned by the connected account. Request only metrics that the media type supports (see the `metric` help); one unsupported metric makes the whole request fail. Use downloadMedia with the `media_product_type` field to find the media type.\n\n## Breakdowns\n\n- `breakdown` `action_type` works only with `profile_activity`; `story_navigation_action_type` only with `navigation`. If another requested metric does not support the breakdown, the request fails with "An unknown error has occurred.". Request such metrics separately.\n\n## Limitations\n\n- Metrics without data are left out of `data` instead of returning `0`. Data can be delayed up to 48 hours and is kept for 2 years.\n- Carousel items have no insights; request the carousel itself.\n- Story insights are available for 24 hours only. Story metrics with values below 5 fail with "(#10) Not enough viewers for the media to show insights".\n- `comments`, `likes`, and `views` count organic interactions only. `total_comments`, `total_likes`, and `total_views` include interactions on ads made from the media.\n- `impressions` is not offered: Meta deprecated it for media created after July 2, 2024.\n\nAPI reference: [Instagram Media Insights](https://developers.facebook.com/docs/instagram-platform/instagram-graph-api/reference/ig-media/insights)\n',
		accounts: {
			facebook: {
				scope: [
					'instagram_basic',
					'pages_show_list',
					'instagram_manage_insights',
					'ads_management',
					'business_management',
					'pages_read_engagement',
				],
			},
		},
		annotations: {
			readOnlyHint: true,
			destructiveHint: false,
			idempotentHint: true,
			openWorldHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				ig_media_id: {
					type: 'string',
					description:
						'The ID of a post, reel, story, or carousel of the connected account. Carousel items have no insights.',
				},
				metric: {
					type: 'string',
					description:
						'The metrics to return. Each metric is available only for some media types: `comments` (posts, reels); `crossposted_views` (reels shared to Facebook); `facebook_views` (posts, reels, stories shared to Facebook); `follows` (posts, stories); `ig_reels_avg_watch_time` (reels); `ig_reels_video_view_total_time` (reels); `likes` (posts, reels); `link_clicks` (stories); `navigation` (stories); `profile_activity` (posts, stories); `profile_visits` (posts, stories); `reach` (posts, reels, stories); `reels_skip_rate` (reels); `replies` (stories); `reposts` (posts, reels, stories); `saved` (posts, reels); `shares` (posts, reels, stories); `total_comments` (posts, reels); `total_interactions` (posts, reels, stories); `total_likes` (posts, reels); `total_views` (posts, reels, stories); `views` (posts, reels, stories). Requesting a metric the media type does not support makes the request fail.',
					enum: [
						'comments',
						'crossposted_views',
						'facebook_views',
						'follows',
						'ig_reels_avg_watch_time',
						'ig_reels_video_view_total_time',
						'likes',
						'link_clicks',
						'navigation',
						'profile_activity',
						'profile_visits',
						'reach',
						'reels_skip_rate',
						'replies',
						'reposts',
						'saved',
						'shares',
						'total_comments',
						'total_interactions',
						'total_likes',
						'total_views',
						'views',
					],
				},
				breakdown: {
					type: 'string',
					description:
						'Splits the results into subsets. `action_type` works only with `profile_activity`; `story_navigation_action_type` works only with `navigation`. If another requested metric does not support the breakdown, the whole request fails.',
					default: '',
					enum: ['', 'action_type', 'story_navigation_action_type'],
				},
			},
			required: ['ig_media_id', 'metric'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				data: {
					type: 'array',
					description:
						'One item per requested metric. Metrics without data are not returned.',
					items: {
						type: 'object',
						description: 'The results of one metric.',
						properties: {
							name: { type: 'string', description: 'The metric name.' },
							period: {
								type: 'string',
								description: 'The period of the values. Always `lifetime`.',
							},
							description: { type: 'string', description: 'The metric description.' },
							id: {
								type: 'string',
								description:
									'The ID of the result, made of the media ID, metric, and period.',
							},
							total_value: {
								type: 'object',
								description:
									'The total value with its breakdown results, if a breakdown was requested.',
								properties: {
									value: {
										type: 'number',
										description: 'The sum of the metric values.',
									},
									breakdowns: {
										type: 'array',
										description:
											'The breakdown results, if a breakdown was requested.',
										items: {
											type: 'object',
											description: 'One breakdown.',
											properties: {
												dimension_keys: {
													type: 'array',
													description:
														'The breakdown dimensions, used as keys for `dimension_values`.',
													items: {
														type: 'string',
														description: 'A breakdown dimension.',
													},
												},
												results: {
													type: 'array',
													description:
														'One item per combination of dimension values.',
													items: {
														type: 'object',
														description: 'One breakdown result.',
														properties: {
															dimension_values: {
																type: 'array',
																description:
																	'The values of the dimensions in `dimension_keys`, in the same order.',
																items: {
																	type: 'string',
																	description:
																		'A dimension value.',
																},
															},
															value: {
																type: 'number',
																description: 'The metric value.',
															},
														},
														required: [],
													},
												},
											},
											required: [],
										},
									},
								},
								required: [],
							},
							values: {
								type: 'array',
								description: 'The lifetime value of the metric.',
								items: {
									type: 'object',
									description: 'The metric value.',
									properties: {
										value: { type: 'number', description: 'The metric value.' },
									},
									required: [],
								},
							},
						},
						required: [],
					},
				},
				paging: {
					type: 'object',
					description: 'Graph API URLs of the previous and next pages of results.',
					properties: {
						previous: {
							type: 'string',
							description: 'The Graph API URL of the previous page of results.',
						},
						next: {
							type: 'string',
							description: 'The Graph API URL of the next page of results.',
						},
					},
					required: [],
				},
			},
			required: [],
		},
	},
	{
		appName: 'instagram-business',
		appVersion: 1,
		endpointName: 'getUserData',
		label: 'Get public user info',
		description:
			'Gets the public profile and media of another Instagram Business or Creator account by username.',
		context:
			"---\nname: getUserData\ndescription: Gets the public profile and media of another Instagram Business or Creator account by username (Business Discovery).\n---\n\nGets data about another Instagram Business or Creator account through Business Discovery. The request is made on behalf of your own account `ig_user_id`; the target account is identified by `username`.\n\nThe response contains `business_discovery` with the public profile fields and one page of the target account's media in `business_discovery.media.data`, and `id`, the ID of your own account `ig_user_id`.\n\n## Fields\n\n- `fields` limits the profile fields of the target account; `media` is always returned.\n- `media_fields` limits the fields returned for each object in `business_discovery.media.data`.\n- If either is empty, Instagram returns its default fields for that object.\n\n## Paging media\n\n- `media_limit` sets the page size (default 25).\n- The media edge returns only cursors, no `next` URL. To get the next page, call again with `media_after` set to `business_discovery.media.paging.cursors.after`; for the previous page use `media_before` with `business_discovery.media.paging.cursors.before`.\n\n## Limitations\n\n- Only Instagram Business and Creator accounts can be looked up. Age-gated accounts are not returned.\n- `media_url` is missing for videos with copyrighted or licensed audio, and for reels whose owner turned off downloads; use `permalink` instead.\n- `owner` is returned only for media the connected account created.\n\nAPI reference: [IG User Business Discovery](https://developers.facebook.com/docs/instagram-platform/instagram-graph-api/reference/ig-user/business_discovery), [IG Media](https://developers.facebook.com/docs/instagram-platform/instagram-graph-api/reference/ig-media)\n",
		accounts: {
			facebook: {
				scope: [
					'instagram_basic',
					'pages_show_list',
					'instagram_manage_insights',
					'ads_management',
					'business_management',
					'pages_read_engagement',
				],
			},
		},
		annotations: {
			readOnlyHint: true,
			destructiveHint: false,
			idempotentHint: true,
			openWorldHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				ig_user_id: {
					type: 'string',
					description:
						'The ID of the Instagram professional account (IG user) connected to a Facebook page that the connected user manages. Get it from `instagram_business_account.id` in listInstagramAccounts. The request is made on behalf of this account.',
				},
				username: {
					type: 'string',
					description:
						'The username of the Instagram Business or Creator account to get data about, without the `@`. Age-gated accounts are not returned.',
					pattern: '^[A-Za-z0-9._]+$',
				},
				fields: {
					type: 'string',
					description:
						'The profile fields of the target account to return. `media` is always returned. If empty, Instagram returns its default fields.',
					default: '',
					enum: [
						'',
						'biography',
						'followers_count',
						'follows_count',
						'id',
						'media_count',
						'name',
						'profile_picture_url',
						'username',
						'website',
					],
				},
				media_fields: {
					type: 'string',
					description:
						'The fields to return for each media object in `business_discovery.media.data`. If empty, Instagram returns its default fields.',
					default: '',
					enum: [
						'',
						'alt_text',
						'caption',
						'comments_count',
						'id',
						'is_shared_to_feed',
						'like_count',
						'media_audio_type',
						'media_product_type',
						'media_type',
						'media_url',
						'owner',
						'permalink',
						'reposts_count',
						'shortcode',
						'thumbnail_url',
						'timestamp',
						'total_comments_count',
						'total_like_count',
						'username',
						'view_count',
					],
				},
				media_limit: {
					type: 'number',
					description:
						'The maximum number of media objects to return in `business_discovery.media.data`. Default: `25`.',
				},
				media_after: {
					type: 'string',
					description:
						'The cursor for the next page of media. Use `business_discovery.media.paging.cursors.after` from the previous response.',
				},
				media_before: {
					type: 'string',
					description:
						'The cursor for the previous page of media. Use `business_discovery.media.paging.cursors.before` from the previous response.',
				},
			},
			required: ['ig_user_id', 'username'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				business_discovery: {
					type: 'object',
					description: 'The public profile and media of the target account.',
					properties: {
						biography: { type: 'string', description: 'The profile bio text.' },
						followers_count: {
							type: 'number',
							description: 'The number of Instagram users who follow the account.',
						},
						follows_count: {
							type: 'number',
							description: 'The number of Instagram users the account follows.',
						},
						id: { type: 'string', description: 'The ID of the Instagram account.' },
						media_count: {
							type: 'number',
							description: 'The number of media published on the account.',
						},
						name: { type: 'string', description: 'The profile name.' },
						profile_picture_url: {
							type: 'string',
							description: 'The URL of the profile picture.',
						},
						username: { type: 'string', description: 'The username.' },
						website: { type: 'string', description: 'The website URL of the account.' },
						media: {
							type: 'object',
							description: "The account's media, newest first.",
							properties: {
								data: {
									type: 'array',
									description: 'The media objects on this page.',
									items: {
										type: 'object',
										description: 'One media object.',
										properties: {
											alt_text: {
												type: 'string',
												description:
													'Descriptive text for images, for accessibility.',
											},
											caption: {
												type: 'string',
												description:
													'The caption. Not returned for carousel children. The `@` symbol is removed unless the connected user can perform admin-equivalent tasks on the Page.',
											},
											comments_count: {
												type: 'number',
												description:
													'The number of comments on the media, including replies. Excludes comments on carousel children and the caption.',
											},
											id: {
												type: 'string',
												description: 'The ID of the media.',
											},
											is_shared_to_feed: {
												type: 'boolean',
												description:
													'Reels only. Whether the reel can appear in both the Feed and Reels tabs (`true`) or only in the Reels tab (`false`).',
											},
											like_count: {
												type: 'number',
												description:
													'The number of likes on the media. Missing when the owner hides like counts and the media is read through another endpoint or field expansion.',
											},
											media_audio_type: {
												type: 'string',
												description:
													'The type of audio in a video, such as a reel: `MUSIC` or `ORIGINAL_SOUND`.',
											},
											media_product_type: {
												type: 'string',
												description:
													'The surface where the media is published: `AD`, `FEED`, `STORY`, or `REELS`.',
											},
											media_type: {
												type: 'string',
												description:
													'The media type: `CAROUSEL_ALBUM`, `IMAGE`, or `VIDEO`.',
											},
											media_url: {
												type: 'string',
												description:
													'The URL of the media file. Missing for videos with copyrighted or licensed audio, or flagged for a copyright violation; use `permalink` or `thumbnail_url` instead.',
											},
											owner: {
												type: 'object',
												description:
													'The Instagram user who created the media. Returned only when the connected account created the media; otherwise `username` is returned.',
												properties: {
													id: {
														type: 'string',
														description:
															'The ID of the Instagram user.',
													},
												},
												required: [],
											},
											permalink: {
												type: 'string',
												description:
													'The permanent URL of the media on Instagram. Not available for carousel children.',
											},
											reposts_count: {
												type: 'number',
												description:
													'The number of reposts. Feed and reels media only.',
											},
											shortcode: {
												type: 'string',
												description: 'The shortcode of the media.',
											},
											thumbnail_url: {
												type: 'string',
												description: 'The thumbnail URL. Videos only.',
											},
											timestamp: {
												type: 'string',
												description:
													'The creation time of the media (ISO 8601, UTC).',
											},
											total_comments_count: {
												type: 'number',
												description:
													'The number of comments across all surfaces, including promoted and boosted media.',
											},
											total_like_count: {
												type: 'number',
												description:
													'The number of likes across all surfaces, including promoted and boosted media.',
											},
											username: {
												type: 'string',
												description:
													'The username of the user who created the media.',
											},
											view_count: {
												type: 'number',
												description:
													'The number of views of a reel, paid and organic.',
											},
										},
										required: [],
									},
								},
								paging: {
									type: 'object',
									description:
										'Paging information. Pass `paging.cursors.after` as `media_after` to get the next page.',
									properties: {
										cursors: {
											type: 'object',
											description: 'The paging cursors.',
											properties: {
												before: {
													type: 'string',
													description:
														'The cursor that points to the start of the page of data that has been returned.',
												},
												after: {
													type: 'string',
													description:
														'The cursor that points to the end of the page of data that has been returned.',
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
					},
					required: [],
				},
				id: {
					type: 'string',
					description:
						'The ID of the Instagram account that made the request (`ig_user_id`).',
				},
			},
			required: [],
		},
	},
	{
		appName: 'instagram-business',
		appVersion: 1,
		endpointName: 'getUserInsights2',
		label: 'Get user insights',
		description:
			'Gets social interaction and audience demographic metrics of an Instagram professional account.',
		context:
			'---\nname: getUserInsights2\ndescription: Gets social interaction and audience demographic metrics of an Instagram professional account.\n---\n\nGets insights of your own Instagram professional account `ig_user_id`.\n\n## Request combinations\n\n- Interaction metrics: `period` `day`, `metric_type` `total_value` (or `time_series` for `reach` only), optional `since` / `until`, optional `breakdown`.\n- Demographic metrics (`engaged_audience_demographics`, `follower_demographics`): `period` `lifetime`, `metric_type` `total_value`, `timeframe` and `breakdown` (`age`, `city`, `country`, or `gender`). `since` / `until` are not supported.\n- A breakdown that a requested metric does not support makes the whole request fail with "An unknown error has occurred.". Request such metrics separately.\n\n## Limitations\n\n- Without `since` and `until` the API looks back 24 hours.\n- Metrics without data are left out of `data` instead of returning `0`.\n- Demographic metrics return only the top 45 values. Data can be delayed up to 48 hours.\n- `follows_and_unfollows` and `follower_demographics` need at least 100 followers; `engaged_audience_demographics` needs at least 100 engagements in the timeframe.\n\nAPI reference: [Instagram Account Insights](https://developers.facebook.com/docs/instagram-platform/instagram-graph-api/reference/ig-user/insights)\n',
		accounts: {
			facebook: {
				scope: [
					'instagram_basic',
					'pages_show_list',
					'instagram_manage_insights',
					'ads_management',
					'business_management',
					'pages_read_engagement',
				],
			},
		},
		annotations: {
			readOnlyHint: true,
			destructiveHint: false,
			idempotentHint: true,
			openWorldHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				ig_user_id: {
					type: 'string',
					description:
						'The ID of the Instagram professional account (IG user) connected to a Facebook page that the connected user manages. Get it from `instagram_business_account.id` in listInstagramAccounts. Insights are returned for this account.',
				},
				metric: {
					type: 'string',
					description:
						'The metrics to return. Interaction metrics (`accounts_engaged`, `comments`, `follows_and_unfollows`, `likes`, `profile_links_taps`, `reach`, `replies`, `reposts`, `saves`, `shares`, `total_interactions`, `views`) use `period` `day`. Demographic metrics (`engaged_audience_demographics`, `follower_demographics`) use `period` `lifetime` and need `timeframe` and `breakdown`. `follows_and_unfollows` and `follower_demographics` need at least 100 followers. See [Metrics](https://developers.facebook.com/docs/instagram-platform/instagram-graph-api/reference/ig-user/insights#metrics).',
					enum: [
						'accounts_engaged',
						'comments',
						'engaged_audience_demographics',
						'follower_demographics',
						'follows_and_unfollows',
						'likes',
						'profile_links_taps',
						'reach',
						'replies',
						'reposts',
						'saves',
						'shares',
						'total_interactions',
						'views',
					],
				},
				period: {
					type: 'string',
					description:
						'The aggregation period. `day` for interaction metrics, `lifetime` for demographic metrics.',
					enum: ['day', 'lifetime'],
				},
				metric_type: {
					type: 'string',
					description:
						'`total_value` returns a simple total (with breakdowns, if requested). `time_series` returns values per period and is supported only by `reach`; breakdowns are ignored.',
					default: '',
					enum: ['', 'total_value', 'time_series'],
				},
				breakdown: {
					type: 'string',
					description:
						'How to break down the results. Works only with `metric_type` `total_value`. `contact_button_type` (for `profile_links_taps`), `follow_type` (for `reach`, `follows_and_unfollows`), and `media_product_type` (for `comments`, `likes`, `reach`, `saves`, `shares`, `total_interactions`, `views`) apply to interaction metrics. `age`, `city`, `country`, and `gender` apply to demographic metrics. A metric that does not support the breakdown returns an error.',
					default: '',
					enum: [
						'',
						'contact_button_type',
						'follow_type',
						'media_product_type',
						'age',
						'city',
						'country',
						'gender',
					],
				},
				timeframe: {
					type: 'string',
					description:
						'Required for demographic metrics. How far back to look. Overrides `since` and `until`. `this_month` covers the last 30 days, `this_week` the last 7 days. For `engaged_audience_demographics`, only `this_month` and `this_week` are supported.',
					default: '',
					enum: [
						'',
						'this_month',
						'this_week',
						'last_14_days',
						'last_30_days',
						'last_90_days',
						'prev_month',
					],
				},
				since: {
					type: 'string',
					description:
						'The start of the range (inclusive). Without `since` and `until`, the last 24 hours are returned. Not supported by demographic metrics.',
				},
				until: {
					type: 'string',
					description:
						'The end of the range (inclusive). Not supported by demographic metrics.',
				},
			},
			required: ['ig_user_id', 'metric', 'period'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				data: {
					type: 'array',
					description:
						'One item per requested metric. Metrics without data are not returned.',
					items: {
						type: 'object',
						description: 'The results of one metric.',
						properties: {
							name: { type: 'string', description: 'The metric name.' },
							period: { type: 'string', description: 'The period requested.' },
							description: { type: 'string', description: 'The metric description.' },
							id: {
								type: 'string',
								description:
									'The ID of the result, made of the account ID, metric, and period.',
							},
							total_value: {
								type: 'object',
								description: 'The total for `metric_type` `total_value`.',
								properties: {
									value: {
										type: 'number',
										description: 'The sum of the metric values.',
									},
									breakdowns: {
										type: 'array',
										description:
											'The breakdown results, if a breakdown was requested.',
										items: {
											type: 'object',
											description: 'One breakdown.',
											properties: {
												dimension_keys: {
													type: 'array',
													description:
														'The breakdown dimensions, used as keys for `dimension_values`.',
													items: {
														type: 'string',
														description: 'A breakdown dimension.',
													},
												},
												results: {
													type: 'array',
													description:
														'One item per combination of dimension values.',
													items: {
														type: 'object',
														description: 'One breakdown result.',
														properties: {
															dimension_values: {
																type: 'array',
																description:
																	'The values of the dimensions in `dimension_keys`, in the same order.',
																items: {
																	type: 'string',
																	description:
																		'A dimension value.',
																},
															},
															value: {
																type: 'number',
																description: 'The metric value.',
															},
															end_time: {
																type: 'string',
																description:
																	'The end of the period the value belongs to.',
															},
														},
														required: [],
													},
												},
											},
											required: [],
										},
									},
								},
								required: [],
							},
							values: {
								type: 'array',
								description:
									'The values per period for `metric_type` `time_series`.',
								items: {
									type: 'object',
									description: 'The value of one period.',
									properties: {
										value: { type: 'number', description: 'The metric value.' },
										end_time: {
											type: 'string',
											description:
												'The end of the period the value belongs to.',
										},
									},
									required: [],
								},
							},
						},
						required: [],
					},
				},
				paging: {
					type: 'object',
					description: 'Graph API URLs of the previous and next time ranges.',
					properties: {
						previous: {
							type: 'string',
							description: 'The Graph API URL of the previous time range.',
						},
						next: {
							type: 'string',
							description: 'The Graph API URL of the next time range.',
						},
					},
					required: [],
				},
			},
			required: [],
		},
	},
	{
		appName: 'instagram-business',
		appVersion: 1,
		endpointName: 'getUserMedia',
		label: 'List posts',
		description: 'Lists the media (feed posts and reels) of an Instagram professional account.',
		context:
			'---\nname: getUserMedia\ndescription: Lists the media (feed posts and reels) of an Instagram professional account.\n---\n\nLists media of your own Instagram professional account `ig_user_id`, newest first. Stories are not included; use the listUserStories endpoint.\n\n## Fields\n\n- `fields` limits the fields returned for each media object. If empty, Instagram returns its default fields.\n\n## Paging\n\n- `limit` sets the page size.\n- To get the next page, call again with `after` set to `paging.cursors.after`. `paging.next` is missing on the last page.\n- `since` and `until` limit the results to a time range.\n\n## Limitations\n\n- Returns at most the 10,000 most recently created media.\n- `media_url` is missing for videos with copyrighted or licensed audio.\n- `thumbnail_url` is returned only for videos.\n\nAPI reference: [IG User Media](https://developers.facebook.com/docs/instagram-platform/instagram-graph-api/reference/ig-user/media), [IG Media](https://developers.facebook.com/docs/instagram-platform/instagram-graph-api/reference/ig-media)\n',
		accounts: {
			facebook: {
				scope: [
					'instagram_basic',
					'pages_show_list',
					'instagram_manage_insights',
					'ads_management',
					'business_management',
					'pages_read_engagement',
				],
			},
		},
		annotations: {
			readOnlyHint: true,
			destructiveHint: false,
			idempotentHint: true,
			openWorldHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				ig_user_id: {
					type: 'string',
					description:
						'The ID of the Instagram professional account (IG user) connected to a Facebook page that the connected user manages. Get it from `instagram_business_account.id` in listInstagramAccounts. Media of this account is returned.',
				},
				since: {
					type: 'string',
					description: 'Returns only media created at or after this time.',
				},
				until: {
					type: 'string',
					description: 'Returns only media created at or before this time.',
				},
				fields: {
					type: 'string',
					description:
						'The fields to return for each media object. If empty, Instagram returns its default fields.',
					default: '',
					enum: [
						'',
						'alt_text',
						'boost_ads_list',
						'boost_eligibility_info',
						'caption',
						'comments_count',
						'copyright_check_information',
						'id',
						'is_ai_generated',
						'is_comment_enabled',
						'is_shared_to_feed',
						'legacy_instagram_media_id',
						'like_count',
						'media_audio_type',
						'media_product_type',
						'media_type',
						'media_url',
						'owner',
						'permalink',
						'reposts_count',
						'saved_count',
						'shares_count',
						'shortcode',
						'thumbnail_url',
						'timestamp',
						'total_comments_count',
						'total_like_count',
						'total_views_count',
						'username',
					],
				},
				limit: {
					type: 'number',
					description: 'The maximum number of objects to return in one page.',
				},
				after: {
					type: 'string',
					description:
						'The cursor that points to the end of the page of data that has been returned. Use `paging.cursors.after` from the previous response to get the next page.',
				},
				before: {
					type: 'string',
					description:
						'The cursor that points to the start of the page of data that has been returned. Use `paging.cursors.before` from the previous response to get the previous page.',
				},
			},
			required: ['ig_user_id'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				data: {
					type: 'array',
					description: 'The media objects on this page, newest first.',
					items: {
						type: 'object',
						description: 'One media object.',
						properties: {
							alt_text: {
								type: 'string',
								description: 'Descriptive text for images, for accessibility.',
							},
							boost_ads_list: {
								type: 'array',
								description:
									'The Instagram ads with `ACTIVE` status that were created from this organic media.',
								items: {
									type: 'object',
									description: 'One ad created from the media.',
									properties: {
										ad_id: { type: 'string', description: 'The ID of the ad.' },
										ad_status: {
											type: 'string',
											description: 'The delivery status of the ad.',
										},
									},
									required: [],
								},
							},
							boost_eligibility_info: {
								type: 'object',
								description:
									'Whether the media can be boosted as an ad, and why not if it cannot.',
								properties: {
									eligible_to_boost: {
										type: 'boolean',
										description: 'Whether the media can be boosted as an ad.',
									},
									boost_ineligible_reason: {
										type: 'string',
										description: 'Why the media cannot be boosted.',
									},
								},
								required: [],
							},
							caption: {
								type: 'string',
								description:
									'The caption. Not returned for carousel children. The `@` symbol is removed unless the connected user can perform admin-equivalent tasks on the Page.',
							},
							comments_count: {
								type: 'number',
								description:
									'The number of comments on the media, including replies. Excludes comments on carousel children and the caption.',
							},
							copyright_check_information: {
								type: 'object',
								description: 'The result of the copyright check of a video.',
								properties: {
									status: {
										type: 'object',
										description: 'The status of the copyright check.',
										properties: {
											status: {
												type: 'string',
												description:
													'The status of the detection process: `completed`, `error`, `in_progress`, or `not_started`.',
											},
											matches_found: {
												type: 'boolean',
												description:
													'Whether the video violates copyright.',
											},
										},
										required: [],
									},
									copyright_matches: {
										type: 'array',
										description:
											'Details of the copyrighted material found in the video. Returned only when the video violates copyright.',
										items: {
											type: 'object',
											description: 'One copyright match.',
											properties: {
												author: {
													type: 'string',
													description:
														'The author of the copyrighted content.',
												},
												content_title: {
													type: 'string',
													description:
														'The name of the copyrighted content.',
												},
												matched_segments: {
													type: 'array',
													description:
														'The parts of the video that match the copyrighted content.',
													items: {
														type: 'object',
														description: 'One matched segment.',
														properties: {
															duration_in_seconds: {
																type: 'number',
																description:
																	'How many seconds of the video match the copyrighted content.',
															},
															segment_type: {
																type: 'string',
																description:
																	'The type of the segment: `AUDIO` or `VIDEO`.',
															},
															start_time_in_seconds: {
																type: 'number',
																description:
																	'The second of the video where the match starts.',
															},
														},
														required: [],
													},
												},
												owner_copyright_policy: {
													type: 'object',
													description: "The copyright owner's policy.",
													properties: {
														name: {
															type: 'string',
															description: 'The name of the policy.',
														},
														actions: {
															type: 'array',
															description:
																'The mitigation actions taken under the policy.',
															items: {
																type: 'object',
																description:
																	'One mitigation action.',
																properties: {
																	action: {
																		type: 'string',
																		description:
																			'The mitigation action: `BLOCK` or `MUTE`.',
																	},
																	geos: {
																		type: 'array',
																		description:
																			'The locations where the action applies.',
																		items: {
																			type: 'string',
																			description:
																				'A location where the action applies.',
																		},
																	},
																},
																required: [],
															},
														},
													},
													required: [],
												},
											},
											required: [],
										},
									},
								},
								required: [],
							},
							id: { type: 'string', description: 'The ID of the media.' },
							is_ai_generated: {
								type: 'boolean',
								description:
									'Whether the media has an AI label. Not returned for carousel children.',
							},
							is_comment_enabled: {
								type: 'boolean',
								description:
									'Whether comments are enabled. Not returned for carousel children.',
							},
							is_shared_to_feed: {
								type: 'boolean',
								description:
									'Reels only. Whether the reel can appear in both the Feed and Reels tabs (`true`) or only in the Reels tab (`false`).',
							},
							legacy_instagram_media_id: {
								type: 'string',
								description:
									'The ID of the media used by Marketing API endpoints in v21.0 and older.',
							},
							like_count: {
								type: 'number',
								description:
									'The number of likes on the media. Missing when the owner hides like counts and the media is read through another endpoint or field expansion.',
							},
							media_audio_type: {
								type: 'string',
								description:
									'The type of audio in a video, such as a reel: `MUSIC` or `ORIGINAL_SOUND`.',
							},
							media_product_type: {
								type: 'string',
								description:
									'The surface where the media is published: `AD`, `FEED`, `STORY`, or `REELS`.',
							},
							media_type: {
								type: 'string',
								description:
									'The media type: `CAROUSEL_ALBUM`, `IMAGE`, or `VIDEO`.',
							},
							media_url: {
								type: 'string',
								description:
									'The URL of the media file. Missing for videos with copyrighted or licensed audio, or flagged for a copyright violation; use `permalink` or `thumbnail_url` instead.',
							},
							owner: {
								type: 'object',
								description:
									'The Instagram user who created the media. Returned only when the connected account created the media; otherwise `username` is returned.',
								properties: {
									id: {
										type: 'string',
										description: 'The ID of the Instagram user.',
									},
								},
								required: [],
							},
							permalink: {
								type: 'string',
								description:
									'The permanent URL of the media on Instagram. Not available for carousel children.',
							},
							reposts_count: {
								type: 'number',
								description: 'The number of reposts. Feed and reels media only.',
							},
							saved_count: {
								type: 'number',
								description:
									'The number of saves. Feed and reels media only; visible to the owner and accepted collaborators.',
							},
							shares_count: {
								type: 'number',
								description: 'The number of shares. Feed and reels media only.',
							},
							shortcode: {
								type: 'string',
								description: 'The shortcode of the media.',
							},
							thumbnail_url: {
								type: 'string',
								description: 'The thumbnail URL. Videos only.',
							},
							timestamp: {
								type: 'string',
								description: 'The creation time of the media (ISO 8601, UTC).',
							},
							total_comments_count: {
								type: 'number',
								description:
									'The number of comments across all surfaces, including promoted and boosted media.',
							},
							total_like_count: {
								type: 'number',
								description:
									'The number of likes across all surfaces, including promoted and boosted media.',
							},
							total_views_count: {
								type: 'number',
								description:
									'The number of views of a video across all surfaces, including promoted and boosted media and replays. Videos only.',
							},
							username: {
								type: 'string',
								description: 'The username of the user who created the media.',
							},
						},
						required: [],
					},
				},
				paging: {
					type: 'object',
					description:
						'Paging information. Pass `paging.cursors.after` as `after` to get the next page. Missing when there is only one page.',
					properties: {
						cursors: {
							type: 'object',
							description: 'The paging cursors.',
							properties: {
								before: {
									type: 'string',
									description:
										'The cursor that points to the start of the page of data that has been returned.',
								},
								after: {
									type: 'string',
									description:
										'The cursor that points to the end of the page of data that has been returned.',
								},
							},
							required: [],
						},
						next: {
							type: 'string',
							description:
								'The Graph API URL of the next page. Missing on the last page.',
						},
						previous: {
							type: 'string',
							description:
								'The Graph API URL of the previous page. Missing on the first page.',
						},
					},
					required: [],
				},
			},
			required: [],
		},
	},
	{
		appName: 'instagram-business',
		appVersion: 1,
		endpointName: 'listCommentReplies',
		label: 'List comment replies',
		description: 'Lists the replies to an Instagram comment.',
		context:
			'---\nname: listCommentReplies\ndescription: Lists the replies to an Instagram comment.\n---\n\nLists replies to the comment `ig_comment_id`. Replies can only be made to top-level comments, so `ig_comment_id` must be a top-level comment.\n\n## Fields\n\n- `fields` limits the fields returned for each reply. If empty, Instagram returns its default fields.\n\n## Paging\n\n- `limit` sets the page size. To get the next page, call again with `after` set to `paging.cursors.after`.\n\n## Limitations\n\n- Replies to a deleted comment cannot be read.\n\nAPI reference: [IG Comment Replies](https://developers.facebook.com/docs/instagram-platform/instagram-graph-api/reference/ig-comment/replies), [IG Comment](https://developers.facebook.com/docs/instagram-platform/instagram-graph-api/reference/ig-comment)\n',
		accounts: {
			facebook: {
				scope: [
					'instagram_basic',
					'instagram_manage_comments',
					'pages_show_list',
					'pages_read_engagement',
					'ads_management',
					'business_management',
				],
			},
		},
		annotations: {
			readOnlyHint: true,
			destructiveHint: false,
			idempotentHint: true,
			openWorldHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				ig_comment_id: {
					type: 'string',
					description: 'The ID of a top-level comment on media of the connected account.',
				},
				fields: {
					type: 'string',
					description:
						'The fields to return for each reply. If empty, Instagram returns its default fields. The `media` option returns the `id` and `media_product_type` of the media the reply belongs to.',
					default: '',
					enum: [
						'',
						'from',
						'hidden',
						'id',
						'like_count',
						'legacy_instagram_comment_id',
						'media{id,media_product_type}',
						'parent_id',
						'text',
						'timestamp',
						'user',
						'username',
					],
				},
				limit: {
					type: 'number',
					description: 'The maximum number of objects to return in one page.',
				},
				after: {
					type: 'string',
					description:
						'The cursor that points to the end of the page of data that has been returned. Use `paging.cursors.after` from the previous response to get the next page.',
				},
				before: {
					type: 'string',
					description:
						'The cursor that points to the start of the page of data that has been returned. Use `paging.cursors.before` from the previous response to get the previous page.',
				},
			},
			required: ['ig_comment_id'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				data: {
					type: 'array',
					description: 'The replies on this page.',
					items: {
						type: 'object',
						description: 'One reply.',
						properties: {
							from: {
								type: 'object',
								description: 'The Instagram user who wrote the reply.',
								properties: {
									id: {
										type: 'string',
										description: 'The Instagram-scoped ID (IGSID) of the user.',
									},
									username: {
										type: 'string',
										description: 'The username of the user.',
									},
								},
								required: [],
							},
							hidden: {
								type: 'boolean',
								description: 'Whether the reply is hidden.',
							},
							id: { type: 'string', description: 'The ID of the reply.' },
							like_count: {
								type: 'number',
								description: 'The number of likes on the reply.',
							},
							legacy_instagram_comment_id: {
								type: 'string',
								description:
									'The ID of the comment used by Marketing API endpoints in v21.0 and older.',
							},
							media: {
								type: 'object',
								description: 'The media the comment was made on.',
								properties: {
									id: { type: 'string', description: 'The ID of the media.' },
									media_product_type: {
										type: 'string',
										description:
											'The surface where the media is published: `AD`, `FEED`, `STORY`, or `REELS`.',
									},
								},
								required: [],
							},
							parent_id: {
								type: 'string',
								description: 'The ID of the comment this reply belongs to.',
							},
							text: { type: 'string', description: 'The text of the reply.' },
							timestamp: {
								type: 'string',
								description: 'The creation time of the reply (ISO 8601).',
							},
							user: {
								type: 'object',
								description:
									'The Instagram account that wrote the reply. Returned only when the connected account wrote it; otherwise `username` is returned.',
								properties: {
									id: {
										type: 'string',
										description: 'The ID of the Instagram account.',
									},
								},
								required: [],
							},
							username: {
								type: 'string',
								description: 'The username of the user who wrote the reply.',
							},
						},
						required: [],
					},
				},
				paging: {
					type: 'object',
					description:
						'Paging information. Pass `paging.cursors.after` as `after` to get the next page. Missing when there is only one page.',
					properties: {
						cursors: {
							type: 'object',
							description: 'The paging cursors.',
							properties: {
								before: {
									type: 'string',
									description:
										'The cursor that points to the start of the page of data that has been returned.',
								},
								after: {
									type: 'string',
									description:
										'The cursor that points to the end of the page of data that has been returned.',
								},
							},
							required: [],
						},
						next: {
							type: 'string',
							description:
								'The Graph API URL of the next page. Missing on the last page.',
						},
						previous: {
							type: 'string',
							description:
								'The Graph API URL of the previous page. Missing on the first page.',
						},
					},
					required: [],
				},
			},
			required: [],
		},
	},
	{
		appName: 'instagram-business',
		appVersion: 1,
		endpointName: 'listInstagramAccounts',
		label: 'List Instagram accounts',
		description:
			'Lists the Facebook pages the connected user manages, with their connected Instagram professional accounts.',
		context:
			'---\nname: listInstagramAccounts\ndescription: Lists the Facebook pages the connected user manages, with their connected Instagram professional accounts.\n---\n\nLists the Facebook pages that the connected user can perform tasks on, each with the Instagram professional account connected to it. Use `instagram_business_account.id` as `ig_user_id` in the other Instagram endpoints.\n\n## Notes\n\n- Pages without a connected Instagram account have no `instagram_business_account`; skip them.\n- `tasks` shows what the user can do on the page. Publishing needs `CREATE_CONTENT` or `MANAGE`, comment moderation needs `MODERATE` or `MANAGE`.\n- The returned fields are fixed. Page access tokens are never returned.\n\n## Paging\n\n- `limit` sets the page size. To get the next page, call again with `after` set to `paging.cursors.after`.\n\nAPI reference: [User Accounts](https://developers.facebook.com/docs/graph-api/reference/user/accounts), [Get started with Facebook Login](https://developers.facebook.com/docs/instagram-platform/instagram-api-with-facebook-login/get-started)\n',
		accounts: {
			facebook: {
				scope: [
					'instagram_basic',
					'pages_show_list',
					'ads_management',
					'business_management',
					'pages_read_engagement',
				],
			},
		},
		annotations: {
			readOnlyHint: true,
			destructiveHint: false,
			idempotentHint: true,
			openWorldHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				limit: {
					type: 'number',
					description: 'The maximum number of Facebook pages to return in one page.',
				},
				after: {
					type: 'string',
					description:
						'The cursor that points to the end of the page of data that has been returned. Use `paging.cursors.after` from the previous response to get the next page.',
				},
				before: {
					type: 'string',
					description:
						'The cursor that points to the start of the page of data that has been returned. Use `paging.cursors.before` from the previous response to get the previous page.',
				},
			},
			required: [],
		},
		outputSchema: {
			type: 'object',
			properties: {
				data: {
					type: 'array',
					description: 'The Facebook pages the connected user can perform tasks on.',
					items: {
						type: 'object',
						description: 'One Facebook page.',
						properties: {
							id: { type: 'string', description: 'The ID of the Facebook page.' },
							name: { type: 'string', description: 'The name of the Facebook page.' },
							tasks: {
								type: 'array',
								description:
									'The tasks the connected user can perform on the page, for example `MANAGE`, `CREATE_CONTENT`, `MODERATE`, or `ADVERTISE`.',
								items: {
									type: 'string',
									description:
										'A task the connected user can perform on the page.',
								},
							},
							instagram_business_account: {
								type: 'object',
								description:
									'The Instagram professional account connected to the page. Missing when no Instagram account is connected.',
								properties: {
									id: {
										type: 'string',
										description:
											'The ID of the Instagram professional account. Use it as `ig_user_id` in the other Instagram endpoints.',
									},
									username: {
										type: 'string',
										description: 'The username of the Instagram account.',
									},
									name: {
										type: 'string',
										description: 'The profile name of the Instagram account.',
									},
								},
								required: [],
							},
						},
						required: [],
					},
				},
				paging: {
					type: 'object',
					description:
						'Paging information. Pass `paging.cursors.after` as `after` to get the next page. Missing when there is only one page.',
					properties: {
						cursors: {
							type: 'object',
							description: 'The paging cursors.',
							properties: {
								before: {
									type: 'string',
									description:
										'The cursor that points to the start of the page of data that has been returned.',
								},
								after: {
									type: 'string',
									description:
										'The cursor that points to the end of the page of data that has been returned.',
								},
							},
							required: [],
						},
						next: {
							type: 'string',
							description:
								'The Graph API URL of the next page. Missing on the last page.',
						},
						previous: {
							type: 'string',
							description:
								'The Graph API URL of the previous page. Missing on the first page.',
						},
					},
					required: [],
				},
			},
			required: [],
		},
	},
	{
		appName: 'instagram-business',
		appVersion: 1,
		endpointName: 'listMediaComments',
		label: 'List media comments',
		description: 'Lists the top-level comments on an Instagram media object.',
		context:
			'---\nname: listMediaComments\ndescription: Lists the top-level comments on an Instagram media object.\n---\n\nLists the top-level comments on the media `ig_media_id`, newest first. Replies are not included unless the `replies` field is requested.\n\n## Fields\n\n- `fields` limits the fields returned for each comment. If empty, Instagram returns `id`, `text`, and `timestamp`.\n- The `replies` option adds a `replies` object with the replies to each comment. To page through many replies of one comment, use listCommentReplies.\n\n## Paging\n\n- `limit` sets the page size, up to 50. To get the next page, call again with `after` set to `paging.cursors.after`.\n\n## Limitations\n\n- Comments cannot be filtered by time.\n- Comments on age-gated media and comments from restricted users are not returned.\n- For a post that was boosted as an ad, comments on the ad are returned too.\n\nAPI reference: [IG Media Comments](https://developers.facebook.com/docs/instagram-platform/instagram-graph-api/reference/ig-media/comments), [IG Comment](https://developers.facebook.com/docs/instagram-platform/instagram-graph-api/reference/ig-comment)\n',
		accounts: {
			facebook: {
				scope: [
					'instagram_basic',
					'instagram_manage_comments',
					'pages_show_list',
					'pages_read_engagement',
					'ads_management',
					'business_management',
				],
			},
		},
		annotations: {
			readOnlyHint: true,
			destructiveHint: false,
			idempotentHint: true,
			openWorldHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				ig_media_id: {
					type: 'string',
					description: 'The ID of a post, reel, or carousel of the connected account.',
				},
				fields: {
					type: 'string',
					description:
						'The fields to return for each comment. If empty, Instagram returns `id`, `text`, and `timestamp`. The `media` option returns the `id` and `media_product_type` of the media. The `replies` option returns the replies to each comment with all reply fields.',
					default: '',
					enum: [
						'',
						'from',
						'hidden',
						'id',
						'like_count',
						'legacy_instagram_comment_id',
						'media{id,media_product_type}',
						'parent_id',
						'replies{from,hidden,id,legacy_instagram_comment_id,like_count,media{id,media_product_type},parent_id,text,timestamp,user,username}',
						'text',
						'timestamp',
						'user',
						'username',
					],
				},
				limit: {
					type: 'number',
					description: 'The maximum number of comments to return in one page, up to 50.',
					maximum: 50,
				},
				after: {
					type: 'string',
					description:
						'The cursor that points to the end of the page of data that has been returned. Use `paging.cursors.after` from the previous response to get the next page.',
				},
				before: {
					type: 'string',
					description:
						'The cursor that points to the start of the page of data that has been returned. Use `paging.cursors.before` from the previous response to get the previous page.',
				},
			},
			required: ['ig_media_id'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				data: {
					type: 'array',
					description: 'The top-level comments on this page, newest first.',
					items: {
						type: 'object',
						description: 'One top-level comment.',
						properties: {
							from: {
								type: 'object',
								description: 'The Instagram user who wrote the comment.',
								properties: {
									id: {
										type: 'string',
										description: 'The Instagram-scoped ID (IGSID) of the user.',
									},
									username: {
										type: 'string',
										description: 'The username of the user.',
									},
								},
								required: [],
							},
							hidden: {
								type: 'boolean',
								description: 'Whether the comment is hidden.',
							},
							id: {
								type: 'string',
								description:
									'The ID of the comment. Use it as `ig_comment_id` in listCommentReplies and createReply.',
							},
							like_count: {
								type: 'number',
								description: 'The number of likes on the comment.',
							},
							legacy_instagram_comment_id: {
								type: 'string',
								description:
									'The ID of the comment used by Marketing API endpoints in v21.0 and older.',
							},
							media: {
								type: 'object',
								description: 'The media the comment was made on.',
								properties: {
									id: { type: 'string', description: 'The ID of the media.' },
									media_product_type: {
										type: 'string',
										description:
											'The surface where the media is published: `AD`, `FEED`, `STORY`, or `REELS`.',
									},
								},
								required: [],
							},
							parent_id: {
								type: 'string',
								description:
									'The ID of the parent comment. Returned only for replies.',
							},
							replies: {
								type: 'object',
								description:
									'The replies to the comment. Returned only when the `replies` field is requested.',
								properties: {
									data: {
										type: 'array',
										description: 'The replies to the comment.',
										items: {
											type: 'object',
											description: 'One reply.',
											properties: {
												from: {
													type: 'object',
													description:
														'The Instagram user who wrote the reply.',
													properties: {
														id: {
															type: 'string',
															description:
																'The Instagram-scoped ID (IGSID) of the user.',
														},
														username: {
															type: 'string',
															description:
																'The username of the user.',
														},
													},
													required: [],
												},
												hidden: {
													type: 'boolean',
													description: 'Whether the reply is hidden.',
												},
												id: {
													type: 'string',
													description: 'The ID of the reply.',
												},
												like_count: {
													type: 'number',
													description:
														'The number of likes on the reply.',
												},
												legacy_instagram_comment_id: {
													type: 'string',
													description:
														'The ID of the comment used by Marketing API endpoints in v21.0 and older.',
												},
												media: {
													type: 'object',
													description:
														'The media the comment was made on.',
													properties: {
														id: {
															type: 'string',
															description: 'The ID of the media.',
														},
														media_product_type: {
															type: 'string',
															description:
																'The surface where the media is published: `AD`, `FEED`, `STORY`, or `REELS`.',
														},
													},
													required: [],
												},
												parent_id: {
													type: 'string',
													description:
														'The ID of the comment this reply belongs to.',
												},
												text: {
													type: 'string',
													description: 'The text of the reply.',
												},
												timestamp: {
													type: 'string',
													description:
														'The creation time of the reply (ISO 8601).',
												},
												user: {
													type: 'object',
													description:
														'The Instagram account that wrote the reply. Returned only when the connected account wrote it; otherwise `username` is returned.',
													properties: {
														id: {
															type: 'string',
															description:
																'The ID of the Instagram account.',
														},
													},
													required: [],
												},
												username: {
													type: 'string',
													description:
														'The username of the user who wrote the reply.',
												},
											},
											required: [],
										},
									},
									paging: {
										type: 'object',
										description:
											'Paging information. Pass `paging.cursors.after` as `after` to get the next page. Missing when there is only one page.',
										properties: {
											cursors: {
												type: 'object',
												description: 'The paging cursors.',
												properties: {
													before: {
														type: 'string',
														description:
															'The cursor that points to the start of the page of data that has been returned.',
													},
													after: {
														type: 'string',
														description:
															'The cursor that points to the end of the page of data that has been returned.',
													},
												},
												required: [],
											},
											next: {
												type: 'string',
												description:
													'The Graph API URL of the next page. Missing on the last page.',
											},
											previous: {
												type: 'string',
												description:
													'The Graph API URL of the previous page. Missing on the first page.',
											},
										},
										required: [],
									},
								},
								required: [],
							},
							text: { type: 'string', description: 'The text of the comment.' },
							timestamp: {
								type: 'string',
								description: 'The creation time of the comment (ISO 8601).',
							},
							user: {
								type: 'object',
								description:
									'The Instagram account that wrote the comment. Returned only when the connected account wrote it; otherwise `username` is returned.',
								properties: {
									id: {
										type: 'string',
										description: 'The ID of the Instagram account.',
									},
								},
								required: [],
							},
							username: {
								type: 'string',
								description: 'The username of the user who wrote the comment.',
							},
						},
						required: [],
					},
				},
				paging: {
					type: 'object',
					description:
						'Paging information. Pass `paging.cursors.after` as `after` to get the next page. Missing when there is only one page.',
					properties: {
						cursors: {
							type: 'object',
							description: 'The paging cursors.',
							properties: {
								before: {
									type: 'string',
									description:
										'The cursor that points to the start of the page of data that has been returned.',
								},
								after: {
									type: 'string',
									description:
										'The cursor that points to the end of the page of data that has been returned.',
								},
							},
							required: [],
						},
						next: {
							type: 'string',
							description:
								'The Graph API URL of the next page. Missing on the last page.',
						},
						previous: {
							type: 'string',
							description:
								'The Graph API URL of the previous page. Missing on the first page.',
						},
					},
					required: [],
				},
			},
			required: [],
		},
	},
	{
		appName: 'instagram-business',
		appVersion: 1,
		endpointName: 'listUserStories',
		label: 'List stories',
		description: 'Lists the current stories of an Instagram professional account.',
		context:
			'---\nname: listUserStories\ndescription: Lists the current stories of an Instagram professional account.\n---\n\nLists the stories of your own Instagram professional account `ig_user_id`.\n\n## Fields\n\n- `fields` limits the fields returned for each story. If empty, Instagram returns its default fields.\n\n## Paging\n\n- `limit` sets the page size. To get the next page, call again with `after` set to `paging.cursors.after`.\n\n## Limitations\n\n- Stories are available only for 24 hours.\n- Live video stories and stories created by resharing another story are not returned.\n- Only one caption is returned per story.\n\nAPI reference: [IG User Stories](https://developers.facebook.com/docs/instagram-platform/instagram-graph-api/reference/ig-user/stories), [IG Media](https://developers.facebook.com/docs/instagram-platform/instagram-graph-api/reference/ig-media)\n',
		accounts: {
			facebook: {
				scope: [
					'instagram_basic',
					'pages_show_list',
					'instagram_manage_insights',
					'ads_management',
					'business_management',
					'pages_read_engagement',
				],
			},
		},
		annotations: {
			readOnlyHint: true,
			destructiveHint: false,
			idempotentHint: true,
			openWorldHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				ig_user_id: {
					type: 'string',
					description:
						'The ID of the Instagram professional account (IG user) connected to a Facebook page that the connected user manages. Get it from `instagram_business_account.id` in listInstagramAccounts. Stories of this account are returned.',
				},
				fields: {
					type: 'string',
					description:
						'The fields to return for each story. If empty, Instagram returns its default fields.',
					default: '',
					enum: [
						'',
						'alt_text',
						'boost_ads_list',
						'boost_eligibility_info',
						'caption',
						'comments_count',
						'copyright_check_information',
						'id',
						'is_ai_generated',
						'is_comment_enabled',
						'is_shared_to_feed',
						'legacy_instagram_media_id',
						'like_count',
						'media_audio_type',
						'media_product_type',
						'media_type',
						'media_url',
						'owner',
						'permalink',
						'reposts_count',
						'saved_count',
						'shares_count',
						'shortcode',
						'thumbnail_url',
						'timestamp',
						'total_comments_count',
						'total_like_count',
						'total_views_count',
						'username',
					],
				},
				limit: {
					type: 'number',
					description: 'The maximum number of objects to return in one page.',
				},
				after: {
					type: 'string',
					description:
						'The cursor that points to the end of the page of data that has been returned. Use `paging.cursors.after` from the previous response to get the next page.',
				},
				before: {
					type: 'string',
					description:
						'The cursor that points to the start of the page of data that has been returned. Use `paging.cursors.before` from the previous response to get the previous page.',
				},
			},
			required: ['ig_user_id'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				data: {
					type: 'array',
					description: 'The story media objects on this page.',
					items: {
						type: 'object',
						description: 'One media object.',
						properties: {
							alt_text: {
								type: 'string',
								description: 'Descriptive text for images, for accessibility.',
							},
							boost_ads_list: {
								type: 'array',
								description:
									'The Instagram ads with `ACTIVE` status that were created from this organic media.',
								items: {
									type: 'object',
									description: 'One ad created from the media.',
									properties: {
										ad_id: { type: 'string', description: 'The ID of the ad.' },
										ad_status: {
											type: 'string',
											description: 'The delivery status of the ad.',
										},
									},
									required: [],
								},
							},
							boost_eligibility_info: {
								type: 'object',
								description:
									'Whether the media can be boosted as an ad, and why not if it cannot.',
								properties: {
									eligible_to_boost: {
										type: 'boolean',
										description: 'Whether the media can be boosted as an ad.',
									},
									boost_ineligible_reason: {
										type: 'string',
										description: 'Why the media cannot be boosted.',
									},
								},
								required: [],
							},
							caption: {
								type: 'string',
								description:
									'The caption. Not returned for carousel children. The `@` symbol is removed unless the connected user can perform admin-equivalent tasks on the Page.',
							},
							comments_count: {
								type: 'number',
								description:
									'The number of comments on the media, including replies. Excludes comments on carousel children and the caption.',
							},
							copyright_check_information: {
								type: 'object',
								description: 'The result of the copyright check of a video.',
								properties: {
									status: {
										type: 'object',
										description: 'The status of the copyright check.',
										properties: {
											status: {
												type: 'string',
												description:
													'The status of the detection process: `completed`, `error`, `in_progress`, or `not_started`.',
											},
											matches_found: {
												type: 'boolean',
												description:
													'Whether the video violates copyright.',
											},
										},
										required: [],
									},
									copyright_matches: {
										type: 'array',
										description:
											'Details of the copyrighted material found in the video. Returned only when the video violates copyright.',
										items: {
											type: 'object',
											description: 'One copyright match.',
											properties: {
												author: {
													type: 'string',
													description:
														'The author of the copyrighted content.',
												},
												content_title: {
													type: 'string',
													description:
														'The name of the copyrighted content.',
												},
												matched_segments: {
													type: 'array',
													description:
														'The parts of the video that match the copyrighted content.',
													items: {
														type: 'object',
														description: 'One matched segment.',
														properties: {
															duration_in_seconds: {
																type: 'number',
																description:
																	'How many seconds of the video match the copyrighted content.',
															},
															segment_type: {
																type: 'string',
																description:
																	'The type of the segment: `AUDIO` or `VIDEO`.',
															},
															start_time_in_seconds: {
																type: 'number',
																description:
																	'The second of the video where the match starts.',
															},
														},
														required: [],
													},
												},
												owner_copyright_policy: {
													type: 'object',
													description: "The copyright owner's policy.",
													properties: {
														name: {
															type: 'string',
															description: 'The name of the policy.',
														},
														actions: {
															type: 'array',
															description:
																'The mitigation actions taken under the policy.',
															items: {
																type: 'object',
																description:
																	'One mitigation action.',
																properties: {
																	action: {
																		type: 'string',
																		description:
																			'The mitigation action: `BLOCK` or `MUTE`.',
																	},
																	geos: {
																		type: 'array',
																		description:
																			'The locations where the action applies.',
																		items: {
																			type: 'string',
																			description:
																				'A location where the action applies.',
																		},
																	},
																},
																required: [],
															},
														},
													},
													required: [],
												},
											},
											required: [],
										},
									},
								},
								required: [],
							},
							id: { type: 'string', description: 'The ID of the media.' },
							is_ai_generated: {
								type: 'boolean',
								description:
									'Whether the media has an AI label. Not returned for carousel children.',
							},
							is_comment_enabled: {
								type: 'boolean',
								description:
									'Whether comments are enabled. Not returned for carousel children.',
							},
							is_shared_to_feed: {
								type: 'boolean',
								description:
									'Reels only. Whether the reel can appear in both the Feed and Reels tabs (`true`) or only in the Reels tab (`false`).',
							},
							legacy_instagram_media_id: {
								type: 'string',
								description:
									'The ID of the media used by Marketing API endpoints in v21.0 and older.',
							},
							like_count: {
								type: 'number',
								description:
									'The number of likes on the media. Missing when the owner hides like counts and the media is read through another endpoint or field expansion.',
							},
							media_audio_type: {
								type: 'string',
								description:
									'The type of audio in a video, such as a reel: `MUSIC` or `ORIGINAL_SOUND`.',
							},
							media_product_type: {
								type: 'string',
								description:
									'The surface where the media is published: `AD`, `FEED`, `STORY`, or `REELS`.',
							},
							media_type: {
								type: 'string',
								description:
									'The media type: `CAROUSEL_ALBUM`, `IMAGE`, or `VIDEO`.',
							},
							media_url: {
								type: 'string',
								description:
									'The URL of the media file. Missing for videos with copyrighted or licensed audio, or flagged for a copyright violation; use `permalink` or `thumbnail_url` instead.',
							},
							owner: {
								type: 'object',
								description:
									'The Instagram user who created the media. Returned only when the connected account created the media; otherwise `username` is returned.',
								properties: {
									id: {
										type: 'string',
										description: 'The ID of the Instagram user.',
									},
								},
								required: [],
							},
							permalink: {
								type: 'string',
								description:
									'The permanent URL of the media on Instagram. Not available for carousel children.',
							},
							reposts_count: {
								type: 'number',
								description: 'The number of reposts. Feed and reels media only.',
							},
							saved_count: {
								type: 'number',
								description:
									'The number of saves. Feed and reels media only; visible to the owner and accepted collaborators.',
							},
							shares_count: {
								type: 'number',
								description: 'The number of shares. Feed and reels media only.',
							},
							shortcode: {
								type: 'string',
								description: 'The shortcode of the media.',
							},
							thumbnail_url: {
								type: 'string',
								description: 'The thumbnail URL. Videos only.',
							},
							timestamp: {
								type: 'string',
								description: 'The creation time of the media (ISO 8601, UTC).',
							},
							total_comments_count: {
								type: 'number',
								description:
									'The number of comments across all surfaces, including promoted and boosted media.',
							},
							total_like_count: {
								type: 'number',
								description:
									'The number of likes across all surfaces, including promoted and boosted media.',
							},
							total_views_count: {
								type: 'number',
								description:
									'The number of views of a video across all surfaces, including promoted and boosted media and replays. Videos only.',
							},
							username: {
								type: 'string',
								description: 'The username of the user who created the media.',
							},
						},
						required: [],
					},
				},
				paging: {
					type: 'object',
					description:
						'Paging information. Pass `paging.cursors.after` as `after` to get the next page. Missing when there is only one page.',
					properties: {
						cursors: {
							type: 'object',
							description: 'The paging cursors.',
							properties: {
								before: {
									type: 'string',
									description:
										'The cursor that points to the start of the page of data that has been returned.',
								},
								after: {
									type: 'string',
									description:
										'The cursor that points to the end of the page of data that has been returned.',
								},
							},
							required: [],
						},
						next: {
							type: 'string',
							description:
								'The Graph API URL of the next page. Missing on the last page.',
						},
						previous: {
							type: 'string',
							description:
								'The Graph API URL of the previous page. Missing on the first page.',
						},
					},
					required: [],
				},
			},
			required: [],
		},
	},
	{
		appName: 'instagram-business',
		appVersion: 1,
		endpointName: 'publishMedia',
		label: 'Publish a media container',
		description: 'Publishes an Instagram media container as a post, reel, carousel, or story.',
		context:
			'---\nname: publishMedia\ndescription: Publishes an Instagram media container as a post, reel, carousel, or story.\n---\n\nPublishes the media container `creation_id` on your own Instagram professional account `ig_user_id`. The media becomes visible on Instagram.\n\n## Usage\n\n1. Create the container with the createCarouselPhoto endpoint.\n2. For videos, reels, and carousels with videos, wait until the getContainerStatus endpoint returns `status_code` `FINISHED`.\n3. Call this endpoint. The response `id` is the ID of the published media.\n\n## Limitations\n\n- An account can publish at most 50 posts in a rolling 24-hour window.\n- `config_issue` and `caption_add_on_attachment_status` report a partial success: the media was published, but the caption, user tags, or add-on were dropped.\n- If the Page connected to the account requires Page Publishing Authorization or two-factor authentication, the request fails until it is completed.\n\nAPI reference: [IG User Media Publish](https://developers.facebook.com/docs/instagram-platform/instagram-graph-api/reference/ig-user/media_publish)\n',
		accounts: {
			facebook: {
				scope: [
					'ads_management',
					'business_management',
					'instagram_basic',
					'instagram_content_publish',
					'instagram_manage_insights',
					'pages_show_list',
					'pages_read_engagement',
				],
			},
		},
		annotations: {
			readOnlyHint: false,
			destructiveHint: false,
			idempotentHint: false,
			openWorldHint: true,
		},
		inputSchema: {
			type: 'object',
			properties: {
				ig_user_id: {
					type: 'string',
					description:
						'The ID of the Instagram professional account (IG user) connected to a Facebook page that the connected user manages. Get it from `instagram_business_account.id` in listInstagramAccounts. The container is published on this account.',
				},
				creation_id: {
					type: 'string',
					description:
						'The ID of the media container to publish, returned by createCarouselPhoto. Its `status_code` must be `FINISHED` (check with getContainerStatus).',
				},
			},
			required: ['ig_user_id', 'creation_id'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				id: { type: 'string', description: 'The ID of the published media.' },
				config_issue: {
					type: 'string',
					description:
						'A part of the request that was dropped although the media was published: `CAPTION_NOT_ATTACHED` or `USER_TAGGING_FAILURE`. Missing when there is nothing to report.',
				},
				caption_add_on_attachment_status: {
					type: 'string',
					description:
						'The caption poll or comment prompt failed to attach although the media was published: `POLL_CREATION_FAILURE` or `PROMPT_CREATION_FAILURE`. Missing when the add-on attached or none was requested.',
				},
			},
			required: [],
		},
	},
];
