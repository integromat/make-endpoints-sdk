// Generated file. Do not edit by hand.
import type { EndpointDefinition } from '../../../shared.ts';

export const definitions: EndpointDefinition[] = [
	{
		appName: 'storyblok',
		appVersion: 1,
		endpointName: 'arbitraryCall',
		label: 'Arbitrary call',
		description: 'Performs an arbitrary authorized API call.',
		context:
			"---\nname: arbitraryCall\ndescription: Performs an arbitrary authorized API call.\n---\n\nThis Endpoint is not scoped to a single route — it forwards an arbitrary call (method, path, query string,\nheaders and body) to the Storyblok Content Delivery API, mirroring the app's Content Delivery API connection.\n\nThe host follows the connection's region, and the URL parameter holds the rest of the path, starting with the API\nversion, for example `v2/cdn/spaces/me` or `v2/cdn/stories`. Base URLs: `https://api.storyblok.com/v2/cdn/` (EU),\n`https://api-us.storyblok.com/v2/cdn/` (US), `https://api-ca.storyblok.com/v2/cdn/` (Canada),\n`https://api-ap.storyblok.com/v2/cdn/` (Australia), `https://app.storyblokchina.cn/v2/cdn/` (China), plus the\n`enterprise-api*` hosts for enterprise plans.\n\nAuthentication is handled automatically with the connection's access token. The token type decides what you can read:\na public token reads published content only, a preview token also reads `draft` content.\n\nList endpoints page with the `page` and `per_page` query parameters; the total count is in the `total` response header.\n\nThe response headers leave out the connection's access token. On paginated lists Storyblok puts the request URL in the `link` header, including the `token` query parameter, so the `redactToken` function replaces the token value with `REDACTED` in every header value. Use the `page` and `per_page` parameters for the next page, not the URL from the `link` header.\n\nRefer to the [Storyblok Content Delivery API reference](https://www.storyblok.com/docs/api/content-delivery/v2) for\navailable endpoints, required parameters, and response schemas.\n",
		accounts: { storyblok: { scope: [] } },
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
				url: {
					type: 'string',
					description:
						"Enter the part of the URL that comes after the host of your connection's region, starting with the API version. For example, `v2/cdn/spaces/me`.",
				},
				method: {
					type: 'string',
					description: 'The HTTP request method.',
					enum: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
				},
				headers: {
					type: 'array',
					description:
						"The HTTP request headers. You don't have to add authorization headers; we already did that for you.",
					items: {
						type: 'object',
						description: 'The HTTP request header.',
						properties: {
							key: { type: 'string', description: 'The HTTP request header key.' },
							value: {
								type: 'string',
								description: 'The HTTP request header value.',
							},
						},
						required: [],
					},
				},
				qs: {
					type: 'array',
					description: 'The HTTP request query parameters.',
					items: {
						type: 'object',
						description: 'The HTTP request query parameter.',
						properties: {
							key: {
								type: 'string',
								description: "The HTTP request query parameter's key.",
							},
							value: {
								type: 'string',
								description: "The HTTP request query parameter's value.",
							},
						},
						required: [],
					},
				},
				body: {
					description:
						'The HTTP request body. This input will be ignored if the HTTP request method is `GET`.',
				},
			},
			required: ['url', 'method'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				body: { description: 'The HTTP response body.' },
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
		appName: 'storyblok',
		appVersion: 1,
		endpointName: 'createAStory',
		label: 'Create a story',
		description: 'Creates a story or a folder in a space, using the Management API.',
		context:
			'---\nname: createAStory\ndescription: Creates a story or a folder in a space, using the Management API.\n---\n\nCreates a story, or a folder when `story.is_folder` is `true`. Stories are not published unless `publish` is `true`.\n\nThe `story.content` value must be an object at the root level with a `component` property holding the technical name of the content type. Every nested object that is a component or a custom field type needs a `_uid` property, and components are nested only in arrays.\n\nNot idempotent: calling it again with the same input creates another story, or fails when the slug already exists in the folder.\n\nThe response leaves out `preview_token`, because it is a credential. The `omitPreviewToken` function removes it from the response.\n\nAPI reference: [Create a story](https://www.storyblok.com/docs/api/management/stories/create-a-story).\n',
		accounts: { storyblok2: { scope: [] } },
		annotations: {
			readOnlyHint: false,
			destructiveHint: false,
			idempotentHint: false,
			openWorldHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				space_id: { type: 'number', description: 'The numeric ID of the space.' },
				story: {
					type: 'object',
					description: 'The story to create.',
					properties: {
						name: { type: 'string', description: 'The name of the story.' },
						slug: { type: 'string', description: 'The slug of the story.' },
						parent_id: {
							type: 'number',
							description:
								"The ID of the story's parent folder. Set to `0` for root-level stories.",
						},
						group_id: {
							type: 'string',
							description: 'A UUID shared between stories defined as alternates.',
						},
						content: {
							description:
								'The blocks and fields that make up the story. It must be an object at the root level with a `component` property holding the technical name of the content type. Every nested component or custom field type object needs a `_uid` property, and nested components are nested in arrays.',
						},
						is_folder: {
							type: 'boolean',
							description: 'Set to `true` to create a folder instead of a story.',
						},
						is_startpage: {
							type: 'boolean',
							description:
								'Set to `true` to define the story as the root story of its parent folder.',
						},
						path: {
							type: 'string',
							description: "The **Real path** defined in the story's configuration.",
						},
						default_root: {
							type: 'string',
							description:
								'The technical name of the content type block used as the default for stories in this folder.',
						},
						disable_fe_editor: {
							type: 'boolean',
							description: 'Set to `true` to disable the Visual Editor.',
						},
						meta_data: {
							description:
								'Non-editable data that is maintained exclusively with the Management API. Pass a JSON object.',
						},
						tag_list: {
							type: 'array',
							description: 'The tags assigned to the story.',
							items: { type: 'string', description: 'The name of a tag.' },
						},
						position: {
							type: 'number',
							description: 'The numeric position of the story in its folder.',
						},
						sort_by_date: {
							type: 'string',
							description:
								"The date defined in the story's configuration, used with the Content Delivery API `sort_by` parameter.",
						},
						translated_slugs_attributes: {
							type: 'array',
							description:
								'Creates, updates, or deletes translated slugs. Requires the Translatable Slugs app. Omit `id` on create, and set `id` on update and delete.',
							items: {
								type: 'object',
								description: 'A translated slug to create, update, or delete.',
								properties: {
									id: {
										type: 'number',
										description:
											'The numeric ID of the translated slug. Omit on create, required on update and delete.',
									},
									lang: {
										type: 'string',
										description: 'The ISO code of the language.',
									},
									slug: {
										type: 'string',
										description: 'The translated slug of the story.',
									},
									name: {
										type: 'string',
										description: 'The translated name of the story.',
									},
									published: {
										type: 'boolean',
										description: 'Whether the translation is published.',
									},
									_destroy: {
										type: 'boolean',
										description:
											'Set to `true` together with the existing `id` to delete the translated slug. Ignored on create and update.',
									},
								},
								required: [],
							},
						},
					},
					required: [],
				},
				publish: {
					type: 'boolean',
					description:
						'Set to `true` to publish the story. Stories are not published by default.',
				},
				release_id: {
					type: 'number',
					description:
						'The ID of the current release. It can be requested with the `from_release` parameter of the API.',
				},
			},
			required: ['space_id', 'story'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				story: {
					type: 'object',
					description: 'The created story.',
					properties: {
						id: { type: 'number', description: 'The numeric ID of the story.' },
						name: { type: 'string', description: 'The name of the story.' },
						parent_id: {
							type: 'number',
							description:
								"The ID of the story's parent folder. `0` for root-level stories.",
						},
						group_id: {
							type: 'string',
							description: 'A UUID shared between stories defined as alternates.',
						},
						alternates: {
							type: 'array',
							description:
								'Minimal story objects defined as alternates of the story, usually for internationalization or variants.',
							items: {
								type: 'object',
								description: 'A story defined as an alternate of the story.',
								properties: {
									id: {
										type: 'number',
										description: 'The numeric ID of the story.',
									},
									name: { type: 'string', description: 'The name of the story.' },
									slug: { type: 'string', description: 'The slug of the story.' },
									published: {
										type: 'boolean',
										description: 'Whether the story is currently published.',
									},
									full_slug: {
										type: 'string',
										description:
											'The full slug of the story, which combines the parent folders and the story slug.',
									},
									is_folder: {
										type: 'boolean',
										description: 'Whether the content entry is a folder.',
									},
									parent_id: {
										type: 'number',
										description:
											"The ID of the story's parent folder. `0` for root-level stories.",
									},
								},
								required: [],
							},
						},
						created_at: {
							type: 'string',
							description: 'The creation date and time (ISO UTC timestamp).',
						},
						deleted_at: {
							type: 'string',
							description: 'The deletion date and time (ISO UTC timestamp).',
						},
						sort_by_date: {
							type: 'string',
							description:
								"The date defined in the story's configuration (ISO UTC timestamp).",
						},
						tag_list: {
							type: 'array',
							description: 'The tags assigned to the story.',
							items: { type: 'string', description: 'The name of a tag.' },
						},
						updated_at: {
							type: 'string',
							description: 'The latest update date and time (ISO UTC timestamp).',
						},
						published_at: {
							type: 'string',
							description: 'The latest publishing date and time (ISO UTC timestamp).',
						},
						uuid: { type: 'string', description: 'The UUID of the story.' },
						is_folder: {
							type: 'boolean',
							description: 'Whether the content entry is a folder.',
						},
						content: {
							description:
								"The blocks and fields that make up the story's content. Includes a `component` property with the technical name of the content type.",
						},
						translated_stories: {
							type: 'array',
							description: 'The translated versions of the story.',
							items: { description: 'A translated version of the story.' },
						},
						is_scheduled: {
							description:
								'Whether the story is scheduled for publishing. `null` when it is not scheduled.',
						},
						ideas: {
							type: 'array',
							description: 'The ideas linked to the story.',
							items: { description: 'An idea linked to the story.' },
						},
						variant_type: {
							description:
								'The variant type of the story. `null` when the story is not a variant.',
						},
						taxonomy_terms: {
							type: 'array',
							description: 'The taxonomy terms assigned to the story.',
							items: { description: 'A taxonomy term assigned to the story.' },
						},
						experiment_ids: {
							type: 'array',
							description: 'The IDs of the experiments the story takes part in.',
							items: { description: 'The ID of an experiment.' },
						},
						assigned_users_per_language: {
							type: 'object',
							description: 'The users assigned to the story, grouped by language.',
							properties: {},
							required: [],
							additionalProperties: true,
						},
						published: {
							type: 'boolean',
							description: 'Whether the story is currently published.',
						},
						slug: { type: 'string', description: 'The slug of the story.' },
						path: {
							type: 'string',
							description: "The **Real path** defined in the story's configuration.",
						},
						full_slug: {
							type: 'string',
							description:
								'The full slug of the story, which combines the parent folders and the story slug.',
						},
						default_root: {
							type: 'string',
							description:
								'The technical name of the content type block used as the default for stories in this folder.',
						},
						disable_fe_editor: {
							type: 'boolean',
							description: 'Whether the Visual Editor is disabled.',
						},
						parent: {
							type: 'object',
							description:
								"A subset of the story's parent folder, resolved from `parent_id`.",
							properties: {
								id: {
									type: 'number',
									description: 'The numeric ID of the parent folder.',
								},
								slug: {
									type: 'string',
									description: 'The slug of the parent folder.',
								},
								name: {
									type: 'string',
									description: 'The name of the parent folder.',
								},
								disable_fe_editor: {
									type: 'boolean',
									description:
										'Whether the Visual Editor is disabled for the folder.',
								},
								uuid: {
									type: 'string',
									description: 'The UUID of the parent folder.',
								},
								disble_fe_editor: {
									type: 'boolean',
									description:
										'Mirrors `disable_fe_editor`. The Storyblok API returns this misspelled property alongside the correct one.',
								},
							},
							required: [],
						},
						is_startpage: {
							type: 'boolean',
							description:
								'Whether the story is the root story of its parent folder.',
						},
						unpublished_changes: {
							type: 'boolean',
							description: 'Whether the story has unpublished changes.',
						},
						meta_data: {
							type: 'object',
							description:
								'Non-editable data that is maintained exclusively with the Management API.',
							properties: {},
							required: [],
							additionalProperties: true,
						},
						imported_at: {
							type: 'string',
							description: 'The latest import date and time (ISO UTC timestamp).',
						},
						pinned: {
							type: 'boolean',
							description:
								'A legacy UI feature replaced by `favourite_for_user_ids`.',
						},
						breadcrumbs: {
							type: 'array',
							description:
								'The folders the story is in, as a subset of the Content Delivery API links.',
							items: {
								type: 'object',
								description: 'A folder the story is in.',
								properties: {
									id: {
										type: 'number',
										description: 'The numeric ID of the folder.',
									},
									name: {
										type: 'string',
										description: 'The name of the folder.',
									},
									parent_id: {
										type: 'number',
										description: "The ID of the folder's parent folder.",
									},
									disable_fe_editor: {
										type: 'boolean',
										description:
											'Whether the Visual Editor is disabled for all entries in the folder.',
									},
									path: {
										type: 'string',
										description:
											"The **Real path** defined in the folder's configuration.",
									},
									slug: {
										type: 'string',
										description: 'The slug of the folder.',
									},
									disble_fe_editor: {
										type: 'boolean',
										description:
											'Mirrors `disable_fe_editor`. The Storyblok API returns this misspelled property alongside the correct one.',
									},
									translated_slugs: {
										type: 'array',
										description:
											'The translated slugs of the folder. Requires the Translatable Slugs app.',
										items: {
											type: 'object',
											description: 'A translated slug of the folder.',
											properties: {
												id: {
													type: 'number',
													description:
														'The numeric ID of the translated slug.',
												},
												lang: {
													type: 'string',
													description: 'The ISO code of the language.',
												},
												slug: {
													type: 'string',
													description:
														'The translated slug of the story.',
												},
												name: {
													type: 'string',
													description:
														'The translated name of the story.',
												},
												published: {
													type: 'boolean',
													description:
														'Whether the translation is currently published.',
												},
											},
											required: [],
										},
									},
								},
								required: [],
							},
						},
						first_published_at: {
							type: 'string',
							description: 'The first publishing date and time (ISO UTC timestamp).',
						},
						last_author: {
							type: 'object',
							description: 'The last user who interacted with the story.',
							properties: {
								id: { type: 'number', description: 'The numeric ID of the user.' },
								userid: {
									type: 'string',
									description: 'The user ID of the collaborator.',
								},
								friendly_name: {
									type: 'string',
									description: 'The friendly name of the collaborator.',
								},
								avatar: {
									type: 'string',
									description: 'The avatar of the collaborator.',
								},
							},
							required: [],
						},
						last_author_id: {
							type: 'number',
							description:
								'The numeric ID of the last user who interacted with the story.',
						},
						user_ids: {
							type: 'array',
							description: 'The IDs of the users assigned to a workflow stage.',
							items: { type: 'number', description: 'The numeric ID of a user.' },
						},
						space_role_ids: {
							type: 'array',
							description: 'The IDs of the space roles assigned to a workflow stage.',
							items: {
								type: 'number',
								description: 'The numeric ID of a space role.',
							},
						},
						translated_slugs: {
							type: 'array',
							description:
								'The translated slugs of the story. Requires the Translatable Slugs app.',
							items: {
								type: 'object',
								description: 'A translated slug of the story.',
								properties: {
									id: {
										type: 'number',
										description: 'The numeric ID of the translated slug.',
									},
									lang: {
										type: 'string',
										description: 'The ISO code of the language.',
									},
									slug: {
										type: 'string',
										description: 'The translated slug of the story.',
									},
									name: {
										type: 'string',
										description: 'The translated name of the story.',
									},
									published: {
										type: 'boolean',
										description:
											'Whether the translation is currently published.',
									},
								},
								required: [],
							},
						},
						localized_paths: {
							type: 'array',
							description:
								'The localized paths of the story. Requires the Translatable Slugs app.',
							items: {
								type: 'object',
								description: 'A localized path of the story.',
								properties: {
									path: {
										type: 'string',
										description:
											'The full translated slug of the story, which combines the parent folders and the story slug.',
									},
									name: {
										type: 'string',
										description: 'The translated name of the story.',
									},
									lang: {
										type: 'string',
										description: 'The ISO code of the language.',
									},
									published: {
										type: 'boolean',
										description:
											'Whether the translation is currently published.',
									},
								},
								required: [],
							},
						},
						position: {
							type: 'number',
							description: 'The position of the story in its folder.',
						},
						release_ids: {
							type: 'array',
							description:
								'The IDs of the releases associated with the story. Requires the Releases app.',
							items: { type: 'number', description: 'The numeric ID of a release.' },
						},
						current_version_id: {
							type: 'number',
							description:
								"The version ID of the story's latest content within the release. Requires the Releases app.",
						},
						base_version_id: {
							type: 'number',
							description:
								"The version ID of the story's content when it was first added to the release. Requires the Releases app.",
						},
						main_version_id: {
							type: 'number',
							description:
								"The version ID of the story's current content outside the release. Requires the Releases app.",
						},
						scheduled_dates: {
							type: 'string',
							description:
								'The scheduled publishing date and time (ISO UTC timestamp).',
						},
						stage: {
							type: 'object',
							description: "The story's current workflow stage.",
							properties: {
								workflow_id: {
									type: 'number',
									description: 'The numeric ID of the current workflow.',
								},
								workflow_stage_id: {
									type: 'number',
									description: 'The numeric ID of the current workflow stage.',
								},
								story_id: {
									type: 'number',
									description: 'The numeric ID of the story.',
								},
								due_date: {
									type: 'string',
									description:
										'The date and time the story should move to the next workflow stage (ISO UTC timestamp).',
								},
								created_at: {
									type: 'string',
									description:
										'The workflow creation date and time (ISO UTC timestamp).',
								},
							},
							required: [],
						},
						publish_at: {
							type: 'string',
							description:
								'The date and time the story is scheduled to be published.',
						},
						expire_at: {
							type: 'string',
							description: 'The date and time the story is scheduled to expire.',
						},
						stages: { description: 'The workflow stages of the story.' },
						disble_fe_editor: {
							type: 'boolean',
							description:
								'Mirrors `disable_fe_editor`. The Storyblok API returns this misspelled property alongside the correct one.',
						},
						content_type: {
							type: 'string',
							description: 'The technical name of the content type of the story.',
						},
						can_not_view: {
							description:
								'Whether the current user can not view the story because of role permissions. `null` when there is no restriction.',
						},
						story_schedulings_count: {
							type: 'number',
							description: 'The number of schedulings of the story.',
						},
						favourite_for_user_ids: {
							type: 'array',
							description: 'The IDs of the users who saved the story as a favorite.',
							items: { type: 'number', description: 'The numeric ID of a user.' },
						},
					},
					required: [],
				},
			},
			required: [],
		},
	},
	{
		appName: 'storyblok',
		appVersion: 1,
		endpointName: 'deleteAStory',
		label: 'Delete a story',
		description: 'Deletes a story by its numeric ID, using the Management API.',
		context:
			'---\nname: deleteAStory\ndescription: Deletes a story by its numeric ID, using the Management API.\n---\n\nDeletes a story by its numeric ID. This is destructive: make sure the ID is the intended story before calling it.\n\nThe response leaves out `preview_token`, because it is a credential. The `omitPreviewToken` function removes it from the response.\n\nAPI reference: [Delete a story](https://www.storyblok.com/docs/api/management/stories/delete-a-story).\n',
		accounts: { storyblok2: { scope: [] } },
		annotations: {
			readOnlyHint: false,
			destructiveHint: true,
			idempotentHint: true,
			openWorldHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				space_id: { type: 'number', description: 'The numeric ID of the space.' },
				story_id: { type: 'number', description: 'The numeric ID of the story.' },
			},
			required: ['space_id', 'story_id'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				story: {
					type: 'object',
					description: 'The deleted story.',
					properties: {
						id: { type: 'number', description: 'The numeric ID of the story.' },
						name: { type: 'string', description: 'The name of the story.' },
						parent_id: {
							type: 'number',
							description:
								"The ID of the story's parent folder. `0` for root-level stories.",
						},
						group_id: {
							type: 'string',
							description: 'A UUID shared between stories defined as alternates.',
						},
						alternates: {
							type: 'array',
							description:
								'Minimal story objects defined as alternates of the story, usually for internationalization or variants.',
							items: {
								type: 'object',
								description: 'A story defined as an alternate of the story.',
								properties: {
									id: {
										type: 'number',
										description: 'The numeric ID of the story.',
									},
									name: { type: 'string', description: 'The name of the story.' },
									slug: { type: 'string', description: 'The slug of the story.' },
									published: {
										type: 'boolean',
										description: 'Whether the story is currently published.',
									},
									full_slug: {
										type: 'string',
										description:
											'The full slug of the story, which combines the parent folders and the story slug.',
									},
									is_folder: {
										type: 'boolean',
										description: 'Whether the content entry is a folder.',
									},
									parent_id: {
										type: 'number',
										description:
											"The ID of the story's parent folder. `0` for root-level stories.",
									},
								},
								required: [],
							},
						},
						created_at: {
							type: 'string',
							description: 'The creation date and time (ISO UTC timestamp).',
						},
						deleted_at: {
							type: 'string',
							description: 'The deletion date and time (ISO UTC timestamp).',
						},
						sort_by_date: {
							type: 'string',
							description:
								"The date defined in the story's configuration (ISO UTC timestamp).",
						},
						tag_list: {
							type: 'array',
							description: 'The tags assigned to the story.',
							items: { type: 'string', description: 'The name of a tag.' },
						},
						updated_at: {
							type: 'string',
							description: 'The latest update date and time (ISO UTC timestamp).',
						},
						published_at: {
							type: 'string',
							description: 'The latest publishing date and time (ISO UTC timestamp).',
						},
						uuid: { type: 'string', description: 'The UUID of the story.' },
						is_folder: {
							type: 'boolean',
							description: 'Whether the content entry is a folder.',
						},
						content: {
							description:
								"The blocks and fields that make up the story's content. Includes a `component` property with the technical name of the content type.",
						},
						translated_stories: {
							type: 'array',
							description: 'The translated versions of the story.',
							items: { description: 'A translated version of the story.' },
						},
						is_scheduled: {
							description:
								'Whether the story is scheduled for publishing. `null` when it is not scheduled.',
						},
						ideas: {
							type: 'array',
							description: 'The ideas linked to the story.',
							items: { description: 'An idea linked to the story.' },
						},
						variant_type: {
							description:
								'The variant type of the story. `null` when the story is not a variant.',
						},
						taxonomy_terms: {
							type: 'array',
							description: 'The taxonomy terms assigned to the story.',
							items: { description: 'A taxonomy term assigned to the story.' },
						},
						experiment_ids: {
							type: 'array',
							description: 'The IDs of the experiments the story takes part in.',
							items: { description: 'The ID of an experiment.' },
						},
						assigned_users_per_language: {
							type: 'object',
							description: 'The users assigned to the story, grouped by language.',
							properties: {},
							required: [],
							additionalProperties: true,
						},
						published: {
							type: 'boolean',
							description: 'Whether the story is currently published.',
						},
						slug: { type: 'string', description: 'The slug of the story.' },
						path: {
							type: 'string',
							description: "The **Real path** defined in the story's configuration.",
						},
						full_slug: {
							type: 'string',
							description:
								'The full slug of the story, which combines the parent folders and the story slug.',
						},
						default_root: {
							type: 'string',
							description:
								'The technical name of the content type block used as the default for stories in this folder.',
						},
						disable_fe_editor: {
							type: 'boolean',
							description: 'Whether the Visual Editor is disabled.',
						},
						parent: {
							type: 'object',
							description:
								"A subset of the story's parent folder, resolved from `parent_id`.",
							properties: {
								id: {
									type: 'number',
									description: 'The numeric ID of the parent folder.',
								},
								slug: {
									type: 'string',
									description: 'The slug of the parent folder.',
								},
								name: {
									type: 'string',
									description: 'The name of the parent folder.',
								},
								disable_fe_editor: {
									type: 'boolean',
									description:
										'Whether the Visual Editor is disabled for the folder.',
								},
								uuid: {
									type: 'string',
									description: 'The UUID of the parent folder.',
								},
								disble_fe_editor: {
									type: 'boolean',
									description:
										'Mirrors `disable_fe_editor`. The Storyblok API returns this misspelled property alongside the correct one.',
								},
							},
							required: [],
						},
						is_startpage: {
							type: 'boolean',
							description:
								'Whether the story is the root story of its parent folder.',
						},
						unpublished_changes: {
							type: 'boolean',
							description: 'Whether the story has unpublished changes.',
						},
						meta_data: {
							type: 'object',
							description:
								'Non-editable data that is maintained exclusively with the Management API.',
							properties: {},
							required: [],
							additionalProperties: true,
						},
						imported_at: {
							type: 'string',
							description: 'The latest import date and time (ISO UTC timestamp).',
						},
						pinned: {
							type: 'boolean',
							description:
								'A legacy UI feature replaced by `favourite_for_user_ids`.',
						},
						breadcrumbs: {
							type: 'array',
							description:
								'The folders the story is in, as a subset of the Content Delivery API links.',
							items: {
								type: 'object',
								description: 'A folder the story is in.',
								properties: {
									id: {
										type: 'number',
										description: 'The numeric ID of the folder.',
									},
									name: {
										type: 'string',
										description: 'The name of the folder.',
									},
									parent_id: {
										type: 'number',
										description: "The ID of the folder's parent folder.",
									},
									disable_fe_editor: {
										type: 'boolean',
										description:
											'Whether the Visual Editor is disabled for all entries in the folder.',
									},
									path: {
										type: 'string',
										description:
											"The **Real path** defined in the folder's configuration.",
									},
									slug: {
										type: 'string',
										description: 'The slug of the folder.',
									},
									disble_fe_editor: {
										type: 'boolean',
										description:
											'Mirrors `disable_fe_editor`. The Storyblok API returns this misspelled property alongside the correct one.',
									},
									translated_slugs: {
										type: 'array',
										description:
											'The translated slugs of the folder. Requires the Translatable Slugs app.',
										items: {
											type: 'object',
											description: 'A translated slug of the folder.',
											properties: {
												id: {
													type: 'number',
													description:
														'The numeric ID of the translated slug.',
												},
												lang: {
													type: 'string',
													description: 'The ISO code of the language.',
												},
												slug: {
													type: 'string',
													description:
														'The translated slug of the story.',
												},
												name: {
													type: 'string',
													description:
														'The translated name of the story.',
												},
												published: {
													type: 'boolean',
													description:
														'Whether the translation is currently published.',
												},
											},
											required: [],
										},
									},
								},
								required: [],
							},
						},
						first_published_at: {
							type: 'string',
							description: 'The first publishing date and time (ISO UTC timestamp).',
						},
						last_author: {
							type: 'object',
							description: 'The last user who interacted with the story.',
							properties: {
								id: { type: 'number', description: 'The numeric ID of the user.' },
								userid: {
									type: 'string',
									description: 'The user ID of the collaborator.',
								},
								friendly_name: {
									type: 'string',
									description: 'The friendly name of the collaborator.',
								},
								avatar: {
									type: 'string',
									description: 'The avatar of the collaborator.',
								},
							},
							required: [],
						},
						last_author_id: {
							type: 'number',
							description:
								'The numeric ID of the last user who interacted with the story.',
						},
						user_ids: {
							type: 'array',
							description: 'The IDs of the users assigned to a workflow stage.',
							items: { type: 'number', description: 'The numeric ID of a user.' },
						},
						space_role_ids: {
							type: 'array',
							description: 'The IDs of the space roles assigned to a workflow stage.',
							items: {
								type: 'number',
								description: 'The numeric ID of a space role.',
							},
						},
						translated_slugs: {
							type: 'array',
							description:
								'The translated slugs of the story. Requires the Translatable Slugs app.',
							items: {
								type: 'object',
								description: 'A translated slug of the story.',
								properties: {
									id: {
										type: 'number',
										description: 'The numeric ID of the translated slug.',
									},
									lang: {
										type: 'string',
										description: 'The ISO code of the language.',
									},
									slug: {
										type: 'string',
										description: 'The translated slug of the story.',
									},
									name: {
										type: 'string',
										description: 'The translated name of the story.',
									},
									published: {
										type: 'boolean',
										description:
											'Whether the translation is currently published.',
									},
								},
								required: [],
							},
						},
						localized_paths: {
							type: 'array',
							description:
								'The localized paths of the story. Requires the Translatable Slugs app.',
							items: {
								type: 'object',
								description: 'A localized path of the story.',
								properties: {
									path: {
										type: 'string',
										description:
											'The full translated slug of the story, which combines the parent folders and the story slug.',
									},
									name: {
										type: 'string',
										description: 'The translated name of the story.',
									},
									lang: {
										type: 'string',
										description: 'The ISO code of the language.',
									},
									published: {
										type: 'boolean',
										description:
											'Whether the translation is currently published.',
									},
								},
								required: [],
							},
						},
						position: {
							type: 'number',
							description: 'The position of the story in its folder.',
						},
						release_ids: {
							type: 'array',
							description:
								'The IDs of the releases associated with the story. Requires the Releases app.',
							items: { type: 'number', description: 'The numeric ID of a release.' },
						},
						current_version_id: {
							type: 'number',
							description:
								"The version ID of the story's latest content within the release. Requires the Releases app.",
						},
						base_version_id: {
							type: 'number',
							description:
								"The version ID of the story's content when it was first added to the release. Requires the Releases app.",
						},
						main_version_id: {
							type: 'number',
							description:
								"The version ID of the story's current content outside the release. Requires the Releases app.",
						},
						scheduled_dates: {
							type: 'string',
							description:
								'The scheduled publishing date and time (ISO UTC timestamp).',
						},
						stage: {
							type: 'object',
							description: "The story's current workflow stage.",
							properties: {
								workflow_id: {
									type: 'number',
									description: 'The numeric ID of the current workflow.',
								},
								workflow_stage_id: {
									type: 'number',
									description: 'The numeric ID of the current workflow stage.',
								},
								story_id: {
									type: 'number',
									description: 'The numeric ID of the story.',
								},
								due_date: {
									type: 'string',
									description:
										'The date and time the story should move to the next workflow stage (ISO UTC timestamp).',
								},
								created_at: {
									type: 'string',
									description:
										'The workflow creation date and time (ISO UTC timestamp).',
								},
							},
							required: [],
						},
						publish_at: {
							type: 'string',
							description:
								'The date and time the story is scheduled to be published.',
						},
						expire_at: {
							type: 'string',
							description: 'The date and time the story is scheduled to expire.',
						},
						stages: { description: 'The workflow stages of the story.' },
						disble_fe_editor: {
							type: 'boolean',
							description:
								'Mirrors `disable_fe_editor`. The Storyblok API returns this misspelled property alongside the correct one.',
						},
						content_type: {
							type: 'string',
							description: 'The technical name of the content type of the story.',
						},
						can_not_view: {
							description:
								'Whether the current user can not view the story because of role permissions. `null` when there is no restriction.',
						},
						story_schedulings_count: {
							type: 'number',
							description: 'The number of schedulings of the story.',
						},
						favourite_for_user_ids: {
							type: 'array',
							description: 'The IDs of the users who saved the story as a favorite.',
							items: { type: 'number', description: 'The numeric ID of a user.' },
						},
					},
					required: [],
				},
			},
			required: [],
		},
	},
	{
		appName: 'storyblok',
		appVersion: 1,
		endpointName: 'getAComponent',
		label: 'Get a component',
		description: 'Retrieves a single component by its numeric ID, using the Management API.',
		context:
			'---\nname: getAComponent\ndescription: Retrieves a single component by its numeric ID, using the Management API.\n---\n\nRetrieves a single component, including its `schema`, by its numeric ID. Use listComponents to find component IDs.\n\nAPI reference: [Retrieve a single component](https://www.storyblok.com/docs/api/management/components/retrieve-a-single-component).\n',
		accounts: { storyblok2: { scope: [] } },
		annotations: {
			readOnlyHint: true,
			destructiveHint: false,
			idempotentHint: true,
			openWorldHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				space_id: { type: 'number', description: 'The numeric ID of the space.' },
				component_id: { type: 'number', description: 'The numeric ID of the component.' },
			},
			required: ['space_id', 'component_id'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				component: {
					type: 'object',
					description: 'The component.',
					properties: {
						id: { type: 'number', description: 'The numeric ID of the component.' },
						name: {
							type: 'string',
							description: 'The technical name of the component.',
						},
						display_name: {
							type: 'string',
							description: 'The name displayed in the content editor.',
						},
						description: {
							type: 'string',
							description: 'The description of the component.',
						},
						created_at: { type: 'string', description: 'The creation date and time.' },
						updated_at: {
							type: 'string',
							description: 'The latest update date and time.',
						},
						schema: {
							type: 'object',
							description: 'The fields of the component as key-value pairs.',
							properties: {},
							required: [],
							additionalProperties: true,
						},
						image: {
							type: 'string',
							description: 'The URL of the component preview image, if uploaded.',
						},
						preview_field: {
							type: 'string',
							description: 'The component preview field in the UI.',
						},
						is_root: {
							type: 'boolean',
							description:
								'Whether the component can be used as a content type block.',
						},
						preview_tmpl: {
							type: 'string',
							description: 'The component preview template.',
						},
						is_nestable: {
							type: 'boolean',
							description: 'Whether the component is a nestable block.',
						},
						all_presets: {
							type: 'array',
							description: 'The presets of the component.',
							items: {
								type: 'object',
								description: 'A preset of the component.',
								properties: {
									id: {
										type: 'number',
										description: 'The numeric ID of the preset.',
									},
									name: {
										type: 'string',
										description: 'The name of the preset.',
									},
									component_id: {
										type: 'number',
										description:
											'The numeric ID of the component associated with the preset.',
									},
									image: {
										type: 'string',
										description: 'The link to a preview image of the preset.',
									},
									icon: {
										type: 'string',
										description: 'The icon of the preset.',
									},
									color: {
										type: 'string',
										description: 'The color of the icon.',
									},
									description: {
										type: 'string',
										description: 'The description of the preset.',
									},
								},
								required: [],
							},
						},
						preset_id: {
							type: 'number',
							description: 'The numeric ID of the preset of the component.',
						},
						real_name: {
							type: 'string',
							description:
								'A read-only field used by Storyblok internally. Identical to `display_name` if set, otherwise the `name`.',
						},
						component_group_uuid: {
							type: 'string',
							description: 'The UUID of the component folder.',
						},
						icon: { type: 'string', description: 'The icon of the component.' },
						color: { type: 'string', description: 'The color of the icon.' },
						internal_tags_list: {
							type: 'array',
							description: 'The internal tags assigned to the component.',
							items: {
								type: 'object',
								description: 'An internal tag assigned to the component.',
								properties: {
									id: {
										type: 'number',
										description: 'The numeric ID of the tag.',
									},
									name: { type: 'string', description: 'The name of the tag.' },
								},
								required: [],
							},
						},
						internal_tag_ids: {
							type: 'array',
							description: 'The IDs of the internal tags assigned to the component.',
							items: { type: 'string', description: 'The ID of an internal tag.' },
						},
						content_type_asset_preview: {
							type: 'string',
							description: 'The asset preview field of a content type block.',
						},
						metadata: {
							type: 'object',
							description: 'The metadata of the component.',
							properties: {},
							required: [],
							additionalProperties: true,
						},
					},
					required: [],
				},
			},
			required: [],
		},
	},
	{
		appName: 'storyblok',
		appVersion: 1,
		endpointName: 'getAStory',
		label: 'Get a story (Management API)',
		description:
			'Retrieves a single story, including its content, by its numeric ID, using the Management API.',
		context:
			'---\nname: getAStory\ndescription: Retrieves a single story, including its content, by its numeric ID, using the Management API.\n---\n\nRetrieves a single, fully loaded story, including its `content`, by its numeric ID. Use listStories to find story IDs.\n\nThe response leaves out `preview_token`, because it is a credential. The `omitPreviewToken` function removes it from the response.\n\nAPI reference: [Retrieve a single story](https://www.storyblok.com/docs/api/management/stories/retrieve-one-story).\n',
		accounts: { storyblok2: { scope: [] } },
		annotations: {
			readOnlyHint: true,
			destructiveHint: false,
			idempotentHint: true,
			openWorldHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				space_id: { type: 'number', description: 'The numeric ID of the space.' },
				story_id: { type: 'number', description: 'The numeric ID of the story.' },
			},
			required: ['space_id', 'story_id'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				story: {
					type: 'object',
					description: 'The story, including its content.',
					properties: {
						id: { type: 'number', description: 'The numeric ID of the story.' },
						name: { type: 'string', description: 'The name of the story.' },
						parent_id: {
							type: 'number',
							description:
								"The ID of the story's parent folder. `0` for root-level stories.",
						},
						group_id: {
							type: 'string',
							description: 'A UUID shared between stories defined as alternates.',
						},
						alternates: {
							type: 'array',
							description:
								'Minimal story objects defined as alternates of the story, usually for internationalization or variants.',
							items: {
								type: 'object',
								description: 'A story defined as an alternate of the story.',
								properties: {
									id: {
										type: 'number',
										description: 'The numeric ID of the story.',
									},
									name: { type: 'string', description: 'The name of the story.' },
									slug: { type: 'string', description: 'The slug of the story.' },
									published: {
										type: 'boolean',
										description: 'Whether the story is currently published.',
									},
									full_slug: {
										type: 'string',
										description:
											'The full slug of the story, which combines the parent folders and the story slug.',
									},
									is_folder: {
										type: 'boolean',
										description: 'Whether the content entry is a folder.',
									},
									parent_id: {
										type: 'number',
										description:
											"The ID of the story's parent folder. `0` for root-level stories.",
									},
								},
								required: [],
							},
						},
						created_at: {
							type: 'string',
							description: 'The creation date and time (ISO UTC timestamp).',
						},
						deleted_at: {
							type: 'string',
							description: 'The deletion date and time (ISO UTC timestamp).',
						},
						sort_by_date: {
							type: 'string',
							description:
								"The date defined in the story's configuration (ISO UTC timestamp).",
						},
						tag_list: {
							type: 'array',
							description: 'The tags assigned to the story.',
							items: { type: 'string', description: 'The name of a tag.' },
						},
						updated_at: {
							type: 'string',
							description: 'The latest update date and time (ISO UTC timestamp).',
						},
						published_at: {
							type: 'string',
							description: 'The latest publishing date and time (ISO UTC timestamp).',
						},
						uuid: { type: 'string', description: 'The UUID of the story.' },
						is_folder: {
							type: 'boolean',
							description: 'Whether the content entry is a folder.',
						},
						content: {
							description:
								"The blocks and fields that make up the story's content. Includes a `component` property with the technical name of the content type.",
						},
						translated_stories: {
							type: 'array',
							description: 'The translated versions of the story.',
							items: { description: 'A translated version of the story.' },
						},
						is_scheduled: {
							description:
								'Whether the story is scheduled for publishing. `null` when it is not scheduled.',
						},
						ideas: {
							type: 'array',
							description: 'The ideas linked to the story.',
							items: { description: 'An idea linked to the story.' },
						},
						variant_type: {
							description:
								'The variant type of the story. `null` when the story is not a variant.',
						},
						taxonomy_terms: {
							type: 'array',
							description: 'The taxonomy terms assigned to the story.',
							items: { description: 'A taxonomy term assigned to the story.' },
						},
						experiment_ids: {
							type: 'array',
							description: 'The IDs of the experiments the story takes part in.',
							items: { description: 'The ID of an experiment.' },
						},
						assigned_users_per_language: {
							type: 'object',
							description: 'The users assigned to the story, grouped by language.',
							properties: {},
							required: [],
							additionalProperties: true,
						},
						published: {
							type: 'boolean',
							description: 'Whether the story is currently published.',
						},
						slug: { type: 'string', description: 'The slug of the story.' },
						path: {
							type: 'string',
							description: "The **Real path** defined in the story's configuration.",
						},
						full_slug: {
							type: 'string',
							description:
								'The full slug of the story, which combines the parent folders and the story slug.',
						},
						default_root: {
							type: 'string',
							description:
								'The technical name of the content type block used as the default for stories in this folder.',
						},
						disable_fe_editor: {
							type: 'boolean',
							description: 'Whether the Visual Editor is disabled.',
						},
						parent: {
							type: 'object',
							description:
								"A subset of the story's parent folder, resolved from `parent_id`.",
							properties: {
								id: {
									type: 'number',
									description: 'The numeric ID of the parent folder.',
								},
								slug: {
									type: 'string',
									description: 'The slug of the parent folder.',
								},
								name: {
									type: 'string',
									description: 'The name of the parent folder.',
								},
								disable_fe_editor: {
									type: 'boolean',
									description:
										'Whether the Visual Editor is disabled for the folder.',
								},
								uuid: {
									type: 'string',
									description: 'The UUID of the parent folder.',
								},
								disble_fe_editor: {
									type: 'boolean',
									description:
										'Mirrors `disable_fe_editor`. The Storyblok API returns this misspelled property alongside the correct one.',
								},
							},
							required: [],
						},
						is_startpage: {
							type: 'boolean',
							description:
								'Whether the story is the root story of its parent folder.',
						},
						unpublished_changes: {
							type: 'boolean',
							description: 'Whether the story has unpublished changes.',
						},
						meta_data: {
							type: 'object',
							description:
								'Non-editable data that is maintained exclusively with the Management API.',
							properties: {},
							required: [],
							additionalProperties: true,
						},
						imported_at: {
							type: 'string',
							description: 'The latest import date and time (ISO UTC timestamp).',
						},
						pinned: {
							type: 'boolean',
							description:
								'A legacy UI feature replaced by `favourite_for_user_ids`.',
						},
						breadcrumbs: {
							type: 'array',
							description:
								'The folders the story is in, as a subset of the Content Delivery API links.',
							items: {
								type: 'object',
								description: 'A folder the story is in.',
								properties: {
									id: {
										type: 'number',
										description: 'The numeric ID of the folder.',
									},
									name: {
										type: 'string',
										description: 'The name of the folder.',
									},
									parent_id: {
										type: 'number',
										description: "The ID of the folder's parent folder.",
									},
									disable_fe_editor: {
										type: 'boolean',
										description:
											'Whether the Visual Editor is disabled for all entries in the folder.',
									},
									path: {
										type: 'string',
										description:
											"The **Real path** defined in the folder's configuration.",
									},
									slug: {
										type: 'string',
										description: 'The slug of the folder.',
									},
									disble_fe_editor: {
										type: 'boolean',
										description:
											'Mirrors `disable_fe_editor`. The Storyblok API returns this misspelled property alongside the correct one.',
									},
									translated_slugs: {
										type: 'array',
										description:
											'The translated slugs of the folder. Requires the Translatable Slugs app.',
										items: {
											type: 'object',
											description: 'A translated slug of the folder.',
											properties: {
												id: {
													type: 'number',
													description:
														'The numeric ID of the translated slug.',
												},
												lang: {
													type: 'string',
													description: 'The ISO code of the language.',
												},
												slug: {
													type: 'string',
													description:
														'The translated slug of the story.',
												},
												name: {
													type: 'string',
													description:
														'The translated name of the story.',
												},
												published: {
													type: 'boolean',
													description:
														'Whether the translation is currently published.',
												},
											},
											required: [],
										},
									},
								},
								required: [],
							},
						},
						first_published_at: {
							type: 'string',
							description: 'The first publishing date and time (ISO UTC timestamp).',
						},
						last_author: {
							type: 'object',
							description: 'The last user who interacted with the story.',
							properties: {
								id: { type: 'number', description: 'The numeric ID of the user.' },
								userid: {
									type: 'string',
									description: 'The user ID of the collaborator.',
								},
								friendly_name: {
									type: 'string',
									description: 'The friendly name of the collaborator.',
								},
								avatar: {
									type: 'string',
									description: 'The avatar of the collaborator.',
								},
							},
							required: [],
						},
						last_author_id: {
							type: 'number',
							description:
								'The numeric ID of the last user who interacted with the story.',
						},
						user_ids: {
							type: 'array',
							description: 'The IDs of the users assigned to a workflow stage.',
							items: { type: 'number', description: 'The numeric ID of a user.' },
						},
						space_role_ids: {
							type: 'array',
							description: 'The IDs of the space roles assigned to a workflow stage.',
							items: {
								type: 'number',
								description: 'The numeric ID of a space role.',
							},
						},
						translated_slugs: {
							type: 'array',
							description:
								'The translated slugs of the story. Requires the Translatable Slugs app.',
							items: {
								type: 'object',
								description: 'A translated slug of the story.',
								properties: {
									id: {
										type: 'number',
										description: 'The numeric ID of the translated slug.',
									},
									lang: {
										type: 'string',
										description: 'The ISO code of the language.',
									},
									slug: {
										type: 'string',
										description: 'The translated slug of the story.',
									},
									name: {
										type: 'string',
										description: 'The translated name of the story.',
									},
									published: {
										type: 'boolean',
										description:
											'Whether the translation is currently published.',
									},
								},
								required: [],
							},
						},
						localized_paths: {
							type: 'array',
							description:
								'The localized paths of the story. Requires the Translatable Slugs app.',
							items: {
								type: 'object',
								description: 'A localized path of the story.',
								properties: {
									path: {
										type: 'string',
										description:
											'The full translated slug of the story, which combines the parent folders and the story slug.',
									},
									name: {
										type: 'string',
										description: 'The translated name of the story.',
									},
									lang: {
										type: 'string',
										description: 'The ISO code of the language.',
									},
									published: {
										type: 'boolean',
										description:
											'Whether the translation is currently published.',
									},
								},
								required: [],
							},
						},
						position: {
							type: 'number',
							description: 'The position of the story in its folder.',
						},
						release_ids: {
							type: 'array',
							description:
								'The IDs of the releases associated with the story. Requires the Releases app.',
							items: { type: 'number', description: 'The numeric ID of a release.' },
						},
						current_version_id: {
							type: 'number',
							description:
								"The version ID of the story's latest content within the release. Requires the Releases app.",
						},
						base_version_id: {
							type: 'number',
							description:
								"The version ID of the story's content when it was first added to the release. Requires the Releases app.",
						},
						main_version_id: {
							type: 'number',
							description:
								"The version ID of the story's current content outside the release. Requires the Releases app.",
						},
						scheduled_dates: {
							type: 'string',
							description:
								'The scheduled publishing date and time (ISO UTC timestamp).',
						},
						stage: {
							type: 'object',
							description: "The story's current workflow stage.",
							properties: {
								workflow_id: {
									type: 'number',
									description: 'The numeric ID of the current workflow.',
								},
								workflow_stage_id: {
									type: 'number',
									description: 'The numeric ID of the current workflow stage.',
								},
								story_id: {
									type: 'number',
									description: 'The numeric ID of the story.',
								},
								due_date: {
									type: 'string',
									description:
										'The date and time the story should move to the next workflow stage (ISO UTC timestamp).',
								},
								created_at: {
									type: 'string',
									description:
										'The workflow creation date and time (ISO UTC timestamp).',
								},
							},
							required: [],
						},
						publish_at: {
							type: 'string',
							description:
								'The date and time the story is scheduled to be published.',
						},
						expire_at: {
							type: 'string',
							description: 'The date and time the story is scheduled to expire.',
						},
						stages: { description: 'The workflow stages of the story.' },
						disble_fe_editor: {
							type: 'boolean',
							description:
								'Mirrors `disable_fe_editor`. The Storyblok API returns this misspelled property alongside the correct one.',
						},
						content_type: {
							type: 'string',
							description: 'The technical name of the content type of the story.',
						},
						can_not_view: {
							description:
								'Whether the current user can not view the story because of role permissions. `null` when there is no restriction.',
						},
						story_schedulings_count: {
							type: 'number',
							description: 'The number of schedulings of the story.',
						},
						favourite_for_user_ids: {
							type: 'array',
							description: 'The IDs of the users who saved the story as a favorite.',
							items: { type: 'number', description: 'The numeric ID of a user.' },
						},
					},
					required: [],
				},
			},
			required: [],
		},
	},
	{
		appName: 'storyblok',
		appVersion: 1,
		endpointName: 'getDeliverySpace',
		label: 'Get the current space',
		description: "Retrieves the space that the connection's access token belongs to.",
		context:
			"---\nname: getDeliverySpace\ndescription: Retrieves the space that the connection's access token belongs to.\n---\n\nThis endpoint calls the Content Delivery API with the access token from the connection. The token type decides what you can read: a public token reads published content only, a preview token also reads `draft` content.\n\nUse this endpoint to find the space ID of the connection's access token, the configured language codes, and the current cache version.\n\nAPI reference: [Get the current space](https://www.storyblok.com/docs/api/content-delivery/v2/spaces/retrieve-current-space).\n",
		accounts: { storyblok: { scope: [] } },
		annotations: {
			readOnlyHint: true,
			destructiveHint: false,
			idempotentHint: true,
			openWorldHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				version: {
					type: 'string',
					description:
						'The content version to retrieve. Retrieving `draft` requires a preview access token in the connection.',
					default: '',
					enum: ['', 'published', 'draft'],
				},
			},
			required: [],
		},
		outputSchema: {
			type: 'object',
			properties: {
				space: {
					type: 'object',
					description: 'The current space.',
					properties: {
						id: { type: 'number', description: 'The space ID.' },
						name: { type: 'string', description: 'The space name.' },
						domain: {
							type: 'string',
							description:
								'The domain configured for the space under **Visual Editor** → **Location**.',
						},
						version: {
							type: 'number',
							description:
								'The cached version Unix timestamp. Pass it as `cv` in later requests.',
						},
						language_codes: {
							type: 'array',
							description: 'The language codes configured in the space.',
							items: { type: 'string', description: 'A language code.' },
						},
					},
					required: [],
				},
			},
			required: [],
		},
	},
	{
		appName: 'storyblok',
		appVersion: 1,
		endpointName: 'getDeliveryStory',
		label: 'Get a story (Content Delivery API)',
		description:
			'Retrieves a single story by ID, UUID, or full slug, using the Content Delivery API.',
		context:
			'---\nname: getDeliveryStory\ndescription: Retrieves a single story by ID, UUID, or full slug, using the Content Delivery API.\n---\n\nThis endpoint calls the Content Delivery API with the access token from the connection. The token type decides what you can read: a public token reads published content only, a preview token also reads `draft` content.\n\nThe `id` path value accepts a numeric ID, a UUID (with `find_by=uuid`), or a full slug such as `posts/my-first-post`. A full slug keeps its slashes in the path.\n\nAPI reference: [Get a story](https://www.storyblok.com/docs/api/content-delivery/v2/stories/retrieve-a-single-story).\n',
		accounts: { storyblok: { scope: [] } },
		annotations: {
			readOnlyHint: true,
			destructiveHint: false,
			idempotentHint: true,
			openWorldHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description:
						'The story ID, UUID, or full slug. For example, `posts/my-first-post`. When you pass a UUID, set `find_by` to `uuid`.',
				},
				find_by: {
					type: 'string',
					description: 'Set to `uuid` when `id` is a story UUID.',
					default: '',
					enum: ['', 'uuid'],
				},
				version: {
					type: 'string',
					description:
						'The content version to retrieve. Retrieving `draft` requires a preview access token in the connection.',
					default: '',
					enum: ['', 'published', 'draft'],
				},
				content_type: {
					type: 'string',
					description:
						'The technical name of a content type. Returns the story only if it is of this content type.',
				},
				resolve_relations: {
					type: 'string',
					description:
						'Comma-separated relation fields to resolve, as `component.field`. For example, `page.author,page.categories`. Resolved stories are returned in `rels`. A single request resolves up to 50 stories.',
				},
				resolve_links: {
					type: 'string',
					description:
						'Resolves link fields. Resolved links are returned in `links`. `link` returns link objects, `url` returns the minimum data with the URL, `story` returns complete story objects.',
					default: '',
					enum: ['', 'story', 'url', 'link'],
				},
				resolve_links_level: {
					type: 'string',
					description: 'The number of link levels to resolve.',
					default: '',
					enum: ['', '1', '2'],
				},
				resolve_links_in_relations: {
					type: 'string',
					description:
						'Set to `1` to resolve the links inside related stories. Requires `resolve_relations` and `resolve_links`.',
					default: '',
					enum: ['', '1'],
				},
				resolve_level: {
					type: 'string',
					description:
						'Set to `2` to force resolving second-level relations when the first level reaches 100 relations.',
					default: '',
					enum: ['', '2'],
				},
				resolve_assets: {
					type: 'string',
					description:
						'Set to `1` to return the metadata of the assets used in the stories in `assets`.',
					default: '',
					enum: ['', '1'],
				},
				resolve_experiment_variants: {
					type: 'string',
					description:
						'Comma-separated `original_uuid:variant_uuid` pairs from `story_mappings`. Use it with `resolve_relations` to return the variant content of referenced stories while the experiment runs.',
				},
				from_release: {
					type: 'string',
					description: 'The release ID to read the story version from.',
				},
				language: {
					type: 'string',
					description:
						'The language code of the translated version to retrieve. Supports the languages defined in **Settings** → **Internationalization**.',
				},
				fallback_lang: {
					type: 'string',
					description:
						'A custom fallback language for untranslated fields, with underscores. For example, `es_co`.',
				},
				excluding_fields: {
					type: 'string',
					description:
						'Comma-separated content type fields to exclude. For example, `body,meta_description`. Ignored when `including_fields` is set.',
				},
				including_fields: {
					type: 'string',
					description:
						'Comma-separated content type fields to return. For example, `title,image`. `_uid`, `component`, and `_editable` are always returned. Takes precedence over `excluding_fields`.',
				},
				excluding_story_fields: {
					type: 'string',
					description:
						'Comma-separated top-level story fields to exclude. For example, `alternates,translated_slugs`.',
				},
				with_taxonomy_terms: {
					type: 'string',
					description:
						'Set to `1` to return the assigned taxonomy terms in `taxonomy_terms`.',
					default: '',
					enum: ['', '1'],
				},
				cv: {
					type: 'number',
					description:
						'The cached version Unix timestamp. See [Caching](https://www.storyblok.com/docs/concepts/caching).',
				},
			},
			required: ['id'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				story: {
					type: 'object',
					description: 'The story.',
					properties: {
						name: { type: 'string', description: 'The story name.' },
						created_at: {
							type: 'string',
							description: 'The creation timestamp (ISO 8601).',
						},
						updated_at: {
							type: 'string',
							description: 'The latest update timestamp (ISO 8601).',
						},
						published_at: {
							type: 'string',
							description: 'The latest publication timestamp (ISO 8601).',
						},
						alternates: {
							type: 'array',
							description: 'The stories defined as alternates of the current story.',
							items: {
								type: 'object',
								description:
									'Basic data of a story defined as an alternate of the current story.',
								properties: {
									id: { type: 'number', description: 'The story ID.' },
									name: { type: 'string', description: 'The story name.' },
									slug: { type: 'string', description: 'The story slug.' },
									published: {
										type: 'boolean',
										description: 'Whether the story is currently published.',
									},
									full_slug: {
										type: 'string',
										description:
											'The full slug of the story, including parent folder and language paths.',
									},
									is_folder: {
										type: 'boolean',
										description: 'Whether the item is a folder.',
									},
									parent_id: {
										type: 'number',
										description: 'The parent folder ID.',
									},
								},
								required: [],
							},
						},
						id: { type: 'number', description: 'The story ID.' },
						uuid: { type: 'string', description: 'The story UUID.' },
						content: {
							description:
								"The field data of the story. The structure follows the story's content type and always includes `_uid` and `component` (the technical name of the content type).",
						},
						slug: { type: 'string', description: 'The story slug.' },
						full_slug: {
							type: 'string',
							description:
								'The full slug of the story, including parent folder and language paths.',
						},
						default_full_slug: {
							type: 'string',
							description:
								'The full slug in the default language. Requires the Translatable Slugs app.',
						},
						sort_by_date: {
							type: 'string',
							description: "The date defined in the story's entry configuration.",
						},
						position: {
							type: 'number',
							description: 'The position of the story in its folder.',
						},
						tag_list: {
							type: 'array',
							description: 'The tags assigned to the story.',
							items: { type: 'string', description: 'A tag name.' },
						},
						is_startpage: {
							type: 'boolean',
							description: 'Whether the story is the root story of its folder.',
						},
						parent_id: { type: 'number', description: 'The parent folder ID.' },
						meta_data: {
							description:
								'Non-editable data that is maintained exclusively through the Management API.',
						},
						group_id: {
							type: 'string',
							description:
								'The group UUID shared between stories defined as alternates.',
						},
						first_published_at: {
							type: 'string',
							description: 'The first publication timestamp (ISO 8601).',
						},
						release_id: {
							type: 'number',
							description:
								'The current release ID, when the story was requested from a release.',
						},
						lang: { type: 'string', description: 'The language code of the story.' },
						path: {
							type: 'string',
							description:
								"The real path defined in the story's entry configuration.",
						},
						translated_slugs: {
							type: 'array',
							description:
								'The translated slugs of the story. Requires the Translatable Slugs app.',
							items: {
								type: 'object',
								description: 'A translated slug.',
								properties: {
									path: { type: 'string', description: 'The translated slug.' },
									name: { type: 'string', description: 'The translated name.' },
									lang: { type: 'string', description: 'The language code.' },
									published: {
										type: 'boolean',
										description:
											'Whether this language version is currently published.',
									},
								},
								required: [],
							},
						},
						taxonomy_terms: {
							type: 'array',
							description:
								'The taxonomy terms assigned to the story. Returned when `with_taxonomy_terms` is `1`.',
							items: {
								type: 'object',
								description: 'A taxonomy term assigned to the story.',
								properties: {
									id: { type: 'string', description: 'The taxonomy term ID.' },
									display_name: {
										type: 'string',
										description: 'The display name of the term.',
									},
									name: {
										type: 'string',
										description: 'The technical name of the term.',
									},
									taxonomy_id: {
										type: 'string',
										description:
											'The ID of the taxonomy that contains the term.',
									},
								},
								required: [],
							},
						},
					},
					required: [],
				},
				cv: {
					type: 'number',
					description:
						'The cached version Unix timestamp. Pass it as `cv` in later requests to read the same cached version.',
				},
				rels: {
					type: 'array',
					description: 'The stories resolved through `resolve_relations`.',
					items: {
						type: 'object',
						description: 'A resolved story.',
						properties: {
							name: { type: 'string', description: 'The story name.' },
							created_at: {
								type: 'string',
								description: 'The creation timestamp (ISO 8601).',
							},
							updated_at: {
								type: 'string',
								description: 'The latest update timestamp (ISO 8601).',
							},
							published_at: {
								type: 'string',
								description: 'The latest publication timestamp (ISO 8601).',
							},
							alternates: {
								type: 'array',
								description:
									'The stories defined as alternates of the current story.',
								items: {
									type: 'object',
									description:
										'Basic data of a story defined as an alternate of the current story.',
									properties: {
										id: { type: 'number', description: 'The story ID.' },
										name: { type: 'string', description: 'The story name.' },
										slug: { type: 'string', description: 'The story slug.' },
										published: {
											type: 'boolean',
											description:
												'Whether the story is currently published.',
										},
										full_slug: {
											type: 'string',
											description:
												'The full slug of the story, including parent folder and language paths.',
										},
										is_folder: {
											type: 'boolean',
											description: 'Whether the item is a folder.',
										},
										parent_id: {
											type: 'number',
											description: 'The parent folder ID.',
										},
									},
									required: [],
								},
							},
							id: { type: 'number', description: 'The story ID.' },
							uuid: { type: 'string', description: 'The story UUID.' },
							content: {
								description:
									"The field data of the story. The structure follows the story's content type and always includes `_uid` and `component` (the technical name of the content type).",
							},
							slug: { type: 'string', description: 'The story slug.' },
							full_slug: {
								type: 'string',
								description:
									'The full slug of the story, including parent folder and language paths.',
							},
							default_full_slug: {
								type: 'string',
								description:
									'The full slug in the default language. Requires the Translatable Slugs app.',
							},
							sort_by_date: {
								type: 'string',
								description: "The date defined in the story's entry configuration.",
							},
							position: {
								type: 'number',
								description: 'The position of the story in its folder.',
							},
							tag_list: {
								type: 'array',
								description: 'The tags assigned to the story.',
								items: { type: 'string', description: 'A tag name.' },
							},
							is_startpage: {
								type: 'boolean',
								description: 'Whether the story is the root story of its folder.',
							},
							parent_id: { type: 'number', description: 'The parent folder ID.' },
							meta_data: {
								description:
									'Non-editable data that is maintained exclusively through the Management API.',
							},
							group_id: {
								type: 'string',
								description:
									'The group UUID shared between stories defined as alternates.',
							},
							first_published_at: {
								type: 'string',
								description: 'The first publication timestamp (ISO 8601).',
							},
							release_id: {
								type: 'number',
								description:
									'The current release ID, when the story was requested from a release.',
							},
							lang: {
								type: 'string',
								description: 'The language code of the story.',
							},
							path: {
								type: 'string',
								description:
									"The real path defined in the story's entry configuration.",
							},
							translated_slugs: {
								type: 'array',
								description:
									'The translated slugs of the story. Requires the Translatable Slugs app.',
								items: {
									type: 'object',
									description: 'A translated slug.',
									properties: {
										path: {
											type: 'string',
											description: 'The translated slug.',
										},
										name: {
											type: 'string',
											description: 'The translated name.',
										},
										lang: { type: 'string', description: 'The language code.' },
										published: {
											type: 'boolean',
											description:
												'Whether this language version is currently published.',
										},
									},
									required: [],
								},
							},
							taxonomy_terms: {
								type: 'array',
								description:
									'The taxonomy terms assigned to the story. Returned when `with_taxonomy_terms` is `1`.',
								items: {
									type: 'object',
									description: 'A taxonomy term assigned to the story.',
									properties: {
										id: {
											type: 'string',
											description: 'The taxonomy term ID.',
										},
										display_name: {
											type: 'string',
											description: 'The display name of the term.',
										},
										name: {
											type: 'string',
											description: 'The technical name of the term.',
										},
										taxonomy_id: {
											type: 'string',
											description:
												'The ID of the taxonomy that contains the term.',
										},
									},
									required: [],
								},
							},
						},
						required: [],
					},
				},
				links: {
					type: 'array',
					description:
						'The links resolved through `resolve_links`. With `link`, each item is a link object (ID, UUID, slug, full slug, path, real path, name, published, parent ID, folder flags, position, dates, alternates). With `url`, each item has the ID, UUID, name, slug, full slug, and URL. With `story`, each item is a complete story object.',
					items: {
						description:
							'A resolved link. The shape depends on the `resolve_links` value.',
					},
				},
				rel_uuids: {
					type: 'array',
					description:
						'The UUIDs of all referenced stories. Returned instead of `rels` when the number of relations exceeds the resolve limit.',
					items: { type: 'string', description: 'A referenced story UUID.' },
				},
				link_uuids: {
					type: 'array',
					description:
						'The UUIDs of all linked stories. Returned instead of `links` when the number of links exceeds the resolve limit.',
					items: { type: 'string', description: 'A linked story UUID.' },
				},
				assets: {
					type: 'array',
					description:
						'The assets used in the story. Returned when `resolve_assets` is `1`.',
					items: {
						type: 'object',
						description: 'Metadata of an asset used in the returned stories.',
						properties: {
							alt: {
								type: 'string',
								description: 'The alt text of the asset (default language).',
							},
							asset_folder_id: {
								type: 'number',
								description: 'The ID of the folder that contains the asset.',
							},
							content_length: {
								type: 'number',
								description: 'The size of the asset in bytes.',
							},
							content_type: {
								type: 'string',
								description: 'The MIME type of the asset.',
							},
							copyright: { type: 'string', description: 'The copyright text.' },
							created_at: {
								type: 'string',
								description: 'The creation timestamp (ISO 8601).',
							},
							updated_at: {
								type: 'string',
								description: 'The latest update timestamp (ISO 8601).',
							},
							expire_at: {
								type: 'string',
								description: 'The expiration timestamp (ISO 8601).',
							},
							filename: {
								type: 'string',
								description: 'The full URL of the asset, including the file name.',
							},
							focus: { type: 'string', description: 'The focus point of the image.' },
							is_private: {
								type: 'boolean',
								description: 'Whether the asset is inaccessible to the public.',
							},
							signed_url: {
								type: 'string',
								description: 'The signed URL of the asset.',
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
		appName: 'storyblok',
		appVersion: 1,
		endpointName: 'listComponents',
		label: 'List components',
		description:
			'Retrieves the components and component folders of a space, using the Management API.',
		context:
			'---\nname: listComponents\ndescription: Retrieves the components and component folders of a space, using the Management API.\n---\n\nRetrieves all components of a space, and the component folders (groups) in `component_groups`. The call is not paginated.\n\nAPI reference: [Retrieve multiple components](https://www.storyblok.com/docs/api/management/components/retrieve-multiple-components).\n',
		accounts: { storyblok2: { scope: [] } },
		annotations: {
			readOnlyHint: true,
			destructiveHint: false,
			idempotentHint: true,
			openWorldHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				space_id: { type: 'number', description: 'The numeric ID of the space.' },
				search: {
					type: 'string',
					description: 'Searches components by `name` or `display_name`.',
				},
				is_root: {
					type: 'boolean',
					description:
						'Set to `true` to retrieve the components that can be used as content type blocks, or to `false` to retrieve the nestable blocks.',
				},
				in_group: {
					type: 'string',
					description:
						'The UUID of a component folder. Returns the components in this folder.',
				},
				by_ids: {
					type: 'string',
					description: 'Comma-separated component IDs to retrieve.',
				},
				sort_by: {
					type: 'string',
					description:
						'Sorts components in ascending or descending order by a property, for example `name:asc` or `updated_at:desc`. To retrieve content type blocks first, use `is_nestable:asc,is_root:desc`. To retrieve nestable blocks first, use `is_nestable:desc,is_root:asc`.',
				},
			},
			required: ['space_id'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				components: {
					type: 'array',
					description: 'The components of the space.',
					items: {
						type: 'object',
						description: 'A component.',
						properties: {
							id: { type: 'number', description: 'The numeric ID of the component.' },
							name: {
								type: 'string',
								description: 'The technical name of the component.',
							},
							display_name: {
								type: 'string',
								description: 'The name displayed in the content editor.',
							},
							description: {
								type: 'string',
								description: 'The description of the component.',
							},
							created_at: {
								type: 'string',
								description: 'The creation date and time.',
							},
							updated_at: {
								type: 'string',
								description: 'The latest update date and time.',
							},
							schema: {
								type: 'object',
								description: 'The fields of the component as key-value pairs.',
								properties: {},
								required: [],
								additionalProperties: true,
							},
							image: {
								type: 'string',
								description: 'The URL of the component preview image, if uploaded.',
							},
							preview_field: {
								type: 'string',
								description: 'The component preview field in the UI.',
							},
							is_root: {
								type: 'boolean',
								description:
									'Whether the component can be used as a content type block.',
							},
							preview_tmpl: {
								type: 'string',
								description: 'The component preview template.',
							},
							is_nestable: {
								type: 'boolean',
								description: 'Whether the component is a nestable block.',
							},
							all_presets: {
								type: 'array',
								description: 'The presets of the component.',
								items: {
									type: 'object',
									description: 'A preset of the component.',
									properties: {
										id: {
											type: 'number',
											description: 'The numeric ID of the preset.',
										},
										name: {
											type: 'string',
											description: 'The name of the preset.',
										},
										component_id: {
											type: 'number',
											description:
												'The numeric ID of the component associated with the preset.',
										},
										image: {
											type: 'string',
											description:
												'The link to a preview image of the preset.',
										},
										icon: {
											type: 'string',
											description: 'The icon of the preset.',
										},
										color: {
											type: 'string',
											description: 'The color of the icon.',
										},
										description: {
											type: 'string',
											description: 'The description of the preset.',
										},
									},
									required: [],
								},
							},
							preset_id: {
								type: 'number',
								description: 'The numeric ID of the preset of the component.',
							},
							real_name: {
								type: 'string',
								description:
									'A read-only field used by Storyblok internally. Identical to `display_name` if set, otherwise the `name`.',
							},
							component_group_uuid: {
								type: 'string',
								description: 'The UUID of the component folder.',
							},
							icon: { type: 'string', description: 'The icon of the component.' },
							color: { type: 'string', description: 'The color of the icon.' },
							internal_tags_list: {
								type: 'array',
								description: 'The internal tags assigned to the component.',
								items: {
									type: 'object',
									description: 'An internal tag assigned to the component.',
									properties: {
										id: {
											type: 'number',
											description: 'The numeric ID of the tag.',
										},
										name: {
											type: 'string',
											description: 'The name of the tag.',
										},
									},
									required: [],
								},
							},
							internal_tag_ids: {
								type: 'array',
								description:
									'The IDs of the internal tags assigned to the component.',
								items: {
									type: 'string',
									description: 'The ID of an internal tag.',
								},
							},
							content_type_asset_preview: {
								type: 'string',
								description: 'The asset preview field of a content type block.',
							},
							metadata: {
								type: 'object',
								description: 'The metadata of the component.',
								properties: {},
								required: [],
								additionalProperties: true,
							},
						},
						required: [],
					},
				},
				component_groups: {
					type: 'array',
					description: 'The component folders (groups) of the space.',
					items: {
						type: 'object',
						description: 'A component folder.',
						properties: {
							id: {
								type: 'number',
								description: 'The numeric ID of the component folder.',
							},
							name: {
								type: 'string',
								description: 'The name of the component folder.',
							},
							uuid: {
								type: 'string',
								description: 'The UUID of the component folder.',
							},
							parent_id: {
								type: 'number',
								description:
									'The numeric ID of the parent folder. `null` if the folder has no parent.',
							},
							parent_uuid: {
								type: 'string',
								description:
									'The UUID of the parent folder. `null` if the folder has no parent.',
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
		appName: 'storyblok',
		appVersion: 1,
		endpointName: 'listDeliveryDatasourceEntries',
		label: 'List data source entries',
		description: 'Retrieves a page of data source entries.',
		context:
			'---\nname: listDeliveryDatasourceEntries\ndescription: Retrieves a page of data source entries.\n---\n\nThis endpoint calls the Content Delivery API with the access token from the connection. The token type decides what you can read: a public token reads published content only, a preview token also reads `draft` content.\n\nWithout `datasource`, the API returns entries of all data sources. The endpoint returns one page. Pass `page` and `per_page` to page through the results; `total` holds the total number of entries across all pages from the `total` response header. Requesting a page after the last one returns an empty list.\n\nAPI reference: [List data source entries](https://www.storyblok.com/docs/api/content-delivery/v2/data-source-entries/retrieve-multiple-data-source-entries).\n',
		accounts: { storyblok: { scope: [] } },
		annotations: {
			readOnlyHint: true,
			destructiveHint: false,
			idempotentHint: true,
			openWorldHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				datasource: {
					type: 'string',
					description:
						'The slug of the data source. Use the listDeliveryDatasources endpoint to find it.',
				},
				dimension: {
					type: 'string',
					description:
						'A data source dimension. Returns the value of this dimension in `dimension_value`.',
				},
				cv: {
					type: 'number',
					description:
						'The cached version Unix timestamp. See [Caching](https://www.storyblok.com/docs/concepts/caching).',
				},
				page: {
					type: 'number',
					description: 'The page number of a paginated response. Default is `1`.',
					minimum: 1,
				},
				per_page: {
					type: 'number',
					description:
						'The number of items per page. Default is `25`, maximum is `1000`.',
					minimum: 1,
					maximum: 1000,
				},
			},
			required: [],
		},
		outputSchema: {
			type: 'object',
			properties: {
				datasource_entries: {
					type: 'array',
					description: 'The data source entries on this page.',
					items: {
						type: 'object',
						description: 'A data source entry.',
						properties: {
							id: { type: 'number', description: 'The entry ID.' },
							name: { type: 'string', description: 'The entry name.' },
							value: {
								type: 'string',
								description: 'The entry value in the default dimension.',
							},
							dimension_value: {
								type: 'string',
								description: 'The entry value in the requested dimension.',
							},
						},
						required: [],
					},
				},
				cv: {
					type: 'number',
					description:
						'The cached version Unix timestamp. Pass it as `cv` in later requests to read the same cached version.',
				},
				total: {
					type: 'string',
					description:
						'The total number of data source entries across all pages, taken from the `total` response header. Use it with `page` and `per_page` to request the next page.',
				},
			},
			required: [],
		},
	},
	{
		appName: 'storyblok',
		appVersion: 1,
		endpointName: 'listDeliveryDatasources',
		label: 'List data sources',
		description: 'Retrieves a page of data sources.',
		context:
			'---\nname: listDeliveryDatasources\ndescription: Retrieves a page of data sources.\n---\n\nThis endpoint calls the Content Delivery API with the access token from the connection. The token type decides what you can read: a public token reads published content only, a preview token also reads `draft` content.\n\nThe endpoint returns one page. Pass `page` and `per_page` to page through the results; when a page returns fewer data sources than `per_page`, it is the last page. Requesting a page after the last one returns an empty list.\n\nAPI reference: [List data sources](https://www.storyblok.com/docs/api/content-delivery/v2/data-sources/retrieve-multiple-data-sources).\n',
		accounts: { storyblok: { scope: [] } },
		annotations: {
			readOnlyHint: true,
			destructiveHint: false,
			idempotentHint: true,
			openWorldHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				version: {
					type: 'string',
					description:
						'The content version to retrieve. Retrieving `draft` requires a preview access token in the connection.',
					default: '',
					enum: ['', 'published', 'draft'],
				},
				search: { type: 'string', description: 'A search string.' },
				by_ids: { type: 'string', description: 'Comma-separated data source IDs.' },
				cv: {
					type: 'number',
					description:
						'The cached version Unix timestamp. See [Caching](https://www.storyblok.com/docs/concepts/caching).',
				},
				page: {
					type: 'number',
					description: 'The page number of a paginated response. Default is `1`.',
					minimum: 1,
				},
				per_page: {
					type: 'number',
					description:
						'The number of items per page. Default is `25`, maximum is `1000`.',
					minimum: 1,
					maximum: 1000,
				},
			},
			required: [],
		},
		outputSchema: {
			type: 'object',
			properties: {
				datasources: {
					type: 'array',
					description: 'The data sources on this page.',
					items: {
						type: 'object',
						description: 'A data source.',
						properties: {
							id: { type: 'number', description: 'The data source ID.' },
							name: { type: 'string', description: 'The data source name.' },
							slug: {
								type: 'string',
								description:
									'The data source slug. Use it as `datasource` in the listDeliveryDatasourceEntries endpoint.',
							},
							dimensions: {
								type: 'array',
								description: 'The dimensions defined for the data source.',
								items: {
									type: 'object',
									description: 'A dimension of the data source.',
									properties: {
										id: { type: 'number', description: 'The dimension ID.' },
										name: {
											type: 'string',
											description: 'The dimension name.',
										},
										entry_value: {
											type: 'string',
											description: 'The dimension value.',
										},
										datasource_id: {
											type: 'number',
											description:
												'The ID of the data source that contains the dimension.',
										},
										created_at: {
											type: 'string',
											description: 'The creation timestamp (ISO 8601).',
										},
										updated_at: {
											type: 'string',
											description: 'The latest update timestamp (ISO 8601).',
										},
									},
									required: [],
								},
							},
							created_at: {
								type: 'string',
								description: 'The creation timestamp (ISO 8601).',
							},
							updated_at: {
								type: 'string',
								description: 'The latest update timestamp (ISO 8601).',
							},
						},
						required: [],
					},
				},
				cv: {
					type: 'number',
					description:
						'The cached version Unix timestamp. Pass it as `cv` in later requests to read the same cached version.',
				},
			},
			required: [],
		},
	},
	{
		appName: 'storyblok',
		appVersion: 1,
		endpointName: 'listDeliveryLinks',
		label: 'List links',
		description: 'Retrieves the links (story and folder tree entries).',
		context:
			'---\nname: listDeliveryLinks\ndescription: Retrieves the links (story and folder tree entries).\n---\n\nThis endpoint calls the Content Delivery API with the access token from the connection. The token type decides what you can read: a public token reads published content only, a preview token also reads `draft` content.\n\nThe `links` output is an object keyed by UUID, not an array. Without `paginated=1` the API returns all links at once. The endpoint returns one page. Pass `page` and `per_page` to page through the results; with `paginated=1`, `total` holds the total number of links across all pages from the `total` response header. Requesting a page after the last one returns an empty list.\n\nAPI reference: [List links](https://www.storyblok.com/docs/api/content-delivery/v2/links/retrieve-multiple-links).\n',
		accounts: { storyblok: { scope: [] } },
		annotations: {
			readOnlyHint: true,
			destructiveHint: false,
			idempotentHint: true,
			openWorldHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				version: {
					type: 'string',
					description:
						'The content version to retrieve. Retrieving `draft` requires a preview access token in the connection.',
					default: '',
					enum: ['', 'published', 'draft'],
				},
				starts_with: {
					type: 'string',
					description: 'Returns links whose `full_slug` starts with this value.',
				},
				by_uuid: {
					type: 'string',
					description: 'Returns the link with this story or folder UUID.',
				},
				with_parent: {
					type: 'number',
					description:
						'Returns the links of the folder with this ID. `0` returns items outside any folder.',
				},
				include_dates: {
					type: 'string',
					description:
						'Set to `1` to include `created_at`, `updated_at`, and `published_at`.',
					default: '',
					enum: ['', '1', '0'],
				},
				cv: {
					type: 'number',
					description:
						'The cached version Unix timestamp. See [Caching](https://www.storyblok.com/docs/concepts/caching).',
				},
				paginated: {
					type: 'string',
					description:
						'Set to `1` to return a paginated response. Without it, all links are returned.',
					default: '',
					enum: ['', '1', '0'],
				},
				page: {
					type: 'number',
					description: 'The page number of a paginated response. Default is `1`.',
					minimum: 1,
				},
				per_page: {
					type: 'number',
					description:
						'The number of items per page. Default is `25`, maximum is `1000`.',
					minimum: 1,
					maximum: 1000,
				},
			},
			required: [],
		},
		outputSchema: {
			type: 'object',
			properties: {
				links: {
					type: 'object',
					description:
						'The link objects. Each key is a story or folder UUID and each value is a link object with `id`, `uuid`, `slug`, `path`, `real_path`, `name`, `published`, `parent_id`, `is_folder`, `is_startpage`, `position`, the date fields (with `include_dates=1`), and `alternates`.',
					properties: {},
					required: [],
					additionalProperties: true,
				},
				total: {
					type: 'string',
					description:
						'The total number of links across all pages, taken from the `total` response header. Present only in a paginated response (`paginated=1`). Use it with `page` and `per_page` to request the next page.',
				},
			},
			required: [],
		},
	},
	{
		appName: 'storyblok',
		appVersion: 1,
		endpointName: 'listDeliveryStories',
		label: 'List stories (Content Delivery API)',
		description: 'Retrieves a page of stories, using the Content Delivery API.',
		context:
			'---\nname: listDeliveryStories\ndescription: Retrieves a page of stories, using the Content Delivery API.\n---\n\nThis endpoint calls the Content Delivery API with the access token from the connection. The token type decides what you can read: a public token reads published content only, a preview token also reads `draft` content.\n\nThe endpoint returns one page. Pass `page` and `per_page` to page through the results; `total` holds the total number of stories across all pages from the `total` response header. Requesting a page after the last one returns an empty list. The maximum `per_page` is `100`.\n\nFilter parameters are combined with AND.\n\n`filter_query` filters by the content fields of a content type, not by default story properties. Each filter needs the technical `field` name from the content type, an `operation`, and a `value`. The operations are `is`, `in`, `not_in`, `like`, `not_like`, `any_in_array`, `all_in_array`, `gt_date`, `lt_date`, `gt_int`, `lt_int`, `gt_float`, and `lt_float`; see [Filter Queries](https://www.storyblok.com/docs/api/content-delivery/v2/filter-queries) for what each one matches. Several filters are combined with AND; OR grouping (`__or`) is not supported here.\n\nThe `by_taxonomy_term_ids` and `by_taxonomy_term_names` filters accept a comma-separated string; the repeated-array form for several term groups is not supported.\n\nUnavoidable transformation: `filter_query` is an array of filters that is flattened into `filter_query[field][operation]=value` query keys by the buildQuery function. Other parameters are passed through unchanged.\n\nAPI reference: [List stories](https://www.storyblok.com/docs/api/content-delivery/v2/stories/retrieve-multiple-stories).\n',
		accounts: { storyblok: { scope: [] } },
		annotations: {
			readOnlyHint: true,
			destructiveHint: false,
			idempotentHint: true,
			openWorldHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				version: {
					type: 'string',
					description:
						'The content version to retrieve. Retrieving `draft` requires a preview access token in the connection.',
					default: '',
					enum: ['', 'published', 'draft'],
				},
				starts_with: {
					type: 'string',
					description:
						'Returns stories whose `full_slug` starts with this value. For example, `blog/`.',
				},
				search_term: {
					type: 'string',
					description:
						'Returns stories that contain this string anywhere in the name, slug, full slug, or content.',
				},
				by_slugs: {
					type: 'string',
					description:
						'Comma-separated full slugs to retrieve. Supports `*` as a wildcard. For example, `posts/*`.',
				},
				excluding_slugs: {
					type: 'string',
					description:
						'Comma-separated full slugs to exclude. Supports `*` as a wildcard.',
				},
				by_ids: { type: 'string', description: 'Comma-separated story IDs to retrieve.' },
				excluding_ids: {
					type: 'string',
					description: 'Comma-separated story IDs to exclude.',
				},
				by_uuids: {
					type: 'string',
					description: 'Comma-separated story UUIDs to retrieve.',
				},
				by_uuids_ordered: {
					type: 'string',
					description:
						'Comma-separated story UUIDs to retrieve. The response keeps the order of the UUIDs.',
				},
				with_tag: {
					type: 'string',
					description:
						'Comma-separated tag slugs. Returns stories that have any of the tags.',
				},
				content_type: {
					type: 'string',
					description:
						'The technical name of a content type. Returns stories of this content type only. For example, `page`.',
				},
				filter_query: {
					type: 'array',
					description:
						'Returns stories whose content fields match these filters. All filters are combined with AND. See [Filter Queries](https://www.storyblok.com/docs/api/content-delivery/v2/filter-queries).',
					items: {
						type: 'object',
						description: 'A filter on one content field.',
						properties: {
							field: {
								type: 'string',
								description:
									'The technical name of a content field defined in your content type, for example `category`. Default story properties are not supported.',
							},
							operation: {
								type: 'string',
								description: 'The comparison applied to the field value.',
								enum: [
									'is',
									'in',
									'not_in',
									'like',
									'not_like',
									'any_in_array',
									'all_in_array',
									'gt_date',
									'lt_date',
									'gt_int',
									'lt_int',
									'gt_float',
									'lt_float',
								],
							},
							value: {
								type: 'string',
								description:
									'The value to compare against. Separate several values with a comma, for example `news,sport`. With `like` and `not_like`, use `*` as a wildcard, for example `*Mars*`. With `is`, use `empty`, `not_empty`, `empty_array`, `not_empty_array`, `true`, `false`, `null`, or `not_null`. With `gt_date` and `lt_date`, use the format `YYYY-MM-DD HH:MM`.',
							},
						},
						required: ['field', 'operation', 'value'],
					},
				},
				level: {
					type: 'number',
					description:
						'The folder level. `1` returns stories from the root folder, `2` from top-level folders, and so on.',
				},
				is_startpage: {
					type: 'string',
					description: '`1` returns only folder root stories, `0` excludes them.',
					default: '',
					enum: ['', '1', '0'],
				},
				in_workflow_stages: {
					type: 'string',
					description: 'Comma-separated workflow stage IDs.',
				},
				published_at_gt: {
					type: 'string',
					description: 'Returns stories published after this date and time.',
				},
				published_at_gte: {
					type: 'string',
					description: 'Returns stories published on or after this date and time.',
				},
				published_at_lt: {
					type: 'string',
					description: 'Returns stories published before this date and time.',
				},
				published_at_lte: {
					type: 'string',
					description: 'Returns stories published on or before this date and time.',
				},
				first_published_at_gt: {
					type: 'string',
					description: 'Returns stories first published after this date and time.',
				},
				first_published_at_gte: {
					type: 'string',
					description: 'Returns stories first published on or after this date and time.',
				},
				first_published_at_lt: {
					type: 'string',
					description: 'Returns stories first published before this date and time.',
				},
				first_published_at_lte: {
					type: 'string',
					description: 'Returns stories first published on or before this date and time.',
				},
				updated_at_gt: {
					type: 'string',
					description: 'Returns stories updated after this date and time.',
				},
				updated_at_gte: {
					type: 'string',
					description: 'Returns stories updated on or after this date and time.',
				},
				updated_at_lt: {
					type: 'string',
					description: 'Returns stories updated before this date and time.',
				},
				updated_at_lte: {
					type: 'string',
					description: 'Returns stories updated on or before this date and time.',
				},
				by_taxonomy_term_ids: {
					type: 'string',
					description:
						'Comma-separated taxonomy term IDs. A story matches if it has any of the terms.',
				},
				by_taxonomy_term_names: {
					type: 'string',
					description:
						'Comma-separated taxonomy term technical names. Use `taxonomy/term` to match a term in one taxonomy only.',
				},
				with_taxonomy_subterms: {
					type: 'string',
					description:
						'Set to `1` to also match stories with a sub-term of a requested term.',
					default: '',
					enum: ['', '1'],
				},
				only_variants: {
					type: 'string',
					description: 'Set to `true` to return only experiment variant stories.',
					default: '',
					enum: ['', 'true'],
				},
				resolve_relations: {
					type: 'string',
					description:
						'Comma-separated relation fields to resolve, as `component.field`. For example, `page.author,page.categories`. Resolved stories are returned in `rels`. A single request resolves up to 50 stories.',
				},
				resolve_links: {
					type: 'string',
					description:
						'Resolves link fields. Resolved links are returned in `links`. `link` returns link objects, `url` returns the minimum data with the URL, `story` returns complete story objects.',
					default: '',
					enum: ['', 'story', 'url', 'link'],
				},
				resolve_links_level: {
					type: 'string',
					description: 'The number of link levels to resolve.',
					default: '',
					enum: ['', '1', '2'],
				},
				resolve_links_in_relations: {
					type: 'string',
					description:
						'Set to `1` to resolve the links inside related stories. Requires `resolve_relations` and `resolve_links`.',
					default: '',
					enum: ['', '1'],
				},
				resolve_level: {
					type: 'string',
					description:
						'Set to `2` to force resolving second-level relations when the first level reaches 100 relations.',
					default: '',
					enum: ['', '2'],
				},
				resolve_assets: {
					type: 'string',
					description:
						'Set to `1` to return the metadata of the assets used in the stories in `assets`.',
					default: '',
					enum: ['', '1'],
				},
				from_release: {
					type: 'string',
					description: 'The release ID to read the story version from.',
				},
				language: {
					type: 'string',
					description:
						'The language code of the translated version to retrieve. Supports the languages defined in **Settings** → **Internationalization**.',
				},
				fallback_lang: {
					type: 'string',
					description:
						'A custom fallback language for untranslated fields, with underscores. For example, `es_co`.',
				},
				excluding_fields: {
					type: 'string',
					description:
						'Comma-separated content type fields to exclude. For example, `body,meta_description`. Ignored when `including_fields` is set.',
				},
				including_fields: {
					type: 'string',
					description:
						'Comma-separated content type fields to return. For example, `title,image`. `_uid`, `component`, and `_editable` are always returned. Takes precedence over `excluding_fields`.',
				},
				excluding_story_fields: {
					type: 'string',
					description:
						'Comma-separated top-level story fields to exclude. For example, `alternates,translated_slugs`.',
				},
				with_taxonomy_terms: {
					type: 'string',
					description:
						'Set to `1` to return the assigned taxonomy terms in `taxonomy_terms`.',
					default: '',
					enum: ['', '1'],
				},
				cv: {
					type: 'number',
					description:
						'The cached version Unix timestamp. See [Caching](https://www.storyblok.com/docs/concepts/caching).',
				},
				sort_by: {
					type: 'string',
					description:
						'The sort order as `property:direction`. For example, `created_at:desc` or `content.price:asc:float`. Chain sorts with commas.',
				},
				page: {
					type: 'number',
					description: 'The page number of a paginated response. Default is `1`.',
					minimum: 1,
				},
				per_page: {
					type: 'number',
					description: 'The number of items per page. Default is `25`, maximum is `100`.',
					minimum: 1,
					maximum: 100,
				},
			},
			required: [],
		},
		outputSchema: {
			type: 'object',
			properties: {
				stories: {
					type: 'array',
					description: 'The stories on this page.',
					items: {
						type: 'object',
						description: 'A story.',
						properties: {
							name: { type: 'string', description: 'The story name.' },
							created_at: {
								type: 'string',
								description: 'The creation timestamp (ISO 8601).',
							},
							updated_at: {
								type: 'string',
								description: 'The latest update timestamp (ISO 8601).',
							},
							published_at: {
								type: 'string',
								description: 'The latest publication timestamp (ISO 8601).',
							},
							alternates: {
								type: 'array',
								description:
									'The stories defined as alternates of the current story.',
								items: {
									type: 'object',
									description:
										'Basic data of a story defined as an alternate of the current story.',
									properties: {
										id: { type: 'number', description: 'The story ID.' },
										name: { type: 'string', description: 'The story name.' },
										slug: { type: 'string', description: 'The story slug.' },
										published: {
											type: 'boolean',
											description:
												'Whether the story is currently published.',
										},
										full_slug: {
											type: 'string',
											description:
												'The full slug of the story, including parent folder and language paths.',
										},
										is_folder: {
											type: 'boolean',
											description: 'Whether the item is a folder.',
										},
										parent_id: {
											type: 'number',
											description: 'The parent folder ID.',
										},
									},
									required: [],
								},
							},
							id: { type: 'number', description: 'The story ID.' },
							uuid: { type: 'string', description: 'The story UUID.' },
							content: {
								description:
									"The field data of the story. The structure follows the story's content type and always includes `_uid` and `component` (the technical name of the content type).",
							},
							slug: { type: 'string', description: 'The story slug.' },
							full_slug: {
								type: 'string',
								description:
									'The full slug of the story, including parent folder and language paths.',
							},
							default_full_slug: {
								type: 'string',
								description:
									'The full slug in the default language. Requires the Translatable Slugs app.',
							},
							sort_by_date: {
								type: 'string',
								description: "The date defined in the story's entry configuration.",
							},
							position: {
								type: 'number',
								description: 'The position of the story in its folder.',
							},
							tag_list: {
								type: 'array',
								description: 'The tags assigned to the story.',
								items: { type: 'string', description: 'A tag name.' },
							},
							is_startpage: {
								type: 'boolean',
								description: 'Whether the story is the root story of its folder.',
							},
							parent_id: { type: 'number', description: 'The parent folder ID.' },
							meta_data: {
								description:
									'Non-editable data that is maintained exclusively through the Management API.',
							},
							group_id: {
								type: 'string',
								description:
									'The group UUID shared between stories defined as alternates.',
							},
							first_published_at: {
								type: 'string',
								description: 'The first publication timestamp (ISO 8601).',
							},
							release_id: {
								type: 'number',
								description:
									'The current release ID, when the story was requested from a release.',
							},
							lang: {
								type: 'string',
								description: 'The language code of the story.',
							},
							path: {
								type: 'string',
								description:
									"The real path defined in the story's entry configuration.",
							},
							translated_slugs: {
								type: 'array',
								description:
									'The translated slugs of the story. Requires the Translatable Slugs app.',
								items: {
									type: 'object',
									description: 'A translated slug.',
									properties: {
										path: {
											type: 'string',
											description: 'The translated slug.',
										},
										name: {
											type: 'string',
											description: 'The translated name.',
										},
										lang: { type: 'string', description: 'The language code.' },
										published: {
											type: 'boolean',
											description:
												'Whether this language version is currently published.',
										},
									},
									required: [],
								},
							},
							taxonomy_terms: {
								type: 'array',
								description:
									'The taxonomy terms assigned to the story. Returned when `with_taxonomy_terms` is `1`.',
								items: {
									type: 'object',
									description: 'A taxonomy term assigned to the story.',
									properties: {
										id: {
											type: 'string',
											description: 'The taxonomy term ID.',
										},
										display_name: {
											type: 'string',
											description: 'The display name of the term.',
										},
										name: {
											type: 'string',
											description: 'The technical name of the term.',
										},
										taxonomy_id: {
											type: 'string',
											description:
												'The ID of the taxonomy that contains the term.',
										},
									},
									required: [],
								},
							},
						},
						required: [],
					},
				},
				cv: {
					type: 'number',
					description:
						'The cached version Unix timestamp. Pass it as `cv` in later requests to read the same cached version.',
				},
				rels: {
					type: 'array',
					description: 'The stories resolved through `resolve_relations`.',
					items: {
						type: 'object',
						description: 'A resolved story.',
						properties: {
							name: { type: 'string', description: 'The story name.' },
							created_at: {
								type: 'string',
								description: 'The creation timestamp (ISO 8601).',
							},
							updated_at: {
								type: 'string',
								description: 'The latest update timestamp (ISO 8601).',
							},
							published_at: {
								type: 'string',
								description: 'The latest publication timestamp (ISO 8601).',
							},
							alternates: {
								type: 'array',
								description:
									'The stories defined as alternates of the current story.',
								items: {
									type: 'object',
									description:
										'Basic data of a story defined as an alternate of the current story.',
									properties: {
										id: { type: 'number', description: 'The story ID.' },
										name: { type: 'string', description: 'The story name.' },
										slug: { type: 'string', description: 'The story slug.' },
										published: {
											type: 'boolean',
											description:
												'Whether the story is currently published.',
										},
										full_slug: {
											type: 'string',
											description:
												'The full slug of the story, including parent folder and language paths.',
										},
										is_folder: {
											type: 'boolean',
											description: 'Whether the item is a folder.',
										},
										parent_id: {
											type: 'number',
											description: 'The parent folder ID.',
										},
									},
									required: [],
								},
							},
							id: { type: 'number', description: 'The story ID.' },
							uuid: { type: 'string', description: 'The story UUID.' },
							content: {
								description:
									"The field data of the story. The structure follows the story's content type and always includes `_uid` and `component` (the technical name of the content type).",
							},
							slug: { type: 'string', description: 'The story slug.' },
							full_slug: {
								type: 'string',
								description:
									'The full slug of the story, including parent folder and language paths.',
							},
							default_full_slug: {
								type: 'string',
								description:
									'The full slug in the default language. Requires the Translatable Slugs app.',
							},
							sort_by_date: {
								type: 'string',
								description: "The date defined in the story's entry configuration.",
							},
							position: {
								type: 'number',
								description: 'The position of the story in its folder.',
							},
							tag_list: {
								type: 'array',
								description: 'The tags assigned to the story.',
								items: { type: 'string', description: 'A tag name.' },
							},
							is_startpage: {
								type: 'boolean',
								description: 'Whether the story is the root story of its folder.',
							},
							parent_id: { type: 'number', description: 'The parent folder ID.' },
							meta_data: {
								description:
									'Non-editable data that is maintained exclusively through the Management API.',
							},
							group_id: {
								type: 'string',
								description:
									'The group UUID shared between stories defined as alternates.',
							},
							first_published_at: {
								type: 'string',
								description: 'The first publication timestamp (ISO 8601).',
							},
							release_id: {
								type: 'number',
								description:
									'The current release ID, when the story was requested from a release.',
							},
							lang: {
								type: 'string',
								description: 'The language code of the story.',
							},
							path: {
								type: 'string',
								description:
									"The real path defined in the story's entry configuration.",
							},
							translated_slugs: {
								type: 'array',
								description:
									'The translated slugs of the story. Requires the Translatable Slugs app.',
								items: {
									type: 'object',
									description: 'A translated slug.',
									properties: {
										path: {
											type: 'string',
											description: 'The translated slug.',
										},
										name: {
											type: 'string',
											description: 'The translated name.',
										},
										lang: { type: 'string', description: 'The language code.' },
										published: {
											type: 'boolean',
											description:
												'Whether this language version is currently published.',
										},
									},
									required: [],
								},
							},
							taxonomy_terms: {
								type: 'array',
								description:
									'The taxonomy terms assigned to the story. Returned when `with_taxonomy_terms` is `1`.',
								items: {
									type: 'object',
									description: 'A taxonomy term assigned to the story.',
									properties: {
										id: {
											type: 'string',
											description: 'The taxonomy term ID.',
										},
										display_name: {
											type: 'string',
											description: 'The display name of the term.',
										},
										name: {
											type: 'string',
											description: 'The technical name of the term.',
										},
										taxonomy_id: {
											type: 'string',
											description:
												'The ID of the taxonomy that contains the term.',
										},
									},
									required: [],
								},
							},
						},
						required: [],
					},
				},
				links: {
					type: 'array',
					description:
						'The links resolved through `resolve_links`. With `link`, each item is a link object (ID, UUID, slug, full slug, path, real path, name, published, parent ID, folder flags, position, dates, alternates). With `url`, each item has the ID, UUID, name, slug, full slug, and URL. With `story`, each item is a complete story object.',
					items: {
						description:
							'A resolved link. The shape depends on the `resolve_links` value.',
					},
				},
				rel_uuids: {
					type: 'array',
					description:
						'The UUIDs of all referenced stories. Returned instead of `rels` when the number of relations exceeds the resolve limit.',
					items: { type: 'string', description: 'A referenced story UUID.' },
				},
				link_uuids: {
					type: 'array',
					description:
						'The UUIDs of all linked stories. Returned instead of `links` when the number of links exceeds the resolve limit.',
					items: { type: 'string', description: 'A linked story UUID.' },
				},
				assets: {
					type: 'array',
					description:
						'The assets used in the stories. Returned when `resolve_assets` is `1`.',
					items: {
						type: 'object',
						description: 'Metadata of an asset used in the returned stories.',
						properties: {
							alt: {
								type: 'string',
								description: 'The alt text of the asset (default language).',
							},
							asset_folder_id: {
								type: 'number',
								description: 'The ID of the folder that contains the asset.',
							},
							content_length: {
								type: 'number',
								description: 'The size of the asset in bytes.',
							},
							content_type: {
								type: 'string',
								description: 'The MIME type of the asset.',
							},
							copyright: { type: 'string', description: 'The copyright text.' },
							created_at: {
								type: 'string',
								description: 'The creation timestamp (ISO 8601).',
							},
							updated_at: {
								type: 'string',
								description: 'The latest update timestamp (ISO 8601).',
							},
							expire_at: {
								type: 'string',
								description: 'The expiration timestamp (ISO 8601).',
							},
							filename: {
								type: 'string',
								description: 'The full URL of the asset, including the file name.',
							},
							focus: { type: 'string', description: 'The focus point of the image.' },
							is_private: {
								type: 'boolean',
								description: 'Whether the asset is inaccessible to the public.',
							},
							signed_url: {
								type: 'string',
								description: 'The signed URL of the asset.',
							},
						},
						required: [],
					},
				},
				total: {
					type: 'string',
					description:
						'The total number of stories across all pages, taken from the `total` response header. Use it with `page` and `per_page` to request the next page.',
				},
			},
			required: [],
		},
	},
	{
		appName: 'storyblok',
		appVersion: 1,
		endpointName: 'listDeliveryTags',
		label: 'List tags',
		description: 'Retrieves the tags used in the stories of the space.',
		context:
			'---\nname: listDeliveryTags\ndescription: Retrieves the tags used in the stories of the space.\n---\n\nThis endpoint calls the Content Delivery API with the access token from the connection. The token type decides what you can read: a public token reads published content only, a preview token also reads `draft` content.\n\nThe response includes only tags that are assigned to at least one story.\n\n`filter_query` filters by the content fields of the stories, not by tag properties. Each filter needs the technical `field` name from the content type, an `operation`, and a `value`. The tags endpoint supports the operations `in`, `not_in`, `like`, and `not_like`; see [Filter Queries](https://www.storyblok.com/docs/api/content-delivery/v2/filter-queries) for what each one matches. Use the listDeliveryStories endpoint to look up field names in the `content` of a story. Several filters are combined with AND; OR grouping is not supported here.\n\nUnavoidable transformation: `filter_query` is an array of filters that is flattened into `filter_query[field][operation]=value` query keys by the buildQuery function. Other parameters are passed through unchanged.\n\nAPI reference: [List tags](https://www.storyblok.com/docs/api/content-delivery/v2/tags/retrieve-multiple-tags).\n',
		accounts: { storyblok: { scope: [] } },
		annotations: {
			readOnlyHint: true,
			destructiveHint: false,
			idempotentHint: true,
			openWorldHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				version: {
					type: 'string',
					description:
						'The content version to retrieve. Retrieving `draft` requires a preview access token in the connection.',
					default: '',
					enum: ['', 'published', 'draft'],
				},
				starts_with: {
					type: 'string',
					description:
						'Returns the tags of stories whose `full_slug` starts with this value.',
				},
				filter_query: {
					type: 'array',
					description:
						'Returns the tags of stories whose content fields match these filters. All filters are combined with AND. See [Filter Queries](https://www.storyblok.com/docs/api/content-delivery/v2/filter-queries).',
					items: {
						type: 'object',
						description: 'A filter on one content field of the stories.',
						properties: {
							field: {
								type: 'string',
								description:
									'The technical name of a content field defined in your content type, for example `category`. Default story properties are not supported.',
							},
							operation: {
								type: 'string',
								description: 'The comparison applied to the field value.',
								enum: ['in', 'not_in', 'like', 'not_like'],
							},
							value: { type: 'string', description: 'The value to compare against.' },
						},
						required: ['field', 'operation', 'value'],
					},
				},
			},
			required: [],
		},
		outputSchema: {
			type: 'object',
			properties: {
				tags: {
					type: 'array',
					description: 'The tags.',
					items: {
						type: 'object',
						description: 'A tag.',
						properties: {
							name: { type: 'string', description: 'The tag name.' },
							taggings_count: {
								type: 'number',
								description: 'The number of stories that include this tag.',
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
		appName: 'storyblok',
		appVersion: 1,
		endpointName: 'listSpaces',
		label: 'List spaces',
		description:
			'Retrieves the spaces the personal access token has access to, using the Management API.',
		context:
			'---\nname: listSpaces\ndescription: Retrieves the spaces the personal access token has access to, using the Management API.\n---\n\nLists the spaces that the personal access token of the connection has access to. Use it to find the numeric `space_id` that the other Management API endpoints need.\n\nEach space is a simplified object with fewer properties than the one returned by the getASpace endpoint. The call takes no parameters and is not paginated.\n\nAPI reference: [Retrieve multiple spaces](https://www.storyblok.com/docs/api/management/spaces/retrieve-multiple-spaces).\n',
		accounts: { storyblok2: { scope: [] } },
		annotations: {
			readOnlyHint: true,
			destructiveHint: false,
			idempotentHint: true,
			openWorldHint: false,
		},
		inputSchema: { type: 'object', properties: {}, required: [] },
		outputSchema: {
			type: 'object',
			properties: {
				spaces: {
					type: 'array',
					description:
						'The spaces the personal access token has access to. Each space is a simplified object with fewer properties than the response of the get a space endpoint.',
					items: {
						type: 'object',
						description: 'A space.',
						properties: {
							name: { type: 'string', description: 'The name of the space.' },
							id: { type: 'number', description: 'The numeric ID of the space.' },
							euid: { type: 'string', description: 'The EUID of the space.' },
							domain: {
								type: 'string',
								description: 'The domain of the default preview URL.',
							},
							region: {
								type: 'string',
								description: 'The region of the space, for example `eu-central-1`.',
							},
							owner_id: {
								type: 'number',
								description: 'The numeric ID of the space owner.',
							},
							updated_at: {
								type: 'string',
								description: 'The latest update date and time.',
							},
							plan: { type: 'string', description: 'The name of the space plan.' },
							plan_level: {
								type: 'number',
								description: 'The level of the space plan.',
							},
							pending_traffic_boosts: {
								description: 'The pending traffic boosts of the space.',
							},
							pending_limit_boosts: {
								description: 'The pending limit boosts of the space.',
							},
							trial: {
								type: 'boolean',
								description: 'Whether the space is in trial mode.',
							},
							requires_2fa: {
								type: 'boolean',
								description: 'Whether two-factor authentication is required.',
							},
							created_at: {
								type: 'string',
								description: 'The creation date and time.',
							},
							org_id: {
								type: 'number',
								description:
									'The ID of the organization, if the space belongs to one.',
							},
							partner_id: {
								description: 'The ID of the partner, if the space belongs to one.',
							},
							origin_id: {
								description:
									'The ID of the space this space was duplicated from, if any.',
							},
							duplication_status: {
								type: 'string',
								description:
									'The status of the space duplication, for example `done`.',
							},
							color: { type: 'string', description: 'The color of the space.' },
							subscription_status: {
								type: 'string',
								description: 'The status of the space subscription.',
							},
							stripe_trial_status: {
								type: 'string',
								description:
									'The status of the Stripe trial, for example `pending_subscription`.',
							},
							stripe_trial_end: {
								type: 'string',
								description: 'The date and time the Stripe trial ends.',
							},
							space_type: { type: 'string', description: 'The type of the space.' },
							canceled_at: {
								type: 'string',
								description: 'The date and time the space was canceled.',
							},
							org_requires_2fa: {
								type: 'boolean',
								description:
									'Whether the organization of the space requires two-factor authentication.',
							},
							unpaid_at: {
								type: 'string',
								description: 'The date and time the space became unpaid.',
							},
							blocked_at: {
								type: 'string',
								description: 'The date and time the space was blocked.',
							},
							suspension_causes: {
								type: 'array',
								description: 'The causes of the space suspension.',
								items: { description: 'A cause of the space suspension.' },
							},
							development_mode: {
								type: 'boolean',
								description: 'Whether the space is in development mode.',
							},
							feature_limit_exceeded_flags: {
								type: 'object',
								description:
									'Flags that show which feature limits of the plan the space exceeded. A flag is `null` when the limit is not exceeded.',
								properties: {
									roles: { description: 'The flag for the roles limit.' },
									assets: { description: 'The flag for the assets limit.' },
									folders: { description: 'The flag for the folders limit.' },
									datasources: {
										description: 'The flag for the data sources limit.',
									},
									stories: { description: 'The flag for the stories limit.' },
									preview_urls: {
										description: 'The flag for the preview URLs limit.',
									},
									api_requests: {
										description: 'The flag for the API requests limit.',
									},
									locales: { description: 'The flag for the locales limit.' },
									taxonomies: {
										description: 'The flag for the taxonomies limit.',
									},
									taxonomy_terms: {
										description: 'The flag for the taxonomy terms limit.',
									},
								},
								required: [],
							},
							org_status: {
								type: 'string',
								description: 'The status of the organization of the space.',
							},
							joyride_trial: {
								type: 'boolean',
								description: 'Whether the space is in a Joyride trial.',
							},
							joyride_trial_expires_at: {
								type: 'string',
								description: 'The date and time the Joyride trial expires.',
							},
							joyride_trial_started_at: {
								type: 'string',
								description: 'The date and time the Joyride trial started.',
							},
							joyride_traffic_limit_exceeded: {
								type: 'boolean',
								description:
									'Whether the traffic limit of the Joyride trial is exceeded.',
							},
							space_roles: {
								type: 'array',
								description: 'The roles available in the space.',
								items: {
									type: 'object',
									description: 'A role available in the space.',
									properties: {},
									required: [],
									additionalProperties: true,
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
	{
		appName: 'storyblok',
		appVersion: 1,
		endpointName: 'listStories',
		label: 'List stories (Management API)',
		description: 'Retrieves a page of stories without their content, using the Management API.',
		context:
			'---\nname: listStories\ndescription: Retrieves a page of stories without their content, using the Management API.\n---\n\nRetrieves a page of stories from a space. The stories do not include the `content` field. Call getAStory to read the content of one story, or set `with_summary` to `true` to get a `content_summary` object instead.\n\nPaging: pass `page` and `per_page` (default `25`, maximum `1000`). The response returns the total number of stories across all pages in `total`. Requesting a page after the last one returns an empty list.\n\nFilter parameters are combined with AND. `filter_query` filters by the content fields of a content type, not by default story properties. Each filter needs the technical `field` name from the content type, an `operation`, and a `value`. The Management API does not support `any_in_array` (use `in_array`) and does not support OR grouping.\n\nThe `by_taxonomy_term_ids` and `by_taxonomy_term_names` filters accept a comma-separated string; the repeated-array form for several term groups is not supported.\n\nThe API reference lists a subset of the supported query parameters, and so does this endpoint.\n\nUnavoidable transformation: `filter_query` is an array of filters that is flattened into `filter_query[field][operation]=value` query keys by the buildQuery function.\n\nThe response leaves out the `preview_token` of each story, because it is a credential. The `omitPreviewToken` function removes it from the response.\n\nAPI reference: [Retrieve multiple stories](https://www.storyblok.com/docs/api/management/stories/retrieve-multiple-stories).\n',
		accounts: { storyblok2: { scope: [] } },
		annotations: {
			readOnlyHint: true,
			destructiveHint: false,
			idempotentHint: true,
			openWorldHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				space_id: { type: 'number', description: 'The numeric ID of the space.' },
				text_search: {
					type: 'string',
					description:
						'Returns stories where the string appears anywhere in the name, slug, full slug, or content object, including UIDs, field values, asset file names, and rich text nodes. It returns the same result as searching in the **Content** section of the Storyblok app.',
				},
				search: {
					type: 'string',
					description:
						'Returns stories that match the string in the name, slug, or full slug.',
				},
				reference_search: {
					type: 'string',
					description:
						'Searches referenced stories and assets by story UUID, story or asset name, or asset URL.',
				},
				contain_component: {
					type: 'string',
					description:
						'Comma-separated technical names of nestable blocks. Returns stories whose content contains all of the blocks.',
				},
				starts_with: {
					type: 'string',
					description:
						'Returns stories whose `full_slug` starts with this value. For example, `blog/`.',
				},
				with_slug: {
					type: 'string',
					description: 'Returns the stories with this exact `full_slug`.',
				},
				by_slugs: {
					type: 'string',
					description:
						'Comma-separated full slugs to retrieve. Supports `*` as a wildcard. For example, `posts/*`.',
				},
				excluding_slugs: {
					type: 'string',
					description:
						'Comma-separated full slugs to exclude. Supports `*` as a wildcard. For example, `posts*`.',
				},
				by_ids: { type: 'string', description: 'Comma-separated story IDs to retrieve.' },
				excluding_ids: {
					type: 'string',
					description: 'Comma-separated story IDs to exclude.',
				},
				by_uuids: {
					type: 'string',
					description: 'Comma-separated story UUIDs to retrieve.',
				},
				by_uuids_ordered: {
					type: 'string',
					description:
						'Comma-separated story UUIDs to retrieve. The response keeps the order of the UUIDs.',
				},
				with_tag: {
					type: 'string',
					description: 'Comma-separated tags. Returns stories that have an assigned tag.',
				},
				by_taxonomy_term_ids: {
					type: 'string',
					description:
						'Comma-separated taxonomy term IDs. A story matches if it has any of the terms. For example, `789,790`.',
				},
				by_taxonomy_term_names: {
					type: 'string',
					description:
						'Comma-separated taxonomy term technical names. A story matches if it has any of the terms. For example, `laptops,phones`. Use a `taxonomy/term` path, such as `categories/laptops`, to match the term in one taxonomy only.',
				},
				with_taxonomy_subterms: {
					type: 'string',
					description:
						'Set to `1` to also match stories that have a sub-term of a requested term, at any depth. Works with `by_taxonomy_term_ids` and `by_taxonomy_term_names`.',
					default: '',
					enum: ['', '1'],
				},
				folder_only: {
					type: 'boolean',
					description: 'Set to `true` to retrieve only folder-type stories.',
				},
				story_only: {
					type: 'boolean',
					description: 'Set to `true` to retrieve only non-folder stories.',
				},
				with_parent: {
					type: 'number',
					description: 'Returns the stories with this parent ID.',
				},
				in_trash: {
					type: 'boolean',
					description: 'Set to `true` to retrieve only deleted stories.',
				},
				in_release: {
					type: 'number',
					description: 'Returns the stories grouped in the release with this ID.',
				},
				is_published: {
					type: 'boolean',
					description:
						'Set to `true` to retrieve only published stories, or to `false` to retrieve only draft or unpublished stories.',
				},
				mine: {
					type: 'boolean',
					description:
						"Set to `true` to retrieve the stories assigned to the current user's token.",
				},
				favourite: {
					type: 'boolean',
					description:
						'Set to `true` to retrieve only the stories marked as favorites in the **Content** section of the Storyblok app.',
				},
				in_workflow_stages: {
					type: 'string',
					description:
						'Comma-separated workflow stage IDs. Returns the stories in these workflow stages.',
				},
				scheduled_at_gt: {
					type: 'string',
					description: 'Returns stories scheduled after this date and time.',
				},
				scheduled_at_lt: {
					type: 'string',
					description: 'Returns stories scheduled before this date and time.',
				},
				filter_query: {
					type: 'array',
					description:
						'Returns stories whose content fields match these filters. All filters are combined with AND. OR grouping and the `any_in_array` operation are not supported here, use `in_array` instead. See [Filter queries](https://www.storyblok.com/docs/api/content-delivery/v2/filter-queries).',
					items: {
						type: 'object',
						description: 'A filter on one content field.',
						properties: {
							field: {
								type: 'string',
								description:
									'The technical name of a content field defined in your content type, for example `category`. Default story properties are not supported.',
							},
							operation: {
								type: 'string',
								description: 'The comparison applied to the field value.',
								enum: [
									'is',
									'in',
									'not_in',
									'like',
									'not_like',
									'in_array',
									'all_in_array',
									'gt_date',
									'lt_date',
									'gt_int',
									'lt_int',
									'gt_float',
									'lt_float',
								],
							},
							value: {
								type: 'string',
								description:
									'The value to compare against. Separate several values with a comma, for example `news,sport`. With `like` and `not_like`, use `*` as a wildcard, for example `*Mars*`. With `is`, use `empty`, `not_empty`, `empty_array`, `not_empty_array`, `true`, `false`, `null`, or `not_null`. With `gt_date` and `lt_date`, use the format `YYYY-MM-DD HH:MM`.',
							},
						},
						required: ['field', 'operation', 'value'],
					},
				},
				with_summary: {
					type: 'boolean',
					description:
						'Set to `true` to include a `content_summary` object in each story. It lists several field types inside the content of the story.',
				},
				sort_by: {
					type: 'string',
					description:
						'Sorts stories by a story object property or a field defined in the content type. For example, `created_at:desc` or `content.FIELD_NAME:asc`. Append `:int` to sort numbers and `:float` to sort floats, for example `content.FIELD_NAME:asc:float`.',
				},
				page: {
					type: 'number',
					description:
						'The page number to retrieve. The default is `1`. Requesting a page after the last one returns an empty list.',
					minimum: 1,
				},
				per_page: {
					type: 'number',
					description:
						'The number of entries per page. The default is `25`, the maximum is `1000`.',
					minimum: 1,
					maximum: 1000,
				},
			},
			required: ['space_id'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				stories: {
					type: 'array',
					description: 'The stories of the requested page, without the `content` field.',
					items: {
						type: 'object',
						description: 'A story without its content.',
						properties: {
							id: { type: 'number', description: 'The numeric ID of the story.' },
							name: { type: 'string', description: 'The name of the story.' },
							parent_id: {
								type: 'number',
								description:
									"The ID of the story's parent folder. `0` for root-level stories.",
							},
							group_id: {
								type: 'string',
								description: 'A UUID shared between stories defined as alternates.',
							},
							alternates: {
								type: 'array',
								description:
									'Minimal story objects defined as alternates of the story, usually for internationalization or variants.',
								items: {
									type: 'object',
									description: 'A story defined as an alternate of the story.',
									properties: {
										id: {
											type: 'number',
											description: 'The numeric ID of the story.',
										},
										name: {
											type: 'string',
											description: 'The name of the story.',
										},
										slug: {
											type: 'string',
											description: 'The slug of the story.',
										},
										published: {
											type: 'boolean',
											description:
												'Whether the story is currently published.',
										},
										full_slug: {
											type: 'string',
											description:
												'The full slug of the story, which combines the parent folders and the story slug.',
										},
										is_folder: {
											type: 'boolean',
											description: 'Whether the content entry is a folder.',
										},
										parent_id: {
											type: 'number',
											description:
												"The ID of the story's parent folder. `0` for root-level stories.",
										},
									},
									required: [],
								},
							},
							created_at: {
								type: 'string',
								description: 'The creation date and time (ISO UTC timestamp).',
							},
							deleted_at: {
								type: 'string',
								description: 'The deletion date and time (ISO UTC timestamp).',
							},
							sort_by_date: {
								type: 'string',
								description:
									"The date defined in the story's configuration (ISO UTC timestamp).",
							},
							tag_list: {
								type: 'array',
								description: 'The tags assigned to the story.',
								items: { type: 'string', description: 'The name of a tag.' },
							},
							updated_at: {
								type: 'string',
								description: 'The latest update date and time (ISO UTC timestamp).',
							},
							published_at: {
								type: 'string',
								description:
									'The latest publishing date and time (ISO UTC timestamp).',
							},
							uuid: { type: 'string', description: 'The UUID of the story.' },
							is_folder: {
								type: 'boolean',
								description: 'Whether the content entry is a folder.',
							},
							published: {
								type: 'boolean',
								description: 'Whether the story is currently published.',
							},
							slug: { type: 'string', description: 'The slug of the story.' },
							path: {
								type: 'string',
								description:
									"The **Real path** defined in the story's configuration.",
							},
							full_slug: {
								type: 'string',
								description:
									'The full slug of the story, which combines the parent folders and the story slug.',
							},
							default_root: {
								type: 'string',
								description:
									'The technical name of the content type block used as the default for stories in this folder.',
							},
							disable_fe_editor: {
								type: 'boolean',
								description: 'Whether the Visual Editor is disabled.',
							},
							parent: {
								type: 'object',
								description:
									"A subset of the story's parent folder, resolved from `parent_id`.",
								properties: {
									id: {
										type: 'number',
										description: 'The numeric ID of the parent folder.',
									},
									slug: {
										type: 'string',
										description: 'The slug of the parent folder.',
									},
									name: {
										type: 'string',
										description: 'The name of the parent folder.',
									},
									disable_fe_editor: {
										type: 'boolean',
										description:
											'Whether the Visual Editor is disabled for the folder.',
									},
									uuid: {
										type: 'string',
										description: 'The UUID of the parent folder.',
									},
									disble_fe_editor: {
										type: 'boolean',
										description:
											'Mirrors `disable_fe_editor`. The Storyblok API returns this misspelled property alongside the correct one.',
									},
								},
								required: [],
							},
							is_startpage: {
								type: 'boolean',
								description:
									'Whether the story is the root story of its parent folder.',
							},
							unpublished_changes: {
								type: 'boolean',
								description: 'Whether the story has unpublished changes.',
							},
							meta_data: {
								type: 'object',
								description:
									'Non-editable data that is maintained exclusively with the Management API.',
								properties: {},
								required: [],
								additionalProperties: true,
							},
							imported_at: {
								type: 'string',
								description: 'The latest import date and time (ISO UTC timestamp).',
							},
							pinned: {
								type: 'boolean',
								description:
									'A legacy UI feature replaced by `favourite_for_user_ids`.',
							},
							breadcrumbs: {
								type: 'array',
								description:
									'The folders the story is in, as a subset of the Content Delivery API links.',
								items: {
									type: 'object',
									description: 'A folder the story is in.',
									properties: {
										id: {
											type: 'number',
											description: 'The numeric ID of the folder.',
										},
										name: {
											type: 'string',
											description: 'The name of the folder.',
										},
										parent_id: {
											type: 'number',
											description: "The ID of the folder's parent folder.",
										},
										disable_fe_editor: {
											type: 'boolean',
											description:
												'Whether the Visual Editor is disabled for all entries in the folder.',
										},
										path: {
											type: 'string',
											description:
												"The **Real path** defined in the folder's configuration.",
										},
										slug: {
											type: 'string',
											description: 'The slug of the folder.',
										},
										disble_fe_editor: {
											type: 'boolean',
											description:
												'Mirrors `disable_fe_editor`. The Storyblok API returns this misspelled property alongside the correct one.',
										},
										translated_slugs: {
											type: 'array',
											description:
												'The translated slugs of the folder. Requires the Translatable Slugs app.',
											items: {
												type: 'object',
												description: 'A translated slug of the folder.',
												properties: {
													id: {
														type: 'number',
														description:
															'The numeric ID of the translated slug.',
													},
													lang: {
														type: 'string',
														description:
															'The ISO code of the language.',
													},
													slug: {
														type: 'string',
														description:
															'The translated slug of the story.',
													},
													name: {
														type: 'string',
														description:
															'The translated name of the story.',
													},
													published: {
														type: 'boolean',
														description:
															'Whether the translation is currently published.',
													},
												},
												required: [],
											},
										},
									},
									required: [],
								},
							},
							first_published_at: {
								type: 'string',
								description:
									'The first publishing date and time (ISO UTC timestamp).',
							},
							last_author: {
								type: 'object',
								description: 'The last user who interacted with the story.',
								properties: {
									id: {
										type: 'number',
										description: 'The numeric ID of the user.',
									},
									userid: {
										type: 'string',
										description: 'The user ID of the collaborator.',
									},
									friendly_name: {
										type: 'string',
										description: 'The friendly name of the collaborator.',
									},
									avatar: {
										type: 'string',
										description: 'The avatar of the collaborator.',
									},
								},
								required: [],
							},
							last_author_id: {
								type: 'number',
								description:
									'The numeric ID of the last user who interacted with the story.',
							},
							user_ids: {
								type: 'array',
								description: 'The IDs of the users assigned to a workflow stage.',
								items: { type: 'number', description: 'The numeric ID of a user.' },
							},
							space_role_ids: {
								type: 'array',
								description:
									'The IDs of the space roles assigned to a workflow stage.',
								items: {
									type: 'number',
									description: 'The numeric ID of a space role.',
								},
							},
							translated_slugs: {
								type: 'array',
								description:
									'The translated slugs of the story. Requires the Translatable Slugs app.',
								items: {
									type: 'object',
									description: 'A translated slug of the story.',
									properties: {
										id: {
											type: 'number',
											description: 'The numeric ID of the translated slug.',
										},
										lang: {
											type: 'string',
											description: 'The ISO code of the language.',
										},
										slug: {
											type: 'string',
											description: 'The translated slug of the story.',
										},
										name: {
											type: 'string',
											description: 'The translated name of the story.',
										},
										published: {
											type: 'boolean',
											description:
												'Whether the translation is currently published.',
										},
									},
									required: [],
								},
							},
							localized_paths: {
								type: 'array',
								description:
									'The localized paths of the story. Requires the Translatable Slugs app.',
								items: {
									type: 'object',
									description: 'A localized path of the story.',
									properties: {
										path: {
											type: 'string',
											description:
												'The full translated slug of the story, which combines the parent folders and the story slug.',
										},
										name: {
											type: 'string',
											description: 'The translated name of the story.',
										},
										lang: {
											type: 'string',
											description: 'The ISO code of the language.',
										},
										published: {
											type: 'boolean',
											description:
												'Whether the translation is currently published.',
										},
									},
									required: [],
								},
							},
							position: {
								type: 'number',
								description: 'The position of the story in its folder.',
							},
							release_ids: {
								type: 'array',
								description:
									'The IDs of the releases associated with the story. Requires the Releases app.',
								items: {
									type: 'number',
									description: 'The numeric ID of a release.',
								},
							},
							current_version_id: {
								type: 'number',
								description:
									"The version ID of the story's latest content within the release. Requires the Releases app.",
							},
							base_version_id: {
								type: 'number',
								description:
									"The version ID of the story's content when it was first added to the release. Requires the Releases app.",
							},
							main_version_id: {
								type: 'number',
								description:
									"The version ID of the story's current content outside the release. Requires the Releases app.",
							},
							scheduled_dates: {
								type: 'string',
								description:
									'The scheduled publishing date and time (ISO UTC timestamp).',
							},
							stage: {
								type: 'object',
								description: "The story's current workflow stage.",
								properties: {
									workflow_id: {
										type: 'number',
										description: 'The numeric ID of the current workflow.',
									},
									workflow_stage_id: {
										type: 'number',
										description:
											'The numeric ID of the current workflow stage.',
									},
									story_id: {
										type: 'number',
										description: 'The numeric ID of the story.',
									},
									due_date: {
										type: 'string',
										description:
											'The date and time the story should move to the next workflow stage (ISO UTC timestamp).',
									},
									created_at: {
										type: 'string',
										description:
											'The workflow creation date and time (ISO UTC timestamp).',
									},
								},
								required: [],
							},
							publish_at: {
								type: 'string',
								description:
									'The date and time the story is scheduled to be published.',
							},
							expire_at: {
								type: 'string',
								description: 'The date and time the story is scheduled to expire.',
							},
							stages: { description: 'The workflow stages of the story.' },
							disble_fe_editor: {
								type: 'boolean',
								description:
									'Mirrors `disable_fe_editor`. The Storyblok API returns this misspelled property alongside the correct one.',
							},
							content_type: {
								type: 'string',
								description: 'The technical name of the content type of the story.',
							},
							can_not_view: {
								description:
									'Whether the current user can not view the story because of role permissions. `null` when there is no restriction.',
							},
							story_schedulings_count: {
								type: 'number',
								description: 'The number of schedulings of the story.',
							},
							favourite_for_user_ids: {
								type: 'array',
								description:
									'The IDs of the users who saved the story as a favorite.',
								items: { type: 'number', description: 'The numeric ID of a user.' },
							},
							content_summary: {
								type: 'object',
								description:
									'Lists several field types inside the content of the story. Returned only when `with_summary` is `true`.',
								properties: {},
								required: [],
								additionalProperties: true,
							},
						},
						required: [],
					},
				},
				total: {
					type: 'string',
					description:
						'The total number of stories across all pages, taken from the `total` response header. Use it with `page` and `per_page` to request the next page.',
				},
			},
			required: [],
		},
	},
	{
		appName: 'storyblok',
		appVersion: 1,
		endpointName: 'publishAStory',
		label: 'Publish a story',
		description: 'Publishes a story by its numeric ID, using the Management API.',
		context:
			'---\nname: publishAStory\ndescription: Publishes a story by its numeric ID, using the Management API.\n---\n\nPublishes a story by its numeric ID. The Storyblok API publishes with a GET request.\n\nPass `lang` to publish only some language versions of the story; **Publish translations individually** must be enabled in **Settings** > **Internationalization**.\n\nPublishing can trigger the webhooks configured in the space, such as the story published webhook, which call external URLs.\n\nThe API reference lists `release_id` as a request body property of this GET call. A GET request carries no body here, so this endpoint sends it as a query parameter.\n\nThe response leaves out `preview_token`, because it is a credential. The `omitPreviewToken` function removes it from the response.\n\nAPI reference: [Publish a story](https://www.storyblok.com/docs/api/management/stories/publish-a-story).\n',
		accounts: { storyblok2: { scope: [] } },
		annotations: {
			readOnlyHint: false,
			destructiveHint: false,
			idempotentHint: true,
			openWorldHint: true,
		},
		inputSchema: {
			type: 'object',
			properties: {
				space_id: { type: 'number', description: 'The numeric ID of the space.' },
				story_id: { type: 'number', description: 'The numeric ID of the story.' },
				lang: {
					type: 'string',
					description:
						'Comma-separated language codes to publish, for example `es,pt-br,[default]`. **Publish translations individually** must be enabled in **Settings** > **Internationalization**.',
				},
				release_id: { type: 'number', description: 'The numeric ID of a release.' },
			},
			required: ['space_id', 'story_id'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				story: {
					type: 'object',
					description: 'The published story.',
					properties: {
						id: { type: 'number', description: 'The numeric ID of the story.' },
						name: { type: 'string', description: 'The name of the story.' },
						parent_id: {
							type: 'number',
							description:
								"The ID of the story's parent folder. `0` for root-level stories.",
						},
						group_id: {
							type: 'string',
							description: 'A UUID shared between stories defined as alternates.',
						},
						alternates: {
							type: 'array',
							description:
								'Minimal story objects defined as alternates of the story, usually for internationalization or variants.',
							items: {
								type: 'object',
								description: 'A story defined as an alternate of the story.',
								properties: {
									id: {
										type: 'number',
										description: 'The numeric ID of the story.',
									},
									name: { type: 'string', description: 'The name of the story.' },
									slug: { type: 'string', description: 'The slug of the story.' },
									published: {
										type: 'boolean',
										description: 'Whether the story is currently published.',
									},
									full_slug: {
										type: 'string',
										description:
											'The full slug of the story, which combines the parent folders and the story slug.',
									},
									is_folder: {
										type: 'boolean',
										description: 'Whether the content entry is a folder.',
									},
									parent_id: {
										type: 'number',
										description:
											"The ID of the story's parent folder. `0` for root-level stories.",
									},
								},
								required: [],
							},
						},
						created_at: {
							type: 'string',
							description: 'The creation date and time (ISO UTC timestamp).',
						},
						deleted_at: {
							type: 'string',
							description: 'The deletion date and time (ISO UTC timestamp).',
						},
						sort_by_date: {
							type: 'string',
							description:
								"The date defined in the story's configuration (ISO UTC timestamp).",
						},
						tag_list: {
							type: 'array',
							description: 'The tags assigned to the story.',
							items: { type: 'string', description: 'The name of a tag.' },
						},
						updated_at: {
							type: 'string',
							description: 'The latest update date and time (ISO UTC timestamp).',
						},
						published_at: {
							type: 'string',
							description: 'The latest publishing date and time (ISO UTC timestamp).',
						},
						uuid: { type: 'string', description: 'The UUID of the story.' },
						is_folder: {
							type: 'boolean',
							description: 'Whether the content entry is a folder.',
						},
						content: {
							description:
								"The blocks and fields that make up the story's content. Includes a `component` property with the technical name of the content type.",
						},
						translated_stories: {
							type: 'array',
							description: 'The translated versions of the story.',
							items: { description: 'A translated version of the story.' },
						},
						is_scheduled: {
							description:
								'Whether the story is scheduled for publishing. `null` when it is not scheduled.',
						},
						ideas: {
							type: 'array',
							description: 'The ideas linked to the story.',
							items: { description: 'An idea linked to the story.' },
						},
						variant_type: {
							description:
								'The variant type of the story. `null` when the story is not a variant.',
						},
						taxonomy_terms: {
							type: 'array',
							description: 'The taxonomy terms assigned to the story.',
							items: { description: 'A taxonomy term assigned to the story.' },
						},
						experiment_ids: {
							type: 'array',
							description: 'The IDs of the experiments the story takes part in.',
							items: { description: 'The ID of an experiment.' },
						},
						assigned_users_per_language: {
							type: 'object',
							description: 'The users assigned to the story, grouped by language.',
							properties: {},
							required: [],
							additionalProperties: true,
						},
						published: {
							type: 'boolean',
							description: 'Whether the story is currently published.',
						},
						slug: { type: 'string', description: 'The slug of the story.' },
						path: {
							type: 'string',
							description: "The **Real path** defined in the story's configuration.",
						},
						full_slug: {
							type: 'string',
							description:
								'The full slug of the story, which combines the parent folders and the story slug.',
						},
						default_root: {
							type: 'string',
							description:
								'The technical name of the content type block used as the default for stories in this folder.',
						},
						disable_fe_editor: {
							type: 'boolean',
							description: 'Whether the Visual Editor is disabled.',
						},
						parent: {
							type: 'object',
							description:
								"A subset of the story's parent folder, resolved from `parent_id`.",
							properties: {
								id: {
									type: 'number',
									description: 'The numeric ID of the parent folder.',
								},
								slug: {
									type: 'string',
									description: 'The slug of the parent folder.',
								},
								name: {
									type: 'string',
									description: 'The name of the parent folder.',
								},
								disable_fe_editor: {
									type: 'boolean',
									description:
										'Whether the Visual Editor is disabled for the folder.',
								},
								uuid: {
									type: 'string',
									description: 'The UUID of the parent folder.',
								},
								disble_fe_editor: {
									type: 'boolean',
									description:
										'Mirrors `disable_fe_editor`. The Storyblok API returns this misspelled property alongside the correct one.',
								},
							},
							required: [],
						},
						is_startpage: {
							type: 'boolean',
							description:
								'Whether the story is the root story of its parent folder.',
						},
						unpublished_changes: {
							type: 'boolean',
							description: 'Whether the story has unpublished changes.',
						},
						meta_data: {
							type: 'object',
							description:
								'Non-editable data that is maintained exclusively with the Management API.',
							properties: {},
							required: [],
							additionalProperties: true,
						},
						imported_at: {
							type: 'string',
							description: 'The latest import date and time (ISO UTC timestamp).',
						},
						pinned: {
							type: 'boolean',
							description:
								'A legacy UI feature replaced by `favourite_for_user_ids`.',
						},
						breadcrumbs: {
							type: 'array',
							description:
								'The folders the story is in, as a subset of the Content Delivery API links.',
							items: {
								type: 'object',
								description: 'A folder the story is in.',
								properties: {
									id: {
										type: 'number',
										description: 'The numeric ID of the folder.',
									},
									name: {
										type: 'string',
										description: 'The name of the folder.',
									},
									parent_id: {
										type: 'number',
										description: "The ID of the folder's parent folder.",
									},
									disable_fe_editor: {
										type: 'boolean',
										description:
											'Whether the Visual Editor is disabled for all entries in the folder.',
									},
									path: {
										type: 'string',
										description:
											"The **Real path** defined in the folder's configuration.",
									},
									slug: {
										type: 'string',
										description: 'The slug of the folder.',
									},
									disble_fe_editor: {
										type: 'boolean',
										description:
											'Mirrors `disable_fe_editor`. The Storyblok API returns this misspelled property alongside the correct one.',
									},
									translated_slugs: {
										type: 'array',
										description:
											'The translated slugs of the folder. Requires the Translatable Slugs app.',
										items: {
											type: 'object',
											description: 'A translated slug of the folder.',
											properties: {
												id: {
													type: 'number',
													description:
														'The numeric ID of the translated slug.',
												},
												lang: {
													type: 'string',
													description: 'The ISO code of the language.',
												},
												slug: {
													type: 'string',
													description:
														'The translated slug of the story.',
												},
												name: {
													type: 'string',
													description:
														'The translated name of the story.',
												},
												published: {
													type: 'boolean',
													description:
														'Whether the translation is currently published.',
												},
											},
											required: [],
										},
									},
								},
								required: [],
							},
						},
						first_published_at: {
							type: 'string',
							description: 'The first publishing date and time (ISO UTC timestamp).',
						},
						last_author: {
							type: 'object',
							description: 'The last user who interacted with the story.',
							properties: {
								id: { type: 'number', description: 'The numeric ID of the user.' },
								userid: {
									type: 'string',
									description: 'The user ID of the collaborator.',
								},
								friendly_name: {
									type: 'string',
									description: 'The friendly name of the collaborator.',
								},
								avatar: {
									type: 'string',
									description: 'The avatar of the collaborator.',
								},
							},
							required: [],
						},
						last_author_id: {
							type: 'number',
							description:
								'The numeric ID of the last user who interacted with the story.',
						},
						user_ids: {
							type: 'array',
							description: 'The IDs of the users assigned to a workflow stage.',
							items: { type: 'number', description: 'The numeric ID of a user.' },
						},
						space_role_ids: {
							type: 'array',
							description: 'The IDs of the space roles assigned to a workflow stage.',
							items: {
								type: 'number',
								description: 'The numeric ID of a space role.',
							},
						},
						translated_slugs: {
							type: 'array',
							description:
								'The translated slugs of the story. Requires the Translatable Slugs app.',
							items: {
								type: 'object',
								description: 'A translated slug of the story.',
								properties: {
									id: {
										type: 'number',
										description: 'The numeric ID of the translated slug.',
									},
									lang: {
										type: 'string',
										description: 'The ISO code of the language.',
									},
									slug: {
										type: 'string',
										description: 'The translated slug of the story.',
									},
									name: {
										type: 'string',
										description: 'The translated name of the story.',
									},
									published: {
										type: 'boolean',
										description:
											'Whether the translation is currently published.',
									},
								},
								required: [],
							},
						},
						localized_paths: {
							type: 'array',
							description:
								'The localized paths of the story. Requires the Translatable Slugs app.',
							items: {
								type: 'object',
								description: 'A localized path of the story.',
								properties: {
									path: {
										type: 'string',
										description:
											'The full translated slug of the story, which combines the parent folders and the story slug.',
									},
									name: {
										type: 'string',
										description: 'The translated name of the story.',
									},
									lang: {
										type: 'string',
										description: 'The ISO code of the language.',
									},
									published: {
										type: 'boolean',
										description:
											'Whether the translation is currently published.',
									},
								},
								required: [],
							},
						},
						position: {
							type: 'number',
							description: 'The position of the story in its folder.',
						},
						release_ids: {
							type: 'array',
							description:
								'The IDs of the releases associated with the story. Requires the Releases app.',
							items: { type: 'number', description: 'The numeric ID of a release.' },
						},
						current_version_id: {
							type: 'number',
							description:
								"The version ID of the story's latest content within the release. Requires the Releases app.",
						},
						base_version_id: {
							type: 'number',
							description:
								"The version ID of the story's content when it was first added to the release. Requires the Releases app.",
						},
						main_version_id: {
							type: 'number',
							description:
								"The version ID of the story's current content outside the release. Requires the Releases app.",
						},
						scheduled_dates: {
							type: 'string',
							description:
								'The scheduled publishing date and time (ISO UTC timestamp).',
						},
						stage: {
							type: 'object',
							description: "The story's current workflow stage.",
							properties: {
								workflow_id: {
									type: 'number',
									description: 'The numeric ID of the current workflow.',
								},
								workflow_stage_id: {
									type: 'number',
									description: 'The numeric ID of the current workflow stage.',
								},
								story_id: {
									type: 'number',
									description: 'The numeric ID of the story.',
								},
								due_date: {
									type: 'string',
									description:
										'The date and time the story should move to the next workflow stage (ISO UTC timestamp).',
								},
								created_at: {
									type: 'string',
									description:
										'The workflow creation date and time (ISO UTC timestamp).',
								},
							},
							required: [],
						},
						publish_at: {
							type: 'string',
							description:
								'The date and time the story is scheduled to be published.',
						},
						expire_at: {
							type: 'string',
							description: 'The date and time the story is scheduled to expire.',
						},
						stages: { description: 'The workflow stages of the story.' },
						disble_fe_editor: {
							type: 'boolean',
							description:
								'Mirrors `disable_fe_editor`. The Storyblok API returns this misspelled property alongside the correct one.',
						},
						content_type: {
							type: 'string',
							description: 'The technical name of the content type of the story.',
						},
						can_not_view: {
							description:
								'Whether the current user can not view the story because of role permissions. `null` when there is no restriction.',
						},
						story_schedulings_count: {
							type: 'number',
							description: 'The number of schedulings of the story.',
						},
						favourite_for_user_ids: {
							type: 'array',
							description: 'The IDs of the users who saved the story as a favorite.',
							items: { type: 'number', description: 'The numeric ID of a user.' },
						},
					},
					required: [],
				},
			},
			required: [],
		},
	},
	{
		appName: 'storyblok',
		appVersion: 1,
		endpointName: 'unpublishAStory',
		label: 'Unpublish a story',
		description: 'Unpublishes a story by its numeric ID, using the Management API.',
		context:
			'---\nname: unpublishAStory\ndescription: Unpublishes a story by its numeric ID, using the Management API.\n---\n\nUnpublishes a story by its numeric ID. The Storyblok API unpublishes with a GET request.\n\nPass `lang` to unpublish only some language versions of the story; **Publish translations individually** must be enabled in **Settings** > **Internationalization**.\n\nThe response leaves out `preview_token`, because it is a credential. The `omitPreviewToken` function removes it from the response.\n\nAPI reference: [Unpublish a story](https://www.storyblok.com/docs/api/management/stories/unpublish-a-story).\n',
		accounts: { storyblok2: { scope: [] } },
		annotations: {
			readOnlyHint: false,
			destructiveHint: false,
			idempotentHint: true,
			openWorldHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				space_id: { type: 'number', description: 'The numeric ID of the space.' },
				story_id: { type: 'number', description: 'The numeric ID of the story.' },
				lang: {
					type: 'string',
					description:
						'Comma-separated language codes to unpublish, for example `es,pt-br,[default]`. **Publish translations individually** must be enabled in **Settings** > **Internationalization**.',
				},
			},
			required: ['space_id', 'story_id'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				story: {
					type: 'object',
					description: 'The unpublished story.',
					properties: {
						id: { type: 'number', description: 'The numeric ID of the story.' },
						name: { type: 'string', description: 'The name of the story.' },
						parent_id: {
							type: 'number',
							description:
								"The ID of the story's parent folder. `0` for root-level stories.",
						},
						group_id: {
							type: 'string',
							description: 'A UUID shared between stories defined as alternates.',
						},
						alternates: {
							type: 'array',
							description:
								'Minimal story objects defined as alternates of the story, usually for internationalization or variants.',
							items: {
								type: 'object',
								description: 'A story defined as an alternate of the story.',
								properties: {
									id: {
										type: 'number',
										description: 'The numeric ID of the story.',
									},
									name: { type: 'string', description: 'The name of the story.' },
									slug: { type: 'string', description: 'The slug of the story.' },
									published: {
										type: 'boolean',
										description: 'Whether the story is currently published.',
									},
									full_slug: {
										type: 'string',
										description:
											'The full slug of the story, which combines the parent folders and the story slug.',
									},
									is_folder: {
										type: 'boolean',
										description: 'Whether the content entry is a folder.',
									},
									parent_id: {
										type: 'number',
										description:
											"The ID of the story's parent folder. `0` for root-level stories.",
									},
								},
								required: [],
							},
						},
						created_at: {
							type: 'string',
							description: 'The creation date and time (ISO UTC timestamp).',
						},
						deleted_at: {
							type: 'string',
							description: 'The deletion date and time (ISO UTC timestamp).',
						},
						sort_by_date: {
							type: 'string',
							description:
								"The date defined in the story's configuration (ISO UTC timestamp).",
						},
						tag_list: {
							type: 'array',
							description: 'The tags assigned to the story.',
							items: { type: 'string', description: 'The name of a tag.' },
						},
						updated_at: {
							type: 'string',
							description: 'The latest update date and time (ISO UTC timestamp).',
						},
						published_at: {
							type: 'string',
							description: 'The latest publishing date and time (ISO UTC timestamp).',
						},
						uuid: { type: 'string', description: 'The UUID of the story.' },
						is_folder: {
							type: 'boolean',
							description: 'Whether the content entry is a folder.',
						},
						content: {
							description:
								"The blocks and fields that make up the story's content. Includes a `component` property with the technical name of the content type.",
						},
						translated_stories: {
							type: 'array',
							description: 'The translated versions of the story.',
							items: { description: 'A translated version of the story.' },
						},
						is_scheduled: {
							description:
								'Whether the story is scheduled for publishing. `null` when it is not scheduled.',
						},
						ideas: {
							type: 'array',
							description: 'The ideas linked to the story.',
							items: { description: 'An idea linked to the story.' },
						},
						variant_type: {
							description:
								'The variant type of the story. `null` when the story is not a variant.',
						},
						taxonomy_terms: {
							type: 'array',
							description: 'The taxonomy terms assigned to the story.',
							items: { description: 'A taxonomy term assigned to the story.' },
						},
						experiment_ids: {
							type: 'array',
							description: 'The IDs of the experiments the story takes part in.',
							items: { description: 'The ID of an experiment.' },
						},
						assigned_users_per_language: {
							type: 'object',
							description: 'The users assigned to the story, grouped by language.',
							properties: {},
							required: [],
							additionalProperties: true,
						},
						published: {
							type: 'boolean',
							description: 'Whether the story is currently published.',
						},
						slug: { type: 'string', description: 'The slug of the story.' },
						path: {
							type: 'string',
							description: "The **Real path** defined in the story's configuration.",
						},
						full_slug: {
							type: 'string',
							description:
								'The full slug of the story, which combines the parent folders and the story slug.',
						},
						default_root: {
							type: 'string',
							description:
								'The technical name of the content type block used as the default for stories in this folder.',
						},
						disable_fe_editor: {
							type: 'boolean',
							description: 'Whether the Visual Editor is disabled.',
						},
						parent: {
							type: 'object',
							description:
								"A subset of the story's parent folder, resolved from `parent_id`.",
							properties: {
								id: {
									type: 'number',
									description: 'The numeric ID of the parent folder.',
								},
								slug: {
									type: 'string',
									description: 'The slug of the parent folder.',
								},
								name: {
									type: 'string',
									description: 'The name of the parent folder.',
								},
								disable_fe_editor: {
									type: 'boolean',
									description:
										'Whether the Visual Editor is disabled for the folder.',
								},
								uuid: {
									type: 'string',
									description: 'The UUID of the parent folder.',
								},
								disble_fe_editor: {
									type: 'boolean',
									description:
										'Mirrors `disable_fe_editor`. The Storyblok API returns this misspelled property alongside the correct one.',
								},
							},
							required: [],
						},
						is_startpage: {
							type: 'boolean',
							description:
								'Whether the story is the root story of its parent folder.',
						},
						unpublished_changes: {
							type: 'boolean',
							description: 'Whether the story has unpublished changes.',
						},
						meta_data: {
							type: 'object',
							description:
								'Non-editable data that is maintained exclusively with the Management API.',
							properties: {},
							required: [],
							additionalProperties: true,
						},
						imported_at: {
							type: 'string',
							description: 'The latest import date and time (ISO UTC timestamp).',
						},
						pinned: {
							type: 'boolean',
							description:
								'A legacy UI feature replaced by `favourite_for_user_ids`.',
						},
						breadcrumbs: {
							type: 'array',
							description:
								'The folders the story is in, as a subset of the Content Delivery API links.',
							items: {
								type: 'object',
								description: 'A folder the story is in.',
								properties: {
									id: {
										type: 'number',
										description: 'The numeric ID of the folder.',
									},
									name: {
										type: 'string',
										description: 'The name of the folder.',
									},
									parent_id: {
										type: 'number',
										description: "The ID of the folder's parent folder.",
									},
									disable_fe_editor: {
										type: 'boolean',
										description:
											'Whether the Visual Editor is disabled for all entries in the folder.',
									},
									path: {
										type: 'string',
										description:
											"The **Real path** defined in the folder's configuration.",
									},
									slug: {
										type: 'string',
										description: 'The slug of the folder.',
									},
									disble_fe_editor: {
										type: 'boolean',
										description:
											'Mirrors `disable_fe_editor`. The Storyblok API returns this misspelled property alongside the correct one.',
									},
									translated_slugs: {
										type: 'array',
										description:
											'The translated slugs of the folder. Requires the Translatable Slugs app.',
										items: {
											type: 'object',
											description: 'A translated slug of the folder.',
											properties: {
												id: {
													type: 'number',
													description:
														'The numeric ID of the translated slug.',
												},
												lang: {
													type: 'string',
													description: 'The ISO code of the language.',
												},
												slug: {
													type: 'string',
													description:
														'The translated slug of the story.',
												},
												name: {
													type: 'string',
													description:
														'The translated name of the story.',
												},
												published: {
													type: 'boolean',
													description:
														'Whether the translation is currently published.',
												},
											},
											required: [],
										},
									},
								},
								required: [],
							},
						},
						first_published_at: {
							type: 'string',
							description: 'The first publishing date and time (ISO UTC timestamp).',
						},
						last_author: {
							type: 'object',
							description: 'The last user who interacted with the story.',
							properties: {
								id: { type: 'number', description: 'The numeric ID of the user.' },
								userid: {
									type: 'string',
									description: 'The user ID of the collaborator.',
								},
								friendly_name: {
									type: 'string',
									description: 'The friendly name of the collaborator.',
								},
								avatar: {
									type: 'string',
									description: 'The avatar of the collaborator.',
								},
							},
							required: [],
						},
						last_author_id: {
							type: 'number',
							description:
								'The numeric ID of the last user who interacted with the story.',
						},
						user_ids: {
							type: 'array',
							description: 'The IDs of the users assigned to a workflow stage.',
							items: { type: 'number', description: 'The numeric ID of a user.' },
						},
						space_role_ids: {
							type: 'array',
							description: 'The IDs of the space roles assigned to a workflow stage.',
							items: {
								type: 'number',
								description: 'The numeric ID of a space role.',
							},
						},
						translated_slugs: {
							type: 'array',
							description:
								'The translated slugs of the story. Requires the Translatable Slugs app.',
							items: {
								type: 'object',
								description: 'A translated slug of the story.',
								properties: {
									id: {
										type: 'number',
										description: 'The numeric ID of the translated slug.',
									},
									lang: {
										type: 'string',
										description: 'The ISO code of the language.',
									},
									slug: {
										type: 'string',
										description: 'The translated slug of the story.',
									},
									name: {
										type: 'string',
										description: 'The translated name of the story.',
									},
									published: {
										type: 'boolean',
										description:
											'Whether the translation is currently published.',
									},
								},
								required: [],
							},
						},
						localized_paths: {
							type: 'array',
							description:
								'The localized paths of the story. Requires the Translatable Slugs app.',
							items: {
								type: 'object',
								description: 'A localized path of the story.',
								properties: {
									path: {
										type: 'string',
										description:
											'The full translated slug of the story, which combines the parent folders and the story slug.',
									},
									name: {
										type: 'string',
										description: 'The translated name of the story.',
									},
									lang: {
										type: 'string',
										description: 'The ISO code of the language.',
									},
									published: {
										type: 'boolean',
										description:
											'Whether the translation is currently published.',
									},
								},
								required: [],
							},
						},
						position: {
							type: 'number',
							description: 'The position of the story in its folder.',
						},
						release_ids: {
							type: 'array',
							description:
								'The IDs of the releases associated with the story. Requires the Releases app.',
							items: { type: 'number', description: 'The numeric ID of a release.' },
						},
						current_version_id: {
							type: 'number',
							description:
								"The version ID of the story's latest content within the release. Requires the Releases app.",
						},
						base_version_id: {
							type: 'number',
							description:
								"The version ID of the story's content when it was first added to the release. Requires the Releases app.",
						},
						main_version_id: {
							type: 'number',
							description:
								"The version ID of the story's current content outside the release. Requires the Releases app.",
						},
						scheduled_dates: {
							type: 'string',
							description:
								'The scheduled publishing date and time (ISO UTC timestamp).',
						},
						stage: {
							type: 'object',
							description: "The story's current workflow stage.",
							properties: {
								workflow_id: {
									type: 'number',
									description: 'The numeric ID of the current workflow.',
								},
								workflow_stage_id: {
									type: 'number',
									description: 'The numeric ID of the current workflow stage.',
								},
								story_id: {
									type: 'number',
									description: 'The numeric ID of the story.',
								},
								due_date: {
									type: 'string',
									description:
										'The date and time the story should move to the next workflow stage (ISO UTC timestamp).',
								},
								created_at: {
									type: 'string',
									description:
										'The workflow creation date and time (ISO UTC timestamp).',
								},
							},
							required: [],
						},
						publish_at: {
							type: 'string',
							description:
								'The date and time the story is scheduled to be published.',
						},
						expire_at: {
							type: 'string',
							description: 'The date and time the story is scheduled to expire.',
						},
						stages: { description: 'The workflow stages of the story.' },
						disble_fe_editor: {
							type: 'boolean',
							description:
								'Mirrors `disable_fe_editor`. The Storyblok API returns this misspelled property alongside the correct one.',
						},
						content_type: {
							type: 'string',
							description: 'The technical name of the content type of the story.',
						},
						can_not_view: {
							description:
								'Whether the current user can not view the story because of role permissions. `null` when there is no restriction.',
						},
						story_schedulings_count: {
							type: 'number',
							description: 'The number of schedulings of the story.',
						},
						favourite_for_user_ids: {
							type: 'array',
							description: 'The IDs of the users who saved the story as a favorite.',
							items: { type: 'number', description: 'The numeric ID of a user.' },
						},
					},
					required: [],
				},
			},
			required: [],
		},
	},
	{
		appName: 'storyblok',
		appVersion: 1,
		endpointName: 'updateAStory',
		label: 'Update a story',
		description: 'Updates a story by its numeric ID, using the Management API.',
		context:
			'---\nname: updateAStory\ndescription: Updates a story by its numeric ID, using the Management API.\n---\n\nUpdates a story by its numeric ID. Call getAStory first to read the current values: the `story.content` value is replaced as a whole, so send the complete content object, not only the changed block.\n\nEmpty values are sent to the API as given for `story.tag_list`, `story.path`, `story.default_root`, `story.meta_data`, `story.translated_slugs_attributes`, and `group_id`. An empty value clears the field: `[]` clears `tag_list` and an empty string clears `path`. `story.translated_slugs_attributes` is a list of create, update, and delete operations, so an empty list changes nothing. Every other input is left out of the request when it is empty.\n\nOmitted values can clear fields too. Call getAStory first and send the current values of `story.path`, `story.default_root`, `story.meta_data`, `story.tag_list`, and `group_id` together with your changes, even when you do not change them.\n\nTo publish an unpublished story, set `publish` to `true`. Sending `false` does not unpublish a published story; use unpublishAStory for that.\n\nThe response leaves out `preview_token`, because it is a credential. The `omitPreviewToken` function removes it from the response.\n\nAPI reference: [Update a story](https://www.storyblok.com/docs/api/management/stories/update-a-story).\n',
		accounts: { storyblok2: { scope: [] } },
		annotations: {
			readOnlyHint: false,
			destructiveHint: true,
			idempotentHint: true,
			openWorldHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				space_id: { type: 'number', description: 'The numeric ID of the space.' },
				story_id: { type: 'number', description: 'The numeric ID of the story.' },
				story: {
					type: 'object',
					description: 'The story properties to update.',
					properties: {
						name: { type: 'string', description: 'The name of the story.' },
						slug: { type: 'string', description: 'The slug of the story.' },
						parent_id: {
							type: 'number',
							description:
								"The ID of the story's parent folder. Set to `0` for root-level stories.",
						},
						content: {
							description:
								'The blocks and fields that make up the story. It must be an object at the root level with a `component` property holding the technical name of the content type. Every nested component or custom field type object needs a `_uid` property, and nested components are nested in arrays.',
						},
						is_folder: {
							type: 'boolean',
							description: 'Set to `true` to create a folder instead of a story.',
						},
						is_startpage: {
							type: 'boolean',
							description:
								'Set to `true` to define the story as the root story of its parent folder.',
						},
						path: {
							type: 'string',
							description:
								"The **Real path** defined in the story's configuration. An empty value clears the path. Omitting this field may also clear it, so send the current value to keep it.",
						},
						default_root: {
							type: 'string',
							description:
								'The technical name of the content type block used as the default for stories in this folder. An empty value clears the default root. Omitting this field may also clear it, so send the current value to keep it.',
						},
						disable_fe_editor: {
							type: 'boolean',
							description: 'Set to `true` to disable the Visual Editor.',
						},
						meta_data: {
							description:
								'Non-editable data that is maintained exclusively with the Management API. Pass a JSON object. An empty value clears the meta data. Omitting this field may also clear it, so send the current value to keep it.',
						},
						tag_list: {
							type: 'array',
							description:
								'The tags assigned to the story. An empty list removes all tags. Omitting this field may also remove all tags, so send the current tags to keep them.',
							items: { type: 'string', description: 'The name of a tag.' },
						},
						position: {
							type: 'number',
							description: 'The numeric position of the story in its folder.',
						},
						sort_by_date: {
							type: 'string',
							description:
								"The date defined in the story's configuration, used with the Content Delivery API `sort_by` parameter.",
						},
						translated_slugs_attributes: {
							type: 'array',
							description:
								'Creates, updates, or deletes translated slugs. Requires the Translatable Slugs app. Omit `id` on create, and set `id` on update and delete. An empty list changes nothing.',
							items: {
								type: 'object',
								description: 'A translated slug to create, update, or delete.',
								properties: {
									id: {
										type: 'number',
										description:
											'The numeric ID of the translated slug. Omit on create, required on update and delete.',
									},
									lang: {
										type: 'string',
										description: 'The ISO code of the language.',
									},
									slug: {
										type: 'string',
										description: 'The translated slug of the story.',
									},
									name: {
										type: 'string',
										description: 'The translated name of the story.',
									},
									published: {
										type: 'boolean',
										description: 'Whether the translation is published.',
									},
									_destroy: {
										type: 'boolean',
										description:
											'Set to `true` together with the existing `id` to delete the translated slug. Ignored on create and update.',
									},
								},
								required: [],
							},
						},
					},
					required: [],
				},
				group_id: {
					type: 'string',
					description:
						'A group ID (UUID) shared between stories defined as alternates. Set it to the `group_id` of the story, or stories, that should be the alternates of this story. An empty value clears the group. Omitting this field may also clear it, so send the current value to keep it.',
				},
				force_update: {
					type: 'string',
					description:
						'Set to `1` to force an update of a locked story. A story is locked when another user edits it, and forcing an update causes a content conflict. It has no effect if the story is locked as part of a workflow stage.',
					default: '',
					enum: ['', '1'],
				},
				release_id: { type: 'number', description: 'The numeric ID of a release.' },
				publish: {
					type: 'boolean',
					description:
						'Set to `true` to publish the story. Setting it to `false` saves the changes without publishing, and does not unpublish a story that is already published. Use the unpublishAStory endpoint for that.',
				},
				lang: {
					type: 'string',
					description:
						'The language code to publish the story individually. It must be enabled in **Settings** > **Internationalization**.',
				},
			},
			required: ['space_id', 'story_id'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				story: {
					type: 'object',
					description: 'The updated story.',
					properties: {
						id: { type: 'number', description: 'The numeric ID of the story.' },
						name: { type: 'string', description: 'The name of the story.' },
						parent_id: {
							type: 'number',
							description:
								"The ID of the story's parent folder. `0` for root-level stories.",
						},
						group_id: {
							type: 'string',
							description: 'A UUID shared between stories defined as alternates.',
						},
						alternates: {
							type: 'array',
							description:
								'Minimal story objects defined as alternates of the story, usually for internationalization or variants.',
							items: {
								type: 'object',
								description: 'A story defined as an alternate of the story.',
								properties: {
									id: {
										type: 'number',
										description: 'The numeric ID of the story.',
									},
									name: { type: 'string', description: 'The name of the story.' },
									slug: { type: 'string', description: 'The slug of the story.' },
									published: {
										type: 'boolean',
										description: 'Whether the story is currently published.',
									},
									full_slug: {
										type: 'string',
										description:
											'The full slug of the story, which combines the parent folders and the story slug.',
									},
									is_folder: {
										type: 'boolean',
										description: 'Whether the content entry is a folder.',
									},
									parent_id: {
										type: 'number',
										description:
											"The ID of the story's parent folder. `0` for root-level stories.",
									},
								},
								required: [],
							},
						},
						created_at: {
							type: 'string',
							description: 'The creation date and time (ISO UTC timestamp).',
						},
						deleted_at: {
							type: 'string',
							description: 'The deletion date and time (ISO UTC timestamp).',
						},
						sort_by_date: {
							type: 'string',
							description:
								"The date defined in the story's configuration (ISO UTC timestamp).",
						},
						tag_list: {
							type: 'array',
							description: 'The tags assigned to the story.',
							items: { type: 'string', description: 'The name of a tag.' },
						},
						updated_at: {
							type: 'string',
							description: 'The latest update date and time (ISO UTC timestamp).',
						},
						published_at: {
							type: 'string',
							description: 'The latest publishing date and time (ISO UTC timestamp).',
						},
						uuid: { type: 'string', description: 'The UUID of the story.' },
						is_folder: {
							type: 'boolean',
							description: 'Whether the content entry is a folder.',
						},
						content: {
							description:
								"The blocks and fields that make up the story's content. Includes a `component` property with the technical name of the content type.",
						},
						translated_stories: {
							type: 'array',
							description: 'The translated versions of the story.',
							items: { description: 'A translated version of the story.' },
						},
						is_scheduled: {
							description:
								'Whether the story is scheduled for publishing. `null` when it is not scheduled.',
						},
						ideas: {
							type: 'array',
							description: 'The ideas linked to the story.',
							items: { description: 'An idea linked to the story.' },
						},
						variant_type: {
							description:
								'The variant type of the story. `null` when the story is not a variant.',
						},
						taxonomy_terms: {
							type: 'array',
							description: 'The taxonomy terms assigned to the story.',
							items: { description: 'A taxonomy term assigned to the story.' },
						},
						experiment_ids: {
							type: 'array',
							description: 'The IDs of the experiments the story takes part in.',
							items: { description: 'The ID of an experiment.' },
						},
						assigned_users_per_language: {
							type: 'object',
							description: 'The users assigned to the story, grouped by language.',
							properties: {},
							required: [],
							additionalProperties: true,
						},
						published: {
							type: 'boolean',
							description: 'Whether the story is currently published.',
						},
						slug: { type: 'string', description: 'The slug of the story.' },
						path: {
							type: 'string',
							description: "The **Real path** defined in the story's configuration.",
						},
						full_slug: {
							type: 'string',
							description:
								'The full slug of the story, which combines the parent folders and the story slug.',
						},
						default_root: {
							type: 'string',
							description:
								'The technical name of the content type block used as the default for stories in this folder.',
						},
						disable_fe_editor: {
							type: 'boolean',
							description: 'Whether the Visual Editor is disabled.',
						},
						parent: {
							type: 'object',
							description:
								"A subset of the story's parent folder, resolved from `parent_id`.",
							properties: {
								id: {
									type: 'number',
									description: 'The numeric ID of the parent folder.',
								},
								slug: {
									type: 'string',
									description: 'The slug of the parent folder.',
								},
								name: {
									type: 'string',
									description: 'The name of the parent folder.',
								},
								disable_fe_editor: {
									type: 'boolean',
									description:
										'Whether the Visual Editor is disabled for the folder.',
								},
								uuid: {
									type: 'string',
									description: 'The UUID of the parent folder.',
								},
								disble_fe_editor: {
									type: 'boolean',
									description:
										'Mirrors `disable_fe_editor`. The Storyblok API returns this misspelled property alongside the correct one.',
								},
							},
							required: [],
						},
						is_startpage: {
							type: 'boolean',
							description:
								'Whether the story is the root story of its parent folder.',
						},
						unpublished_changes: {
							type: 'boolean',
							description: 'Whether the story has unpublished changes.',
						},
						meta_data: {
							type: 'object',
							description:
								'Non-editable data that is maintained exclusively with the Management API.',
							properties: {},
							required: [],
							additionalProperties: true,
						},
						imported_at: {
							type: 'string',
							description: 'The latest import date and time (ISO UTC timestamp).',
						},
						pinned: {
							type: 'boolean',
							description:
								'A legacy UI feature replaced by `favourite_for_user_ids`.',
						},
						breadcrumbs: {
							type: 'array',
							description:
								'The folders the story is in, as a subset of the Content Delivery API links.',
							items: {
								type: 'object',
								description: 'A folder the story is in.',
								properties: {
									id: {
										type: 'number',
										description: 'The numeric ID of the folder.',
									},
									name: {
										type: 'string',
										description: 'The name of the folder.',
									},
									parent_id: {
										type: 'number',
										description: "The ID of the folder's parent folder.",
									},
									disable_fe_editor: {
										type: 'boolean',
										description:
											'Whether the Visual Editor is disabled for all entries in the folder.',
									},
									path: {
										type: 'string',
										description:
											"The **Real path** defined in the folder's configuration.",
									},
									slug: {
										type: 'string',
										description: 'The slug of the folder.',
									},
									disble_fe_editor: {
										type: 'boolean',
										description:
											'Mirrors `disable_fe_editor`. The Storyblok API returns this misspelled property alongside the correct one.',
									},
									translated_slugs: {
										type: 'array',
										description:
											'The translated slugs of the folder. Requires the Translatable Slugs app.',
										items: {
											type: 'object',
											description: 'A translated slug of the folder.',
											properties: {
												id: {
													type: 'number',
													description:
														'The numeric ID of the translated slug.',
												},
												lang: {
													type: 'string',
													description: 'The ISO code of the language.',
												},
												slug: {
													type: 'string',
													description:
														'The translated slug of the story.',
												},
												name: {
													type: 'string',
													description:
														'The translated name of the story.',
												},
												published: {
													type: 'boolean',
													description:
														'Whether the translation is currently published.',
												},
											},
											required: [],
										},
									},
								},
								required: [],
							},
						},
						first_published_at: {
							type: 'string',
							description: 'The first publishing date and time (ISO UTC timestamp).',
						},
						last_author: {
							type: 'object',
							description: 'The last user who interacted with the story.',
							properties: {
								id: { type: 'number', description: 'The numeric ID of the user.' },
								userid: {
									type: 'string',
									description: 'The user ID of the collaborator.',
								},
								friendly_name: {
									type: 'string',
									description: 'The friendly name of the collaborator.',
								},
								avatar: {
									type: 'string',
									description: 'The avatar of the collaborator.',
								},
							},
							required: [],
						},
						last_author_id: {
							type: 'number',
							description:
								'The numeric ID of the last user who interacted with the story.',
						},
						user_ids: {
							type: 'array',
							description: 'The IDs of the users assigned to a workflow stage.',
							items: { type: 'number', description: 'The numeric ID of a user.' },
						},
						space_role_ids: {
							type: 'array',
							description: 'The IDs of the space roles assigned to a workflow stage.',
							items: {
								type: 'number',
								description: 'The numeric ID of a space role.',
							},
						},
						translated_slugs: {
							type: 'array',
							description:
								'The translated slugs of the story. Requires the Translatable Slugs app.',
							items: {
								type: 'object',
								description: 'A translated slug of the story.',
								properties: {
									id: {
										type: 'number',
										description: 'The numeric ID of the translated slug.',
									},
									lang: {
										type: 'string',
										description: 'The ISO code of the language.',
									},
									slug: {
										type: 'string',
										description: 'The translated slug of the story.',
									},
									name: {
										type: 'string',
										description: 'The translated name of the story.',
									},
									published: {
										type: 'boolean',
										description:
											'Whether the translation is currently published.',
									},
								},
								required: [],
							},
						},
						localized_paths: {
							type: 'array',
							description:
								'The localized paths of the story. Requires the Translatable Slugs app.',
							items: {
								type: 'object',
								description: 'A localized path of the story.',
								properties: {
									path: {
										type: 'string',
										description:
											'The full translated slug of the story, which combines the parent folders and the story slug.',
									},
									name: {
										type: 'string',
										description: 'The translated name of the story.',
									},
									lang: {
										type: 'string',
										description: 'The ISO code of the language.',
									},
									published: {
										type: 'boolean',
										description:
											'Whether the translation is currently published.',
									},
								},
								required: [],
							},
						},
						position: {
							type: 'number',
							description: 'The position of the story in its folder.',
						},
						release_ids: {
							type: 'array',
							description:
								'The IDs of the releases associated with the story. Requires the Releases app.',
							items: { type: 'number', description: 'The numeric ID of a release.' },
						},
						current_version_id: {
							type: 'number',
							description:
								"The version ID of the story's latest content within the release. Requires the Releases app.",
						},
						base_version_id: {
							type: 'number',
							description:
								"The version ID of the story's content when it was first added to the release. Requires the Releases app.",
						},
						main_version_id: {
							type: 'number',
							description:
								"The version ID of the story's current content outside the release. Requires the Releases app.",
						},
						scheduled_dates: {
							type: 'string',
							description:
								'The scheduled publishing date and time (ISO UTC timestamp).',
						},
						stage: {
							type: 'object',
							description: "The story's current workflow stage.",
							properties: {
								workflow_id: {
									type: 'number',
									description: 'The numeric ID of the current workflow.',
								},
								workflow_stage_id: {
									type: 'number',
									description: 'The numeric ID of the current workflow stage.',
								},
								story_id: {
									type: 'number',
									description: 'The numeric ID of the story.',
								},
								due_date: {
									type: 'string',
									description:
										'The date and time the story should move to the next workflow stage (ISO UTC timestamp).',
								},
								created_at: {
									type: 'string',
									description:
										'The workflow creation date and time (ISO UTC timestamp).',
								},
							},
							required: [],
						},
						publish_at: {
							type: 'string',
							description:
								'The date and time the story is scheduled to be published.',
						},
						expire_at: {
							type: 'string',
							description: 'The date and time the story is scheduled to expire.',
						},
						stages: { description: 'The workflow stages of the story.' },
						disble_fe_editor: {
							type: 'boolean',
							description:
								'Mirrors `disable_fe_editor`. The Storyblok API returns this misspelled property alongside the correct one.',
						},
						content_type: {
							type: 'string',
							description: 'The technical name of the content type of the story.',
						},
						can_not_view: {
							description:
								'Whether the current user can not view the story because of role permissions. `null` when there is no restriction.',
						},
						story_schedulings_count: {
							type: 'number',
							description: 'The number of schedulings of the story.',
						},
						favourite_for_user_ids: {
							type: 'array',
							description: 'The IDs of the users who saved the story as a favorite.',
							items: { type: 'number', description: 'The numeric ID of a user.' },
						},
					},
					required: [],
				},
			},
			required: [],
		},
	},
];
