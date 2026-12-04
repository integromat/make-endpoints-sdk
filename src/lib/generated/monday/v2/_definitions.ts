// Generated file. Do not edit by hand.
import type { EndpointDefinition } from '../../../shared.ts';

export const definitions: EndpointDefinition[] = [
	{
		appName: 'monday',
		appVersion: 2,
		endpointName: 'addUsersToBoard',
		label: 'Add users to a board',
		description: 'Subscribes users to a board as subscribers or owners.',
		context:
			'---\nname: addUsersToBoard\ndescription: Subscribes users to a board as subscribers or owners.\n---\n\nWraps the `add_users_to_board` mutation ([docs](https://developer.monday.com/api-reference/reference/users#add-users-to-board)). Returns `{ "add_users_to_board": [...] }` — the affected users.\n\n- `kind` sets the users\' role: `owner` makes them board owners (owners are also subscribers); `subscriber` — the default when `kind` is omitted — makes them plain subscribers and removes the owner role from a user who was an owner. Repeating the same call for the same users is safe and leaves the board unchanged.\n- Do not pass the connection\'s own user: the board creator is already an owner and subscriber, and re-adding them as `subscriber` drops their owner rights, after which every further call for that board fails with `403 USER_UNAUTHORIZED`.\n- Users must already exist in the account; invite new people via the monday.com UI or `invite_users` through `arbitraryCall`.\n- Adding teams is a separate mutation (`add_teams_to_board`), available via `arbitraryCall`.\n',
		accounts: { monday: { scope: [] } },
		annotations: {
			readOnlyHint: false,
			destructiveHint: false,
			idempotentHint: true,
			openWorldHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				board_id: { type: 'string', description: "The board's unique identifier." },
				user_ids: {
					type: 'array',
					description: 'The unique identifiers of the users to add to the board.',
					items: { type: 'string', description: "A user's unique identifier." },
				},
				kind: {
					type: 'string',
					description:
						"The users' role on the board; monday treats an omitted value as `subscriber`. The role is set, not added: `subscriber` on a current owner removes their owner role.",
					default: '',
					enum: ['', 'subscriber', 'owner'],
				},
			},
			required: ['board_id', 'user_ids'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				add_users_to_board: {
					type: 'array',
					description: 'The users that were added.',
					items: {
						type: 'object',
						description: 'An added user.',
						properties: {
							id: { type: 'string', description: "The user's unique identifier." },
							name: { type: 'string', description: "The user's name." },
							email: { type: 'string', description: "The user's email." },
							url: { type: 'string', description: "The user's profile URL." },
							phone: { type: 'string', description: "The user's phone number." },
							mobile_phone: {
								type: 'string',
								description: "The user's mobile phone number.",
							},
							location: { type: 'string', description: "The user's location." },
							country_code: {
								type: 'string',
								description: "The user's country code.",
							},
							birthday: {
								type: 'string',
								description: "The user's date of birth (YYYY-MM-DD).",
							},
							created_at: {
								type: 'string',
								description: "The user's creation date.",
							},
							join_date: {
								type: 'string',
								description: 'The date the user joined the account.',
							},
							last_activity: {
								type: 'string',
								description: 'The last date and time the user was active.',
							},
							enabled: {
								type: 'boolean',
								description: 'Whether the user is enabled.',
							},
							is_admin: {
								type: 'boolean',
								description: 'Whether the user is an admin.',
							},
							is_guest: {
								type: 'boolean',
								description: 'Whether the user is a guest.',
							},
							is_pending: {
								type: 'boolean',
								description: "Whether the user hasn't confirmed their email yet.",
							},
							is_view_only: {
								type: 'boolean',
								description: 'Whether the user is a viewer.',
							},
							is_verified: {
								type: 'boolean',
								description: 'Whether the user verified their email.',
							},
							current_language: {
								type: 'string',
								description: "The user's language.",
							},
							time_zone_identifier: {
								type: 'string',
								description: "The user's IANA timezone identifier.",
							},
							utc_hours_diff: {
								type: 'number',
								description: "The user's UTC offset in hours.",
							},
							photo_original: {
								type: 'string',
								description: "The URL of the user's photo in its original size.",
							},
							photo_small: {
								type: 'string',
								description:
									"The URL of the user's photo in small size (150x150 px).",
							},
							photo_thumb: {
								type: 'string',
								description:
									"The URL of the user's photo in thumbnail size (100x100 px).",
							},
							photo_thumb_small: {
								type: 'string',
								description:
									"The URL of the user's photo in small thumbnail size (50x50 px).",
							},
							photo_tiny: {
								type: 'string',
								description: "The URL of the user's photo in tiny size (30x30 px).",
							},
							sign_up_product_kind: {
								type: 'string',
								description: 'The product the user first signed up to.',
							},
							account: {
								type: 'object',
								description: "The user's account.",
								properties: {
									id: {
										type: 'string',
										description: "The account's unique identifier.",
									},
									name: { type: 'string', description: "The account's name." },
									slug: {
										type: 'string',
										description: "The account's slug (subdomain).",
									},
									tier: { type: 'string', description: "The account's tier." },
									country_code: {
										type: 'string',
										description: "The account's country code.",
									},
								},
								required: [],
							},
							out_of_office: {
								type: 'object',
								description: "The user's out-of-office status.",
								properties: {
									active: {
										type: 'boolean',
										description: 'Whether out-of-office is active.',
									},
									disable_notifications: {
										type: 'boolean',
										description:
											'Whether notifications are disabled while out of office.',
									},
									start_date: { type: 'string', description: 'The start date.' },
									end_date: { type: 'string', description: 'The end date.' },
									type: {
										type: 'string',
										description: 'The out-of-office type.',
									},
								},
								required: [],
							},
							teams: {
								type: 'array',
								description: "The user's teams.",
								items: {
									type: 'object',
									description: 'A team the user belongs to.',
									properties: {
										id: {
											type: 'string',
											description: "The team's unique identifier.",
										},
										name: { type: 'string', description: "The team's name." },
										picture_url: {
											type: 'string',
											description: "The team's picture URL.",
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
	},
	{
		appName: 'monday',
		appVersion: 2,
		endpointName: 'arbitraryCall',
		label: 'Arbitrary call',
		description: 'Performs an arbitrary authorized API call.',
		context:
			'---\nname: arbitraryCall\ndescription: Performs an arbitrary authorized API call.\n---\n\nThis Endpoint is not scoped to a single operation — it forwards an arbitrary GraphQL document (query or mutation), its variables and an optional operation name to the monday.com API, mirroring the "Execute a GraphQL Query" module.\n\nAll requests are `POST https://api.monday.com/v2`. Authentication is handled automatically via the app\'s connection. The `API-Version` header defaults to `2025-10`; override it with the API version parameter when you need a newer schema (for example `aggregate` requires `2026-04` or later). See [API versioning](https://developer.monday.com/api-reference/docs/api-versioning).\n\nExample — list the first 10 boards:\n\n```graphql\nquery ($limit: Int) { boards(limit: $limit) { id name } }\n```\n\nwith variables `{"limit": 10}` — a JSON object keyed by variable name, exactly as GraphQL expects it.\n\nThe output is the raw HTTP response: `body.data` holds the result, `body.errors` any GraphQL errors, `body.extensions.request_id` the request identifier for support. GraphQL errors and HTTP errors (rate limits, complexity budget exhaustion) are raised as endpoint errors.\n\nRefer to the [monday.com API reference](https://developer.monday.com/api-reference/reference) for available queries, mutations, arguments and response schemas.\n',
		accounts: { monday: { scope: [] } },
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
						'The GraphQL query or mutation document. For example, `query { me { id name email } }`. Use `$variables` in the document and pass their values in the Variables parameter.',
				},
				variables: {
					description:
						'The GraphQL variables as a JSON object keyed by variable name (without the leading `$`), e.g. `{"board_id": 1234567890, "limit": 10}`. Omit it when the document declares no variables.',
				},
				operationName: {
					type: 'string',
					description:
						'The name of the operation to execute when the document contains multiple named operations.',
				},
				apiVersion: {
					type: 'string',
					description:
						'The monday.com API version sent in the `API-Version` header, e.g. `2026-04`. Defaults to `2025-10`. See [API versioning](https://developer.monday.com/api-reference/docs/api-versioning).',
				},
			},
			required: ['query'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				body: {
					description:
						'The HTTP response body — the GraphQL envelope with `data`, optional `errors` and `extensions.request_id`.',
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
		appName: 'monday',
		appVersion: 2,
		endpointName: 'archiveItem',
		label: 'Archive an item',
		description: 'Archives an item or subitem and its nested subitems.',
		context:
			'---\nname: archiveItem\ndescription: Archives an item or subitem and its nested subitems.\n---\n\nWraps the `archive_item` mutation ([docs](https://developer.monday.com/api-reference/reference/items)).\n\n- Archived items disappear from the board but stay readable by ID with `getItem`; they can be unarchived from the monday.com UI.\n- The reply carries the new `state: archived`; repeating the call on an archived item succeeds and returns the same.\n',
		accounts: { monday: { scope: [] } },
		annotations: {
			readOnlyHint: false,
			destructiveHint: true,
			idempotentHint: true,
			openWorldHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				item_id: {
					type: 'string',
					description: 'The unique identifier of the item or subitem to archive.',
				},
			},
			required: ['item_id'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				id: { type: 'string', description: "The archived item's unique identifier." },
				name: { type: 'string', description: "The archived item's name." },
				state: {
					type: 'string',
					description: "The item's state after the operation (`archived`).",
				},
			},
			required: [],
		},
	},
	{
		appName: 'monday',
		appVersion: 2,
		endpointName: 'changeMultipleColumnValues',
		label: 'Change multiple column values',
		description: 'Updates one or more column values of an item.',
		context:
			'---\nname: changeMultipleColumnValues\ndescription: Updates one or more column values of an item.\n---\n\nWraps the `change_multiple_column_values` mutation ([docs](https://developer.monday.com/api-reference/reference/columns#change-multiple-column-values)) and returns the updated item.\n\n- Only the columns present in `column_values` are changed; other columns keep their values. Pass `null` (or `{}`) to clear a column.\n- Works for items and subitems (use the subitems board ID for subitems).\n- Mixed simple and JSON values are allowed: `{"status": "Done", "date4": {"date": "2024-01-31", "time": "09:00:00"}}`. Date `time` is UTC — the returned `time`/`text` are converted to the user\'s time zone while `value` keeps the UTC input. monday does not validate dates: an impossible date or time is stored and reads back as an empty date, so send only valid ISO values.\n- Items are returned with their column values (common fields `id`, `type`, `text`, `value` plus type-specific fields such as `label`, `date`, `persons_and_teams`, `linked_item_ids` plus `linked_items { id name updated_at }` for connect-boards/dependency columns, and `history[]` sessions for time-tracking columns), their group, creator, subscribers, assets and subitem references. Updates are not included — use `listItemUpdates`.\n- Nested `subitems` carry only `id` and `name`; `parent_item` (subitems only, `null` otherwise) carries `id`, `name` and `board.id`. Read the full objects with `getItem`.\n',
		accounts: { monday: { scope: [] } },
		annotations: {
			readOnlyHint: false,
			destructiveHint: false,
			idempotentHint: true,
			openWorldHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				board_id: {
					type: 'string',
					description: 'The unique identifier of the board that contains the item.',
				},
				item_id: { type: 'string', description: "The item's unique identifier." },
				column_values: {
					description:
						'The column values as a JSON object or a JSON-encoded string (either form is sent to monday as a JSON string) keyed by column ID, e.g. `{"status": {"label": "Done"}, "date4": {"date": "2024-01-31"}, "text": "Hello"}`. Simple string values are accepted for most column types (e.g. `{"status": "Done"}`). See the [column types reference](https://developer.monday.com/api-reference/reference/column-types-reference) for each type\'s format. Date columns take a valid `YYYY-MM-DD` `date` and an optional `HH:MM:SS` `time` in UTC (monday shows it in the user\'s time zone); invalid dates or times are not rejected — they are stored but read back as an empty date. To clear a column send `null` or an empty object for it, e.g. `{"status": null}`.',
				},
				create_labels_if_missing: {
					type: 'boolean',
					description:
						'Creates status/dropdown labels that do not exist yet. Requires permission to change the board structure.',
				},
			},
			required: ['board_id', 'item_id', 'column_values'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				id: { type: 'string', description: "The item's unique identifier." },
				name: { type: 'string', description: "The item's name." },
				state: {
					type: 'string',
					description: "The item's state: `active`, `archived` or `deleted`.",
				},
				url: { type: 'string', description: "The item's URL." },
				relative_link: { type: 'string', description: "The item's relative path." },
				email: {
					type: 'string',
					description: "The item's email address (send an email to it to add an update).",
				},
				created_at: { type: 'string', description: "The item's creation date." },
				updated_at: { type: 'string', description: 'The date the item was last updated.' },
				creator_id: {
					type: 'string',
					description:
						"The unique identifier of the item's creator. `null` if the item was created by default on the board.",
				},
				creator: {
					type: 'object',
					description: "The item's creator.",
					properties: {
						id: { type: 'string', description: "The user's unique identifier." },
						name: { type: 'string', description: "The user's name." },
						email: { type: 'string', description: "The user's email." },
						url: { type: 'string', description: "The user's profile URL." },
					},
					required: [],
				},
				board: {
					type: 'object',
					description: 'The board that contains the item.',
					properties: {
						id: { type: 'string', description: "The board's unique identifier." },
						name: { type: 'string', description: "The board's name." },
					},
					required: [],
				},
				group: {
					type: 'object',
					description: "The item's group.",
					properties: {
						id: { type: 'string', description: "The group's unique identifier." },
						color: { type: 'string', description: "The group's color." },
						position: {
							type: 'string',
							description: "The group's position on the board.",
						},
						archived: {
							type: 'boolean',
							description: 'Returns `true` if the group is archived.',
						},
						deleted: {
							type: 'boolean',
							description: 'Returns `true` if the group is deleted.',
						},
					},
					required: [],
				},
				parent_item: {
					type: 'object',
					description: "A subitem's parent item. `null` for top-level items.",
					properties: {
						id: { type: 'string', description: "The parent item's unique identifier." },
						name: { type: 'string', description: "The parent item's name." },
						board: {
							type: 'object',
							description: "The parent item's board.",
							properties: {
								id: {
									type: 'string',
									description: "The board's unique identifier.",
								},
							},
							required: [],
						},
					},
					required: [],
				},
				subitems: {
					type: 'array',
					description: "The item's subitems.",
					items: {
						type: 'object',
						description: 'A subitem reference.',
						properties: {
							id: { type: 'string', description: "The subitem's unique identifier." },
							name: { type: 'string', description: "The subitem's name." },
						},
						required: [],
					},
				},
				subscribers: {
					type: 'array',
					description: "The item's subscribers.",
					items: {
						type: 'object',
						description: 'A subscribed user.',
						properties: {
							id: { type: 'string', description: "The user's unique identifier." },
							name: { type: 'string', description: "The user's name." },
							email: { type: 'string', description: "The user's email." },
							url: { type: 'string', description: "The user's profile URL." },
						},
						required: [],
					},
				},
				column_values: {
					type: 'array',
					description:
						"The item's column values. Common fields are always present; type-specific fields are populated only for the matching column type.",
					items: {
						type: 'object',
						description: 'A single column value.',
						properties: {
							id: { type: 'string', description: "The column's unique identifier." },
							type: {
								type: 'string',
								description: "The column's type, e.g. `status`, `date`, `people`.",
							},
							text: {
								type: 'string',
								description:
									"The text representation of the column's value. Not every column type supports it (e.g. mirror and connect-boards columns return `display_value` instead).",
							},
							value: {
								type: 'string',
								description:
									'The column\'s raw value as a JSON-encoded string — parse it to get the structured value (e.g. `{"index":1}` for a status, `"7"` for a number). `null` when the column is empty.',
							},
							column: {
								type: 'object',
								description: 'The column the value belongs to.',
								properties: {
									id: {
										type: 'string',
										description: "The column's unique identifier.",
									},
								},
								required: [],
							},
							index: { type: 'number', description: 'Status: the label index.' },
							is_done: {
								type: 'boolean',
								description: 'Status: whether the label is marked as done.',
							},
							label: {
								type: 'string',
								description: 'Status / button: the label text.',
							},
							update_id: {
								type: 'string',
								description:
									'Status: the ID of the update attached to the status change.',
							},
							label_style: {
								type: 'object',
								description: 'Status: the label colors.',
								properties: {
									color: {
										type: 'string',
										description: 'The label color in hex format.',
									},
									border: {
										type: 'string',
										description: 'The label border color in hex format.',
									},
								},
								required: [],
							},
							date: {
								type: 'string',
								description: 'Date: the date in `YYYY-MM-DD` format.',
							},
							time: {
								type: 'string',
								description: 'Date: the time in `HH:mm:ss` format.',
							},
							icon: {
								type: 'string',
								description: 'Date: the icon set on the date.',
							},
							from: { type: 'string', description: 'Timeline: the start date.' },
							to: { type: 'string', description: 'Timeline: the end date.' },
							visualization_type: {
								type: 'string',
								description: 'Timeline: the visualization type (e.g. `milestone`).',
							},
							persons_and_teams: {
								type: 'array',
								description: 'People: the assigned users and teams.',
								items: {
									type: 'object',
									description: 'An assigned person or team.',
									properties: {
										id: {
											type: 'string',
											description:
												"The person's or team's unique identifier.",
										},
										kind: {
											type: 'string',
											description: '`person` or `team`.',
										},
									},
									required: [],
								},
							},
							display_value: {
								type: 'string',
								description:
									'Connect boards / dependency / mirror / subitems: the displayed value.',
							},
							linked_item_ids: {
								type: 'array',
								description:
									'Connect boards / dependency: the IDs of the linked items.',
								items: {
									type: 'string',
									description: "A linked item's unique identifier.",
								},
							},
							linked_items: {
								type: 'array',
								description: 'Connect boards / dependency: the linked items.',
								items: {
									type: 'object',
									description: 'A linked item.',
									properties: {
										id: {
											type: 'string',
											description: "The linked item's unique identifier.",
										},
										name: {
											type: 'string',
											description: "The linked item's name.",
										},
										updated_at: {
											type: 'string',
											description: 'When the linked item was last updated.',
										},
									},
									required: [],
								},
							},
							subitems_ids: {
								type: 'array',
								description: 'Subitems: the IDs of the subitems.',
								items: {
									type: 'string',
									description: "A subitem's unique identifier.",
								},
							},
							values: {
								type: 'array',
								description: 'Dropdown: the selected options.',
								items: {
									type: 'object',
									description: 'A selected dropdown option.',
									properties: {
										id: {
											type: 'string',
											description: "The option's unique identifier.",
										},
										label: {
											type: 'string',
											description: "The option's label.",
										},
									},
									required: [],
								},
							},
							url: { type: 'string', description: 'Link: the URL.' },
							url_text: { type: 'string', description: 'Link: the displayed text.' },
							number: { type: 'number', description: 'Numbers: the numeric value.' },
							symbol: { type: 'string', description: 'Numbers: the unit symbol.' },
							direction: {
								type: 'string',
								description: 'Numbers: the unit position, `left` or `right`.',
							},
							email: { type: 'string', description: 'Email: the address.' },
							phone: { type: 'string', description: 'Phone: the number.' },
							country_short_name: {
								type: 'string',
								description: 'Phone: the two-letter country code.',
							},
							checked: {
								type: 'boolean',
								description: 'Checkbox: whether it is checked.',
							},
							tag_ids: {
								type: 'array',
								description: 'Tags: the IDs of the assigned tags.',
								items: {
									type: 'number',
									description: "A tag's unique identifier.",
								},
							},
							tags: {
								type: 'array',
								description: 'Tags: the assigned tags.',
								items: {
									type: 'object',
									description: 'An assigned tag.',
									properties: {
										id: {
											type: 'string',
											description: "The tag's unique identifier.",
										},
										name: { type: 'string', description: "The tag's name." },
										color: { type: 'string', description: "The tag's color." },
									},
									required: [],
								},
							},
							files: {
								type: 'array',
								description: 'Files: the files in the column.',
								items: {
									type: 'object',
									description: 'A file, uploaded asset, link or doc.',
									properties: {
										__typename: {
											type: 'string',
											description:
												'`FileAssetValue` (uploaded file), `FileLinkValue` (external link) or `FileDocValue` (monday doc).',
										},
										asset_id: {
											type: 'string',
											description:
												"Uploaded file: the asset's unique identifier (use `listAssets` for URLs).",
										},
										file_id: {
											type: 'string',
											description:
												"Link / doc: the file's unique identifier.",
										},
										object_id: {
											type: 'string',
											description: "Doc: the doc's object identifier.",
										},
										name: { type: 'string', description: 'The file name.' },
										url: {
											type: 'string',
											description: 'Link / doc: the URL.',
										},
										kind: {
											type: 'string',
											description:
												'Link: `box`, `dropbox`, `google_drive`, `link` or `onedrive`.',
										},
										is_image: {
											type: 'boolean',
											description:
												'Uploaded file: whether the file is an image.',
										},
										created_at: {
											type: 'string',
											description: 'Uploaded file: when the file was added.',
										},
										creator_id: {
											type: 'string',
											description:
												'Uploaded file: the ID of the user who added it.',
										},
									},
									required: [],
								},
							},
							address: { type: 'string', description: 'Location: the full address.' },
							lat: { type: 'number', description: 'Location: latitude.' },
							lng: { type: 'number', description: 'Location: longitude.' },
							city: { type: 'string', description: 'Location: city.' },
							city_short: {
								type: 'string',
								description: 'Location: short city name.',
							},
							country: { type: 'string', description: 'Location: the country name.' },
							country_value: {
								type: 'object',
								description: 'Country column: the selected country.',
								properties: {
									code: {
										type: 'string',
										description: "The country's two-letter code.",
									},
									name: { type: 'string', description: "The country's name." },
								},
								required: [],
							},
							country_short: {
								type: 'string',
								description: 'Location: the two-letter country code.',
							},
							street: { type: 'string', description: 'Location: street.' },
							street_short: {
								type: 'string',
								description: 'Location: short street name.',
							},
							street_number: {
								type: 'string',
								description: 'Location: street number.',
							},
							street_number_short: {
								type: 'string',
								description: 'Location: short street number.',
							},
							place_id: {
								type: 'string',
								description: 'Location: the Google place ID.',
							},
							hour: { type: 'number', description: 'Hour: the hour (0–23).' },
							minute: { type: 'number', description: 'Hour: the minute (0–59).' },
							start_date: {
								type: 'string',
								description: 'Week: the first day of the week.',
							},
							end_date: {
								type: 'string',
								description: 'Week: the last day of the week.',
							},
							rating: { type: 'number', description: 'Rating: the rating value.' },
							duration: {
								type: 'number',
								description: 'Time tracking: the total duration in seconds.',
							},
							running: {
								type: 'boolean',
								description: 'Time tracking: whether the timer is running.',
							},
							started_at: {
								type: 'string',
								description: 'Time tracking: when the running session started.',
							},
							history: {
								type: 'array',
								description: 'Time tracking: the individual tracked sessions.',
								items: {
									type: 'object',
									description: 'One time-tracking session.',
									properties: {
										id: {
											type: 'string',
											description: "The session's unique identifier.",
										},
										status: {
											type: 'string',
											description:
												'The session status (e.g. `active`, `ended`).',
										},
										started_user_id: {
											type: 'string',
											description:
												'The ID of the user who started the session.',
										},
										ended_user_id: {
											type: 'string',
											description:
												'The ID of the user who ended the session.',
										},
										started_at: {
											type: 'string',
											description: 'When the session started.',
										},
										ended_at: {
											type: 'string',
											description: 'When the session ended.',
										},
										manually_entered_start_time: {
											type: 'boolean',
											description:
												'Whether the start time was entered manually.',
										},
										manually_entered_end_time: {
											type: 'boolean',
											description:
												'Whether the end time was entered manually.',
										},
										manually_entered_start_date: {
											type: 'boolean',
											description:
												'Whether the start date was entered manually.',
										},
										manually_entered_end_date: {
											type: 'boolean',
											description:
												'Whether the end date was entered manually.',
										},
										created_at: {
											type: 'string',
											description: 'When the session record was created.',
										},
										updated_at: {
											type: 'string',
											description:
												'When the session record was last updated.',
										},
									},
									required: [],
								},
							},
							vote_count: {
								type: 'number',
								description: 'Vote: the number of votes.',
							},
							voter_ids: {
								type: 'array',
								description: 'Vote: the IDs of the users who voted.',
								items: {
									type: 'string',
									description: "A voter's unique identifier.",
								},
							},
							created_at: {
								type: 'string',
								description: 'Creation log: when the item was created.',
							},
							creator_id: {
								type: 'string',
								description:
									'Creation log: the ID of the user who created the item.',
							},
							updated_at: {
								type: 'string',
								description: 'Last updated: when the item was last updated.',
							},
							updater_id: {
								type: 'string',
								description:
									'Last updated: the ID of the user who last updated the item.',
							},
							item_id: {
								type: 'string',
								description: "Item ID column: the item's unique identifier.",
							},
							color: {
								type: 'string',
								description: 'Color picker / button: the color in hex format.',
							},
							timezone: {
								type: 'string',
								description: 'World clock: the IANA timezone identifier.',
							},
							file: {
								type: 'object',
								description: 'monday doc: the linked doc file.',
								properties: {
									file_id: {
										type: 'string',
										description: "The doc file's unique identifier.",
									},
									object_id: {
										type: 'string',
										description: "The doc's object identifier.",
									},
									url: { type: 'string', description: "The doc's URL." },
								},
								required: [],
							},
						},
						required: [],
					},
				},
				assets: {
					type: 'array',
					description: "The item's files.",
					items: {
						type: 'object',
						description: 'A file attached to the item.',
						properties: {
							id: { type: 'string', description: "The asset's unique identifier." },
							name: { type: 'string', description: "The asset's file name." },
							url: {
								type: 'string',
								description:
									"The asset's URL (requires authentication to download).",
							},
							public_url: {
								type: 'string',
								description:
									"The asset's temporary public URL, valid for one hour.",
							},
							url_thumbnail: {
								type: 'string',
								description: "The URL of the asset's thumbnail.",
							},
							file_extension: {
								type: 'string',
								description: "The asset's file extension.",
							},
							file_size: {
								type: 'number',
								description: "The asset's size in bytes.",
							},
							original_geometry: {
								type: 'string',
								description: "The asset's original geometry (for images).",
							},
							created_at: {
								type: 'string',
								description: "The asset's creation date.",
							},
							uploaded_by: {
								type: 'object',
								description: 'The user who uploaded the asset.',
								properties: {
									id: {
										type: 'string',
										description: "The user's unique identifier.",
									},
									name: { type: 'string', description: "The user's name." },
									email: { type: 'string', description: "The user's email." },
									url: { type: 'string', description: "The user's profile URL." },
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
	},
	{
		appName: 'monday',
		appVersion: 2,
		endpointName: 'createBoard',
		label: 'Create a board',
		description: 'Creates a new board.',
		context:
			'---\nname: createBoard\ndescription: Creates a new board.\n---\n\nWraps the `create_board` mutation ([docs](https://developer.monday.com/api-reference/reference/boards)) and returns the created board.\n\n- Has an additional rate limit of 40 mutations per minute.\n- New boards contain default groups and sample items unless `empty` is `true` or a `template_id` is given.\n- `workspace_id` omitted → Main workspace. `folder_id` must belong to the target workspace.\n- Later structural changes: `createColumn`, `createGroup`, `addUsersToBoard`. Rename or re-describe with `update_board` through `arbitraryCall`.\n- Board objects carry the multi-level fields `hierarchy_type` (`classic` | `multi_level`), `access_level` and `object_type_unique_key`; each column carries `capabilities` (`calculated { function calculated_type }`, `visibility`) — populated on multi-level boards, `null` on classic boards.\n- `item_nickname` sets the item terminology of the board (returned as `item_terminology`): a `preset_type` such as `item`, or a custom `singular`/`plural` pair. Only these three fields exist on `ItemNicknameInput`.\n',
		accounts: { monday: { scope: [] } },
		annotations: {
			readOnlyHint: false,
			destructiveHint: false,
			idempotentHint: false,
			openWorldHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				board_name: { type: 'string', description: "The new board's name." },
				board_kind: {
					type: 'string',
					description: 'The type of board to create.',
					enum: ['public', 'private', 'share'],
				},
				description: { type: 'string', description: "The new board's description." },
				workspace_id: {
					type: 'string',
					description:
						'The unique identifier of the workspace to create the board in. Defaults to the Main workspace.',
				},
				folder_id: {
					type: 'string',
					description: 'The unique identifier of the folder to create the board in.',
				},
				template_id: {
					type: 'string',
					description:
						'The unique identifier of the template to create the board from. Personal template IDs are visible in the template preview with Developer Mode enabled in monday.labs; for built-in templates use the board ID of a board created from the template.',
				},
				board_owner_ids: {
					type: 'array',
					description:
						'The IDs of the users who will be board owners. The creating user is added automatically when omitted or when the board is private or shareable.',
					items: { type: 'string', description: "A user's unique identifier." },
				},
				board_owner_team_ids: {
					type: 'array',
					description: 'The IDs of the teams that will be board owners.',
					items: { type: 'string', description: "A team's unique identifier." },
				},
				board_subscriber_ids: {
					type: 'array',
					description: 'The IDs of the users who will subscribe to the board.',
					items: { type: 'string', description: "A user's unique identifier." },
				},
				board_subscriber_teams_ids: {
					type: 'array',
					description: 'The IDs of the teams that will subscribe to the board.',
					items: { type: 'string', description: "A team's unique identifier." },
				},
				empty: {
					type: 'boolean',
					description: 'Creates an empty board without the default groups and items.',
				},
				item_nickname: {
					type: 'object',
					description:
						'How items on the new board are named. Either give a `preset_type` (for example `item`) or a custom `singular` / `plural` pair. Fields left empty are not sent.',
					properties: {
						preset_type: {
							type: 'string',
							description:
								'A predefined item nickname, for example `item`. Leave empty when providing a custom singular/plural nickname.',
						},
						singular: {
							type: 'string',
							description:
								'Custom nickname for a single item, for example `Candidate`.',
						},
						plural: {
							type: 'string',
							description:
								'Custom nickname for multiple items, for example `Candidates`.',
						},
					},
					required: [],
				},
			},
			required: ['board_name', 'board_kind'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				id: { type: 'string', description: "The board's unique identifier." },
				name: { type: 'string', description: "The board's name." },
				description: { type: 'string', description: "The board's description." },
				state: {
					type: 'string',
					description: "The board's state: `active`, `archived` or `deleted`.",
				},
				board_kind: {
					type: 'string',
					description: "The board's type: `public`, `private` or `share`.",
				},
				type: {
					type: 'string',
					description:
						"The board's object type: `board`, `sub_items_board`, `document` or `custom_object`.",
				},
				hierarchy_type: {
					type: 'string',
					description: "The board's hierarchy type: `classic` or `multi_level`.",
				},
				access_level: {
					type: 'string',
					description:
						"The current user's permission level on the board: `edit` or `view`.",
				},
				object_type_unique_key: {
					type: 'string',
					description:
						"A unique identifier for the board's object type. Returns `null` for boards without a specific object type classification.",
				},
				permissions: {
					type: 'string',
					description:
						"The board's permissions: `everyone`, `collaborators`, `assignee` or `owners`.",
				},
				url: { type: 'string', description: "The board's URL." },
				updated_at: { type: 'string', description: 'The last time the board was updated.' },
				board_folder_id: {
					type: 'string',
					description:
						'The unique identifier of the folder that contains the board. `null` if the board is not in a folder.',
				},
				workspace_id: {
					type: 'string',
					description:
						"The unique identifier of the board's workspace. `null` for the Main workspace.",
				},
				item_terminology: {
					type: 'string',
					description:
						'The nickname for items on the board. Can be a predefined or custom value.',
				},
				items_count: { type: 'number', description: 'The number of items on the board.' },
				communication: {
					description: "The board's communication value (typically a meeting ID).",
				},
				creator: {
					type: 'object',
					description: "The board's creator.",
					properties: {
						id: { type: 'string', description: "The user's unique identifier." },
						name: { type: 'string', description: "The user's name." },
						email: { type: 'string', description: "The user's email." },
						url: { type: 'string', description: "The user's profile URL." },
					},
					required: [],
				},
				owners: {
					type: 'array',
					description: "The board's owners.",
					items: {
						type: 'object',
						description: 'A board owner.',
						properties: {
							id: { type: 'string', description: "The user's unique identifier." },
							name: { type: 'string', description: "The user's name." },
							email: { type: 'string', description: "The user's email." },
							url: { type: 'string', description: "The user's profile URL." },
						},
						required: [],
					},
				},
				subscribers: {
					type: 'array',
					description: "The board's subscribers.",
					items: {
						type: 'object',
						description: 'A board subscriber.',
						properties: {
							id: { type: 'string', description: "The user's unique identifier." },
							name: { type: 'string', description: "The user's name." },
							email: { type: 'string', description: "The user's email." },
							url: { type: 'string', description: "The user's profile URL." },
						},
						required: [],
					},
				},
				team_owners: {
					type: 'array',
					description: "The board's team owners.",
					items: {
						type: 'object',
						description: 'A team that owns the board.',
						properties: {
							id: { type: 'string', description: "The team's unique identifier." },
							name: { type: 'string', description: "The team's name." },
							picture_url: { type: 'string', description: "The team's picture URL." },
						},
						required: [],
					},
				},
				team_subscribers: {
					type: 'array',
					description:
						'The board\'s team subscribers. A value of `-1` indicates that the "everyone at account" team is subscribed.',
					items: {
						type: 'object',
						description: 'A team subscribed to the board.',
						properties: {
							id: { type: 'string', description: "The team's unique identifier." },
							name: { type: 'string', description: "The team's name." },
							picture_url: { type: 'string', description: "The team's picture URL." },
						},
						required: [],
					},
				},
				top_group: {
					type: 'object',
					description: 'The group at the top of the board.',
					properties: {
						id: { type: 'string', description: "The group's unique identifier." },
						color: { type: 'string', description: "The group's color." },
						position: {
							type: 'string',
							description: "The group's position on the board.",
						},
						archived: {
							type: 'boolean',
							description: 'Returns `true` if the group is archived.',
						},
						deleted: {
							type: 'boolean',
							description: 'Returns `true` if the group is deleted.',
						},
					},
					required: [],
				},
				workspace: {
					type: 'object',
					description:
						'The workspace that contains the board. `null` for the Main workspace.',
					properties: {
						id: { type: 'string', description: "The workspace's unique identifier." },
						name: { type: 'string', description: "The workspace's name." },
						kind: {
							type: 'string',
							description: "The workspace's kind: `open`, `closed` or `template`.",
						},
						description: {
							type: 'string',
							description: "The workspace's description.",
						},
					},
					required: [],
				},
				columns: {
					type: 'array',
					description: "The board's visible columns.",
					items: {
						type: 'object',
						description: 'A board column.',
						properties: {
							id: { type: 'string', description: "The column's unique identifier." },
							type: {
								type: 'string',
								description:
									"The column's type, e.g. `status`, `text`, `date`, `people`.",
							},
							description: {
								type: 'string',
								description: "The column's description.",
							},
							settings: {
								description:
									"The column's dynamic JSON settings, e.g. status labels or dropdown options.",
							},
							archived: {
								type: 'boolean',
								description: 'Returns `true` if the column is archived.',
							},
							width: { type: 'number', description: "The column's width in pixels." },
							capabilities: {
								type: 'object',
								description:
									"The column's capabilities (rollup metadata on multi-level boards).",
								properties: {
									calculated: {
										type: 'object',
										description:
											'Rollup configuration; `null` when the column has no rollup capability.',
										properties: {
											function: {
												type: 'string',
												description:
													'Aggregation function: `SUM`, `MIN`, `MAX`, `MIN_MAX`, `COUNT_KEYS` or `NONE`.',
											},
											calculated_type: {
												type: 'string',
												description:
													'Column type of the calculated value, e.g. `numbers` or `timeline`; `null` for status rollups.',
											},
										},
										required: [],
									},
									visibility: {
										type: 'string',
										description: 'Visibility capability of the column, if any.',
									},
								},
								required: [],
							},
						},
						required: [],
					},
				},
				groups: {
					type: 'array',
					description: "The board's visible groups.",
					items: {
						type: 'object',
						description: 'A board group.',
						properties: {
							id: { type: 'string', description: "The group's unique identifier." },
							color: { type: 'string', description: "The group's color." },
							position: {
								type: 'string',
								description: "The group's position on the board.",
							},
							archived: {
								type: 'boolean',
								description: 'Returns `true` if the group is archived.',
							},
							deleted: {
								type: 'boolean',
								description: 'Returns `true` if the group is deleted.',
							},
						},
						required: [],
					},
				},
				tags: {
					type: 'array',
					description: "The board's tags.",
					items: {
						type: 'object',
						description: 'A board tag.',
						properties: {
							id: { type: 'string', description: "The tag's unique identifier." },
							name: { type: 'string', description: "The tag's name." },
							color: { type: 'string', description: "The tag's color." },
						},
						required: [],
					},
				},
				views: {
					type: 'array',
					description: "The board's views.",
					items: {
						type: 'object',
						description: 'A board view.',
						properties: {
							id: { type: 'string', description: "The view's unique identifier." },
							name: { type: 'string', description: "The view's name." },
							type: { type: 'string', description: "The view's type." },
							settings: {
								description:
									"The view's settings as JSON. The structure varies by view type.",
							},
							settings_str: {
								type: 'string',
								description: "The view's settings as a JSON string.",
							},
							view_specific_data_str: {
								type: 'string',
								description:
									'Specific board view data as a JSON string (only supported for forms).',
							},
							source_view_id: {
								type: 'string',
								description:
									'The unique identifier of the original view this was duplicated from, if applicable.',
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
		appName: 'monday',
		appVersion: 2,
		endpointName: 'createColumn',
		label: 'Create a column',
		description: 'Creates a new column on a board.',
		context:
			'---\nname: createColumn\ndescription: Creates a new column on a board.\n---\n\nWraps the `create_column` mutation ([docs](https://developer.monday.com/api-reference/reference/columns)) and returns the created column.\n\n- `column_type` values follow the [column types reference](https://developer.monday.com/api-reference/reference/column-types-reference); read-only types such as `formula` or `auto_number` can be created but not written to.\n- `defaults` is type specific — for example status labels, dropdown options or a link default. Query `get_column_type_schema(type: <column_type>)` via `arbitraryCall` to see the accepted properties.\n- A custom `id` cannot be reused even after the column was deleted; the API rejects duplicates.\n- Requires the `boards:write` permission of the connected user; changing board structure needs board-owner rights on restricted boards.\n- `capabilities.calculated.function` controls rollup on multi-level boards (`SUM`, `MIN`, `MAX`, `MIN_MAX`, `COUNT_KEYS`, `NONE`). Omitted → default rollup for numbers/date/timeline/status columns on multi-level boards; `NONE` → no rollup. An empty object does not disable the default. See the [multi-level boards guide](https://developer.monday.com/api-reference/docs/working-with-multi-level-boards).\n',
		accounts: { monday: { scope: [] } },
		annotations: {
			readOnlyHint: false,
			destructiveHint: false,
			idempotentHint: false,
			openWorldHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				board_id: {
					type: 'string',
					description:
						'The unique identifier of the board where the new column should be created.',
				},
				column_type: {
					type: 'string',
					description:
						'The type of column to create. Determines which properties are valid in `defaults`.',
					enum: [
						'auto_number',
						'board_relation',
						'button',
						'checkbox',
						'color_picker',
						'country',
						'creation_log',
						'date',
						'dependency',
						'doc',
						'dropdown',
						'email',
						'file',
						'formula',
						'hour',
						'item_id',
						'last_updated',
						'link',
						'location',
						'long_text',
						'mirror',
						'numbers',
						'people',
						'phone',
						'progress',
						'rating',
						'status',
						'subtasks',
						'tags',
						'text',
						'time_tracking',
						'timeline',
						'vote',
						'week',
						'world_clock',
					],
				},
				description: { type: 'string', description: "The new column's description." },
				defaults: {
					description:
						'The new column\'s defaults as a JSON object or a JSON-encoded string (either form is sent to monday as a JSON string), e.g. `{"labels": {"1": "Done", "2": "Working on it"}}` for a status column. Validated against the column-type schema (`get_column_type_schema`).',
				},
				id: {
					type: 'string',
					description:
						'A user-specified unique identifier for the column. 1–20 characters, lowercase letters and underscores only, unique on the board and never reused. Auto-generated when omitted.',
					pattern: '^[a-z_]{1,20}$',
				},
				after_column_id: {
					type: 'string',
					description:
						'The unique identifier of the column after which the new column is created.',
				},
				capabilities: {
					type: 'object',
					description:
						'Rollup (calculated) capability of the new column — relevant on multi-level boards only. If omitted, number, date, timeline and status columns on multi-level boards get the default rollup function; pass `NONE` to create the column without rollup (an empty object does not disable it).',
					properties: {
						calculated: {
							type: 'object',
							description: 'Rollup configuration of the column.',
							properties: {
								function: {
									type: 'string',
									description:
										'Aggregation applied to child items. Supported per column type: numbers `SUM`/`MIN`/`MAX`; date `MIN`/`MAX`; timeline `MIN_MAX`; status `COUNT_KEYS`. `NONE` disables rollup while keeping the capability metadata.',
									default: '',
									enum: [
										'',
										'SUM',
										'MIN',
										'MAX',
										'MIN_MAX',
										'COUNT_KEYS',
										'NONE',
									],
								},
							},
							required: [],
						},
					},
					required: [],
				},
			},
			required: ['board_id', 'title', 'column_type'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				id: { type: 'string', description: "The column's unique identifier." },
				type: {
					type: 'string',
					description: "The column's type, e.g. `status`, `text`, `date`, `people`.",
				},
				description: { type: 'string', description: "The column's description." },
				settings: {
					description:
						"The column's dynamic JSON settings, e.g. status labels or dropdown options.",
				},
				archived: {
					type: 'boolean',
					description: 'Returns `true` if the column is archived.',
				},
				width: { type: 'number', description: "The column's width in pixels." },
				capabilities: {
					type: 'object',
					description:
						"The column's capabilities (rollup metadata on multi-level boards).",
					properties: {
						calculated: {
							type: 'object',
							description:
								'Rollup configuration; `null` when the column has no rollup capability.',
							properties: {
								function: {
									type: 'string',
									description:
										'Aggregation function: `SUM`, `MIN`, `MAX`, `MIN_MAX`, `COUNT_KEYS` or `NONE`.',
								},
								calculated_type: {
									type: 'string',
									description:
										'Column type of the calculated value, e.g. `numbers` or `timeline`; `null` for status rollups.',
								},
							},
							required: [],
						},
						visibility: {
							type: 'string',
							description: 'Visibility capability of the column, if any.',
						},
					},
					required: [],
				},
			},
			required: [],
		},
	},
	{
		appName: 'monday',
		appVersion: 2,
		endpointName: 'createGroup',
		label: 'Create a group',
		description: 'Creates a new empty group on a board.',
		context:
			'---\nname: createGroup\ndescription: Creates a new empty group on a board.\n---\n\nWraps the `create_group` mutation ([docs](https://developer.monday.com/api-reference/reference/groups)) and returns the created group.\n\n- Without positioning arguments the group is created at the top of the board.\n- The deprecated `position` argument is intentionally not exposed; use `relative_to` + `position_relative_method`.\n- Group colors must be one of the HEX values listed in the monday.com docs; other values are rejected.\n',
		accounts: { monday: { scope: [] } },
		annotations: {
			readOnlyHint: false,
			destructiveHint: false,
			idempotentHint: false,
			openWorldHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				board_id: { type: 'string', description: "The board's unique identifier." },
				group_name: {
					type: 'string',
					description: "The new group's name. Maximum of 255 characters.",
					maximum: 255,
				},
				group_color: {
					type: 'string',
					description:
						"The group's HEX color including the leading `#`, e.g. `#ff642e`. Only the [supported group colors](https://developer.monday.com/api-reference/reference/groups) are accepted.",
					pattern: '^#[0-9a-fA-F]{6}$',
				},
				relative_to: {
					type: 'string',
					description:
						'The unique identifier of the group the new group is positioned relative to. Combine with Position relative method.',
				},
				position_relative_method: {
					type: 'string',
					description:
						'`before_at` creates the group above `relative_to` (or at the bottom of the board when `relative_to` is omitted); `after_at` creates it below `relative_to` (or at the top when omitted).',
					default: '',
					enum: ['', 'before_at', 'after_at'],
				},
			},
			required: ['board_id', 'group_name'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				id: { type: 'string', description: "The group's unique identifier." },
				color: { type: 'string', description: "The group's color." },
				position: { type: 'string', description: "The group's position on the board." },
				archived: {
					type: 'boolean',
					description: 'Returns `true` if the group is archived.',
				},
				deleted: {
					type: 'boolean',
					description: 'Returns `true` if the group is deleted.',
				},
			},
			required: [],
		},
	},
	{
		appName: 'monday',
		appVersion: 2,
		endpointName: 'createItem',
		label: 'Create an item',
		description: 'Creates a new item on a board.',
		context:
			'---\nname: createItem\ndescription: Creates a new item on a board.\n---\n\nWraps the `create_item` mutation ([docs](https://developer.monday.com/api-reference/reference/items)) and returns the created item with its column values.\n\n- `column_values` is keyed by column ID. Each column type has its own JSON format (e.g. `{"date4": {"date": "2024-01-31"}}`, `{"people": {"personsAndTeams": [{"id": 123, "kind": "person"}]}}`, `{"board_relation": {"item_ids": [1, 2]}}`); most types also accept a simple string. Read the board\'s columns with `getBoard` first to get column IDs and types.\n- Status/dropdown labels must exist unless `create_labels_if_missing` is `true`.\n- For subitems use `createSubitem`.\n- The item is returned with its column values (common fields `id`, `type`, `text`, `value` plus type-specific fields such as `label`, `date`, `persons_and_teams`, `linked_item_ids` plus `linked_items { id name updated_at }` for connect-boards/dependency columns, and `history[]` sessions for time-tracking columns), its group, creator, subscribers and assets; `parent_item` is `null` and `subitems` is `[]` on a new item. Updates are not included — use `listItemUpdates`.',
		accounts: { monday: { scope: [] } },
		annotations: {
			readOnlyHint: false,
			destructiveHint: false,
			idempotentHint: false,
			openWorldHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				board_id: { type: 'string', description: "The board's unique identifier." },
				item_name: { type: 'string', description: "The new item's name." },
				group_id: {
					type: 'string',
					description:
						'The unique identifier of the group to create the item in. Defaults to the first active group.',
				},
				column_values: {
					description:
						'The column values as a JSON object or a JSON-encoded string (either form is sent to monday as a JSON string) keyed by column ID, e.g. `{"status": {"label": "Done"}, "date4": {"date": "2024-01-31"}, "text": "Hello"}`. Simple string values are accepted for most column types (e.g. `{"status": "Done"}`). See the [column types reference](https://developer.monday.com/api-reference/reference/column-types-reference) for each type\'s format. Date columns take a valid `YYYY-MM-DD` `date` and an optional `HH:MM:SS` `time` in UTC (monday shows it in the user\'s time zone); invalid dates or times are not rejected — they are stored but read back as an empty date.',
				},
				create_labels_if_missing: {
					type: 'boolean',
					description:
						'Creates status/dropdown labels that do not exist yet. Requires permission to change the board structure.',
				},
				relative_to: {
					type: 'string',
					description:
						'The unique identifier of an item on the same board to position the new item relative to. Must be used with Position relative method.',
				},
				position_relative_method: {
					type: 'string',
					description:
						'`before_at` creates the item above `relative_to` (or at the bottom of the group when `relative_to` is omitted); `after_at` creates it below (or at the top of the group).',
					default: '',
					enum: ['', 'before_at', 'after_at'],
				},
			},
			required: ['board_id', 'item_name'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				id: { type: 'string', description: "The item's unique identifier." },
				name: { type: 'string', description: "The item's name." },
				state: {
					type: 'string',
					description: "The item's state: `active`, `archived` or `deleted`.",
				},
				url: { type: 'string', description: "The item's URL." },
				relative_link: { type: 'string', description: "The item's relative path." },
				email: {
					type: 'string',
					description: "The item's email address (send an email to it to add an update).",
				},
				created_at: { type: 'string', description: "The item's creation date." },
				updated_at: { type: 'string', description: 'The date the item was last updated.' },
				creator_id: {
					type: 'string',
					description:
						"The unique identifier of the item's creator. `null` if the item was created by default on the board.",
				},
				creator: {
					type: 'object',
					description: "The item's creator.",
					properties: {
						id: { type: 'string', description: "The user's unique identifier." },
						name: { type: 'string', description: "The user's name." },
						email: { type: 'string', description: "The user's email." },
						url: { type: 'string', description: "The user's profile URL." },
					},
					required: [],
				},
				board: {
					type: 'object',
					description: 'The board that contains the item.',
					properties: {
						id: { type: 'string', description: "The board's unique identifier." },
						name: { type: 'string', description: "The board's name." },
					},
					required: [],
				},
				group: {
					type: 'object',
					description: "The item's group.",
					properties: {
						id: { type: 'string', description: "The group's unique identifier." },
						color: { type: 'string', description: "The group's color." },
						position: {
							type: 'string',
							description: "The group's position on the board.",
						},
						archived: {
							type: 'boolean',
							description: 'Returns `true` if the group is archived.',
						},
						deleted: {
							type: 'boolean',
							description: 'Returns `true` if the group is deleted.',
						},
					},
					required: [],
				},
				parent_item: {
					type: 'object',
					description: "A subitem's parent item. `null` for top-level items.",
					properties: {
						id: { type: 'string', description: "The parent item's unique identifier." },
						name: { type: 'string', description: "The parent item's name." },
						board: {
							type: 'object',
							description: "The parent item's board.",
							properties: {
								id: {
									type: 'string',
									description: "The board's unique identifier.",
								},
							},
							required: [],
						},
					},
					required: [],
				},
				subitems: {
					type: 'array',
					description: "The item's subitems.",
					items: {
						type: 'object',
						description: 'A subitem reference.',
						properties: {
							id: { type: 'string', description: "The subitem's unique identifier." },
							name: { type: 'string', description: "The subitem's name." },
						},
						required: [],
					},
				},
				subscribers: {
					type: 'array',
					description: "The item's subscribers.",
					items: {
						type: 'object',
						description: 'A subscribed user.',
						properties: {
							id: { type: 'string', description: "The user's unique identifier." },
							name: { type: 'string', description: "The user's name." },
							email: { type: 'string', description: "The user's email." },
							url: { type: 'string', description: "The user's profile URL." },
						},
						required: [],
					},
				},
				column_values: {
					type: 'array',
					description:
						"The item's column values. Common fields are always present; type-specific fields are populated only for the matching column type.",
					items: {
						type: 'object',
						description: 'A single column value.',
						properties: {
							id: { type: 'string', description: "The column's unique identifier." },
							type: {
								type: 'string',
								description: "The column's type, e.g. `status`, `date`, `people`.",
							},
							text: {
								type: 'string',
								description:
									"The text representation of the column's value. Not every column type supports it (e.g. mirror and connect-boards columns return `display_value` instead).",
							},
							value: {
								type: 'string',
								description:
									'The column\'s raw value as a JSON-encoded string — parse it to get the structured value (e.g. `{"index":1}` for a status, `"7"` for a number). `null` when the column is empty.',
							},
							column: {
								type: 'object',
								description: 'The column the value belongs to.',
								properties: {
									id: {
										type: 'string',
										description: "The column's unique identifier.",
									},
								},
								required: [],
							},
							index: { type: 'number', description: 'Status: the label index.' },
							is_done: {
								type: 'boolean',
								description: 'Status: whether the label is marked as done.',
							},
							label: {
								type: 'string',
								description: 'Status / button: the label text.',
							},
							update_id: {
								type: 'string',
								description:
									'Status: the ID of the update attached to the status change.',
							},
							label_style: {
								type: 'object',
								description: 'Status: the label colors.',
								properties: {
									color: {
										type: 'string',
										description: 'The label color in hex format.',
									},
									border: {
										type: 'string',
										description: 'The label border color in hex format.',
									},
								},
								required: [],
							},
							date: {
								type: 'string',
								description: 'Date: the date in `YYYY-MM-DD` format.',
							},
							time: {
								type: 'string',
								description: 'Date: the time in `HH:mm:ss` format.',
							},
							icon: {
								type: 'string',
								description: 'Date: the icon set on the date.',
							},
							from: { type: 'string', description: 'Timeline: the start date.' },
							to: { type: 'string', description: 'Timeline: the end date.' },
							visualization_type: {
								type: 'string',
								description: 'Timeline: the visualization type (e.g. `milestone`).',
							},
							persons_and_teams: {
								type: 'array',
								description: 'People: the assigned users and teams.',
								items: {
									type: 'object',
									description: 'An assigned person or team.',
									properties: {
										id: {
											type: 'string',
											description:
												"The person's or team's unique identifier.",
										},
										kind: {
											type: 'string',
											description: '`person` or `team`.',
										},
									},
									required: [],
								},
							},
							display_value: {
								type: 'string',
								description:
									'Connect boards / dependency / mirror / subitems: the displayed value.',
							},
							linked_item_ids: {
								type: 'array',
								description:
									'Connect boards / dependency: the IDs of the linked items.',
								items: {
									type: 'string',
									description: "A linked item's unique identifier.",
								},
							},
							linked_items: {
								type: 'array',
								description: 'Connect boards / dependency: the linked items.',
								items: {
									type: 'object',
									description: 'A linked item.',
									properties: {
										id: {
											type: 'string',
											description: "The linked item's unique identifier.",
										},
										name: {
											type: 'string',
											description: "The linked item's name.",
										},
										updated_at: {
											type: 'string',
											description: 'When the linked item was last updated.',
										},
									},
									required: [],
								},
							},
							subitems_ids: {
								type: 'array',
								description: 'Subitems: the IDs of the subitems.',
								items: {
									type: 'string',
									description: "A subitem's unique identifier.",
								},
							},
							values: {
								type: 'array',
								description: 'Dropdown: the selected options.',
								items: {
									type: 'object',
									description: 'A selected dropdown option.',
									properties: {
										id: {
											type: 'string',
											description: "The option's unique identifier.",
										},
										label: {
											type: 'string',
											description: "The option's label.",
										},
									},
									required: [],
								},
							},
							url: { type: 'string', description: 'Link: the URL.' },
							url_text: { type: 'string', description: 'Link: the displayed text.' },
							number: { type: 'number', description: 'Numbers: the numeric value.' },
							symbol: { type: 'string', description: 'Numbers: the unit symbol.' },
							direction: {
								type: 'string',
								description: 'Numbers: the unit position, `left` or `right`.',
							},
							email: { type: 'string', description: 'Email: the address.' },
							phone: { type: 'string', description: 'Phone: the number.' },
							country_short_name: {
								type: 'string',
								description: 'Phone: the two-letter country code.',
							},
							checked: {
								type: 'boolean',
								description: 'Checkbox: whether it is checked.',
							},
							tag_ids: {
								type: 'array',
								description: 'Tags: the IDs of the assigned tags.',
								items: {
									type: 'number',
									description: "A tag's unique identifier.",
								},
							},
							tags: {
								type: 'array',
								description: 'Tags: the assigned tags.',
								items: {
									type: 'object',
									description: 'An assigned tag.',
									properties: {
										id: {
											type: 'string',
											description: "The tag's unique identifier.",
										},
										name: { type: 'string', description: "The tag's name." },
										color: { type: 'string', description: "The tag's color." },
									},
									required: [],
								},
							},
							files: {
								type: 'array',
								description: 'Files: the files in the column.',
								items: {
									type: 'object',
									description: 'A file, uploaded asset, link or doc.',
									properties: {
										__typename: {
											type: 'string',
											description:
												'`FileAssetValue` (uploaded file), `FileLinkValue` (external link) or `FileDocValue` (monday doc).',
										},
										asset_id: {
											type: 'string',
											description:
												"Uploaded file: the asset's unique identifier (use `listAssets` for URLs).",
										},
										file_id: {
											type: 'string',
											description:
												"Link / doc: the file's unique identifier.",
										},
										object_id: {
											type: 'string',
											description: "Doc: the doc's object identifier.",
										},
										name: { type: 'string', description: 'The file name.' },
										url: {
											type: 'string',
											description: 'Link / doc: the URL.',
										},
										kind: {
											type: 'string',
											description:
												'Link: `box`, `dropbox`, `google_drive`, `link` or `onedrive`.',
										},
										is_image: {
											type: 'boolean',
											description:
												'Uploaded file: whether the file is an image.',
										},
										created_at: {
											type: 'string',
											description: 'Uploaded file: when the file was added.',
										},
										creator_id: {
											type: 'string',
											description:
												'Uploaded file: the ID of the user who added it.',
										},
									},
									required: [],
								},
							},
							address: { type: 'string', description: 'Location: the full address.' },
							lat: { type: 'number', description: 'Location: latitude.' },
							lng: { type: 'number', description: 'Location: longitude.' },
							city: { type: 'string', description: 'Location: city.' },
							city_short: {
								type: 'string',
								description: 'Location: short city name.',
							},
							country: { type: 'string', description: 'Location: the country name.' },
							country_value: {
								type: 'object',
								description: 'Country column: the selected country.',
								properties: {
									code: {
										type: 'string',
										description: "The country's two-letter code.",
									},
									name: { type: 'string', description: "The country's name." },
								},
								required: [],
							},
							country_short: {
								type: 'string',
								description: 'Location: the two-letter country code.',
							},
							street: { type: 'string', description: 'Location: street.' },
							street_short: {
								type: 'string',
								description: 'Location: short street name.',
							},
							street_number: {
								type: 'string',
								description: 'Location: street number.',
							},
							street_number_short: {
								type: 'string',
								description: 'Location: short street number.',
							},
							place_id: {
								type: 'string',
								description: 'Location: the Google place ID.',
							},
							hour: { type: 'number', description: 'Hour: the hour (0–23).' },
							minute: { type: 'number', description: 'Hour: the minute (0–59).' },
							start_date: {
								type: 'string',
								description: 'Week: the first day of the week.',
							},
							end_date: {
								type: 'string',
								description: 'Week: the last day of the week.',
							},
							rating: { type: 'number', description: 'Rating: the rating value.' },
							duration: {
								type: 'number',
								description: 'Time tracking: the total duration in seconds.',
							},
							running: {
								type: 'boolean',
								description: 'Time tracking: whether the timer is running.',
							},
							started_at: {
								type: 'string',
								description: 'Time tracking: when the running session started.',
							},
							history: {
								type: 'array',
								description: 'Time tracking: the individual tracked sessions.',
								items: {
									type: 'object',
									description: 'One time-tracking session.',
									properties: {
										id: {
											type: 'string',
											description: "The session's unique identifier.",
										},
										status: {
											type: 'string',
											description:
												'The session status (e.g. `active`, `ended`).',
										},
										started_user_id: {
											type: 'string',
											description:
												'The ID of the user who started the session.',
										},
										ended_user_id: {
											type: 'string',
											description:
												'The ID of the user who ended the session.',
										},
										started_at: {
											type: 'string',
											description: 'When the session started.',
										},
										ended_at: {
											type: 'string',
											description: 'When the session ended.',
										},
										manually_entered_start_time: {
											type: 'boolean',
											description:
												'Whether the start time was entered manually.',
										},
										manually_entered_end_time: {
											type: 'boolean',
											description:
												'Whether the end time was entered manually.',
										},
										manually_entered_start_date: {
											type: 'boolean',
											description:
												'Whether the start date was entered manually.',
										},
										manually_entered_end_date: {
											type: 'boolean',
											description:
												'Whether the end date was entered manually.',
										},
										created_at: {
											type: 'string',
											description: 'When the session record was created.',
										},
										updated_at: {
											type: 'string',
											description:
												'When the session record was last updated.',
										},
									},
									required: [],
								},
							},
							vote_count: {
								type: 'number',
								description: 'Vote: the number of votes.',
							},
							voter_ids: {
								type: 'array',
								description: 'Vote: the IDs of the users who voted.',
								items: {
									type: 'string',
									description: "A voter's unique identifier.",
								},
							},
							created_at: {
								type: 'string',
								description: 'Creation log: when the item was created.',
							},
							creator_id: {
								type: 'string',
								description:
									'Creation log: the ID of the user who created the item.',
							},
							updated_at: {
								type: 'string',
								description: 'Last updated: when the item was last updated.',
							},
							updater_id: {
								type: 'string',
								description:
									'Last updated: the ID of the user who last updated the item.',
							},
							item_id: {
								type: 'string',
								description: "Item ID column: the item's unique identifier.",
							},
							color: {
								type: 'string',
								description: 'Color picker / button: the color in hex format.',
							},
							timezone: {
								type: 'string',
								description: 'World clock: the IANA timezone identifier.',
							},
							file: {
								type: 'object',
								description: 'monday doc: the linked doc file.',
								properties: {
									file_id: {
										type: 'string',
										description: "The doc file's unique identifier.",
									},
									object_id: {
										type: 'string',
										description: "The doc's object identifier.",
									},
									url: { type: 'string', description: "The doc's URL." },
								},
								required: [],
							},
						},
						required: [],
					},
				},
				assets: {
					type: 'array',
					description: "The item's files.",
					items: {
						type: 'object',
						description: 'A file attached to the item.',
						properties: {
							id: { type: 'string', description: "The asset's unique identifier." },
							name: { type: 'string', description: "The asset's file name." },
							url: {
								type: 'string',
								description:
									"The asset's URL (requires authentication to download).",
							},
							public_url: {
								type: 'string',
								description:
									"The asset's temporary public URL, valid for one hour.",
							},
							url_thumbnail: {
								type: 'string',
								description: "The URL of the asset's thumbnail.",
							},
							file_extension: {
								type: 'string',
								description: "The asset's file extension.",
							},
							file_size: {
								type: 'number',
								description: "The asset's size in bytes.",
							},
							original_geometry: {
								type: 'string',
								description: "The asset's original geometry (for images).",
							},
							created_at: {
								type: 'string',
								description: "The asset's creation date.",
							},
							uploaded_by: {
								type: 'object',
								description: 'The user who uploaded the asset.',
								properties: {
									id: {
										type: 'string',
										description: "The user's unique identifier.",
									},
									name: { type: 'string', description: "The user's name." },
									email: { type: 'string', description: "The user's email." },
									url: { type: 'string', description: "The user's profile URL." },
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
	},
	{
		appName: 'monday',
		appVersion: 2,
		endpointName: 'createNotification',
		label: 'Create a notification',
		description: 'Sends a notification to a user about an item, board, update or reply.',
		context:
			"---\nname: createNotification\ndescription: Sends a notification to a user about an item, board, update or reply.\n---\n\nWraps the `create_notification` mutation ([docs](https://developer.monday.com/api-reference/reference/notification)).\n\n- The notification shows under the bell icon and, depending on the user's preferences, is also emailed. With an API-key connection it appears to come from the connected user.\n- Delivery is asynchronous, so the returned `id` cannot be used to query the notification back.\n- Requires the `notifications:write` permission.\n",
		accounts: { monday: { scope: [] } },
		annotations: {
			readOnlyHint: false,
			destructiveHint: false,
			idempotentHint: false,
			openWorldHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				user_id: {
					type: 'string',
					description: 'The unique identifier of the user to notify.',
				},
				target_type: {
					type: 'string',
					description:
						'`Project` refers to an item or board, `Post` to an update or reply.',
					enum: ['Project', 'Post'],
				},
				target_id: {
					type: 'string',
					description:
						'The unique identifier of the target: an item or board ID for `Project`, an update or reply ID for `Post`.',
				},
				text: { type: 'string', description: "The notification's text." },
			},
			required: ['user_id', 'target_type', 'target_id', 'text'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description:
						"The notification's unique identifier (may be `null` — notifications are delivered asynchronously).",
				},
				text: { type: 'string', description: "The notification's text." },
			},
			required: [],
		},
	},
	{
		appName: 'monday',
		appVersion: 2,
		endpointName: 'createOrGetTag',
		label: 'Create or get a tag',
		description: 'Returns the tag with the given name, creating it if it does not exist yet.',
		context:
			'---\nname: createOrGetTag\ndescription: Returns the tag with the given name, creating it if it does not exist yet.\n---\n\nWraps the `create_or_get_tag` mutation ([docs](https://developer.monday.com/api-reference/reference/tags)). Returns `{ id, name, color }`.\n\n- Idempotent by name: calling it again with the same name returns the existing tag.\n- Tags on public boards are shared across the account, so `board_id` is only needed for private and shareable boards.\n- To set the tag on an item, put its `id` in a tags column via `changeMultipleColumnValues`: `{ "<tags_column_id>": { "tag_ids": [<id>] } }`.\n- Requires the `boards:write` permission.\n',
		accounts: { monday: { scope: [] } },
		annotations: {
			readOnlyHint: false,
			destructiveHint: false,
			idempotentHint: true,
			openWorldHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				tag_name: { type: 'string', description: 'The name of the tag to get or create.' },
				board_id: {
					type: 'string',
					description:
						'The unique identifier of a private or shareable board to create the tag on. Omit for public boards, whose tags are account-wide.',
				},
			},
			required: ['tag_name'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				id: { type: 'string', description: "The tag's unique identifier." },
				name: { type: 'string', description: "The tag's name." },
				color: { type: 'string', description: "The tag's color." },
			},
			required: [],
		},
	},
	{
		appName: 'monday',
		appVersion: 2,
		endpointName: 'createSubitem',
		label: 'Create a subitem',
		description: 'Creates a new subitem under a parent item.',
		context:
			"---\nname: createSubitem\ndescription: Creates a new subitem under a parent item.\n---\n\nWraps the `create_subitem` mutation ([docs](https://developer.monday.com/api-reference/reference/subitems)) and returns the created subitem.\n\n- Subitems live on a separate subitems board; `board.id` in the response is that board's ID and column IDs in `column_values` must belong to it (read them with `getBoard` on the subitems board, or from a sibling subitem via `getItem`). `parent_item.board.id` is the parent board.\n- The parent board does not need a Subitems column: the first subitem created under any of its items adds the column (and the subitems board) automatically.\n- The subitem is returned with its column values (common fields `id`, `type`, `text`, `value` plus type-specific fields such as `label`, `date`, `persons_and_teams`, `linked_item_ids` plus `linked_items { id name updated_at }` for connect-boards/dependency columns, and `history[]` sessions for time-tracking columns), its group, creator, subscribers and assets. Updates are not included — use `listItemUpdates`.\n- `subitems` is always `[]` on a new subitem; `parent_item` carries `id`, `name` and `board.id` of the parent — read the parent in full with `getItem`.\n",
		accounts: { monday: { scope: [] } },
		annotations: {
			readOnlyHint: false,
			destructiveHint: false,
			idempotentHint: false,
			openWorldHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				parent_item_id: {
					type: 'string',
					description: "The parent item's unique identifier.",
				},
				item_name: { type: 'string', description: "The new subitem's name." },
				column_values: {
					description:
						'The column values as a JSON object or a JSON-encoded string (either form is sent to monday as a JSON string) keyed by column ID, e.g. `{"status": {"label": "Done"}, "date4": {"date": "2024-01-31"}, "text": "Hello"}`. Simple string values are accepted for most column types (e.g. `{"status": "Done"}`). See the [column types reference](https://developer.monday.com/api-reference/reference/column-types-reference) for each type\'s format. Date columns take a valid `YYYY-MM-DD` `date` and an optional `HH:MM:SS` `time` in UTC (monday shows it in the user\'s time zone); invalid dates or times are not rejected — they are stored but read back as an empty date. Column IDs are those of the subitems board.',
				},
				create_labels_if_missing: {
					type: 'boolean',
					description:
						'Creates status/dropdown labels that do not exist yet. Requires permission to change the board structure.',
				},
			},
			required: ['parent_item_id', 'item_name'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				id: { type: 'string', description: "The item's unique identifier." },
				name: { type: 'string', description: "The item's name." },
				state: {
					type: 'string',
					description: "The item's state: `active`, `archived` or `deleted`.",
				},
				url: { type: 'string', description: "The item's URL." },
				relative_link: { type: 'string', description: "The item's relative path." },
				email: {
					type: 'string',
					description: "The item's email address (send an email to it to add an update).",
				},
				created_at: { type: 'string', description: "The item's creation date." },
				updated_at: { type: 'string', description: 'The date the item was last updated.' },
				creator_id: {
					type: 'string',
					description:
						"The unique identifier of the item's creator. `null` if the item was created by default on the board.",
				},
				creator: {
					type: 'object',
					description: "The item's creator.",
					properties: {
						id: { type: 'string', description: "The user's unique identifier." },
						name: { type: 'string', description: "The user's name." },
						email: { type: 'string', description: "The user's email." },
						url: { type: 'string', description: "The user's profile URL." },
					},
					required: [],
				},
				board: {
					type: 'object',
					description: 'The board that contains the item.',
					properties: {
						id: { type: 'string', description: "The board's unique identifier." },
						name: { type: 'string', description: "The board's name." },
					},
					required: [],
				},
				group: {
					type: 'object',
					description: "The item's group.",
					properties: {
						id: { type: 'string', description: "The group's unique identifier." },
						color: { type: 'string', description: "The group's color." },
						position: {
							type: 'string',
							description: "The group's position on the board.",
						},
						archived: {
							type: 'boolean',
							description: 'Returns `true` if the group is archived.',
						},
						deleted: {
							type: 'boolean',
							description: 'Returns `true` if the group is deleted.',
						},
					},
					required: [],
				},
				parent_item: {
					type: 'object',
					description: "A subitem's parent item. `null` for top-level items.",
					properties: {
						id: { type: 'string', description: "The parent item's unique identifier." },
						name: { type: 'string', description: "The parent item's name." },
						board: {
							type: 'object',
							description: "The parent item's board.",
							properties: {
								id: {
									type: 'string',
									description: "The board's unique identifier.",
								},
							},
							required: [],
						},
					},
					required: [],
				},
				subitems: {
					type: 'array',
					description: "The item's subitems.",
					items: {
						type: 'object',
						description: 'A subitem reference.',
						properties: {
							id: { type: 'string', description: "The subitem's unique identifier." },
							name: { type: 'string', description: "The subitem's name." },
						},
						required: [],
					},
				},
				subscribers: {
					type: 'array',
					description: "The item's subscribers.",
					items: {
						type: 'object',
						description: 'A subscribed user.',
						properties: {
							id: { type: 'string', description: "The user's unique identifier." },
							name: { type: 'string', description: "The user's name." },
							email: { type: 'string', description: "The user's email." },
							url: { type: 'string', description: "The user's profile URL." },
						},
						required: [],
					},
				},
				column_values: {
					type: 'array',
					description:
						"The item's column values. Common fields are always present; type-specific fields are populated only for the matching column type.",
					items: {
						type: 'object',
						description: 'A single column value.',
						properties: {
							id: { type: 'string', description: "The column's unique identifier." },
							type: {
								type: 'string',
								description: "The column's type, e.g. `status`, `date`, `people`.",
							},
							text: {
								type: 'string',
								description:
									"The text representation of the column's value. Not every column type supports it (e.g. mirror and connect-boards columns return `display_value` instead).",
							},
							value: {
								type: 'string',
								description:
									'The column\'s raw value as a JSON-encoded string — parse it to get the structured value (e.g. `{"index":1}` for a status, `"7"` for a number). `null` when the column is empty.',
							},
							column: {
								type: 'object',
								description: 'The column the value belongs to.',
								properties: {
									id: {
										type: 'string',
										description: "The column's unique identifier.",
									},
								},
								required: [],
							},
							index: { type: 'number', description: 'Status: the label index.' },
							is_done: {
								type: 'boolean',
								description: 'Status: whether the label is marked as done.',
							},
							label: {
								type: 'string',
								description: 'Status / button: the label text.',
							},
							update_id: {
								type: 'string',
								description:
									'Status: the ID of the update attached to the status change.',
							},
							label_style: {
								type: 'object',
								description: 'Status: the label colors.',
								properties: {
									color: {
										type: 'string',
										description: 'The label color in hex format.',
									},
									border: {
										type: 'string',
										description: 'The label border color in hex format.',
									},
								},
								required: [],
							},
							date: {
								type: 'string',
								description: 'Date: the date in `YYYY-MM-DD` format.',
							},
							time: {
								type: 'string',
								description: 'Date: the time in `HH:mm:ss` format.',
							},
							icon: {
								type: 'string',
								description: 'Date: the icon set on the date.',
							},
							from: { type: 'string', description: 'Timeline: the start date.' },
							to: { type: 'string', description: 'Timeline: the end date.' },
							visualization_type: {
								type: 'string',
								description: 'Timeline: the visualization type (e.g. `milestone`).',
							},
							persons_and_teams: {
								type: 'array',
								description: 'People: the assigned users and teams.',
								items: {
									type: 'object',
									description: 'An assigned person or team.',
									properties: {
										id: {
											type: 'string',
											description:
												"The person's or team's unique identifier.",
										},
										kind: {
											type: 'string',
											description: '`person` or `team`.',
										},
									},
									required: [],
								},
							},
							display_value: {
								type: 'string',
								description:
									'Connect boards / dependency / mirror / subitems: the displayed value.',
							},
							linked_item_ids: {
								type: 'array',
								description:
									'Connect boards / dependency: the IDs of the linked items.',
								items: {
									type: 'string',
									description: "A linked item's unique identifier.",
								},
							},
							linked_items: {
								type: 'array',
								description: 'Connect boards / dependency: the linked items.',
								items: {
									type: 'object',
									description: 'A linked item.',
									properties: {
										id: {
											type: 'string',
											description: "The linked item's unique identifier.",
										},
										name: {
											type: 'string',
											description: "The linked item's name.",
										},
										updated_at: {
											type: 'string',
											description: 'When the linked item was last updated.',
										},
									},
									required: [],
								},
							},
							subitems_ids: {
								type: 'array',
								description: 'Subitems: the IDs of the subitems.',
								items: {
									type: 'string',
									description: "A subitem's unique identifier.",
								},
							},
							values: {
								type: 'array',
								description: 'Dropdown: the selected options.',
								items: {
									type: 'object',
									description: 'A selected dropdown option.',
									properties: {
										id: {
											type: 'string',
											description: "The option's unique identifier.",
										},
										label: {
											type: 'string',
											description: "The option's label.",
										},
									},
									required: [],
								},
							},
							url: { type: 'string', description: 'Link: the URL.' },
							url_text: { type: 'string', description: 'Link: the displayed text.' },
							number: { type: 'number', description: 'Numbers: the numeric value.' },
							symbol: { type: 'string', description: 'Numbers: the unit symbol.' },
							direction: {
								type: 'string',
								description: 'Numbers: the unit position, `left` or `right`.',
							},
							email: { type: 'string', description: 'Email: the address.' },
							phone: { type: 'string', description: 'Phone: the number.' },
							country_short_name: {
								type: 'string',
								description: 'Phone: the two-letter country code.',
							},
							checked: {
								type: 'boolean',
								description: 'Checkbox: whether it is checked.',
							},
							tag_ids: {
								type: 'array',
								description: 'Tags: the IDs of the assigned tags.',
								items: {
									type: 'number',
									description: "A tag's unique identifier.",
								},
							},
							tags: {
								type: 'array',
								description: 'Tags: the assigned tags.',
								items: {
									type: 'object',
									description: 'An assigned tag.',
									properties: {
										id: {
											type: 'string',
											description: "The tag's unique identifier.",
										},
										name: { type: 'string', description: "The tag's name." },
										color: { type: 'string', description: "The tag's color." },
									},
									required: [],
								},
							},
							files: {
								type: 'array',
								description: 'Files: the files in the column.',
								items: {
									type: 'object',
									description: 'A file, uploaded asset, link or doc.',
									properties: {
										__typename: {
											type: 'string',
											description:
												'`FileAssetValue` (uploaded file), `FileLinkValue` (external link) or `FileDocValue` (monday doc).',
										},
										asset_id: {
											type: 'string',
											description:
												"Uploaded file: the asset's unique identifier (use `listAssets` for URLs).",
										},
										file_id: {
											type: 'string',
											description:
												"Link / doc: the file's unique identifier.",
										},
										object_id: {
											type: 'string',
											description: "Doc: the doc's object identifier.",
										},
										name: { type: 'string', description: 'The file name.' },
										url: {
											type: 'string',
											description: 'Link / doc: the URL.',
										},
										kind: {
											type: 'string',
											description:
												'Link: `box`, `dropbox`, `google_drive`, `link` or `onedrive`.',
										},
										is_image: {
											type: 'boolean',
											description:
												'Uploaded file: whether the file is an image.',
										},
										created_at: {
											type: 'string',
											description: 'Uploaded file: when the file was added.',
										},
										creator_id: {
											type: 'string',
											description:
												'Uploaded file: the ID of the user who added it.',
										},
									},
									required: [],
								},
							},
							address: { type: 'string', description: 'Location: the full address.' },
							lat: { type: 'number', description: 'Location: latitude.' },
							lng: { type: 'number', description: 'Location: longitude.' },
							city: { type: 'string', description: 'Location: city.' },
							city_short: {
								type: 'string',
								description: 'Location: short city name.',
							},
							country: { type: 'string', description: 'Location: the country name.' },
							country_value: {
								type: 'object',
								description: 'Country column: the selected country.',
								properties: {
									code: {
										type: 'string',
										description: "The country's two-letter code.",
									},
									name: { type: 'string', description: "The country's name." },
								},
								required: [],
							},
							country_short: {
								type: 'string',
								description: 'Location: the two-letter country code.',
							},
							street: { type: 'string', description: 'Location: street.' },
							street_short: {
								type: 'string',
								description: 'Location: short street name.',
							},
							street_number: {
								type: 'string',
								description: 'Location: street number.',
							},
							street_number_short: {
								type: 'string',
								description: 'Location: short street number.',
							},
							place_id: {
								type: 'string',
								description: 'Location: the Google place ID.',
							},
							hour: { type: 'number', description: 'Hour: the hour (0–23).' },
							minute: { type: 'number', description: 'Hour: the minute (0–59).' },
							start_date: {
								type: 'string',
								description: 'Week: the first day of the week.',
							},
							end_date: {
								type: 'string',
								description: 'Week: the last day of the week.',
							},
							rating: { type: 'number', description: 'Rating: the rating value.' },
							duration: {
								type: 'number',
								description: 'Time tracking: the total duration in seconds.',
							},
							running: {
								type: 'boolean',
								description: 'Time tracking: whether the timer is running.',
							},
							started_at: {
								type: 'string',
								description: 'Time tracking: when the running session started.',
							},
							history: {
								type: 'array',
								description: 'Time tracking: the individual tracked sessions.',
								items: {
									type: 'object',
									description: 'One time-tracking session.',
									properties: {
										id: {
											type: 'string',
											description: "The session's unique identifier.",
										},
										status: {
											type: 'string',
											description:
												'The session status (e.g. `active`, `ended`).',
										},
										started_user_id: {
											type: 'string',
											description:
												'The ID of the user who started the session.',
										},
										ended_user_id: {
											type: 'string',
											description:
												'The ID of the user who ended the session.',
										},
										started_at: {
											type: 'string',
											description: 'When the session started.',
										},
										ended_at: {
											type: 'string',
											description: 'When the session ended.',
										},
										manually_entered_start_time: {
											type: 'boolean',
											description:
												'Whether the start time was entered manually.',
										},
										manually_entered_end_time: {
											type: 'boolean',
											description:
												'Whether the end time was entered manually.',
										},
										manually_entered_start_date: {
											type: 'boolean',
											description:
												'Whether the start date was entered manually.',
										},
										manually_entered_end_date: {
											type: 'boolean',
											description:
												'Whether the end date was entered manually.',
										},
										created_at: {
											type: 'string',
											description: 'When the session record was created.',
										},
										updated_at: {
											type: 'string',
											description:
												'When the session record was last updated.',
										},
									},
									required: [],
								},
							},
							vote_count: {
								type: 'number',
								description: 'Vote: the number of votes.',
							},
							voter_ids: {
								type: 'array',
								description: 'Vote: the IDs of the users who voted.',
								items: {
									type: 'string',
									description: "A voter's unique identifier.",
								},
							},
							created_at: {
								type: 'string',
								description: 'Creation log: when the item was created.',
							},
							creator_id: {
								type: 'string',
								description:
									'Creation log: the ID of the user who created the item.',
							},
							updated_at: {
								type: 'string',
								description: 'Last updated: when the item was last updated.',
							},
							updater_id: {
								type: 'string',
								description:
									'Last updated: the ID of the user who last updated the item.',
							},
							item_id: {
								type: 'string',
								description: "Item ID column: the item's unique identifier.",
							},
							color: {
								type: 'string',
								description: 'Color picker / button: the color in hex format.',
							},
							timezone: {
								type: 'string',
								description: 'World clock: the IANA timezone identifier.',
							},
							file: {
								type: 'object',
								description: 'monday doc: the linked doc file.',
								properties: {
									file_id: {
										type: 'string',
										description: "The doc file's unique identifier.",
									},
									object_id: {
										type: 'string',
										description: "The doc's object identifier.",
									},
									url: { type: 'string', description: "The doc's URL." },
								},
								required: [],
							},
						},
						required: [],
					},
				},
				assets: {
					type: 'array',
					description: "The item's files.",
					items: {
						type: 'object',
						description: 'A file attached to the item.',
						properties: {
							id: { type: 'string', description: "The asset's unique identifier." },
							name: { type: 'string', description: "The asset's file name." },
							url: {
								type: 'string',
								description:
									"The asset's URL (requires authentication to download).",
							},
							public_url: {
								type: 'string',
								description:
									"The asset's temporary public URL, valid for one hour.",
							},
							url_thumbnail: {
								type: 'string',
								description: "The URL of the asset's thumbnail.",
							},
							file_extension: {
								type: 'string',
								description: "The asset's file extension.",
							},
							file_size: {
								type: 'number',
								description: "The asset's size in bytes.",
							},
							original_geometry: {
								type: 'string',
								description: "The asset's original geometry (for images).",
							},
							created_at: {
								type: 'string',
								description: "The asset's creation date.",
							},
							uploaded_by: {
								type: 'object',
								description: 'The user who uploaded the asset.',
								properties: {
									id: {
										type: 'string',
										description: "The user's unique identifier.",
									},
									name: { type: 'string', description: "The user's name." },
									email: { type: 'string', description: "The user's email." },
									url: { type: 'string', description: "The user's profile URL." },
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
	},
	{
		appName: 'monday',
		appVersion: 2,
		endpointName: 'createUpdate',
		label: 'Create an update',
		description: 'Posts a new update on an item, or a reply to an existing update.',
		context:
			'---\nname: createUpdate\ndescription: Posts a new update on an item, or a reply to an existing update.\n---\n\nWraps the `create_update` mutation ([docs](https://developer.monday.com/api-reference/reference/updates#create-update)) and returns the created update (or reply) in full.\n\n- Give `item_id` for a new update, or `parent_id` for a reply; one of them is required by the API.\n- `body` accepts HTML. Mentions must also be listed in `mentions_list` to notify the target.\n- Files are added afterwards with `add_file_to_update` (multipart upload, not available through JSON endpoints).\n- Requires the `updates:write` permission.\n',
		accounts: { monday: { scope: [] } },
		annotations: {
			readOnlyHint: false,
			destructiveHint: false,
			idempotentHint: false,
			openWorldHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				body: { type: 'string', description: "The update's text. HTML is supported." },
				item_id: {
					type: 'string',
					description:
						'The unique identifier of the item to post on. Not needed when replying with `parent_id`.',
				},
				parent_id: {
					type: 'string',
					description:
						'The unique identifier of the update to reply to. Creates a reply instead of a new update.',
				},
				mentions_list: {
					type: 'array',
					description: 'The users, teams, boards or projects to mention in the update.',
					items: {
						type: 'object',
						description: 'A single mention.',
						properties: {
							id: {
								type: 'string',
								description:
									'The unique identifier of the mentioned user, team, board or project.',
							},
							type: {
								type: 'string',
								description: 'What the ID refers to.',
								enum: ['User', 'Team', 'Board', 'Project', 'Agent'],
							},
						},
						required: ['id', 'type'],
					},
				},
				original_creation_date: {
					type: 'string',
					description: 'Backdates the update. Format `DD-MM-YYYY`.',
					pattern: String.raw`^\d{2}-\d{2}-\d{4}$`,
				},
			},
			required: ['body'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				id: { type: 'string', description: "The update's unique identifier." },
				body: { type: 'string', description: "The update's HTML-formatted body." },
				text_body: { type: 'string', description: "The update's plain-text body." },
				created_at: { type: 'string', description: "The update's creation date." },
				updated_at: { type: 'string', description: 'The date the update was last edited.' },
				edited_at: {
					type: 'string',
					description: "The date the update's body was last edited.",
				},
				creator_id: {
					type: 'string',
					description: "The unique identifier of the update's creator.",
				},
				item_id: {
					type: 'string',
					description: "The unique identifier of the update's item.",
				},
				original_creation_date: {
					type: 'string',
					description:
						"The update's original creation date, if it was imported with one.",
				},
				creator: {
					type: 'object',
					description: "The update's creator.",
					properties: {
						id: { type: 'string', description: "The user's unique identifier." },
						name: { type: 'string', description: "The user's name." },
						email: { type: 'string', description: "The user's email." },
						url: { type: 'string', description: "The user's profile URL." },
					},
					required: [],
				},
				item: {
					type: 'object',
					description: "The update's item.",
					properties: {
						id: { type: 'string', description: "The item's unique identifier." },
						name: { type: 'string', description: "The item's name." },
					},
					required: [],
				},
				assets: {
					type: 'array',
					description: "The update's files.",
					items: {
						type: 'object',
						description: 'A file attached to the update.',
						properties: {
							id: { type: 'string', description: "The asset's unique identifier." },
							name: { type: 'string', description: "The asset's file name." },
							url: {
								type: 'string',
								description:
									"The asset's URL (requires authentication to download).",
							},
							public_url: {
								type: 'string',
								description:
									"The asset's temporary public URL, valid for one hour.",
							},
							url_thumbnail: {
								type: 'string',
								description: "The URL of the asset's thumbnail.",
							},
							file_extension: {
								type: 'string',
								description: "The asset's file extension.",
							},
							file_size: {
								type: 'number',
								description: "The asset's size in bytes.",
							},
							original_geometry: {
								type: 'string',
								description: "The asset's original geometry (for images).",
							},
							created_at: {
								type: 'string',
								description: "The asset's creation date.",
							},
							uploaded_by: {
								type: 'object',
								description: 'The user who uploaded the asset.',
								properties: {
									id: {
										type: 'string',
										description: "The user's unique identifier.",
									},
									name: { type: 'string', description: "The user's name." },
									email: { type: 'string', description: "The user's email." },
									url: { type: 'string', description: "The user's profile URL." },
								},
								required: [],
							},
						},
						required: [],
					},
				},
				likes: {
					type: 'array',
					description: "The update's likes.",
					items: {
						type: 'object',
						description: 'A reaction to the update.',
						properties: {
							id: { type: 'string', description: "The like's unique identifier." },
							reaction_type: {
								type: 'string',
								description: 'The reaction type, e.g. `Like`, `Love`, `Clap`.',
							},
							creator_id: {
								type: 'string',
								description: 'The unique identifier of the user who reacted.',
							},
							created_at: {
								type: 'string',
								description: "The like's creation date.",
							},
							updated_at: {
								type: 'string',
								description: "The like's last update date.",
							},
						},
						required: [],
					},
				},
				pinned_to_top: {
					type: 'array',
					description:
						"The update's pinned-to-top data. Non-empty when the update is pinned.",
					items: {
						type: 'object',
						description: 'A pin record.',
						properties: {
							item_id: {
								type: 'string',
								description:
									'The unique identifier of the item the update is pinned on.',
							},
						},
						required: [],
					},
				},
				viewers: {
					type: 'array',
					description: 'The users who viewed the update.',
					items: {
						type: 'object',
						description: 'A viewer record.',
						properties: {
							medium: {
								type: 'string',
								description:
									'Where the update was viewed, e.g. `web`, `mobile`, `email`.',
							},
							user_id: {
								type: 'string',
								description: "The viewer's unique identifier.",
							},
							user: {
								type: 'object',
								description: 'The viewer.',
								properties: {
									id: {
										type: 'string',
										description: "The user's unique identifier.",
									},
									name: { type: 'string', description: "The user's name." },
									email: { type: 'string', description: "The user's email." },
									url: { type: 'string', description: "The user's profile URL." },
								},
								required: [],
							},
						},
						required: [],
					},
				},
				replies: {
					type: 'array',
					description: "The update's replies.",
					items: {
						type: 'object',
						description: 'A reply to the update.',
						properties: {
							id: { type: 'string', description: "The reply's unique identifier." },
							body: {
								type: 'string',
								description: "The reply's HTML-formatted body.",
							},
							text_body: {
								type: 'string',
								description: "The reply's plain-text body.",
							},
							kind: { type: 'string', description: "The reply's kind." },
							created_at: {
								type: 'string',
								description: "The reply's creation date.",
							},
							updated_at: {
								type: 'string',
								description: 'The date the reply was last edited.',
							},
							edited_at: {
								type: 'string',
								description: "The date the reply's body was last edited.",
							},
							creator_id: {
								type: 'string',
								description: "The unique identifier of the reply's creator.",
							},
							creator: {
								type: 'object',
								description: "The reply's creator.",
								properties: {
									id: {
										type: 'string',
										description: "The user's unique identifier.",
									},
									name: { type: 'string', description: "The user's name." },
									email: { type: 'string', description: "The user's email." },
									url: { type: 'string', description: "The user's profile URL." },
								},
								required: [],
							},
							likes: {
								type: 'array',
								description: "The reply's likes.",
								items: {
									type: 'object',
									description: 'A reaction to the reply.',
									properties: {
										id: {
											type: 'string',
											description: "The like's unique identifier.",
										},
										reaction_type: {
											type: 'string',
											description:
												'The reaction type, e.g. `Like`, `Love`, `Clap`.',
										},
										creator_id: {
											type: 'string',
											description:
												'The unique identifier of the user who reacted.',
										},
										created_at: {
											type: 'string',
											description: "The like's creation date.",
										},
										updated_at: {
											type: 'string',
											description: "The like's last update date.",
										},
									},
									required: [],
								},
							},
							pinned_to_top: {
								type: 'array',
								description: "The reply's pinned-to-top data.",
								items: {
									type: 'object',
									description: 'A pin record.',
									properties: {
										item_id: {
											type: 'string',
											description:
												'The unique identifier of the item the update is pinned on.',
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
	},
	{
		appName: 'monday',
		appVersion: 2,
		endpointName: 'deleteItem',
		label: 'Delete an item',
		description: 'Deletes an item or subitem and its nested subitems.',
		context:
			"---\nname: deleteItem\ndescription: Deletes an item or subitem and its nested subitems.\n---\n\nWraps the `delete_item` mutation ([docs](https://developer.monday.com/api-reference/reference/items)).\n\n- Deleted items go to the account's trash and can be restored from the monday.com UI within 30 days; prefer `archiveItem` when the data should stay accessible.\n- Deleting a parent item deletes its subitems as well.\n- The reply is the item as it was before the delete: on the first call `state` still reads `active` (unlike `archiveItem`, which returns the new state). Read the item with `getItem` to see `state: deleted`; repeating the call on an already deleted item succeeds and returns `deleted`.\n",
		accounts: { monday: { scope: [] } },
		annotations: {
			readOnlyHint: false,
			destructiveHint: true,
			idempotentHint: true,
			openWorldHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				item_id: {
					type: 'string',
					description: 'The unique identifier of the item or subitem to delete.',
				},
			},
			required: ['item_id'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				id: { type: 'string', description: "The deleted item's unique identifier." },
				name: { type: 'string', description: "The deleted item's name." },
				state: {
					type: 'string',
					description: "The item's state after the operation (`deleted`).",
				},
			},
			required: [],
		},
	},
	{
		appName: 'monday',
		appVersion: 2,
		endpointName: 'deleteSubscribersFromBoard',
		label: 'Delete subscribers from a board',
		description: 'Removes users from a board.',
		context:
			'---\nname: deleteSubscribersFromBoard\ndescription: Removes users from a board.\n---\n\nWraps the `delete_subscribers_from_board` mutation ([docs](https://developer.monday.com/api-reference/reference/users#delete-subscribers-from-a-board)). Returns `{ "delete_subscribers_from_board": [...] }` — the affected users.\n\n- Removing a user also removes their ownership of the board. A board must keep at least one owner.\n',
		accounts: { monday: { scope: [] } },
		annotations: {
			readOnlyHint: false,
			destructiveHint: true,
			idempotentHint: true,
			openWorldHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				board_id: { type: 'string', description: "The board's unique identifier." },
				user_ids: {
					type: 'array',
					description: 'The unique identifiers of the users to remove from the board.',
					items: { type: 'string', description: "A user's unique identifier." },
				},
			},
			required: ['board_id', 'user_ids'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				delete_subscribers_from_board: {
					type: 'array',
					description: 'The users that were removed.',
					items: {
						type: 'object',
						description: 'A removed user.',
						properties: {
							id: { type: 'string', description: "The user's unique identifier." },
							name: { type: 'string', description: "The user's name." },
							email: { type: 'string', description: "The user's email." },
							url: { type: 'string', description: "The user's profile URL." },
							phone: { type: 'string', description: "The user's phone number." },
							mobile_phone: {
								type: 'string',
								description: "The user's mobile phone number.",
							},
							location: { type: 'string', description: "The user's location." },
							country_code: {
								type: 'string',
								description: "The user's country code.",
							},
							birthday: {
								type: 'string',
								description: "The user's date of birth (YYYY-MM-DD).",
							},
							created_at: {
								type: 'string',
								description: "The user's creation date.",
							},
							join_date: {
								type: 'string',
								description: 'The date the user joined the account.',
							},
							last_activity: {
								type: 'string',
								description: 'The last date and time the user was active.',
							},
							enabled: {
								type: 'boolean',
								description: 'Whether the user is enabled.',
							},
							is_admin: {
								type: 'boolean',
								description: 'Whether the user is an admin.',
							},
							is_guest: {
								type: 'boolean',
								description: 'Whether the user is a guest.',
							},
							is_pending: {
								type: 'boolean',
								description: "Whether the user hasn't confirmed their email yet.",
							},
							is_view_only: {
								type: 'boolean',
								description: 'Whether the user is a viewer.',
							},
							is_verified: {
								type: 'boolean',
								description: 'Whether the user verified their email.',
							},
							current_language: {
								type: 'string',
								description: "The user's language.",
							},
							time_zone_identifier: {
								type: 'string',
								description: "The user's IANA timezone identifier.",
							},
							utc_hours_diff: {
								type: 'number',
								description: "The user's UTC offset in hours.",
							},
							photo_original: {
								type: 'string',
								description: "The URL of the user's photo in its original size.",
							},
							photo_small: {
								type: 'string',
								description:
									"The URL of the user's photo in small size (150x150 px).",
							},
							photo_thumb: {
								type: 'string',
								description:
									"The URL of the user's photo in thumbnail size (100x100 px).",
							},
							photo_thumb_small: {
								type: 'string',
								description:
									"The URL of the user's photo in small thumbnail size (50x50 px).",
							},
							photo_tiny: {
								type: 'string',
								description: "The URL of the user's photo in tiny size (30x30 px).",
							},
							sign_up_product_kind: {
								type: 'string',
								description: 'The product the user first signed up to.',
							},
							account: {
								type: 'object',
								description: "The user's account.",
								properties: {
									id: {
										type: 'string',
										description: "The account's unique identifier.",
									},
									name: { type: 'string', description: "The account's name." },
									slug: {
										type: 'string',
										description: "The account's slug (subdomain).",
									},
									tier: { type: 'string', description: "The account's tier." },
									country_code: {
										type: 'string',
										description: "The account's country code.",
									},
								},
								required: [],
							},
							out_of_office: {
								type: 'object',
								description: "The user's out-of-office status.",
								properties: {
									active: {
										type: 'boolean',
										description: 'Whether out-of-office is active.',
									},
									disable_notifications: {
										type: 'boolean',
										description:
											'Whether notifications are disabled while out of office.',
									},
									start_date: { type: 'string', description: 'The start date.' },
									end_date: { type: 'string', description: 'The end date.' },
									type: {
										type: 'string',
										description: 'The out-of-office type.',
									},
								},
								required: [],
							},
							teams: {
								type: 'array',
								description: "The user's teams.",
								items: {
									type: 'object',
									description: 'A team the user belongs to.',
									properties: {
										id: {
											type: 'string',
											description: "The team's unique identifier.",
										},
										name: { type: 'string', description: "The team's name." },
										picture_url: {
											type: 'string',
											description: "The team's picture URL.",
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
	},
	{
		appName: 'monday',
		appVersion: 2,
		endpointName: 'duplicateBoard',
		label: 'Duplicate a board',
		description: 'Duplicates a board with its structure and optionally its items and updates.',
		context:
			'---\nname: duplicateBoard\ndescription: Duplicates a board with its structure and optionally its items and updates.\n---\n\nWraps the `duplicate_board` mutation ([docs](https://developer.monday.com/api-reference/reference/boards)). Returns `{ "board": {...}, "is_async": bool }` as the API does.\n\n- Has an additional rate limit of 40 mutations per minute.\n- Duplication runs asynchronously for large boards (`is_async: true`) — the returned board may initially contain partial data; re-read it with `getBoard`.\n- When `workspace_id` points to a different workspace, `folder_id` is required.\n- Board objects carry the multi-level fields `hierarchy_type` (`classic` | `multi_level`), `access_level` and `object_type_unique_key`; each column carries `capabilities` (`calculated { function calculated_type }`, `visibility`) — populated on multi-level boards, `null` on classic boards.\n',
		accounts: { monday: { scope: [] } },
		annotations: {
			readOnlyHint: false,
			destructiveHint: false,
			idempotentHint: false,
			openWorldHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				board_id: {
					type: 'string',
					description: 'The unique identifier of the board to duplicate.',
				},
				duplicate_type: {
					type: 'string',
					description: 'What to copy from the source board.',
					enum: [
						'duplicate_board_with_structure',
						'duplicate_board_with_pulses',
						'duplicate_board_with_pulses_and_updates',
					],
				},
				board_name: {
					type: 'string',
					description: "The new board's name. Generated automatically when omitted.",
				},
				workspace_id: {
					type: 'string',
					description:
						"The destination workspace. Defaults to the source board's workspace.",
				},
				folder_id: {
					type: 'string',
					description:
						"The destination folder within the destination workspace. Required when duplicating to another workspace; defaults to the source board's folder otherwise.",
				},
				keep_subscribers: {
					type: 'boolean',
					description:
						'Whether to copy the subscribers to the new board. Defaults to `false`.',
				},
			},
			required: ['board_id', 'duplicate_type'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				board: {
					type: 'object',
					description: 'The duplicated board.',
					properties: {
						id: { type: 'string', description: "The board's unique identifier." },
						name: { type: 'string', description: "The board's name." },
						description: { type: 'string', description: "The board's description." },
						state: {
							type: 'string',
							description: "The board's state: `active`, `archived` or `deleted`.",
						},
						board_kind: {
							type: 'string',
							description: "The board's type: `public`, `private` or `share`.",
						},
						type: {
							type: 'string',
							description:
								"The board's object type: `board`, `sub_items_board`, `document` or `custom_object`.",
						},
						hierarchy_type: {
							type: 'string',
							description: "The board's hierarchy type: `classic` or `multi_level`.",
						},
						access_level: {
							type: 'string',
							description:
								"The current user's permission level on the board: `edit` or `view`.",
						},
						object_type_unique_key: {
							type: 'string',
							description:
								"A unique identifier for the board's object type. Returns `null` for boards without a specific object type classification.",
						},
						permissions: {
							type: 'string',
							description:
								"The board's permissions: `everyone`, `collaborators`, `assignee` or `owners`.",
						},
						url: { type: 'string', description: "The board's URL." },
						updated_at: {
							type: 'string',
							description: 'The last time the board was updated.',
						},
						board_folder_id: {
							type: 'string',
							description:
								'The unique identifier of the folder that contains the board. `null` if the board is not in a folder.',
						},
						workspace_id: {
							type: 'string',
							description:
								"The unique identifier of the board's workspace. `null` for the Main workspace.",
						},
						item_terminology: {
							type: 'string',
							description:
								'The nickname for items on the board. Can be a predefined or custom value.',
						},
						items_count: {
							type: 'number',
							description: 'The number of items on the board.',
						},
						communication: {
							description:
								"The board's communication value (typically a meeting ID).",
						},
						creator: {
							type: 'object',
							description: "The board's creator.",
							properties: {
								id: {
									type: 'string',
									description: "The user's unique identifier.",
								},
								name: { type: 'string', description: "The user's name." },
								email: { type: 'string', description: "The user's email." },
								url: { type: 'string', description: "The user's profile URL." },
							},
							required: [],
						},
						owners: {
							type: 'array',
							description: "The board's owners.",
							items: {
								type: 'object',
								description: 'A board owner.',
								properties: {
									id: {
										type: 'string',
										description: "The user's unique identifier.",
									},
									name: { type: 'string', description: "The user's name." },
									email: { type: 'string', description: "The user's email." },
									url: { type: 'string', description: "The user's profile URL." },
								},
								required: [],
							},
						},
						subscribers: {
							type: 'array',
							description: "The board's subscribers.",
							items: {
								type: 'object',
								description: 'A board subscriber.',
								properties: {
									id: {
										type: 'string',
										description: "The user's unique identifier.",
									},
									name: { type: 'string', description: "The user's name." },
									email: { type: 'string', description: "The user's email." },
									url: { type: 'string', description: "The user's profile URL." },
								},
								required: [],
							},
						},
						team_owners: {
							type: 'array',
							description: "The board's team owners.",
							items: {
								type: 'object',
								description: 'A team that owns the board.',
								properties: {
									id: {
										type: 'string',
										description: "The team's unique identifier.",
									},
									name: { type: 'string', description: "The team's name." },
									picture_url: {
										type: 'string',
										description: "The team's picture URL.",
									},
								},
								required: [],
							},
						},
						team_subscribers: {
							type: 'array',
							description:
								'The board\'s team subscribers. A value of `-1` indicates that the "everyone at account" team is subscribed.',
							items: {
								type: 'object',
								description: 'A team subscribed to the board.',
								properties: {
									id: {
										type: 'string',
										description: "The team's unique identifier.",
									},
									name: { type: 'string', description: "The team's name." },
									picture_url: {
										type: 'string',
										description: "The team's picture URL.",
									},
								},
								required: [],
							},
						},
						top_group: {
							type: 'object',
							description: 'The group at the top of the board.',
							properties: {
								id: {
									type: 'string',
									description: "The group's unique identifier.",
								},
								color: { type: 'string', description: "The group's color." },
								position: {
									type: 'string',
									description: "The group's position on the board.",
								},
								archived: {
									type: 'boolean',
									description: 'Returns `true` if the group is archived.',
								},
								deleted: {
									type: 'boolean',
									description: 'Returns `true` if the group is deleted.',
								},
							},
							required: [],
						},
						workspace: {
							type: 'object',
							description:
								'The workspace that contains the board. `null` for the Main workspace.',
							properties: {
								id: {
									type: 'string',
									description: "The workspace's unique identifier.",
								},
								name: { type: 'string', description: "The workspace's name." },
								kind: {
									type: 'string',
									description:
										"The workspace's kind: `open`, `closed` or `template`.",
								},
								description: {
									type: 'string',
									description: "The workspace's description.",
								},
							},
							required: [],
						},
						columns: {
							type: 'array',
							description: "The board's visible columns.",
							items: {
								type: 'object',
								description: 'A board column.',
								properties: {
									id: {
										type: 'string',
										description: "The column's unique identifier.",
									},
									type: {
										type: 'string',
										description:
											"The column's type, e.g. `status`, `text`, `date`, `people`.",
									},
									description: {
										type: 'string',
										description: "The column's description.",
									},
									settings: {
										description:
											"The column's dynamic JSON settings, e.g. status labels or dropdown options.",
									},
									archived: {
										type: 'boolean',
										description: 'Returns `true` if the column is archived.',
									},
									width: {
										type: 'number',
										description: "The column's width in pixels.",
									},
									capabilities: {
										type: 'object',
										description:
											"The column's capabilities (rollup metadata on multi-level boards).",
										properties: {
											calculated: {
												type: 'object',
												description:
													'Rollup configuration; `null` when the column has no rollup capability.',
												properties: {
													function: {
														type: 'string',
														description:
															'Aggregation function: `SUM`, `MIN`, `MAX`, `MIN_MAX`, `COUNT_KEYS` or `NONE`.',
													},
													calculated_type: {
														type: 'string',
														description:
															'Column type of the calculated value, e.g. `numbers` or `timeline`; `null` for status rollups.',
													},
												},
												required: [],
											},
											visibility: {
												type: 'string',
												description:
													'Visibility capability of the column, if any.',
											},
										},
										required: [],
									},
								},
								required: [],
							},
						},
						groups: {
							type: 'array',
							description: "The board's visible groups.",
							items: {
								type: 'object',
								description: 'A board group.',
								properties: {
									id: {
										type: 'string',
										description: "The group's unique identifier.",
									},
									color: { type: 'string', description: "The group's color." },
									position: {
										type: 'string',
										description: "The group's position on the board.",
									},
									archived: {
										type: 'boolean',
										description: 'Returns `true` if the group is archived.',
									},
									deleted: {
										type: 'boolean',
										description: 'Returns `true` if the group is deleted.',
									},
								},
								required: [],
							},
						},
						tags: {
							type: 'array',
							description: "The board's tags.",
							items: {
								type: 'object',
								description: 'A board tag.',
								properties: {
									id: {
										type: 'string',
										description: "The tag's unique identifier.",
									},
									name: { type: 'string', description: "The tag's name." },
									color: { type: 'string', description: "The tag's color." },
								},
								required: [],
							},
						},
						views: {
							type: 'array',
							description: "The board's views.",
							items: {
								type: 'object',
								description: 'A board view.',
								properties: {
									id: {
										type: 'string',
										description: "The view's unique identifier.",
									},
									name: { type: 'string', description: "The view's name." },
									type: { type: 'string', description: "The view's type." },
									settings: {
										description:
											"The view's settings as JSON. The structure varies by view type.",
									},
									settings_str: {
										type: 'string',
										description: "The view's settings as a JSON string.",
									},
									view_specific_data_str: {
										type: 'string',
										description:
											'Specific board view data as a JSON string (only supported for forms).',
									},
									source_view_id: {
										type: 'string',
										description:
											'The unique identifier of the original view this was duplicated from, if applicable.',
									},
								},
								required: [],
							},
						},
					},
					required: [],
				},
				is_async: {
					type: 'boolean',
					description:
						'Whether the duplication continues asynchronously. When `true`, the returned board may not yet contain all items.',
				},
			},
			required: [],
		},
	},
	{
		appName: 'monday',
		appVersion: 2,
		endpointName: 'duplicateGroup',
		label: 'Duplicate a group',
		description: 'Duplicates a group and all of its items.',
		context:
			'---\nname: duplicateGroup\ndescription: Duplicates a group and all of its items.\n---\n\nWraps the `duplicate_group` mutation ([docs](https://developer.monday.com/api-reference/reference/groups)) and returns the new group.\n\n- Has an additional rate limit of 40 mutations per minute.\n- All items of the source group are duplicated; duplication of large groups may complete asynchronously, so `listGroupItems` may initially return a partial list.\n',
		accounts: { monday: { scope: [] } },
		annotations: {
			readOnlyHint: false,
			destructiveHint: false,
			idempotentHint: false,
			openWorldHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				board_id: { type: 'string', description: "The board's unique identifier." },
				group_id: {
					type: 'string',
					description: 'The unique identifier of the group to duplicate.',
				},
				group_title: {
					type: 'string',
					description:
						"The new group's title. Generated from the source group's title when omitted.",
				},
				add_to_top: {
					type: 'boolean',
					description:
						'Adds the new group to the top of the board instead of below the source group.',
				},
			},
			required: ['board_id', 'group_id'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				id: { type: 'string', description: "The group's unique identifier." },
				color: { type: 'string', description: "The group's color." },
				position: { type: 'string', description: "The group's position on the board." },
				archived: {
					type: 'boolean',
					description: 'Returns `true` if the group is archived.',
				},
				deleted: {
					type: 'boolean',
					description: 'Returns `true` if the group is deleted.',
				},
			},
			required: [],
		},
	},
	{
		appName: 'monday',
		appVersion: 2,
		endpointName: 'duplicateItem',
		label: 'Duplicate an item',
		description: 'Duplicates an item and its subitems on the same board.',
		context:
			'---\nname: duplicateItem\ndescription: Duplicates an item and its subitems on the same board.\n---\n\nWraps the `duplicate_item` mutation ([docs](https://developer.monday.com/api-reference/reference/items)) and returns the new item.\n\n- Updates are duplicated asynchronously; read them later with `listItemUpdates`.\n- Items are returned with their column values (common fields `id`, `type`, `text`, `value` plus type-specific fields such as `label`, `date`, `persons_and_teams`, `linked_item_ids` plus `linked_items { id name updated_at }` for connect-boards/dependency columns, and `history[]` sessions for time-tracking columns), their group, creator, subscribers, assets and subitem references. Updates are not included — use `listItemUpdates`.\n- Nested `subitems` carry only `id` and `name`; `parent_item` (subitems only, `null` otherwise) carries `id`, `name` and `board.id`. Read the full objects with `getItem`.\n',
		accounts: { monday: { scope: [] } },
		annotations: {
			readOnlyHint: false,
			destructiveHint: false,
			idempotentHint: false,
			openWorldHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				board_id: {
					type: 'string',
					description: 'The unique identifier of the board that contains the item.',
				},
				item_id: {
					type: 'string',
					description: 'The unique identifier of the item to duplicate.',
				},
				with_updates: {
					type: 'boolean',
					description: "Also duplicates the item's updates.",
				},
			},
			required: ['board_id', 'item_id'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				id: { type: 'string', description: "The item's unique identifier." },
				name: { type: 'string', description: "The item's name." },
				state: {
					type: 'string',
					description: "The item's state: `active`, `archived` or `deleted`.",
				},
				url: { type: 'string', description: "The item's URL." },
				relative_link: { type: 'string', description: "The item's relative path." },
				email: {
					type: 'string',
					description: "The item's email address (send an email to it to add an update).",
				},
				created_at: { type: 'string', description: "The item's creation date." },
				updated_at: { type: 'string', description: 'The date the item was last updated.' },
				creator_id: {
					type: 'string',
					description:
						"The unique identifier of the item's creator. `null` if the item was created by default on the board.",
				},
				creator: {
					type: 'object',
					description: "The item's creator.",
					properties: {
						id: { type: 'string', description: "The user's unique identifier." },
						name: { type: 'string', description: "The user's name." },
						email: { type: 'string', description: "The user's email." },
						url: { type: 'string', description: "The user's profile URL." },
					},
					required: [],
				},
				board: {
					type: 'object',
					description: 'The board that contains the item.',
					properties: {
						id: { type: 'string', description: "The board's unique identifier." },
						name: { type: 'string', description: "The board's name." },
					},
					required: [],
				},
				group: {
					type: 'object',
					description: "The item's group.",
					properties: {
						id: { type: 'string', description: "The group's unique identifier." },
						color: { type: 'string', description: "The group's color." },
						position: {
							type: 'string',
							description: "The group's position on the board.",
						},
						archived: {
							type: 'boolean',
							description: 'Returns `true` if the group is archived.',
						},
						deleted: {
							type: 'boolean',
							description: 'Returns `true` if the group is deleted.',
						},
					},
					required: [],
				},
				parent_item: {
					type: 'object',
					description: "A subitem's parent item. `null` for top-level items.",
					properties: {
						id: { type: 'string', description: "The parent item's unique identifier." },
						name: { type: 'string', description: "The parent item's name." },
						board: {
							type: 'object',
							description: "The parent item's board.",
							properties: {
								id: {
									type: 'string',
									description: "The board's unique identifier.",
								},
							},
							required: [],
						},
					},
					required: [],
				},
				subitems: {
					type: 'array',
					description: "The item's subitems.",
					items: {
						type: 'object',
						description: 'A subitem reference.',
						properties: {
							id: { type: 'string', description: "The subitem's unique identifier." },
							name: { type: 'string', description: "The subitem's name." },
						},
						required: [],
					},
				},
				subscribers: {
					type: 'array',
					description: "The item's subscribers.",
					items: {
						type: 'object',
						description: 'A subscribed user.',
						properties: {
							id: { type: 'string', description: "The user's unique identifier." },
							name: { type: 'string', description: "The user's name." },
							email: { type: 'string', description: "The user's email." },
							url: { type: 'string', description: "The user's profile URL." },
						},
						required: [],
					},
				},
				column_values: {
					type: 'array',
					description:
						"The item's column values. Common fields are always present; type-specific fields are populated only for the matching column type.",
					items: {
						type: 'object',
						description: 'A single column value.',
						properties: {
							id: { type: 'string', description: "The column's unique identifier." },
							type: {
								type: 'string',
								description: "The column's type, e.g. `status`, `date`, `people`.",
							},
							text: {
								type: 'string',
								description:
									"The text representation of the column's value. Not every column type supports it (e.g. mirror and connect-boards columns return `display_value` instead).",
							},
							value: {
								type: 'string',
								description:
									'The column\'s raw value as a JSON-encoded string — parse it to get the structured value (e.g. `{"index":1}` for a status, `"7"` for a number). `null` when the column is empty.',
							},
							column: {
								type: 'object',
								description: 'The column the value belongs to.',
								properties: {
									id: {
										type: 'string',
										description: "The column's unique identifier.",
									},
								},
								required: [],
							},
							index: { type: 'number', description: 'Status: the label index.' },
							is_done: {
								type: 'boolean',
								description: 'Status: whether the label is marked as done.',
							},
							label: {
								type: 'string',
								description: 'Status / button: the label text.',
							},
							update_id: {
								type: 'string',
								description:
									'Status: the ID of the update attached to the status change.',
							},
							label_style: {
								type: 'object',
								description: 'Status: the label colors.',
								properties: {
									color: {
										type: 'string',
										description: 'The label color in hex format.',
									},
									border: {
										type: 'string',
										description: 'The label border color in hex format.',
									},
								},
								required: [],
							},
							date: {
								type: 'string',
								description: 'Date: the date in `YYYY-MM-DD` format.',
							},
							time: {
								type: 'string',
								description: 'Date: the time in `HH:mm:ss` format.',
							},
							icon: {
								type: 'string',
								description: 'Date: the icon set on the date.',
							},
							from: { type: 'string', description: 'Timeline: the start date.' },
							to: { type: 'string', description: 'Timeline: the end date.' },
							visualization_type: {
								type: 'string',
								description: 'Timeline: the visualization type (e.g. `milestone`).',
							},
							persons_and_teams: {
								type: 'array',
								description: 'People: the assigned users and teams.',
								items: {
									type: 'object',
									description: 'An assigned person or team.',
									properties: {
										id: {
											type: 'string',
											description:
												"The person's or team's unique identifier.",
										},
										kind: {
											type: 'string',
											description: '`person` or `team`.',
										},
									},
									required: [],
								},
							},
							display_value: {
								type: 'string',
								description:
									'Connect boards / dependency / mirror / subitems: the displayed value.',
							},
							linked_item_ids: {
								type: 'array',
								description:
									'Connect boards / dependency: the IDs of the linked items.',
								items: {
									type: 'string',
									description: "A linked item's unique identifier.",
								},
							},
							linked_items: {
								type: 'array',
								description: 'Connect boards / dependency: the linked items.',
								items: {
									type: 'object',
									description: 'A linked item.',
									properties: {
										id: {
											type: 'string',
											description: "The linked item's unique identifier.",
										},
										name: {
											type: 'string',
											description: "The linked item's name.",
										},
										updated_at: {
											type: 'string',
											description: 'When the linked item was last updated.',
										},
									},
									required: [],
								},
							},
							subitems_ids: {
								type: 'array',
								description: 'Subitems: the IDs of the subitems.',
								items: {
									type: 'string',
									description: "A subitem's unique identifier.",
								},
							},
							values: {
								type: 'array',
								description: 'Dropdown: the selected options.',
								items: {
									type: 'object',
									description: 'A selected dropdown option.',
									properties: {
										id: {
											type: 'string',
											description: "The option's unique identifier.",
										},
										label: {
											type: 'string',
											description: "The option's label.",
										},
									},
									required: [],
								},
							},
							url: { type: 'string', description: 'Link: the URL.' },
							url_text: { type: 'string', description: 'Link: the displayed text.' },
							number: { type: 'number', description: 'Numbers: the numeric value.' },
							symbol: { type: 'string', description: 'Numbers: the unit symbol.' },
							direction: {
								type: 'string',
								description: 'Numbers: the unit position, `left` or `right`.',
							},
							email: { type: 'string', description: 'Email: the address.' },
							phone: { type: 'string', description: 'Phone: the number.' },
							country_short_name: {
								type: 'string',
								description: 'Phone: the two-letter country code.',
							},
							checked: {
								type: 'boolean',
								description: 'Checkbox: whether it is checked.',
							},
							tag_ids: {
								type: 'array',
								description: 'Tags: the IDs of the assigned tags.',
								items: {
									type: 'number',
									description: "A tag's unique identifier.",
								},
							},
							tags: {
								type: 'array',
								description: 'Tags: the assigned tags.',
								items: {
									type: 'object',
									description: 'An assigned tag.',
									properties: {
										id: {
											type: 'string',
											description: "The tag's unique identifier.",
										},
										name: { type: 'string', description: "The tag's name." },
										color: { type: 'string', description: "The tag's color." },
									},
									required: [],
								},
							},
							files: {
								type: 'array',
								description: 'Files: the files in the column.',
								items: {
									type: 'object',
									description: 'A file, uploaded asset, link or doc.',
									properties: {
										__typename: {
											type: 'string',
											description:
												'`FileAssetValue` (uploaded file), `FileLinkValue` (external link) or `FileDocValue` (monday doc).',
										},
										asset_id: {
											type: 'string',
											description:
												"Uploaded file: the asset's unique identifier (use `listAssets` for URLs).",
										},
										file_id: {
											type: 'string',
											description:
												"Link / doc: the file's unique identifier.",
										},
										object_id: {
											type: 'string',
											description: "Doc: the doc's object identifier.",
										},
										name: { type: 'string', description: 'The file name.' },
										url: {
											type: 'string',
											description: 'Link / doc: the URL.',
										},
										kind: {
											type: 'string',
											description:
												'Link: `box`, `dropbox`, `google_drive`, `link` or `onedrive`.',
										},
										is_image: {
											type: 'boolean',
											description:
												'Uploaded file: whether the file is an image.',
										},
										created_at: {
											type: 'string',
											description: 'Uploaded file: when the file was added.',
										},
										creator_id: {
											type: 'string',
											description:
												'Uploaded file: the ID of the user who added it.',
										},
									},
									required: [],
								},
							},
							address: { type: 'string', description: 'Location: the full address.' },
							lat: { type: 'number', description: 'Location: latitude.' },
							lng: { type: 'number', description: 'Location: longitude.' },
							city: { type: 'string', description: 'Location: city.' },
							city_short: {
								type: 'string',
								description: 'Location: short city name.',
							},
							country: { type: 'string', description: 'Location: the country name.' },
							country_value: {
								type: 'object',
								description: 'Country column: the selected country.',
								properties: {
									code: {
										type: 'string',
										description: "The country's two-letter code.",
									},
									name: { type: 'string', description: "The country's name." },
								},
								required: [],
							},
							country_short: {
								type: 'string',
								description: 'Location: the two-letter country code.',
							},
							street: { type: 'string', description: 'Location: street.' },
							street_short: {
								type: 'string',
								description: 'Location: short street name.',
							},
							street_number: {
								type: 'string',
								description: 'Location: street number.',
							},
							street_number_short: {
								type: 'string',
								description: 'Location: short street number.',
							},
							place_id: {
								type: 'string',
								description: 'Location: the Google place ID.',
							},
							hour: { type: 'number', description: 'Hour: the hour (0–23).' },
							minute: { type: 'number', description: 'Hour: the minute (0–59).' },
							start_date: {
								type: 'string',
								description: 'Week: the first day of the week.',
							},
							end_date: {
								type: 'string',
								description: 'Week: the last day of the week.',
							},
							rating: { type: 'number', description: 'Rating: the rating value.' },
							duration: {
								type: 'number',
								description: 'Time tracking: the total duration in seconds.',
							},
							running: {
								type: 'boolean',
								description: 'Time tracking: whether the timer is running.',
							},
							started_at: {
								type: 'string',
								description: 'Time tracking: when the running session started.',
							},
							history: {
								type: 'array',
								description: 'Time tracking: the individual tracked sessions.',
								items: {
									type: 'object',
									description: 'One time-tracking session.',
									properties: {
										id: {
											type: 'string',
											description: "The session's unique identifier.",
										},
										status: {
											type: 'string',
											description:
												'The session status (e.g. `active`, `ended`).',
										},
										started_user_id: {
											type: 'string',
											description:
												'The ID of the user who started the session.',
										},
										ended_user_id: {
											type: 'string',
											description:
												'The ID of the user who ended the session.',
										},
										started_at: {
											type: 'string',
											description: 'When the session started.',
										},
										ended_at: {
											type: 'string',
											description: 'When the session ended.',
										},
										manually_entered_start_time: {
											type: 'boolean',
											description:
												'Whether the start time was entered manually.',
										},
										manually_entered_end_time: {
											type: 'boolean',
											description:
												'Whether the end time was entered manually.',
										},
										manually_entered_start_date: {
											type: 'boolean',
											description:
												'Whether the start date was entered manually.',
										},
										manually_entered_end_date: {
											type: 'boolean',
											description:
												'Whether the end date was entered manually.',
										},
										created_at: {
											type: 'string',
											description: 'When the session record was created.',
										},
										updated_at: {
											type: 'string',
											description:
												'When the session record was last updated.',
										},
									},
									required: [],
								},
							},
							vote_count: {
								type: 'number',
								description: 'Vote: the number of votes.',
							},
							voter_ids: {
								type: 'array',
								description: 'Vote: the IDs of the users who voted.',
								items: {
									type: 'string',
									description: "A voter's unique identifier.",
								},
							},
							created_at: {
								type: 'string',
								description: 'Creation log: when the item was created.',
							},
							creator_id: {
								type: 'string',
								description:
									'Creation log: the ID of the user who created the item.',
							},
							updated_at: {
								type: 'string',
								description: 'Last updated: when the item was last updated.',
							},
							updater_id: {
								type: 'string',
								description:
									'Last updated: the ID of the user who last updated the item.',
							},
							item_id: {
								type: 'string',
								description: "Item ID column: the item's unique identifier.",
							},
							color: {
								type: 'string',
								description: 'Color picker / button: the color in hex format.',
							},
							timezone: {
								type: 'string',
								description: 'World clock: the IANA timezone identifier.',
							},
							file: {
								type: 'object',
								description: 'monday doc: the linked doc file.',
								properties: {
									file_id: {
										type: 'string',
										description: "The doc file's unique identifier.",
									},
									object_id: {
										type: 'string',
										description: "The doc's object identifier.",
									},
									url: { type: 'string', description: "The doc's URL." },
								},
								required: [],
							},
						},
						required: [],
					},
				},
				assets: {
					type: 'array',
					description: "The item's files.",
					items: {
						type: 'object',
						description: 'A file attached to the item.',
						properties: {
							id: { type: 'string', description: "The asset's unique identifier." },
							name: { type: 'string', description: "The asset's file name." },
							url: {
								type: 'string',
								description:
									"The asset's URL (requires authentication to download).",
							},
							public_url: {
								type: 'string',
								description:
									"The asset's temporary public URL, valid for one hour.",
							},
							url_thumbnail: {
								type: 'string',
								description: "The URL of the asset's thumbnail.",
							},
							file_extension: {
								type: 'string',
								description: "The asset's file extension.",
							},
							file_size: {
								type: 'number',
								description: "The asset's size in bytes.",
							},
							original_geometry: {
								type: 'string',
								description: "The asset's original geometry (for images).",
							},
							created_at: {
								type: 'string',
								description: "The asset's creation date.",
							},
							uploaded_by: {
								type: 'object',
								description: 'The user who uploaded the asset.',
								properties: {
									id: {
										type: 'string',
										description: "The user's unique identifier.",
									},
									name: { type: 'string', description: "The user's name." },
									email: { type: 'string', description: "The user's email." },
									url: { type: 'string', description: "The user's profile URL." },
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
	},
	{
		appName: 'monday',
		appVersion: 2,
		endpointName: 'getAggregate',
		label: 'Get an aggregate',
		description:
			'Runs an aggregation (sum, average, count, min, max, …) over the items of a board, optionally grouped and filtered.',
		context:
			'---\nname: getAggregate\ndescription: Runs an aggregation (sum, average, count, min, max, …) over the items of a board, optionally grouped and filtered.\n---\n\nWraps the root `aggregate` query ([docs](https://developer.monday.com/api-reference/reference/aggregate)). This query requires API version `2026-04` or later, so the endpoint sends `API-Version: 2026-04` instead of the app default.\n\n- `from` is always the board table (`{ type: TABLE, id: board_id }`).\n- Every `select` entry needs an `as` alias; the alias is how you find the value in `results[].entries[]`. Every function parameter (`function.params[]`) needs an `as` alias too — the API rejects the query without it; use the column ID.\n- When grouping, add a `COLUMN` select entry for each `group_by` column and set its `as` to the same `column_id` (e.g. `column_id: "status"` → `as: "status"`). The API rejects the query if no select alias matches the group-by column.\n- `FUNCTION` values arrive in `value.result`, `COLUMN` (group) values in `value.value`. Group values are raw: status columns return hex colors (e.g. `#00c875`), people columns `person-<id>`, date columns epoch milliseconds, checkboxes booleans. Resolve people/connected-board IDs with `getUser` / `getItem` if you need names.\n- `query` filters the aggregated items with the same rules as `listBoardItems`. `is_empty` / `is_not_empty` rules take no compare values — leave `compare_value` out and the endpoint sends `[]` (the API rejects `null`).\n- Aggregation is far cheaper in complexity than paging items — prefer it for counts, sums and averages.\n- Example: sum of a numbers column per status —\n  `select: [{ type: FUNCTION, function: { function: SUM, params: [{ type: COLUMN, column: { column_id: "numbers" }, as: "numbers" }] }, as: "total" }, { type: COLUMN, column: { column_id: "status" }, as: "status" }]`, `group_by: [{ column_id: "status" }]`.\n',
		accounts: { monday: { scope: [] } },
		annotations: {
			readOnlyHint: true,
			destructiveHint: false,
			idempotentHint: true,
			openWorldHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				board_id: {
					type: 'string',
					description: 'The unique identifier of the board whose items are aggregated.',
				},
				select: {
					type: 'array',
					description:
						'The values to compute. Add one `FUNCTION` entry per aggregation and one `COLUMN` entry per `group_by` column so the group value is returned alongside the aggregates. The `as` alias of such a `COLUMN` entry must equal the `group_by` `column_id`, otherwise the API rejects the query.',
					items: {
						type: 'object',
						description: 'A single select entry.',
						properties: {
							type: {
								type: 'string',
								description:
									'Whether this entry is an aggregation function or a plain column (columns are typically the `group_by` columns).',
								enum: ['FUNCTION', 'COLUMN'],
							},
							function: {
								type: 'object',
								description:
									'The aggregation to compute. Required when `type` is `FUNCTION`.',
								properties: {
									function: {
										type: 'string',
										description:
											'The aggregation function. `COUNT_ITEMS` and `COUNT_SUBITEMS` take no parameters; the other aggregation functions take one column parameter. `DATE_TRUNC_*` are transformative functions for `group_by` — their `as` alias must match the `column_id` in `group_by`.',
										default: '',
										enum: [
											'',
											'COUNT_ITEMS',
											'COUNT_SUBITEMS',
											'COUNT',
											'COUNT_DISTINCT',
											'SUM',
											'AVERAGE',
											'MEDIAN',
											'MIN',
											'MAX',
											'DATE_TRUNC_DAY',
											'DATE_TRUNC_WEEK',
											'DATE_TRUNC_MONTH',
											'DATE_TRUNC_QUARTER',
											'DATE_TRUNC_YEAR',
										],
									},
									params: {
										type: 'array',
										description:
											'The function parameters — usually a single column reference, e.g. `[{ "type": "COLUMN", "column": { "column_id": "numbers" }, "as": "numbers" }]`. Every parameter needs an `as` alias. Send an empty array for `COUNT_ITEMS`.',
										items: {
											type: 'object',
											description: 'A function parameter.',
											properties: {
												type: {
													type: 'string',
													description: 'The parameter type.',
													default: '',
													enum: ['', 'COLUMN'],
												},
												column: {
													type: 'object',
													description: 'The column reference.',
													properties: {
														column_id: {
															type: 'string',
															description:
																"The column's unique identifier.",
														},
													},
													required: [],
												},
												as: {
													type: 'string',
													description:
														'The alias of the parameter. The API requires it; use the column ID, e.g. `numbers`.',
												},
											},
											required: ['as'],
										},
									},
								},
								required: [],
							},
							column: {
								type: 'object',
								description:
									'The column reference. Required when `type` is `COLUMN`.',
								properties: {
									column_id: {
										type: 'string',
										description: "The column's unique identifier.",
									},
								},
								required: [],
							},
							as: {
								type: 'string',
								description:
									'The alias under which the value is returned in `results.entries[].alias`. For a `COLUMN` entry that mirrors a `group_by` column, the alias must equal that `column_id`.',
							},
						},
						required: ['type', 'as'],
					},
				},
				group_by: {
					type: 'array',
					description:
						'The columns to group the results by. Without grouping a single result row is returned.',
					items: {
						type: 'object',
						description: 'A single group-by column.',
						properties: {
							column_id: {
								type: 'string',
								description:
									'The unique identifier of the column to group by. Add a `COLUMN` entry to `select` with the same `column_id` and `as` set to this value, otherwise the API returns `Failed to find a matching select elements for groupBy elements`.',
							},
							limit: {
								type: 'number',
								description:
									'The maximum number of distinct groups to return for this column.',
								minimum: 1,
							},
						},
						required: ['column_id'],
					},
				},
				query: {
					type: 'object',
					description:
						'Filters the items that take part in the aggregation. Same structure as the `items_page` `query_params`.',
					properties: {
						rules: {
							type: 'array',
							description:
								'The filter rules. Each rule targets one column. Use `column_id: "name"` for the item name and `column_id: "group"` for the group.',
							items: {
								type: 'object',
								description: 'A single filter rule.',
								properties: {
									column_id: {
										type: 'string',
										description:
											'The unique identifier of the column to filter by.',
									},
									compare_value: {
										type: 'array',
										description:
											'The values to compare against. The expected format depends on the column type and operator, e.g. status label indexes `[1]`, date strings `["2024-01-01", "2024-01-31"]` for `between`, `["assigned_to_me"]` or `["person-123"]` for people columns, `["new_group"]` for the `group` pseudo-column. Leave it empty (or send `[]`) for `is_empty` / `is_not_empty` — the endpoint sends `compare_value: []`, which is what the API requires; `null` is rejected. See the [column types reference](https://developer.monday.com/api-reference/reference/column-types-reference).',
										items: {
											description:
												'A compare value (string or number, depending on the column type).',
										},
									},
									operator: {
										type: 'string',
										description:
											'The comparison operator. Defaults to `any_of`. `is_empty` / `is_not_empty` take no compare values. Not every operator is valid for every column type — see the column type reference pages.',
										default: '',
										enum: [
											'',
											'any_of',
											'not_any_of',
											'is_empty',
											'is_not_empty',
											'greater_than',
											'greater_than_or_equals',
											'lower_than',
											'lower_than_or_equal',
											'between',
											'not_contains_text',
											'contains_text',
											'contains_terms',
											'starts_with',
											'ends_with',
											'within_the_next',
											'within_the_last',
										],
									},
									compare_attribute: {
										type: 'string',
										description:
											'The column attribute to compare (used by columns with sub-attributes, e.g. `START_DATE` / `END_DATE` on a timeline column).',
									},
								},
								required: ['column_id'],
							},
						},
						ids: {
							type: 'array',
							description: 'Restricts the query to these item IDs (maximum 100).',
							items: { type: 'string', description: "An item's unique identifier." },
						},
						groups: {
							type: 'array',
							description:
								'Additional rule groups combined with the top-level rules by `operator`. Each group has its own `rules` and `operator`, which lets you express e.g. `A and (B or C)`.',
							items: {
								type: 'object',
								description: 'A group of rules combined by its own operator.',
								properties: {
									rules: {
										type: 'array',
										description: 'The rules of this group.',
										items: {
											type: 'object',
											description: 'A single filter rule.',
											properties: {
												column_id: {
													type: 'string',
													description:
														'The unique identifier of the column to filter by.',
												},
												compare_value: {
													type: 'array',
													description:
														'The values to compare against; format depends on the column type and operator. Leave it empty for `is_empty` / `is_not_empty` (sent as `[]`).',
													items: {
														description:
															'A compare value (string or number, depending on the column type).',
													},
												},
												operator: {
													type: 'string',
													description:
														'The comparison operator. Defaults to `any_of`. `is_empty` / `is_not_empty` take no compare values.',
													default: '',
													enum: [
														'',
														'any_of',
														'not_any_of',
														'is_empty',
														'is_not_empty',
														'greater_than',
														'greater_than_or_equals',
														'lower_than',
														'lower_than_or_equal',
														'between',
														'not_contains_text',
														'contains_text',
														'contains_terms',
														'starts_with',
														'ends_with',
														'within_the_next',
														'within_the_last',
													],
												},
												compare_attribute: {
													type: 'string',
													description:
														'The column attribute to compare (used by columns with sub-attributes).',
												},
											},
											required: ['column_id'],
										},
									},
									operator: {
										type: 'string',
										description:
											'How the rules of this group are combined. Defaults to `and`.',
										default: '',
										enum: ['', 'and', 'or'],
									},
								},
								required: [],
							},
						},
						operator: {
							type: 'string',
							description:
								'How the top-level rules and rule groups are combined. Defaults to `and`.',
							default: '',
							enum: ['', 'and', 'or'],
						},
						order_by: {
							type: 'array',
							description:
								'Sort criteria. Items are sorted within each group unless you also sort by `group`.',
							items: {
								type: 'object',
								description: 'A single sort rule.',
								properties: {
									column_id: {
										type: 'string',
										description:
											'The unique identifier of the column to sort by. Use `name` for the item name or `__creation_log__` / `__last_updated__` for creation and update dates.',
									},
									direction: {
										type: 'string',
										description: 'The sort direction. Defaults to `asc`.',
										default: '',
										enum: ['', 'asc', 'desc'],
									},
								},
								required: ['column_id'],
							},
						},
					},
					required: [],
				},
				limit: {
					type: 'number',
					description: 'The maximum number of result rows to return.',
					minimum: 1,
				},
			},
			required: ['board_id', 'select'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				results: {
					type: 'array',
					description:
						'One result row per group (a single row when no `group_by` is given).',
					items: {
						type: 'object',
						description: 'A result row.',
						properties: {
							entries: {
								type: 'array',
								description:
									'The computed values of this row, one per `select` entry.',
								items: {
									type: 'object',
									description: 'A single computed value.',
									properties: {
										alias: {
											type: 'string',
											description: 'The alias given in the `select` entry.',
										},
										value: {
											type: 'object',
											description: 'The computed value.',
											properties: {
												result: {
													description:
														'The aggregation result (for `FUNCTION` entries).',
												},
												value: {
													description:
														'The group value (for `COLUMN` entries used with `group_by`).',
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
				},
			},
			required: [],
		},
	},
	{
		appName: 'monday',
		appVersion: 2,
		endpointName: 'getBoard',
		label: 'Get a board',
		description:
			'Returns a single board with its columns, groups, views, tags, owners and subscribers.',
		context:
			"---\nname: getBoard\ndescription: Returns a single board with its columns, groups, views, tags, owners and subscribers.\n---\n\nWraps the root `boards` query filtered by a single ID ([docs](https://developer.monday.com/api-reference/reference/boards)) and returns the board object directly.\n\n- Returns an empty object when the board does not exist or the user has no access to it (the API returns an empty `boards` array in that case).\n- Archived and deleted boards are returned as well when queried by ID.\n- Board objects carry the multi-level fields `hierarchy_type` (`classic` | `multi_level`), `access_level` and `object_type_unique_key`; each column carries `capabilities` (`calculated { function calculated_type }`, `visibility`) — populated on multi-level boards, `null` on classic boards.\n- Items are not included — use `listBoardItems` for the board's items and `listBoardActivityLogs` for its activity log.\n",
		accounts: { monday: { scope: [] } },
		annotations: {
			readOnlyHint: true,
			destructiveHint: false,
			idempotentHint: true,
			openWorldHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				board_id: { type: 'string', description: "The board's unique identifier." },
			},
			required: ['board_id'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				id: { type: 'string', description: "The board's unique identifier." },
				name: { type: 'string', description: "The board's name." },
				description: { type: 'string', description: "The board's description." },
				state: {
					type: 'string',
					description: "The board's state: `active`, `archived` or `deleted`.",
				},
				board_kind: {
					type: 'string',
					description: "The board's type: `public`, `private` or `share`.",
				},
				type: {
					type: 'string',
					description:
						"The board's object type: `board`, `sub_items_board`, `document` or `custom_object`.",
				},
				hierarchy_type: {
					type: 'string',
					description: "The board's hierarchy type: `classic` or `multi_level`.",
				},
				access_level: {
					type: 'string',
					description:
						"The current user's permission level on the board: `edit` or `view`.",
				},
				object_type_unique_key: {
					type: 'string',
					description:
						"A unique identifier for the board's object type. Returns `null` for boards without a specific object type classification.",
				},
				permissions: {
					type: 'string',
					description:
						"The board's permissions: `everyone`, `collaborators`, `assignee` or `owners`.",
				},
				url: { type: 'string', description: "The board's URL." },
				updated_at: { type: 'string', description: 'The last time the board was updated.' },
				board_folder_id: {
					type: 'string',
					description:
						'The unique identifier of the folder that contains the board. `null` if the board is not in a folder.',
				},
				workspace_id: {
					type: 'string',
					description:
						"The unique identifier of the board's workspace. `null` for the Main workspace.",
				},
				item_terminology: {
					type: 'string',
					description:
						'The nickname for items on the board. Can be a predefined or custom value.',
				},
				items_count: { type: 'number', description: 'The number of items on the board.' },
				communication: {
					description: "The board's communication value (typically a meeting ID).",
				},
				creator: {
					type: 'object',
					description: "The board's creator.",
					properties: {
						id: { type: 'string', description: "The user's unique identifier." },
						name: { type: 'string', description: "The user's name." },
						email: { type: 'string', description: "The user's email." },
						url: { type: 'string', description: "The user's profile URL." },
					},
					required: [],
				},
				owners: {
					type: 'array',
					description: "The board's owners.",
					items: {
						type: 'object',
						description: 'A board owner.',
						properties: {
							id: { type: 'string', description: "The user's unique identifier." },
							name: { type: 'string', description: "The user's name." },
							email: { type: 'string', description: "The user's email." },
							url: { type: 'string', description: "The user's profile URL." },
						},
						required: [],
					},
				},
				subscribers: {
					type: 'array',
					description: "The board's subscribers.",
					items: {
						type: 'object',
						description: 'A board subscriber.',
						properties: {
							id: { type: 'string', description: "The user's unique identifier." },
							name: { type: 'string', description: "The user's name." },
							email: { type: 'string', description: "The user's email." },
							url: { type: 'string', description: "The user's profile URL." },
						},
						required: [],
					},
				},
				team_owners: {
					type: 'array',
					description: "The board's team owners.",
					items: {
						type: 'object',
						description: 'A team that owns the board.',
						properties: {
							id: { type: 'string', description: "The team's unique identifier." },
							name: { type: 'string', description: "The team's name." },
							picture_url: { type: 'string', description: "The team's picture URL." },
						},
						required: [],
					},
				},
				team_subscribers: {
					type: 'array',
					description:
						'The board\'s team subscribers. A value of `-1` indicates that the "everyone at account" team is subscribed.',
					items: {
						type: 'object',
						description: 'A team subscribed to the board.',
						properties: {
							id: { type: 'string', description: "The team's unique identifier." },
							name: { type: 'string', description: "The team's name." },
							picture_url: { type: 'string', description: "The team's picture URL." },
						},
						required: [],
					},
				},
				top_group: {
					type: 'object',
					description: 'The group at the top of the board.',
					properties: {
						id: { type: 'string', description: "The group's unique identifier." },
						color: { type: 'string', description: "The group's color." },
						position: {
							type: 'string',
							description: "The group's position on the board.",
						},
						archived: {
							type: 'boolean',
							description: 'Returns `true` if the group is archived.',
						},
						deleted: {
							type: 'boolean',
							description: 'Returns `true` if the group is deleted.',
						},
					},
					required: [],
				},
				workspace: {
					type: 'object',
					description:
						'The workspace that contains the board. `null` for the Main workspace.',
					properties: {
						id: { type: 'string', description: "The workspace's unique identifier." },
						name: { type: 'string', description: "The workspace's name." },
						kind: {
							type: 'string',
							description: "The workspace's kind: `open`, `closed` or `template`.",
						},
						description: {
							type: 'string',
							description: "The workspace's description.",
						},
					},
					required: [],
				},
				columns: {
					type: 'array',
					description: "The board's visible columns.",
					items: {
						type: 'object',
						description: 'A board column.',
						properties: {
							id: { type: 'string', description: "The column's unique identifier." },
							type: {
								type: 'string',
								description:
									"The column's type, e.g. `status`, `text`, `date`, `people`.",
							},
							description: {
								type: 'string',
								description: "The column's description.",
							},
							settings: {
								description:
									"The column's dynamic JSON settings, e.g. status labels or dropdown options.",
							},
							archived: {
								type: 'boolean',
								description: 'Returns `true` if the column is archived.',
							},
							width: { type: 'number', description: "The column's width in pixels." },
							capabilities: {
								type: 'object',
								description:
									"The column's capabilities (rollup metadata on multi-level boards).",
								properties: {
									calculated: {
										type: 'object',
										description:
											'Rollup configuration; `null` when the column has no rollup capability.',
										properties: {
											function: {
												type: 'string',
												description:
													'Aggregation function: `SUM`, `MIN`, `MAX`, `MIN_MAX`, `COUNT_KEYS` or `NONE`.',
											},
											calculated_type: {
												type: 'string',
												description:
													'Column type of the calculated value, e.g. `numbers` or `timeline`; `null` for status rollups.',
											},
										},
										required: [],
									},
									visibility: {
										type: 'string',
										description: 'Visibility capability of the column, if any.',
									},
								},
								required: [],
							},
						},
						required: [],
					},
				},
				groups: {
					type: 'array',
					description: "The board's visible groups.",
					items: {
						type: 'object',
						description: 'A board group.',
						properties: {
							id: { type: 'string', description: "The group's unique identifier." },
							color: { type: 'string', description: "The group's color." },
							position: {
								type: 'string',
								description: "The group's position on the board.",
							},
							archived: {
								type: 'boolean',
								description: 'Returns `true` if the group is archived.',
							},
							deleted: {
								type: 'boolean',
								description: 'Returns `true` if the group is deleted.',
							},
						},
						required: [],
					},
				},
				tags: {
					type: 'array',
					description: "The board's tags.",
					items: {
						type: 'object',
						description: 'A board tag.',
						properties: {
							id: { type: 'string', description: "The tag's unique identifier." },
							name: { type: 'string', description: "The tag's name." },
							color: { type: 'string', description: "The tag's color." },
						},
						required: [],
					},
				},
				views: {
					type: 'array',
					description: "The board's views.",
					items: {
						type: 'object',
						description: 'A board view.',
						properties: {
							id: { type: 'string', description: "The view's unique identifier." },
							name: { type: 'string', description: "The view's name." },
							type: { type: 'string', description: "The view's type." },
							settings: {
								description:
									"The view's settings as JSON. The structure varies by view type.",
							},
							settings_str: {
								type: 'string',
								description: "The view's settings as a JSON string.",
							},
							view_specific_data_str: {
								type: 'string',
								description:
									'Specific board view data as a JSON string (only supported for forms).',
							},
							source_view_id: {
								type: 'string',
								description:
									'The unique identifier of the original view this was duplicated from, if applicable.',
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
		appName: 'monday',
		appVersion: 2,
		endpointName: 'getGroup',
		label: 'Get a group',
		description: 'Returns a single group of a board.',
		context:
			'---\nname: getGroup\ndescription: Returns a single group of a board.\n---\n\nWraps `boards { groups(ids: [...]) }` for a single group ([docs](https://developer.monday.com/api-reference/reference/groups)) and returns the group object directly.\n\n- Returns an empty object when the group does not exist on the board.\n- Use `listGroupItems` to read the items of the group.\n',
		accounts: { monday: { scope: [] } },
		annotations: {
			readOnlyHint: true,
			destructiveHint: false,
			idempotentHint: true,
			openWorldHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				board_id: { type: 'string', description: "The board's unique identifier." },
				group_id: { type: 'string', description: "The group's unique identifier." },
			},
			required: ['board_id', 'group_id'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				id: { type: 'string', description: "The group's unique identifier." },
				color: { type: 'string', description: "The group's color." },
				position: { type: 'string', description: "The group's position on the board." },
				archived: {
					type: 'boolean',
					description: 'Returns `true` if the group is archived.',
				},
				deleted: {
					type: 'boolean',
					description: 'Returns `true` if the group is deleted.',
				},
			},
			required: [],
		},
	},
	{
		appName: 'monday',
		appVersion: 2,
		endpointName: 'getItem',
		label: 'Get an item',
		description: 'Returns a single item or subitem with its column values.',
		context:
			'---\nname: getItem\ndescription: Returns a single item or subitem with its column values.\n---\n\nWraps the root `items` query for a single ID ([docs](https://developer.monday.com/api-reference/reference/items)) and returns the item object directly.\n\n- Works for items and subitems; archived and deleted items are returned unless `exclude_nonactive` is `true`.\n- Returns an empty object when the item does not exist or is not accessible.\n- The item is returned with its column values (common fields `id`, `type`, `text`, `value` plus type-specific fields such as `label`, `date`, `persons_and_teams`, `linked_item_ids` plus `linked_items { id name updated_at }` for connect-boards/dependency columns, and `history[]` sessions for time-tracking columns), its group, creator, subscribers, assets and subitem references. Updates are not included — use `listItemUpdates`.\n- Nested `subitems` carry only `id` and `name`; `parent_item` (set on subitems, `null` on top-level items) carries `id`, `name` and `board.id` of the parent board. To read a subitem or the parent item in full, call this endpoint again with that `id`.\n',
		accounts: { monday: { scope: [] } },
		annotations: {
			readOnlyHint: true,
			destructiveHint: false,
			idempotentHint: true,
			openWorldHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				item_id: {
					type: 'string',
					description: 'The unique identifier of the item or subitem.',
				},
				exclude_nonactive: {
					type: 'boolean',
					description:
						'Returns an empty result when the item is archived, deleted or belongs to a deleted item.',
				},
			},
			required: ['item_id'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				id: { type: 'string', description: "The item's unique identifier." },
				name: { type: 'string', description: "The item's name." },
				state: {
					type: 'string',
					description: "The item's state: `active`, `archived` or `deleted`.",
				},
				url: { type: 'string', description: "The item's URL." },
				relative_link: { type: 'string', description: "The item's relative path." },
				email: {
					type: 'string',
					description: "The item's email address (send an email to it to add an update).",
				},
				created_at: { type: 'string', description: "The item's creation date." },
				updated_at: { type: 'string', description: 'The date the item was last updated.' },
				creator_id: {
					type: 'string',
					description:
						"The unique identifier of the item's creator. `null` if the item was created by default on the board.",
				},
				creator: {
					type: 'object',
					description: "The item's creator.",
					properties: {
						id: { type: 'string', description: "The user's unique identifier." },
						name: { type: 'string', description: "The user's name." },
						email: { type: 'string', description: "The user's email." },
						url: { type: 'string', description: "The user's profile URL." },
					},
					required: [],
				},
				board: {
					type: 'object',
					description: 'The board that contains the item.',
					properties: {
						id: { type: 'string', description: "The board's unique identifier." },
						name: { type: 'string', description: "The board's name." },
					},
					required: [],
				},
				group: {
					type: 'object',
					description: "The item's group.",
					properties: {
						id: { type: 'string', description: "The group's unique identifier." },
						color: { type: 'string', description: "The group's color." },
						position: {
							type: 'string',
							description: "The group's position on the board.",
						},
						archived: {
							type: 'boolean',
							description: 'Returns `true` if the group is archived.',
						},
						deleted: {
							type: 'boolean',
							description: 'Returns `true` if the group is deleted.',
						},
					},
					required: [],
				},
				parent_item: {
					type: 'object',
					description: "A subitem's parent item. `null` for top-level items.",
					properties: {
						id: { type: 'string', description: "The parent item's unique identifier." },
						name: { type: 'string', description: "The parent item's name." },
						board: {
							type: 'object',
							description: "The parent item's board.",
							properties: {
								id: {
									type: 'string',
									description: "The board's unique identifier.",
								},
							},
							required: [],
						},
					},
					required: [],
				},
				subitems: {
					type: 'array',
					description: "The item's subitems.",
					items: {
						type: 'object',
						description: 'A subitem reference.',
						properties: {
							id: { type: 'string', description: "The subitem's unique identifier." },
							name: { type: 'string', description: "The subitem's name." },
						},
						required: [],
					},
				},
				subscribers: {
					type: 'array',
					description: "The item's subscribers.",
					items: {
						type: 'object',
						description: 'A subscribed user.',
						properties: {
							id: { type: 'string', description: "The user's unique identifier." },
							name: { type: 'string', description: "The user's name." },
							email: { type: 'string', description: "The user's email." },
							url: { type: 'string', description: "The user's profile URL." },
						},
						required: [],
					},
				},
				column_values: {
					type: 'array',
					description:
						"The item's column values. Common fields are always present; type-specific fields are populated only for the matching column type.",
					items: {
						type: 'object',
						description: 'A single column value.',
						properties: {
							id: { type: 'string', description: "The column's unique identifier." },
							type: {
								type: 'string',
								description: "The column's type, e.g. `status`, `date`, `people`.",
							},
							text: {
								type: 'string',
								description:
									"The text representation of the column's value. Not every column type supports it (e.g. mirror and connect-boards columns return `display_value` instead).",
							},
							value: {
								type: 'string',
								description:
									'The column\'s raw value as a JSON-encoded string — parse it to get the structured value (e.g. `{"index":1}` for a status, `"7"` for a number). `null` when the column is empty.',
							},
							column: {
								type: 'object',
								description: 'The column the value belongs to.',
								properties: {
									id: {
										type: 'string',
										description: "The column's unique identifier.",
									},
								},
								required: [],
							},
							index: { type: 'number', description: 'Status: the label index.' },
							is_done: {
								type: 'boolean',
								description: 'Status: whether the label is marked as done.',
							},
							label: {
								type: 'string',
								description: 'Status / button: the label text.',
							},
							update_id: {
								type: 'string',
								description:
									'Status: the ID of the update attached to the status change.',
							},
							label_style: {
								type: 'object',
								description: 'Status: the label colors.',
								properties: {
									color: {
										type: 'string',
										description: 'The label color in hex format.',
									},
									border: {
										type: 'string',
										description: 'The label border color in hex format.',
									},
								},
								required: [],
							},
							date: {
								type: 'string',
								description: 'Date: the date in `YYYY-MM-DD` format.',
							},
							time: {
								type: 'string',
								description: 'Date: the time in `HH:mm:ss` format.',
							},
							icon: {
								type: 'string',
								description: 'Date: the icon set on the date.',
							},
							from: { type: 'string', description: 'Timeline: the start date.' },
							to: { type: 'string', description: 'Timeline: the end date.' },
							visualization_type: {
								type: 'string',
								description: 'Timeline: the visualization type (e.g. `milestone`).',
							},
							persons_and_teams: {
								type: 'array',
								description: 'People: the assigned users and teams.',
								items: {
									type: 'object',
									description: 'An assigned person or team.',
									properties: {
										id: {
											type: 'string',
											description:
												"The person's or team's unique identifier.",
										},
										kind: {
											type: 'string',
											description: '`person` or `team`.',
										},
									},
									required: [],
								},
							},
							display_value: {
								type: 'string',
								description:
									'Connect boards / dependency / mirror / subitems: the displayed value.',
							},
							linked_item_ids: {
								type: 'array',
								description:
									'Connect boards / dependency: the IDs of the linked items.',
								items: {
									type: 'string',
									description: "A linked item's unique identifier.",
								},
							},
							linked_items: {
								type: 'array',
								description: 'Connect boards / dependency: the linked items.',
								items: {
									type: 'object',
									description: 'A linked item.',
									properties: {
										id: {
											type: 'string',
											description: "The linked item's unique identifier.",
										},
										name: {
											type: 'string',
											description: "The linked item's name.",
										},
										updated_at: {
											type: 'string',
											description: 'When the linked item was last updated.',
										},
									},
									required: [],
								},
							},
							subitems_ids: {
								type: 'array',
								description: 'Subitems: the IDs of the subitems.',
								items: {
									type: 'string',
									description: "A subitem's unique identifier.",
								},
							},
							values: {
								type: 'array',
								description: 'Dropdown: the selected options.',
								items: {
									type: 'object',
									description: 'A selected dropdown option.',
									properties: {
										id: {
											type: 'string',
											description: "The option's unique identifier.",
										},
										label: {
											type: 'string',
											description: "The option's label.",
										},
									},
									required: [],
								},
							},
							url: { type: 'string', description: 'Link: the URL.' },
							url_text: { type: 'string', description: 'Link: the displayed text.' },
							number: { type: 'number', description: 'Numbers: the numeric value.' },
							symbol: { type: 'string', description: 'Numbers: the unit symbol.' },
							direction: {
								type: 'string',
								description: 'Numbers: the unit position, `left` or `right`.',
							},
							email: { type: 'string', description: 'Email: the address.' },
							phone: { type: 'string', description: 'Phone: the number.' },
							country_short_name: {
								type: 'string',
								description: 'Phone: the two-letter country code.',
							},
							checked: {
								type: 'boolean',
								description: 'Checkbox: whether it is checked.',
							},
							tag_ids: {
								type: 'array',
								description: 'Tags: the IDs of the assigned tags.',
								items: {
									type: 'number',
									description: "A tag's unique identifier.",
								},
							},
							tags: {
								type: 'array',
								description: 'Tags: the assigned tags.',
								items: {
									type: 'object',
									description: 'An assigned tag.',
									properties: {
										id: {
											type: 'string',
											description: "The tag's unique identifier.",
										},
										name: { type: 'string', description: "The tag's name." },
										color: { type: 'string', description: "The tag's color." },
									},
									required: [],
								},
							},
							files: {
								type: 'array',
								description: 'Files: the files in the column.',
								items: {
									type: 'object',
									description: 'A file, uploaded asset, link or doc.',
									properties: {
										__typename: {
											type: 'string',
											description:
												'`FileAssetValue` (uploaded file), `FileLinkValue` (external link) or `FileDocValue` (monday doc).',
										},
										asset_id: {
											type: 'string',
											description:
												"Uploaded file: the asset's unique identifier (use `listAssets` for URLs).",
										},
										file_id: {
											type: 'string',
											description:
												"Link / doc: the file's unique identifier.",
										},
										object_id: {
											type: 'string',
											description: "Doc: the doc's object identifier.",
										},
										name: { type: 'string', description: 'The file name.' },
										url: {
											type: 'string',
											description: 'Link / doc: the URL.',
										},
										kind: {
											type: 'string',
											description:
												'Link: `box`, `dropbox`, `google_drive`, `link` or `onedrive`.',
										},
										is_image: {
											type: 'boolean',
											description:
												'Uploaded file: whether the file is an image.',
										},
										created_at: {
											type: 'string',
											description: 'Uploaded file: when the file was added.',
										},
										creator_id: {
											type: 'string',
											description:
												'Uploaded file: the ID of the user who added it.',
										},
									},
									required: [],
								},
							},
							address: { type: 'string', description: 'Location: the full address.' },
							lat: { type: 'number', description: 'Location: latitude.' },
							lng: { type: 'number', description: 'Location: longitude.' },
							city: { type: 'string', description: 'Location: city.' },
							city_short: {
								type: 'string',
								description: 'Location: short city name.',
							},
							country: { type: 'string', description: 'Location: the country name.' },
							country_value: {
								type: 'object',
								description: 'Country column: the selected country.',
								properties: {
									code: {
										type: 'string',
										description: "The country's two-letter code.",
									},
									name: { type: 'string', description: "The country's name." },
								},
								required: [],
							},
							country_short: {
								type: 'string',
								description: 'Location: the two-letter country code.',
							},
							street: { type: 'string', description: 'Location: street.' },
							street_short: {
								type: 'string',
								description: 'Location: short street name.',
							},
							street_number: {
								type: 'string',
								description: 'Location: street number.',
							},
							street_number_short: {
								type: 'string',
								description: 'Location: short street number.',
							},
							place_id: {
								type: 'string',
								description: 'Location: the Google place ID.',
							},
							hour: { type: 'number', description: 'Hour: the hour (0–23).' },
							minute: { type: 'number', description: 'Hour: the minute (0–59).' },
							start_date: {
								type: 'string',
								description: 'Week: the first day of the week.',
							},
							end_date: {
								type: 'string',
								description: 'Week: the last day of the week.',
							},
							rating: { type: 'number', description: 'Rating: the rating value.' },
							duration: {
								type: 'number',
								description: 'Time tracking: the total duration in seconds.',
							},
							running: {
								type: 'boolean',
								description: 'Time tracking: whether the timer is running.',
							},
							started_at: {
								type: 'string',
								description: 'Time tracking: when the running session started.',
							},
							history: {
								type: 'array',
								description: 'Time tracking: the individual tracked sessions.',
								items: {
									type: 'object',
									description: 'One time-tracking session.',
									properties: {
										id: {
											type: 'string',
											description: "The session's unique identifier.",
										},
										status: {
											type: 'string',
											description:
												'The session status (e.g. `active`, `ended`).',
										},
										started_user_id: {
											type: 'string',
											description:
												'The ID of the user who started the session.',
										},
										ended_user_id: {
											type: 'string',
											description:
												'The ID of the user who ended the session.',
										},
										started_at: {
											type: 'string',
											description: 'When the session started.',
										},
										ended_at: {
											type: 'string',
											description: 'When the session ended.',
										},
										manually_entered_start_time: {
											type: 'boolean',
											description:
												'Whether the start time was entered manually.',
										},
										manually_entered_end_time: {
											type: 'boolean',
											description:
												'Whether the end time was entered manually.',
										},
										manually_entered_start_date: {
											type: 'boolean',
											description:
												'Whether the start date was entered manually.',
										},
										manually_entered_end_date: {
											type: 'boolean',
											description:
												'Whether the end date was entered manually.',
										},
										created_at: {
											type: 'string',
											description: 'When the session record was created.',
										},
										updated_at: {
											type: 'string',
											description:
												'When the session record was last updated.',
										},
									},
									required: [],
								},
							},
							vote_count: {
								type: 'number',
								description: 'Vote: the number of votes.',
							},
							voter_ids: {
								type: 'array',
								description: 'Vote: the IDs of the users who voted.',
								items: {
									type: 'string',
									description: "A voter's unique identifier.",
								},
							},
							created_at: {
								type: 'string',
								description: 'Creation log: when the item was created.',
							},
							creator_id: {
								type: 'string',
								description:
									'Creation log: the ID of the user who created the item.',
							},
							updated_at: {
								type: 'string',
								description: 'Last updated: when the item was last updated.',
							},
							updater_id: {
								type: 'string',
								description:
									'Last updated: the ID of the user who last updated the item.',
							},
							item_id: {
								type: 'string',
								description: "Item ID column: the item's unique identifier.",
							},
							color: {
								type: 'string',
								description: 'Color picker / button: the color in hex format.',
							},
							timezone: {
								type: 'string',
								description: 'World clock: the IANA timezone identifier.',
							},
							file: {
								type: 'object',
								description: 'monday doc: the linked doc file.',
								properties: {
									file_id: {
										type: 'string',
										description: "The doc file's unique identifier.",
									},
									object_id: {
										type: 'string',
										description: "The doc's object identifier.",
									},
									url: { type: 'string', description: "The doc's URL." },
								},
								required: [],
							},
						},
						required: [],
					},
				},
				assets: {
					type: 'array',
					description: "The item's files.",
					items: {
						type: 'object',
						description: 'A file attached to the item.',
						properties: {
							id: { type: 'string', description: "The asset's unique identifier." },
							name: { type: 'string', description: "The asset's file name." },
							url: {
								type: 'string',
								description:
									"The asset's URL (requires authentication to download).",
							},
							public_url: {
								type: 'string',
								description:
									"The asset's temporary public URL, valid for one hour.",
							},
							url_thumbnail: {
								type: 'string',
								description: "The URL of the asset's thumbnail.",
							},
							file_extension: {
								type: 'string',
								description: "The asset's file extension.",
							},
							file_size: {
								type: 'number',
								description: "The asset's size in bytes.",
							},
							original_geometry: {
								type: 'string',
								description: "The asset's original geometry (for images).",
							},
							created_at: {
								type: 'string',
								description: "The asset's creation date.",
							},
							uploaded_by: {
								type: 'object',
								description: 'The user who uploaded the asset.',
								properties: {
									id: {
										type: 'string',
										description: "The user's unique identifier.",
									},
									name: { type: 'string', description: "The user's name." },
									email: { type: 'string', description: "The user's email." },
									url: { type: 'string', description: "The user's profile URL." },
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
	},
	{
		appName: 'monday',
		appVersion: 2,
		endpointName: 'getItemColumnValues',
		label: 'Get item column values',
		description:
			"Returns an item's column values, optionally limited to specific columns or column types.",
		context:
			'---\nname: getItemColumnValues\ndescription: Returns an item\'s column values, optionally limited to specific columns or column types.\n---\n\nWraps `items { column_values(ids, types) }` ([docs](https://developer.monday.com/api-reference/reference/column-values-v2)). Returns `{ "column_values": [...] }`.\n\n- Every value has `id`, `type`, `text` and the raw JSON `value`; type-specific fields (status `label`/`index`, date `date`/`time`, people `persons_and_teams`, connect-boards/dependency `linked_item_ids` + `linked_items { id name updated_at }`, time tracking `duration`/`running`/`history[]`, dropdown `values`, files `files`, …) are populated only for the matching type.\n- Mirror, connect-boards, dependency and subitems columns expose `display_value` instead of `text`.\n- Use this instead of `getItem` when you only need selected columns — it costs less complexity.\n',
		accounts: { monday: { scope: [] } },
		annotations: {
			readOnlyHint: true,
			destructiveHint: false,
			idempotentHint: true,
			openWorldHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				item_id: { type: 'string', description: "The item's unique identifier." },
				ids: {
					type: 'array',
					description:
						'The specific columns to return. Returns all columns when omitted.',
					items: { type: 'string', description: "A column's unique identifier." },
				},
				types: {
					type: 'string',
					description:
						"The specific column types to return. The options mirror the API's `ColumnType` enum; `person` and `team` are deprecated types kept for older boards.",
					default: '',
					enum: [
						'',
						'auto_number',
						'board_relation',
						'button',
						'checkbox',
						'color_picker',
						'country',
						'creation_log',
						'date',
						'dependency',
						'direct_doc',
						'doc',
						'dropdown',
						'email',
						'file',
						'formula',
						'group',
						'hour',
						'integration',
						'item_assignees',
						'item_id',
						'last_updated',
						'link',
						'location',
						'long_text',
						'mirror',
						'name',
						'numbers',
						'people',
						'person',
						'phone',
						'progress',
						'rating',
						'status',
						'subtasks',
						'tags',
						'team',
						'text',
						'time_tracking',
						'timeline',
						'unsupported',
						'vote',
						'week',
						'world_clock',
					],
				},
			},
			required: ['item_id'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				column_values: {
					type: 'array',
					description: "The item's column values.",
					items: {
						type: 'object',
						description: 'A single column value.',
						properties: {
							id: { type: 'string', description: "The column's unique identifier." },
							type: {
								type: 'string',
								description: "The column's type, e.g. `status`, `date`, `people`.",
							},
							text: {
								type: 'string',
								description:
									"The text representation of the column's value. Not every column type supports it (e.g. mirror and connect-boards columns return `display_value` instead).",
							},
							value: {
								type: 'string',
								description:
									'The column\'s raw value as a JSON-encoded string — parse it to get the structured value (e.g. `{"index":1}` for a status, `"7"` for a number). `null` when the column is empty.',
							},
							column: {
								type: 'object',
								description: 'The column the value belongs to.',
								properties: {
									id: {
										type: 'string',
										description: "The column's unique identifier.",
									},
								},
								required: [],
							},
							index: { type: 'number', description: 'Status: the label index.' },
							is_done: {
								type: 'boolean',
								description: 'Status: whether the label is marked as done.',
							},
							label: {
								type: 'string',
								description: 'Status / button: the label text.',
							},
							update_id: {
								type: 'string',
								description:
									'Status: the ID of the update attached to the status change.',
							},
							label_style: {
								type: 'object',
								description: 'Status: the label colors.',
								properties: {
									color: {
										type: 'string',
										description: 'The label color in hex format.',
									},
									border: {
										type: 'string',
										description: 'The label border color in hex format.',
									},
								},
								required: [],
							},
							date: {
								type: 'string',
								description: 'Date: the date in `YYYY-MM-DD` format.',
							},
							time: {
								type: 'string',
								description: 'Date: the time in `HH:mm:ss` format.',
							},
							icon: {
								type: 'string',
								description: 'Date: the icon set on the date.',
							},
							from: { type: 'string', description: 'Timeline: the start date.' },
							to: { type: 'string', description: 'Timeline: the end date.' },
							visualization_type: {
								type: 'string',
								description: 'Timeline: the visualization type (e.g. `milestone`).',
							},
							persons_and_teams: {
								type: 'array',
								description: 'People: the assigned users and teams.',
								items: {
									type: 'object',
									description: 'An assigned person or team.',
									properties: {
										id: {
											type: 'string',
											description:
												"The person's or team's unique identifier.",
										},
										kind: {
											type: 'string',
											description: '`person` or `team`.',
										},
									},
									required: [],
								},
							},
							display_value: {
								type: 'string',
								description:
									'Connect boards / dependency / mirror / subitems: the displayed value.',
							},
							linked_item_ids: {
								type: 'array',
								description:
									'Connect boards / dependency: the IDs of the linked items.',
								items: {
									type: 'string',
									description: "A linked item's unique identifier.",
								},
							},
							linked_items: {
								type: 'array',
								description: 'Connect boards / dependency: the linked items.',
								items: {
									type: 'object',
									description: 'A linked item.',
									properties: {
										id: {
											type: 'string',
											description: "The linked item's unique identifier.",
										},
										name: {
											type: 'string',
											description: "The linked item's name.",
										},
										updated_at: {
											type: 'string',
											description: 'When the linked item was last updated.',
										},
									},
									required: [],
								},
							},
							subitems_ids: {
								type: 'array',
								description: 'Subitems: the IDs of the subitems.',
								items: {
									type: 'string',
									description: "A subitem's unique identifier.",
								},
							},
							values: {
								type: 'array',
								description: 'Dropdown: the selected options.',
								items: {
									type: 'object',
									description: 'A selected dropdown option.',
									properties: {
										id: {
											type: 'string',
											description: "The option's unique identifier.",
										},
										label: {
											type: 'string',
											description: "The option's label.",
										},
									},
									required: [],
								},
							},
							url: { type: 'string', description: 'Link: the URL.' },
							url_text: { type: 'string', description: 'Link: the displayed text.' },
							number: { type: 'number', description: 'Numbers: the numeric value.' },
							symbol: { type: 'string', description: 'Numbers: the unit symbol.' },
							direction: {
								type: 'string',
								description: 'Numbers: the unit position, `left` or `right`.',
							},
							email: { type: 'string', description: 'Email: the address.' },
							phone: { type: 'string', description: 'Phone: the number.' },
							country_short_name: {
								type: 'string',
								description: 'Phone: the two-letter country code.',
							},
							checked: {
								type: 'boolean',
								description: 'Checkbox: whether it is checked.',
							},
							tag_ids: {
								type: 'array',
								description: 'Tags: the IDs of the assigned tags.',
								items: {
									type: 'number',
									description: "A tag's unique identifier.",
								},
							},
							tags: {
								type: 'array',
								description: 'Tags: the assigned tags.',
								items: {
									type: 'object',
									description: 'An assigned tag.',
									properties: {
										id: {
											type: 'string',
											description: "The tag's unique identifier.",
										},
										name: { type: 'string', description: "The tag's name." },
										color: { type: 'string', description: "The tag's color." },
									},
									required: [],
								},
							},
							files: {
								type: 'array',
								description: 'Files: the files in the column.',
								items: {
									type: 'object',
									description: 'A file, uploaded asset, link or doc.',
									properties: {
										__typename: {
											type: 'string',
											description:
												'`FileAssetValue` (uploaded file), `FileLinkValue` (external link) or `FileDocValue` (monday doc).',
										},
										asset_id: {
											type: 'string',
											description:
												"Uploaded file: the asset's unique identifier (use `listAssets` for URLs).",
										},
										file_id: {
											type: 'string',
											description:
												"Link / doc: the file's unique identifier.",
										},
										object_id: {
											type: 'string',
											description: "Doc: the doc's object identifier.",
										},
										name: { type: 'string', description: 'The file name.' },
										url: {
											type: 'string',
											description: 'Link / doc: the URL.',
										},
										kind: {
											type: 'string',
											description:
												'Link: `box`, `dropbox`, `google_drive`, `link` or `onedrive`.',
										},
										is_image: {
											type: 'boolean',
											description:
												'Uploaded file: whether the file is an image.',
										},
										created_at: {
											type: 'string',
											description: 'Uploaded file: when the file was added.',
										},
										creator_id: {
											type: 'string',
											description:
												'Uploaded file: the ID of the user who added it.',
										},
									},
									required: [],
								},
							},
							address: { type: 'string', description: 'Location: the full address.' },
							lat: { type: 'number', description: 'Location: latitude.' },
							lng: { type: 'number', description: 'Location: longitude.' },
							city: { type: 'string', description: 'Location: city.' },
							city_short: {
								type: 'string',
								description: 'Location: short city name.',
							},
							country: { type: 'string', description: 'Location: the country name.' },
							country_value: {
								type: 'object',
								description: 'Country column: the selected country.',
								properties: {
									code: {
										type: 'string',
										description: "The country's two-letter code.",
									},
									name: { type: 'string', description: "The country's name." },
								},
								required: [],
							},
							country_short: {
								type: 'string',
								description: 'Location: the two-letter country code.',
							},
							street: { type: 'string', description: 'Location: street.' },
							street_short: {
								type: 'string',
								description: 'Location: short street name.',
							},
							street_number: {
								type: 'string',
								description: 'Location: street number.',
							},
							street_number_short: {
								type: 'string',
								description: 'Location: short street number.',
							},
							place_id: {
								type: 'string',
								description: 'Location: the Google place ID.',
							},
							hour: { type: 'number', description: 'Hour: the hour (0–23).' },
							minute: { type: 'number', description: 'Hour: the minute (0–59).' },
							start_date: {
								type: 'string',
								description: 'Week: the first day of the week.',
							},
							end_date: {
								type: 'string',
								description: 'Week: the last day of the week.',
							},
							rating: { type: 'number', description: 'Rating: the rating value.' },
							duration: {
								type: 'number',
								description: 'Time tracking: the total duration in seconds.',
							},
							running: {
								type: 'boolean',
								description: 'Time tracking: whether the timer is running.',
							},
							started_at: {
								type: 'string',
								description: 'Time tracking: when the running session started.',
							},
							history: {
								type: 'array',
								description: 'Time tracking: the individual tracked sessions.',
								items: {
									type: 'object',
									description: 'One time-tracking session.',
									properties: {
										id: {
											type: 'string',
											description: "The session's unique identifier.",
										},
										status: {
											type: 'string',
											description:
												'The session status (e.g. `active`, `ended`).',
										},
										started_user_id: {
											type: 'string',
											description:
												'The ID of the user who started the session.',
										},
										ended_user_id: {
											type: 'string',
											description:
												'The ID of the user who ended the session.',
										},
										started_at: {
											type: 'string',
											description: 'When the session started.',
										},
										ended_at: {
											type: 'string',
											description: 'When the session ended.',
										},
										manually_entered_start_time: {
											type: 'boolean',
											description:
												'Whether the start time was entered manually.',
										},
										manually_entered_end_time: {
											type: 'boolean',
											description:
												'Whether the end time was entered manually.',
										},
										manually_entered_start_date: {
											type: 'boolean',
											description:
												'Whether the start date was entered manually.',
										},
										manually_entered_end_date: {
											type: 'boolean',
											description:
												'Whether the end date was entered manually.',
										},
										created_at: {
											type: 'string',
											description: 'When the session record was created.',
										},
										updated_at: {
											type: 'string',
											description:
												'When the session record was last updated.',
										},
									},
									required: [],
								},
							},
							vote_count: {
								type: 'number',
								description: 'Vote: the number of votes.',
							},
							voter_ids: {
								type: 'array',
								description: 'Vote: the IDs of the users who voted.',
								items: {
									type: 'string',
									description: "A voter's unique identifier.",
								},
							},
							created_at: {
								type: 'string',
								description: 'Creation log: when the item was created.',
							},
							creator_id: {
								type: 'string',
								description:
									'Creation log: the ID of the user who created the item.',
							},
							updated_at: {
								type: 'string',
								description: 'Last updated: when the item was last updated.',
							},
							updater_id: {
								type: 'string',
								description:
									'Last updated: the ID of the user who last updated the item.',
							},
							item_id: {
								type: 'string',
								description: "Item ID column: the item's unique identifier.",
							},
							color: {
								type: 'string',
								description: 'Color picker / button: the color in hex format.',
							},
							timezone: {
								type: 'string',
								description: 'World clock: the IANA timezone identifier.',
							},
							file: {
								type: 'object',
								description: 'monday doc: the linked doc file.',
								properties: {
									file_id: {
										type: 'string',
										description: "The doc file's unique identifier.",
									},
									object_id: {
										type: 'string',
										description: "The doc's object identifier.",
									},
									url: { type: 'string', description: "The doc's URL." },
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
	},
	{
		appName: 'monday',
		appVersion: 2,
		endpointName: 'getTeam',
		label: 'Get a team',
		description: 'Returns a single team with its owners and full member profiles.',
		context:
			"---\nname: getTeam\ndescription: Returns a single team with its owners and full member profiles.\n---\n\nWraps the root `teams` query for a single ID ([docs](https://developer.monday.com/api-reference/reference/teams)) and returns the team object directly, including the full profile of every member — this is also how you list a team's members.\n\n- Returns an empty object when the team does not exist.\n",
		accounts: { monday: { scope: [] } },
		annotations: {
			readOnlyHint: true,
			destructiveHint: false,
			idempotentHint: true,
			openWorldHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				team_id: { type: 'string', description: "The team's unique identifier." },
			},
			required: ['team_id'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				id: { type: 'string', description: "The team's unique identifier." },
				name: { type: 'string', description: "The team's name." },
				picture_url: { type: 'string', description: "The team's picture URL." },
				is_guest: { type: 'boolean', description: 'Whether this is a guest team.' },
				owners: {
					type: 'array',
					description: "The team's owners.",
					items: {
						type: 'object',
						description: 'A team owner.',
						properties: {
							id: { type: 'string', description: "The user's unique identifier." },
							name: { type: 'string', description: "The user's name." },
							email: { type: 'string', description: "The user's email." },
							url: { type: 'string', description: "The user's profile URL." },
						},
						required: [],
					},
				},
				users: {
					type: 'array',
					description: "The team's members with their full profiles.",
					items: {
						type: 'object',
						description: 'A team member.',
						properties: {
							id: { type: 'string', description: "The user's unique identifier." },
							name: { type: 'string', description: "The user's name." },
							email: { type: 'string', description: "The user's email." },
							url: { type: 'string', description: "The user's profile URL." },
							phone: { type: 'string', description: "The user's phone number." },
							mobile_phone: {
								type: 'string',
								description: "The user's mobile phone number.",
							},
							location: { type: 'string', description: "The user's location." },
							country_code: {
								type: 'string',
								description: "The user's country code.",
							},
							birthday: {
								type: 'string',
								description: "The user's date of birth (YYYY-MM-DD).",
							},
							created_at: {
								type: 'string',
								description: "The user's creation date.",
							},
							join_date: {
								type: 'string',
								description: 'The date the user joined the account.',
							},
							last_activity: {
								type: 'string',
								description: 'The last date and time the user was active.',
							},
							enabled: {
								type: 'boolean',
								description: 'Whether the user is enabled.',
							},
							is_admin: {
								type: 'boolean',
								description: 'Whether the user is an admin.',
							},
							is_guest: {
								type: 'boolean',
								description: 'Whether the user is a guest.',
							},
							is_pending: {
								type: 'boolean',
								description: "Whether the user hasn't confirmed their email yet.",
							},
							is_view_only: {
								type: 'boolean',
								description: 'Whether the user is a viewer.',
							},
							is_verified: {
								type: 'boolean',
								description: 'Whether the user verified their email.',
							},
							current_language: {
								type: 'string',
								description: "The user's language.",
							},
							time_zone_identifier: {
								type: 'string',
								description: "The user's IANA timezone identifier.",
							},
							utc_hours_diff: {
								type: 'number',
								description: "The user's UTC offset in hours.",
							},
							photo_original: {
								type: 'string',
								description: "The URL of the user's photo in its original size.",
							},
							photo_small: {
								type: 'string',
								description:
									"The URL of the user's photo in small size (150x150 px).",
							},
							photo_thumb: {
								type: 'string',
								description:
									"The URL of the user's photo in thumbnail size (100x100 px).",
							},
							photo_thumb_small: {
								type: 'string',
								description:
									"The URL of the user's photo in small thumbnail size (50x50 px).",
							},
							photo_tiny: {
								type: 'string',
								description: "The URL of the user's photo in tiny size (30x30 px).",
							},
							sign_up_product_kind: {
								type: 'string',
								description: 'The product the user first signed up to.',
							},
							account: {
								type: 'object',
								description: "The user's account.",
								properties: {
									id: {
										type: 'string',
										description: "The account's unique identifier.",
									},
									name: { type: 'string', description: "The account's name." },
									slug: {
										type: 'string',
										description: "The account's slug (subdomain).",
									},
									tier: { type: 'string', description: "The account's tier." },
									country_code: {
										type: 'string',
										description: "The account's country code.",
									},
								},
								required: [],
							},
							out_of_office: {
								type: 'object',
								description: "The user's out-of-office status.",
								properties: {
									active: {
										type: 'boolean',
										description: 'Whether out-of-office is active.',
									},
									disable_notifications: {
										type: 'boolean',
										description:
											'Whether notifications are disabled while out of office.',
									},
									start_date: { type: 'string', description: 'The start date.' },
									end_date: { type: 'string', description: 'The end date.' },
									type: {
										type: 'string',
										description: 'The out-of-office type.',
									},
								},
								required: [],
							},
							teams: {
								type: 'array',
								description: "The user's teams.",
								items: {
									type: 'object',
									description: 'A team the user belongs to.',
									properties: {
										id: {
											type: 'string',
											description: "The team's unique identifier.",
										},
										name: { type: 'string', description: "The team's name." },
										picture_url: {
											type: 'string',
											description: "The team's picture URL.",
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
	},
	{
		appName: 'monday',
		appVersion: 2,
		endpointName: 'getUser',
		label: 'Get a user',
		description: 'Returns a single user by ID.',
		context:
			'---\nname: getUser\ndescription: Returns a single user by ID.\n---\n\nWraps the root `users` query for a single ID ([docs](https://developer.monday.com/api-reference/reference/users)) and returns the user object directly.\n\n- Returns an empty object when the user does not exist in the account.\n- To find a user by email use `listUsers` with `emails`; for the connected user run `query { me { id name email } }` via `arbitraryCall`.\n',
		accounts: { monday: { scope: [] } },
		annotations: {
			readOnlyHint: true,
			destructiveHint: false,
			idempotentHint: true,
			openWorldHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				user_id: { type: 'string', description: "The user's unique identifier." },
			},
			required: ['user_id'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				id: { type: 'string', description: "The user's unique identifier." },
				name: { type: 'string', description: "The user's name." },
				email: { type: 'string', description: "The user's email." },
				url: { type: 'string', description: "The user's profile URL." },
				phone: { type: 'string', description: "The user's phone number." },
				mobile_phone: { type: 'string', description: "The user's mobile phone number." },
				location: { type: 'string', description: "The user's location." },
				country_code: { type: 'string', description: "The user's country code." },
				birthday: { type: 'string', description: "The user's date of birth (YYYY-MM-DD)." },
				created_at: { type: 'string', description: "The user's creation date." },
				join_date: { type: 'string', description: 'The date the user joined the account.' },
				last_activity: {
					type: 'string',
					description: 'The last date and time the user was active.',
				},
				enabled: { type: 'boolean', description: 'Whether the user is enabled.' },
				is_admin: { type: 'boolean', description: 'Whether the user is an admin.' },
				is_guest: { type: 'boolean', description: 'Whether the user is a guest.' },
				is_pending: {
					type: 'boolean',
					description: "Whether the user hasn't confirmed their email yet.",
				},
				is_view_only: { type: 'boolean', description: 'Whether the user is a viewer.' },
				is_verified: {
					type: 'boolean',
					description: 'Whether the user verified their email.',
				},
				current_language: { type: 'string', description: "The user's language." },
				time_zone_identifier: {
					type: 'string',
					description: "The user's IANA timezone identifier.",
				},
				utc_hours_diff: { type: 'number', description: "The user's UTC offset in hours." },
				photo_original: {
					type: 'string',
					description: "The URL of the user's photo in its original size.",
				},
				photo_small: {
					type: 'string',
					description: "The URL of the user's photo in small size (150x150 px).",
				},
				photo_thumb: {
					type: 'string',
					description: "The URL of the user's photo in thumbnail size (100x100 px).",
				},
				photo_thumb_small: {
					type: 'string',
					description: "The URL of the user's photo in small thumbnail size (50x50 px).",
				},
				photo_tiny: {
					type: 'string',
					description: "The URL of the user's photo in tiny size (30x30 px).",
				},
				sign_up_product_kind: {
					type: 'string',
					description: 'The product the user first signed up to.',
				},
				account: {
					type: 'object',
					description: "The user's account.",
					properties: {
						id: { type: 'string', description: "The account's unique identifier." },
						name: { type: 'string', description: "The account's name." },
						slug: { type: 'string', description: "The account's slug (subdomain)." },
						tier: { type: 'string', description: "The account's tier." },
						country_code: {
							type: 'string',
							description: "The account's country code.",
						},
					},
					required: [],
				},
				out_of_office: {
					type: 'object',
					description: "The user's out-of-office status.",
					properties: {
						active: {
							type: 'boolean',
							description: 'Whether out-of-office is active.',
						},
						disable_notifications: {
							type: 'boolean',
							description: 'Whether notifications are disabled while out of office.',
						},
						start_date: { type: 'string', description: 'The start date.' },
						end_date: { type: 'string', description: 'The end date.' },
						type: { type: 'string', description: 'The out-of-office type.' },
					},
					required: [],
				},
				teams: {
					type: 'array',
					description: "The user's teams.",
					items: {
						type: 'object',
						description: 'A team the user belongs to.',
						properties: {
							id: { type: 'string', description: "The team's unique identifier." },
							name: { type: 'string', description: "The team's name." },
							picture_url: { type: 'string', description: "The team's picture URL." },
						},
						required: [],
					},
				},
			},
			required: [],
		},
	},
	{
		appName: 'monday',
		appVersion: 2,
		endpointName: 'listAssets',
		label: 'List assets',
		description: 'Returns the metadata and download URLs of files by their asset IDs.',
		context:
			'---\nname: listAssets\ndescription: Returns the metadata and download URLs of files by their asset IDs.\n---\n\nWraps the root `assets` query ([docs](https://developer.monday.com/api-reference/reference/assets-1)). Returns `{ "assets": [...] }`.\n\n- Asset IDs come from item `assets`, file column values (`files[].asset_id`) or update `assets`.\n- `public_url` is a pre-signed link valid for 1 hour and works without a monday.com login — use it to download the file. `url` requires an authenticated monday.com session.\n- Requires the `assets:read` permission. Uploads are multipart-only (`add_file_to_column`, `add_file_to_update`) and are not exposed as JSON endpoints.\n',
		accounts: { monday: { scope: [] } },
		annotations: {
			readOnlyHint: true,
			destructiveHint: false,
			idempotentHint: true,
			openWorldHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				ids: {
					type: 'array',
					description: 'The unique identifiers of the assets (files) to return.',
					items: { type: 'string', description: "An asset's unique identifier." },
				},
			},
			required: ['ids'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				assets: {
					type: 'array',
					description: 'The assets.',
					items: {
						type: 'object',
						description: 'A file stored in monday.com.',
						properties: {
							id: { type: 'string', description: "The asset's unique identifier." },
							name: { type: 'string', description: "The asset's file name." },
							url: {
								type: 'string',
								description:
									"The asset's URL (requires authentication to download).",
							},
							public_url: {
								type: 'string',
								description:
									"The asset's temporary public URL, valid for one hour.",
							},
							url_thumbnail: {
								type: 'string',
								description: "The URL of the asset's thumbnail.",
							},
							file_extension: {
								type: 'string',
								description: "The asset's file extension.",
							},
							file_size: {
								type: 'number',
								description: "The asset's size in bytes.",
							},
							original_geometry: {
								type: 'string',
								description: "The asset's original geometry (for images).",
							},
							created_at: {
								type: 'string',
								description: "The asset's creation date.",
							},
							uploaded_by: {
								type: 'object',
								description: 'The user who uploaded the asset.',
								properties: {
									id: {
										type: 'string',
										description: "The user's unique identifier.",
									},
									name: { type: 'string', description: "The user's name." },
									email: { type: 'string', description: "The user's email." },
									url: { type: 'string', description: "The user's profile URL." },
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
	},
	{
		appName: 'monday',
		appVersion: 2,
		endpointName: 'listBoardActivityLogs',
		label: 'List board activity logs',
		description:
			"Returns a page of a board's activity log events, newest first, with optional filters.",
		context:
			'---\nname: listBoardActivityLogs\ndescription: Returns a page of a board\'s activity log events, newest first, with optional filters.\n---\n\nWraps `boards { activity_logs }` ([docs](https://developer.monday.com/api-reference/reference/activity-logs)). Returns `{ "activity_logs": [...] }` in reverse chronological order.\n\n- `data` is a JSON string whose shape depends on `event` (e.g. `update_column_value` carries `column_id`, `value`, `previous_value`); parse it before use.\n- `created_at` is a 17-digit timestamp, not ISO: divide by 10,000 for Unix milliseconds.\n- The API caps a board\'s log at 10,000 events. Pagination is offset based (`limit` + `page`).\n',
		accounts: { monday: { scope: [] } },
		annotations: {
			readOnlyHint: true,
			destructiveHint: false,
			idempotentHint: true,
			openWorldHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				board_id: { type: 'string', description: "The board's unique identifier." },
				from: {
					type: 'string',
					description: 'Returns events from this date and time (inclusive).',
				},
				to: {
					type: 'string',
					description: 'Returns events up to this date and time (inclusive).',
				},
				item_ids: {
					type: 'array',
					description: 'Returns events for these items only.',
					items: { type: 'string', description: "An item's unique identifier." },
				},
				user_ids: {
					type: 'array',
					description: 'Returns events initiated by these users only.',
					items: { type: 'string', description: "A user's unique identifier." },
				},
				group_ids: {
					type: 'array',
					description: 'Returns events for these groups only.',
					items: { type: 'string', description: "A group's unique identifier." },
				},
				column_ids: {
					type: 'array',
					description: 'Returns events for these columns only.',
					items: { type: 'string', description: "A column's unique identifier." },
				},
				limit: {
					type: 'number',
					description: 'The number of events per page. Defaults to 25.',
					minimum: 1,
				},
				page: {
					type: 'number',
					description: 'The page number to return. Starts at 1.',
					minimum: 1,
				},
			},
			required: ['board_id'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				activity_logs: {
					type: 'array',
					description: "The board's events, newest first.",
					items: {
						type: 'object',
						description: 'An activity log event.',
						properties: {
							id: { type: 'string', description: "The event's unique identifier." },
							event: {
								type: 'string',
								description:
									'The action that took place, e.g. `create_pulse`, `update_column_value`, `add_owner`.',
							},
							entity: {
								type: 'string',
								description:
									'The entity that was changed: `board` or `pulse` (item).',
							},
							data: {
								type: 'string',
								description:
									'The event payload as a JSON string. Parse it to get item, board, column and value details.',
							},
							user_id: {
								type: 'string',
								description:
									'The unique identifier of the user who initiated the event.',
							},
							account_id: {
								type: 'string',
								description: 'The unique identifier of the account.',
							},
							created_at: {
								type: 'string',
								description:
									'The event time as a 17-digit Unix timestamp. Divide by 10,000 for milliseconds or by 10,000,000 for seconds.',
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
		appName: 'monday',
		appVersion: 2,
		endpointName: 'listBoardItems',
		label: 'List board items',
		description:
			'Returns a page of items on a board, optionally filtered and sorted by column values.',
		context:
			'---\nname: listBoardItems\ndescription: Returns a page of items on a board, optionally filtered and sorted by column values.\n---\n\nWraps `boards { items_page }` ([docs](https://developer.monday.com/api-reference/reference/items-page)). Returns `{ "cursor": ..., "items": [...] }` — only active items.\n\n- First request: send `query_params` (optional) and `limit`. Following pages: send the returned `cursor` to `nextItemsPage` (cheaper) or back to this endpoint without `query_params`. `cursor` is `null` when the last page was reached; cursors expire after 60 minutes.\n- Filter rules target a column: `{ column_id: "status", compare_value: [1], operator: any_of }`. Use `column_id: "name"` for the item name, `"group"` for the group, `"__creation_log__"` / `"__last_updated__"` for dates. Rule groups allow `A and (B or C)`.\n- `is_empty` / `is_not_empty` take no compare values: leave `compare_value` out (or send `[]`) — the endpoint sends `compare_value: []`, which is what the API requires (`compare_value` is non-nullable; `null` is rejected despite the vendor docs\' example).\n- `hierarchy_scope_config` controls how matches interact with item hierarchy: `parentItems` (API default) also returns parent items related to a match, `allItems` returns only items that directly match the filter.\n- Items in the "Watch board items" (polling) use case: sort by `__creation_log__` / `__last_updated__` descending and filter with `greater_than` on the same pseudo-column.\n- Archived or deleted items are not returned here — read them by ID with `getItem`.\n- To search by exact column values across supported column types use `searchItemsByColumnValues`.\n- Items are returned with their column values (common fields `id`, `type`, `text`, `value` plus type-specific fields such as `label`, `date`, `persons_and_teams`, `linked_item_ids` plus `linked_items { id name updated_at }` for connect-boards/dependency columns, and `history[]` sessions for time-tracking columns), their group, creator, subscribers, assets and subitem references. Updates are not included — use `listItemUpdates`.\n- Nested `subitems` carry only `id` and `name`; `parent_item` (subitems only, `null` otherwise) carries `id`, `name` and `board.id`. Read the full objects with `getItem`.\n',
		accounts: { monday: { scope: [] } },
		annotations: {
			readOnlyHint: true,
			destructiveHint: false,
			idempotentHint: true,
			openWorldHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				board_id: { type: 'string', description: "The board's unique identifier." },
				query_params: {
					type: 'object',
					description:
						'Filters, sorts and scopes the items (`items_page` `query_params`). Cannot be combined with `cursor`.',
					properties: {
						rules: {
							type: 'array',
							description:
								'The filter rules. Each rule targets one column. Use `column_id: "name"` for the item name and `column_id: "group"` for the group.',
							items: {
								type: 'object',
								description: 'A single filter rule.',
								properties: {
									column_id: {
										type: 'string',
										description:
											'The unique identifier of the column to filter by.',
									},
									compare_value: {
										type: 'array',
										description:
											'The values to compare against. The expected format depends on the column type and operator, e.g. status label indexes `[1]`, date strings `["2024-01-01", "2024-01-31"]` for `between`, `["assigned_to_me"]` or `["person-123"]` for people columns, `["new_group"]` for the `group` pseudo-column. Leave it empty (or send `[]`) for `is_empty` / `is_not_empty` — the endpoint sends `compare_value: []`, which is what the API requires; `null` is rejected. See the [column types reference](https://developer.monday.com/api-reference/reference/column-types-reference).',
										items: {
											description:
												'A compare value (string or number, depending on the column type).',
										},
									},
									operator: {
										type: 'string',
										description:
											'The comparison operator. Defaults to `any_of`. `is_empty` / `is_not_empty` take no compare values. Not every operator is valid for every column type — see the column type reference pages.',
										default: '',
										enum: [
											'',
											'any_of',
											'not_any_of',
											'is_empty',
											'is_not_empty',
											'greater_than',
											'greater_than_or_equals',
											'lower_than',
											'lower_than_or_equal',
											'between',
											'not_contains_text',
											'contains_text',
											'contains_terms',
											'starts_with',
											'ends_with',
											'within_the_next',
											'within_the_last',
										],
									},
									compare_attribute: {
										type: 'string',
										description:
											'The column attribute to compare (used by columns with sub-attributes, e.g. `START_DATE` / `END_DATE` on a timeline column).',
									},
								},
								required: ['column_id'],
							},
						},
						ids: {
							type: 'array',
							description: 'Restricts the query to these item IDs (maximum 100).',
							items: { type: 'string', description: "An item's unique identifier." },
						},
						groups: {
							type: 'array',
							description:
								'Additional rule groups combined with the top-level rules by `operator`. Each group has its own `rules` and `operator`, which lets you express e.g. `A and (B or C)`.',
							items: {
								type: 'object',
								description: 'A group of rules combined by its own operator.',
								properties: {
									rules: {
										type: 'array',
										description: 'The rules of this group.',
										items: {
											type: 'object',
											description: 'A single filter rule.',
											properties: {
												column_id: {
													type: 'string',
													description:
														'The unique identifier of the column to filter by.',
												},
												compare_value: {
													type: 'array',
													description:
														'The values to compare against; format depends on the column type and operator. Leave it empty for `is_empty` / `is_not_empty` (sent as `[]`).',
													items: {
														description:
															'A compare value (string or number, depending on the column type).',
													},
												},
												operator: {
													type: 'string',
													description:
														'The comparison operator. Defaults to `any_of`. `is_empty` / `is_not_empty` take no compare values.',
													default: '',
													enum: [
														'',
														'any_of',
														'not_any_of',
														'is_empty',
														'is_not_empty',
														'greater_than',
														'greater_than_or_equals',
														'lower_than',
														'lower_than_or_equal',
														'between',
														'not_contains_text',
														'contains_text',
														'contains_terms',
														'starts_with',
														'ends_with',
														'within_the_next',
														'within_the_last',
													],
												},
												compare_attribute: {
													type: 'string',
													description:
														'The column attribute to compare (used by columns with sub-attributes).',
												},
											},
											required: ['column_id'],
										},
									},
									operator: {
										type: 'string',
										description:
											'How the rules of this group are combined. Defaults to `and`.',
										default: '',
										enum: ['', 'and', 'or'],
									},
								},
								required: [],
							},
						},
						operator: {
							type: 'string',
							description:
								'How the top-level rules and rule groups are combined. Defaults to `and`.',
							default: '',
							enum: ['', 'and', 'or'],
						},
						order_by: {
							type: 'array',
							description:
								'Sort criteria. Items are sorted within each group unless you also sort by `group`.',
							items: {
								type: 'object',
								description: 'A single sort rule.',
								properties: {
									column_id: {
										type: 'string',
										description:
											'The unique identifier of the column to sort by. Use `name` for the item name or `__creation_log__` / `__last_updated__` for creation and update dates.',
									},
									direction: {
										type: 'string',
										description: 'The sort direction. Defaults to `asc`.',
										default: '',
										enum: ['', 'asc', 'desc'],
									},
								},
								required: ['column_id'],
							},
						},
					},
					required: [],
				},
				hierarchy_scope_config: {
					type: 'string',
					description:
						'How item hierarchy is handled when filtering. `parentItems` (API default) also includes parent items related to a match; `allItems` returns only items that directly match the filter.',
					default: '',
					enum: ['', 'parentItems', 'allItems'],
				},
				limit: {
					type: 'number',
					description:
						'The number of items to return. The API default is 25, the maximum is 500.',
					minimum: 1,
					maximum: 500,
				},
				cursor: {
					type: 'string',
					description:
						'An opaque cursor from a previous page. Cannot be combined with the filter — use the filter for the first request and the cursor (or `nextItemsPage`) for the following pages.',
				},
			},
			required: ['board_id'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				cursor: {
					type: 'string',
					description:
						'An opaque cursor for the next page. `null` when there are no more items. Pass it to `nextItemsPage`.',
				},
				items: {
					type: 'array',
					description: 'The items of this page.',
					items: {
						type: 'object',
						description: 'A monday.com item.',
						properties: {
							id: { type: 'string', description: "The item's unique identifier." },
							name: { type: 'string', description: "The item's name." },
							state: {
								type: 'string',
								description: "The item's state: `active`, `archived` or `deleted`.",
							},
							url: { type: 'string', description: "The item's URL." },
							relative_link: {
								type: 'string',
								description: "The item's relative path.",
							},
							email: {
								type: 'string',
								description:
									"The item's email address (send an email to it to add an update).",
							},
							created_at: {
								type: 'string',
								description: "The item's creation date.",
							},
							updated_at: {
								type: 'string',
								description: 'The date the item was last updated.',
							},
							creator_id: {
								type: 'string',
								description:
									"The unique identifier of the item's creator. `null` if the item was created by default on the board.",
							},
							creator: {
								type: 'object',
								description: "The item's creator.",
								properties: {
									id: {
										type: 'string',
										description: "The user's unique identifier.",
									},
									name: { type: 'string', description: "The user's name." },
									email: { type: 'string', description: "The user's email." },
									url: { type: 'string', description: "The user's profile URL." },
								},
								required: [],
							},
							board: {
								type: 'object',
								description: 'The board that contains the item.',
								properties: {
									id: {
										type: 'string',
										description: "The board's unique identifier.",
									},
									name: { type: 'string', description: "The board's name." },
								},
								required: [],
							},
							group: {
								type: 'object',
								description: "The item's group.",
								properties: {
									id: {
										type: 'string',
										description: "The group's unique identifier.",
									},
									color: { type: 'string', description: "The group's color." },
									position: {
										type: 'string',
										description: "The group's position on the board.",
									},
									archived: {
										type: 'boolean',
										description: 'Returns `true` if the group is archived.',
									},
									deleted: {
										type: 'boolean',
										description: 'Returns `true` if the group is deleted.',
									},
								},
								required: [],
							},
							parent_item: {
								type: 'object',
								description: "A subitem's parent item. `null` for top-level items.",
								properties: {
									id: {
										type: 'string',
										description: "The parent item's unique identifier.",
									},
									name: {
										type: 'string',
										description: "The parent item's name.",
									},
									board: {
										type: 'object',
										description: "The parent item's board.",
										properties: {
											id: {
												type: 'string',
												description: "The board's unique identifier.",
											},
										},
										required: [],
									},
								},
								required: [],
							},
							subitems: {
								type: 'array',
								description: "The item's subitems.",
								items: {
									type: 'object',
									description: 'A subitem reference.',
									properties: {
										id: {
											type: 'string',
											description: "The subitem's unique identifier.",
										},
										name: {
											type: 'string',
											description: "The subitem's name.",
										},
									},
									required: [],
								},
							},
							subscribers: {
								type: 'array',
								description: "The item's subscribers.",
								items: {
									type: 'object',
									description: 'A subscribed user.',
									properties: {
										id: {
											type: 'string',
											description: "The user's unique identifier.",
										},
										name: { type: 'string', description: "The user's name." },
										email: { type: 'string', description: "The user's email." },
										url: {
											type: 'string',
											description: "The user's profile URL.",
										},
									},
									required: [],
								},
							},
							column_values: {
								type: 'array',
								description:
									"The item's column values. Common fields are always present; type-specific fields are populated only for the matching column type.",
								items: {
									type: 'object',
									description: 'A single column value.',
									properties: {
										id: {
											type: 'string',
											description: "The column's unique identifier.",
										},
										type: {
											type: 'string',
											description:
												"The column's type, e.g. `status`, `date`, `people`.",
										},
										text: {
											type: 'string',
											description:
												"The text representation of the column's value. Not every column type supports it (e.g. mirror and connect-boards columns return `display_value` instead).",
										},
										value: {
											type: 'string',
											description:
												'The column\'s raw value as a JSON-encoded string — parse it to get the structured value (e.g. `{"index":1}` for a status, `"7"` for a number). `null` when the column is empty.',
										},
										column: {
											type: 'object',
											description: 'The column the value belongs to.',
											properties: {
												id: {
													type: 'string',
													description: "The column's unique identifier.",
												},
											},
											required: [],
										},
										index: {
											type: 'number',
											description: 'Status: the label index.',
										},
										is_done: {
											type: 'boolean',
											description:
												'Status: whether the label is marked as done.',
										},
										label: {
											type: 'string',
											description: 'Status / button: the label text.',
										},
										update_id: {
											type: 'string',
											description:
												'Status: the ID of the update attached to the status change.',
										},
										label_style: {
											type: 'object',
											description: 'Status: the label colors.',
											properties: {
												color: {
													type: 'string',
													description: 'The label color in hex format.',
												},
												border: {
													type: 'string',
													description:
														'The label border color in hex format.',
												},
											},
											required: [],
										},
										date: {
											type: 'string',
											description: 'Date: the date in `YYYY-MM-DD` format.',
										},
										time: {
											type: 'string',
											description: 'Date: the time in `HH:mm:ss` format.',
										},
										icon: {
											type: 'string',
											description: 'Date: the icon set on the date.',
										},
										from: {
											type: 'string',
											description: 'Timeline: the start date.',
										},
										to: {
											type: 'string',
											description: 'Timeline: the end date.',
										},
										visualization_type: {
											type: 'string',
											description:
												'Timeline: the visualization type (e.g. `milestone`).',
										},
										persons_and_teams: {
											type: 'array',
											description: 'People: the assigned users and teams.',
											items: {
												type: 'object',
												description: 'An assigned person or team.',
												properties: {
													id: {
														type: 'string',
														description:
															"The person's or team's unique identifier.",
													},
													kind: {
														type: 'string',
														description: '`person` or `team`.',
													},
												},
												required: [],
											},
										},
										display_value: {
											type: 'string',
											description:
												'Connect boards / dependency / mirror / subitems: the displayed value.',
										},
										linked_item_ids: {
											type: 'array',
											description:
												'Connect boards / dependency: the IDs of the linked items.',
											items: {
												type: 'string',
												description: "A linked item's unique identifier.",
											},
										},
										linked_items: {
											type: 'array',
											description:
												'Connect boards / dependency: the linked items.',
											items: {
												type: 'object',
												description: 'A linked item.',
												properties: {
													id: {
														type: 'string',
														description:
															"The linked item's unique identifier.",
													},
													name: {
														type: 'string',
														description: "The linked item's name.",
													},
													updated_at: {
														type: 'string',
														description:
															'When the linked item was last updated.',
													},
												},
												required: [],
											},
										},
										subitems_ids: {
											type: 'array',
											description: 'Subitems: the IDs of the subitems.',
											items: {
												type: 'string',
												description: "A subitem's unique identifier.",
											},
										},
										values: {
											type: 'array',
											description: 'Dropdown: the selected options.',
											items: {
												type: 'object',
												description: 'A selected dropdown option.',
												properties: {
													id: {
														type: 'string',
														description:
															"The option's unique identifier.",
													},
													label: {
														type: 'string',
														description: "The option's label.",
													},
												},
												required: [],
											},
										},
										url: { type: 'string', description: 'Link: the URL.' },
										url_text: {
											type: 'string',
											description: 'Link: the displayed text.',
										},
										number: {
											type: 'number',
											description: 'Numbers: the numeric value.',
										},
										symbol: {
											type: 'string',
											description: 'Numbers: the unit symbol.',
										},
										direction: {
											type: 'string',
											description:
												'Numbers: the unit position, `left` or `right`.',
										},
										email: {
											type: 'string',
											description: 'Email: the address.',
										},
										phone: {
											type: 'string',
											description: 'Phone: the number.',
										},
										country_short_name: {
											type: 'string',
											description: 'Phone: the two-letter country code.',
										},
										checked: {
											type: 'boolean',
											description: 'Checkbox: whether it is checked.',
										},
										tag_ids: {
											type: 'array',
											description: 'Tags: the IDs of the assigned tags.',
											items: {
												type: 'number',
												description: "A tag's unique identifier.",
											},
										},
										tags: {
											type: 'array',
											description: 'Tags: the assigned tags.',
											items: {
												type: 'object',
												description: 'An assigned tag.',
												properties: {
													id: {
														type: 'string',
														description: "The tag's unique identifier.",
													},
													name: {
														type: 'string',
														description: "The tag's name.",
													},
													color: {
														type: 'string',
														description: "The tag's color.",
													},
												},
												required: [],
											},
										},
										files: {
											type: 'array',
											description: 'Files: the files in the column.',
											items: {
												type: 'object',
												description: 'A file, uploaded asset, link or doc.',
												properties: {
													__typename: {
														type: 'string',
														description:
															'`FileAssetValue` (uploaded file), `FileLinkValue` (external link) or `FileDocValue` (monday doc).',
													},
													asset_id: {
														type: 'string',
														description:
															"Uploaded file: the asset's unique identifier (use `listAssets` for URLs).",
													},
													file_id: {
														type: 'string',
														description:
															"Link / doc: the file's unique identifier.",
													},
													object_id: {
														type: 'string',
														description:
															"Doc: the doc's object identifier.",
													},
													name: {
														type: 'string',
														description: 'The file name.',
													},
													url: {
														type: 'string',
														description: 'Link / doc: the URL.',
													},
													kind: {
														type: 'string',
														description:
															'Link: `box`, `dropbox`, `google_drive`, `link` or `onedrive`.',
													},
													is_image: {
														type: 'boolean',
														description:
															'Uploaded file: whether the file is an image.',
													},
													created_at: {
														type: 'string',
														description:
															'Uploaded file: when the file was added.',
													},
													creator_id: {
														type: 'string',
														description:
															'Uploaded file: the ID of the user who added it.',
													},
												},
												required: [],
											},
										},
										address: {
											type: 'string',
											description: 'Location: the full address.',
										},
										lat: { type: 'number', description: 'Location: latitude.' },
										lng: {
											type: 'number',
											description: 'Location: longitude.',
										},
										city: { type: 'string', description: 'Location: city.' },
										city_short: {
											type: 'string',
											description: 'Location: short city name.',
										},
										country: {
											type: 'string',
											description: 'Location: the country name.',
										},
										country_value: {
											type: 'object',
											description: 'Country column: the selected country.',
											properties: {
												code: {
													type: 'string',
													description: "The country's two-letter code.",
												},
												name: {
													type: 'string',
													description: "The country's name.",
												},
											},
											required: [],
										},
										country_short: {
											type: 'string',
											description: 'Location: the two-letter country code.',
										},
										street: {
											type: 'string',
											description: 'Location: street.',
										},
										street_short: {
											type: 'string',
											description: 'Location: short street name.',
										},
										street_number: {
											type: 'string',
											description: 'Location: street number.',
										},
										street_number_short: {
											type: 'string',
											description: 'Location: short street number.',
										},
										place_id: {
											type: 'string',
											description: 'Location: the Google place ID.',
										},
										hour: {
											type: 'number',
											description: 'Hour: the hour (0–23).',
										},
										minute: {
											type: 'number',
											description: 'Hour: the minute (0–59).',
										},
										start_date: {
											type: 'string',
											description: 'Week: the first day of the week.',
										},
										end_date: {
											type: 'string',
											description: 'Week: the last day of the week.',
										},
										rating: {
											type: 'number',
											description: 'Rating: the rating value.',
										},
										duration: {
											type: 'number',
											description:
												'Time tracking: the total duration in seconds.',
										},
										running: {
											type: 'boolean',
											description:
												'Time tracking: whether the timer is running.',
										},
										started_at: {
											type: 'string',
											description:
												'Time tracking: when the running session started.',
										},
										history: {
											type: 'array',
											description:
												'Time tracking: the individual tracked sessions.',
											items: {
												type: 'object',
												description: 'One time-tracking session.',
												properties: {
													id: {
														type: 'string',
														description:
															"The session's unique identifier.",
													},
													status: {
														type: 'string',
														description:
															'The session status (e.g. `active`, `ended`).',
													},
													started_user_id: {
														type: 'string',
														description:
															'The ID of the user who started the session.',
													},
													ended_user_id: {
														type: 'string',
														description:
															'The ID of the user who ended the session.',
													},
													started_at: {
														type: 'string',
														description: 'When the session started.',
													},
													ended_at: {
														type: 'string',
														description: 'When the session ended.',
													},
													manually_entered_start_time: {
														type: 'boolean',
														description:
															'Whether the start time was entered manually.',
													},
													manually_entered_end_time: {
														type: 'boolean',
														description:
															'Whether the end time was entered manually.',
													},
													manually_entered_start_date: {
														type: 'boolean',
														description:
															'Whether the start date was entered manually.',
													},
													manually_entered_end_date: {
														type: 'boolean',
														description:
															'Whether the end date was entered manually.',
													},
													created_at: {
														type: 'string',
														description:
															'When the session record was created.',
													},
													updated_at: {
														type: 'string',
														description:
															'When the session record was last updated.',
													},
												},
												required: [],
											},
										},
										vote_count: {
											type: 'number',
											description: 'Vote: the number of votes.',
										},
										voter_ids: {
											type: 'array',
											description: 'Vote: the IDs of the users who voted.',
											items: {
												type: 'string',
												description: "A voter's unique identifier.",
											},
										},
										created_at: {
											type: 'string',
											description: 'Creation log: when the item was created.',
										},
										creator_id: {
											type: 'string',
											description:
												'Creation log: the ID of the user who created the item.',
										},
										updated_at: {
											type: 'string',
											description:
												'Last updated: when the item was last updated.',
										},
										updater_id: {
											type: 'string',
											description:
												'Last updated: the ID of the user who last updated the item.',
										},
										item_id: {
											type: 'string',
											description:
												"Item ID column: the item's unique identifier.",
										},
										color: {
											type: 'string',
											description:
												'Color picker / button: the color in hex format.',
										},
										timezone: {
											type: 'string',
											description:
												'World clock: the IANA timezone identifier.',
										},
										file: {
											type: 'object',
											description: 'monday doc: the linked doc file.',
											properties: {
												file_id: {
													type: 'string',
													description:
														"The doc file's unique identifier.",
												},
												object_id: {
													type: 'string',
													description: "The doc's object identifier.",
												},
												url: {
													type: 'string',
													description: "The doc's URL.",
												},
											},
											required: [],
										},
									},
									required: [],
								},
							},
							assets: {
								type: 'array',
								description: "The item's files.",
								items: {
									type: 'object',
									description: 'A file attached to the item.',
									properties: {
										id: {
											type: 'string',
											description: "The asset's unique identifier.",
										},
										name: {
											type: 'string',
											description: "The asset's file name.",
										},
										url: {
											type: 'string',
											description:
												"The asset's URL (requires authentication to download).",
										},
										public_url: {
											type: 'string',
											description:
												"The asset's temporary public URL, valid for one hour.",
										},
										url_thumbnail: {
											type: 'string',
											description: "The URL of the asset's thumbnail.",
										},
										file_extension: {
											type: 'string',
											description: "The asset's file extension.",
										},
										file_size: {
											type: 'number',
											description: "The asset's size in bytes.",
										},
										original_geometry: {
											type: 'string',
											description:
												"The asset's original geometry (for images).",
										},
										created_at: {
											type: 'string',
											description: "The asset's creation date.",
										},
										uploaded_by: {
											type: 'object',
											description: 'The user who uploaded the asset.',
											properties: {
												id: {
													type: 'string',
													description: "The user's unique identifier.",
												},
												name: {
													type: 'string',
													description: "The user's name.",
												},
												email: {
													type: 'string',
													description: "The user's email.",
												},
												url: {
													type: 'string',
													description: "The user's profile URL.",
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
				},
			},
			required: [],
		},
	},
	{
		appName: 'monday',
		appVersion: 2,
		endpointName: 'listBoards',
		label: 'List boards',
		description: 'Returns a page of boards matching the given filters.',
		context:
			'---\nname: listBoards\ndescription: Returns a page of boards matching the given filters.\n---\n\nWraps the root `boards` query ([docs](https://developer.monday.com/api-reference/reference/boards)). Returns `{ "boards": [...] }` — the `data` object of the GraphQL response.\n\n- Pagination is offset based: increase `page` while the returned array is non-empty; `limit` defaults to 25 on the API side.\n- `state` defaults to `active`; pass `all` to include archived and deleted boards.\n- `hierarchy_types` (array) filters by board hierarchy: `classic` or `multi_level`. If omitted the API returns only classic boards (multi-level boards are excluded by default until API version 2026-04). Pass both values to retrieve all boards. The response field on each board is the singular `hierarchy_type`.\n- To list boards in the Main workspace (which has no ID), the API accepts `workspace_ids: [null]`; use the `arbitraryCall` endpoint for that case.\n- Each board is returned with its columns (incl. `capabilities` — rollup `calculated.function`/`calculated_type` and `visibility`, `null` on classic boards), groups, views, tags, owners and subscribers, plus the multi-level fields `access_level` and `object_type_unique_key`. Items are not included — use `listBoardItems` (cursor based) for items.\n- Use `getBoard` when you already know the board ID and want a single object.\n',
		accounts: { monday: { scope: [] } },
		annotations: {
			readOnlyHint: true,
			destructiveHint: false,
			idempotentHint: true,
			openWorldHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				ids: {
					type: 'array',
					description: 'The specific board IDs to return.',
					items: { type: 'string', description: "A board's unique identifier." },
				},
				workspace_ids: {
					type: 'array',
					description: 'The specific workspace IDs that contain the boards to return.',
					items: { type: 'string', description: "A workspace's unique identifier." },
				},
				board_kind: {
					type: 'string',
					description: 'The type of boards to return.',
					default: '',
					enum: ['', 'public', 'private', 'share'],
				},
				state: {
					type: 'string',
					description: 'The state of the boards to return. The API default is `active`.',
					default: '',
					enum: ['', 'active', 'all', 'archived', 'deleted'],
				},
				hierarchy_types: {
					type: 'string',
					description:
						'The board hierarchy types to return. If omitted, only `classic` boards are returned (unless specific board IDs are given). Select both values to retrieve classic and multi-level boards.',
					default: '',
					enum: ['', 'classic', 'multi_level'],
				},
				order_by: {
					type: 'string',
					description: 'The order in which to retrieve the boards (descending).',
					default: '',
					enum: ['', 'created_at', 'used_at'],
				},
				limit: {
					type: 'number',
					description: 'The number of boards to return per page. The API default is 25.',
					minimum: 1,
				},
				page: {
					type: 'number',
					description: 'The page number to return. Starts at 1.',
					minimum: 1,
				},
			},
			required: [],
		},
		outputSchema: {
			type: 'object',
			properties: {
				boards: {
					type: 'array',
					description: 'The boards matching the filters.',
					items: {
						type: 'object',
						description: 'A monday.com board.',
						properties: {
							id: { type: 'string', description: "The board's unique identifier." },
							name: { type: 'string', description: "The board's name." },
							description: {
								type: 'string',
								description: "The board's description.",
							},
							state: {
								type: 'string',
								description:
									"The board's state: `active`, `archived` or `deleted`.",
							},
							board_kind: {
								type: 'string',
								description: "The board's type: `public`, `private` or `share`.",
							},
							type: {
								type: 'string',
								description:
									"The board's object type: `board`, `sub_items_board`, `document` or `custom_object`.",
							},
							hierarchy_type: {
								type: 'string',
								description:
									"The board's hierarchy type: `classic` or `multi_level`.",
							},
							access_level: {
								type: 'string',
								description:
									"The current user's permission level on the board: `edit` or `view`.",
							},
							object_type_unique_key: {
								type: 'string',
								description:
									"A unique identifier for the board's object type. Returns `null` for boards without a specific object type classification.",
							},
							permissions: {
								type: 'string',
								description:
									"The board's permissions: `everyone`, `collaborators`, `assignee` or `owners`.",
							},
							url: { type: 'string', description: "The board's URL." },
							updated_at: {
								type: 'string',
								description: 'The last time the board was updated.',
							},
							board_folder_id: {
								type: 'string',
								description:
									'The unique identifier of the folder that contains the board. `null` if the board is not in a folder.',
							},
							workspace_id: {
								type: 'string',
								description:
									"The unique identifier of the board's workspace. `null` for the Main workspace.",
							},
							item_terminology: {
								type: 'string',
								description:
									'The nickname for items on the board. Can be a predefined or custom value.',
							},
							items_count: {
								type: 'number',
								description: 'The number of items on the board.',
							},
							communication: {
								description:
									"The board's communication value (typically a meeting ID).",
							},
							creator: {
								type: 'object',
								description: "The board's creator.",
								properties: {
									id: {
										type: 'string',
										description: "The user's unique identifier.",
									},
									name: { type: 'string', description: "The user's name." },
									email: { type: 'string', description: "The user's email." },
									url: { type: 'string', description: "The user's profile URL." },
								},
								required: [],
							},
							owners: {
								type: 'array',
								description: "The board's owners.",
								items: {
									type: 'object',
									description: 'A board owner.',
									properties: {
										id: {
											type: 'string',
											description: "The user's unique identifier.",
										},
										name: { type: 'string', description: "The user's name." },
										email: { type: 'string', description: "The user's email." },
										url: {
											type: 'string',
											description: "The user's profile URL.",
										},
									},
									required: [],
								},
							},
							subscribers: {
								type: 'array',
								description: "The board's subscribers.",
								items: {
									type: 'object',
									description: 'A board subscriber.',
									properties: {
										id: {
											type: 'string',
											description: "The user's unique identifier.",
										},
										name: { type: 'string', description: "The user's name." },
										email: { type: 'string', description: "The user's email." },
										url: {
											type: 'string',
											description: "The user's profile URL.",
										},
									},
									required: [],
								},
							},
							team_owners: {
								type: 'array',
								description: "The board's team owners.",
								items: {
									type: 'object',
									description: 'A team that owns the board.',
									properties: {
										id: {
											type: 'string',
											description: "The team's unique identifier.",
										},
										name: { type: 'string', description: "The team's name." },
										picture_url: {
											type: 'string',
											description: "The team's picture URL.",
										},
									},
									required: [],
								},
							},
							team_subscribers: {
								type: 'array',
								description:
									'The board\'s team subscribers. A value of `-1` indicates that the "everyone at account" team is subscribed.',
								items: {
									type: 'object',
									description: 'A team subscribed to the board.',
									properties: {
										id: {
											type: 'string',
											description: "The team's unique identifier.",
										},
										name: { type: 'string', description: "The team's name." },
										picture_url: {
											type: 'string',
											description: "The team's picture URL.",
										},
									},
									required: [],
								},
							},
							top_group: {
								type: 'object',
								description: 'The group at the top of the board.',
								properties: {
									id: {
										type: 'string',
										description: "The group's unique identifier.",
									},
									color: { type: 'string', description: "The group's color." },
									position: {
										type: 'string',
										description: "The group's position on the board.",
									},
									archived: {
										type: 'boolean',
										description: 'Returns `true` if the group is archived.',
									},
									deleted: {
										type: 'boolean',
										description: 'Returns `true` if the group is deleted.',
									},
								},
								required: [],
							},
							workspace: {
								type: 'object',
								description:
									'The workspace that contains the board. `null` for the Main workspace.',
								properties: {
									id: {
										type: 'string',
										description: "The workspace's unique identifier.",
									},
									name: { type: 'string', description: "The workspace's name." },
									kind: {
										type: 'string',
										description:
											"The workspace's kind: `open`, `closed` or `template`.",
									},
									description: {
										type: 'string',
										description: "The workspace's description.",
									},
								},
								required: [],
							},
							columns: {
								type: 'array',
								description: "The board's visible columns.",
								items: {
									type: 'object',
									description: 'A board column.',
									properties: {
										id: {
											type: 'string',
											description: "The column's unique identifier.",
										},
										type: {
											type: 'string',
											description:
												"The column's type, e.g. `status`, `text`, `date`, `people`.",
										},
										description: {
											type: 'string',
											description: "The column's description.",
										},
										settings: {
											description:
												"The column's dynamic JSON settings, e.g. status labels or dropdown options.",
										},
										archived: {
											type: 'boolean',
											description:
												'Returns `true` if the column is archived.',
										},
										width: {
											type: 'number',
											description: "The column's width in pixels.",
										},
										capabilities: {
											type: 'object',
											description:
												"The column's capabilities (rollup metadata on multi-level boards).",
											properties: {
												calculated: {
													type: 'object',
													description:
														'Rollup configuration; `null` when the column has no rollup capability.',
													properties: {
														function: {
															type: 'string',
															description:
																'Aggregation function: `SUM`, `MIN`, `MAX`, `MIN_MAX`, `COUNT_KEYS` or `NONE`.',
														},
														calculated_type: {
															type: 'string',
															description:
																'Column type of the calculated value, e.g. `numbers` or `timeline`; `null` for status rollups.',
														},
													},
													required: [],
												},
												visibility: {
													type: 'string',
													description:
														'Visibility capability of the column, if any.',
												},
											},
											required: [],
										},
									},
									required: [],
								},
							},
							groups: {
								type: 'array',
								description: "The board's visible groups.",
								items: {
									type: 'object',
									description: 'A board group.',
									properties: {
										id: {
											type: 'string',
											description: "The group's unique identifier.",
										},
										color: {
											type: 'string',
											description: "The group's color.",
										},
										position: {
											type: 'string',
											description: "The group's position on the board.",
										},
										archived: {
											type: 'boolean',
											description: 'Returns `true` if the group is archived.',
										},
										deleted: {
											type: 'boolean',
											description: 'Returns `true` if the group is deleted.',
										},
									},
									required: [],
								},
							},
							tags: {
								type: 'array',
								description: "The board's tags.",
								items: {
									type: 'object',
									description: 'A board tag.',
									properties: {
										id: {
											type: 'string',
											description: "The tag's unique identifier.",
										},
										name: { type: 'string', description: "The tag's name." },
										color: { type: 'string', description: "The tag's color." },
									},
									required: [],
								},
							},
							views: {
								type: 'array',
								description: "The board's views.",
								items: {
									type: 'object',
									description: 'A board view.',
									properties: {
										id: {
											type: 'string',
											description: "The view's unique identifier.",
										},
										name: { type: 'string', description: "The view's name." },
										type: { type: 'string', description: "The view's type." },
										settings: {
											description:
												"The view's settings as JSON. The structure varies by view type.",
										},
										settings_str: {
											type: 'string',
											description: "The view's settings as a JSON string.",
										},
										view_specific_data_str: {
											type: 'string',
											description:
												'Specific board view data as a JSON string (only supported for forms).',
										},
										source_view_id: {
											type: 'string',
											description:
												'The unique identifier of the original view this was duplicated from, if applicable.',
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
	},
	{
		appName: 'monday',
		appVersion: 2,
		endpointName: 'listBoardSubscribers',
		label: 'List board subscribers',
		description: 'Returns the users and teams subscribed to a board.',
		context:
			'---\nname: listBoardSubscribers\ndescription: Returns the users and teams subscribed to a board.\n---\n\nWraps `boards { subscribers team_subscribers }` ([docs](https://developer.monday.com/api-reference/reference/boards)). Returns `{ "subscribers": [...], "team_subscribers": [...] }`.\n\n- Board owners are included in `subscribers`; use `getBoard` if you need `owners` and `team_owners` separately.\n- Modify the list with `addUsersToBoard` and `deleteSubscribersFromBoard`.\n',
		accounts: { monday: { scope: [] } },
		annotations: {
			readOnlyHint: true,
			destructiveHint: false,
			idempotentHint: true,
			openWorldHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				board_id: { type: 'string', description: "The board's unique identifier." },
			},
			required: ['board_id'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				subscribers: {
					type: 'array',
					description: "The board's subscribed users (owners are subscribers as well).",
					items: {
						type: 'object',
						description: 'A subscribed user.',
						properties: {
							id: { type: 'string', description: "The user's unique identifier." },
							name: { type: 'string', description: "The user's name." },
							email: { type: 'string', description: "The user's email." },
							url: { type: 'string', description: "The user's profile URL." },
							phone: { type: 'string', description: "The user's phone number." },
							mobile_phone: {
								type: 'string',
								description: "The user's mobile phone number.",
							},
							location: { type: 'string', description: "The user's location." },
							country_code: {
								type: 'string',
								description: "The user's country code.",
							},
							birthday: {
								type: 'string',
								description: "The user's date of birth (YYYY-MM-DD).",
							},
							created_at: {
								type: 'string',
								description: "The user's creation date.",
							},
							join_date: {
								type: 'string',
								description: 'The date the user joined the account.',
							},
							last_activity: {
								type: 'string',
								description: 'The last date and time the user was active.',
							},
							enabled: {
								type: 'boolean',
								description: 'Whether the user is enabled.',
							},
							is_admin: {
								type: 'boolean',
								description: 'Whether the user is an admin.',
							},
							is_guest: {
								type: 'boolean',
								description: 'Whether the user is a guest.',
							},
							is_pending: {
								type: 'boolean',
								description: "Whether the user hasn't confirmed their email yet.",
							},
							is_view_only: {
								type: 'boolean',
								description: 'Whether the user is a viewer.',
							},
							is_verified: {
								type: 'boolean',
								description: 'Whether the user verified their email.',
							},
							current_language: {
								type: 'string',
								description: "The user's language.",
							},
							time_zone_identifier: {
								type: 'string',
								description: "The user's IANA timezone identifier.",
							},
							utc_hours_diff: {
								type: 'number',
								description: "The user's UTC offset in hours.",
							},
							photo_original: {
								type: 'string',
								description: "The URL of the user's photo in its original size.",
							},
							photo_small: {
								type: 'string',
								description:
									"The URL of the user's photo in small size (150x150 px).",
							},
							photo_thumb: {
								type: 'string',
								description:
									"The URL of the user's photo in thumbnail size (100x100 px).",
							},
							photo_thumb_small: {
								type: 'string',
								description:
									"The URL of the user's photo in small thumbnail size (50x50 px).",
							},
							photo_tiny: {
								type: 'string',
								description: "The URL of the user's photo in tiny size (30x30 px).",
							},
							sign_up_product_kind: {
								type: 'string',
								description: 'The product the user first signed up to.',
							},
							account: {
								type: 'object',
								description: "The user's account.",
								properties: {
									id: {
										type: 'string',
										description: "The account's unique identifier.",
									},
									name: { type: 'string', description: "The account's name." },
									slug: {
										type: 'string',
										description: "The account's slug (subdomain).",
									},
									tier: { type: 'string', description: "The account's tier." },
									country_code: {
										type: 'string',
										description: "The account's country code.",
									},
								},
								required: [],
							},
							out_of_office: {
								type: 'object',
								description: "The user's out-of-office status.",
								properties: {
									active: {
										type: 'boolean',
										description: 'Whether out-of-office is active.',
									},
									disable_notifications: {
										type: 'boolean',
										description:
											'Whether notifications are disabled while out of office.',
									},
									start_date: { type: 'string', description: 'The start date.' },
									end_date: { type: 'string', description: 'The end date.' },
									type: {
										type: 'string',
										description: 'The out-of-office type.',
									},
								},
								required: [],
							},
							teams: {
								type: 'array',
								description: "The user's teams.",
								items: {
									type: 'object',
									description: 'A team the user belongs to.',
									properties: {
										id: {
											type: 'string',
											description: "The team's unique identifier.",
										},
										name: { type: 'string', description: "The team's name." },
										picture_url: {
											type: 'string',
											description: "The team's picture URL.",
										},
									},
									required: [],
								},
							},
						},
						required: [],
					},
				},
				team_subscribers: {
					type: 'array',
					description:
						"The board's subscribed teams. A team with ID `-1` means everyone in the account.",
					items: {
						type: 'object',
						description: 'A subscribed team.',
						properties: {
							id: { type: 'string', description: "The team's unique identifier." },
							name: { type: 'string', description: "The team's name." },
							picture_url: { type: 'string', description: "The team's picture URL." },
						},
						required: [],
					},
				},
			},
			required: [],
		},
	},
	{
		appName: 'monday',
		appVersion: 2,
		endpointName: 'listGroupItems',
		label: 'List group items',
		description: 'Returns a page of items in a specific group of a board.',
		context:
			'---\nname: listGroupItems\ndescription: Returns a page of items in a specific group of a board.\n---\n\nWraps `boards { groups { items_page } }` ([docs](https://developer.monday.com/api-reference/reference/groups)). Returns `{ "cursor": ..., "items": [...] }` for one group.\n\n- Pagination works like `listBoardItems`: continue with `nextItemsPage` using the returned `cursor`.\n- Filtering works like `listBoardItems`: `is_empty` / `is_not_empty` rules take no compare values (leave `compare_value` out — the endpoint sends `[]`, the API rejects `null`); `hierarchy_scope_config` is `parentItems` (API default, includes related parent items) or `allItems` (only direct matches).\n- Returns an empty object when the group does not exist on the board.\n- Items are returned with their column values (common fields `id`, `type`, `text`, `value` plus type-specific fields such as `label`, `date`, `persons_and_teams`, `linked_item_ids` plus `linked_items { id name updated_at }` for connect-boards/dependency columns, and `history[]` sessions for time-tracking columns), their group, creator, subscribers, assets and subitem references. Updates are not included — use `listItemUpdates`.\n- Nested `subitems` carry only `id` and `name`; `parent_item` (subitems only, `null` otherwise) carries `id`, `name` and `board.id`. Read the full objects with `getItem`.\n',
		accounts: { monday: { scope: [] } },
		annotations: {
			readOnlyHint: true,
			destructiveHint: false,
			idempotentHint: true,
			openWorldHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				board_id: { type: 'string', description: "The board's unique identifier." },
				group_id: { type: 'string', description: "The group's unique identifier." },
				query_params: {
					type: 'object',
					description:
						'Filters and sorts the items within the group. Cannot be combined with `cursor`.',
					properties: {
						rules: {
							type: 'array',
							description:
								'The filter rules. Each rule targets one column. Use `column_id: "name"` for the item name and `column_id: "group"` for the group.',
							items: {
								type: 'object',
								description: 'A single filter rule.',
								properties: {
									column_id: {
										type: 'string',
										description:
											'The unique identifier of the column to filter by.',
									},
									compare_value: {
										type: 'array',
										description:
											'The values to compare against. The expected format depends on the column type and operator, e.g. status label indexes `[1]`, date strings `["2024-01-01", "2024-01-31"]` for `between`, `["assigned_to_me"]` or `["person-123"]` for people columns, `["new_group"]` for the `group` pseudo-column. Leave it empty (or send `[]`) for `is_empty` / `is_not_empty` — the endpoint sends `compare_value: []`, which is what the API requires; `null` is rejected. See the [column types reference](https://developer.monday.com/api-reference/reference/column-types-reference).',
										items: {
											description:
												'A compare value (string or number, depending on the column type).',
										},
									},
									operator: {
										type: 'string',
										description:
											'The comparison operator. Defaults to `any_of`. `is_empty` / `is_not_empty` take no compare values. Not every operator is valid for every column type — see the column type reference pages.',
										default: '',
										enum: [
											'',
											'any_of',
											'not_any_of',
											'is_empty',
											'is_not_empty',
											'greater_than',
											'greater_than_or_equals',
											'lower_than',
											'lower_than_or_equal',
											'between',
											'not_contains_text',
											'contains_text',
											'contains_terms',
											'starts_with',
											'ends_with',
											'within_the_next',
											'within_the_last',
										],
									},
									compare_attribute: {
										type: 'string',
										description:
											'The column attribute to compare (used by columns with sub-attributes, e.g. `START_DATE` / `END_DATE` on a timeline column).',
									},
								},
								required: ['column_id'],
							},
						},
						ids: {
							type: 'array',
							description: 'Restricts the query to these item IDs (maximum 100).',
							items: { type: 'string', description: "An item's unique identifier." },
						},
						groups: {
							type: 'array',
							description:
								'Additional rule groups combined with the top-level rules by `operator`. Each group has its own `rules` and `operator`, which lets you express e.g. `A and (B or C)`.',
							items: {
								type: 'object',
								description: 'A group of rules combined by its own operator.',
								properties: {
									rules: {
										type: 'array',
										description: 'The rules of this group.',
										items: {
											type: 'object',
											description: 'A single filter rule.',
											properties: {
												column_id: {
													type: 'string',
													description:
														'The unique identifier of the column to filter by.',
												},
												compare_value: {
													type: 'array',
													description:
														'The values to compare against; format depends on the column type and operator. Leave it empty for `is_empty` / `is_not_empty` (sent as `[]`).',
													items: {
														description:
															'A compare value (string or number, depending on the column type).',
													},
												},
												operator: {
													type: 'string',
													description:
														'The comparison operator. Defaults to `any_of`. `is_empty` / `is_not_empty` take no compare values.',
													default: '',
													enum: [
														'',
														'any_of',
														'not_any_of',
														'is_empty',
														'is_not_empty',
														'greater_than',
														'greater_than_or_equals',
														'lower_than',
														'lower_than_or_equal',
														'between',
														'not_contains_text',
														'contains_text',
														'contains_terms',
														'starts_with',
														'ends_with',
														'within_the_next',
														'within_the_last',
													],
												},
												compare_attribute: {
													type: 'string',
													description:
														'The column attribute to compare (used by columns with sub-attributes).',
												},
											},
											required: ['column_id'],
										},
									},
									operator: {
										type: 'string',
										description:
											'How the rules of this group are combined. Defaults to `and`.',
										default: '',
										enum: ['', 'and', 'or'],
									},
								},
								required: [],
							},
						},
						operator: {
							type: 'string',
							description:
								'How the top-level rules and rule groups are combined. Defaults to `and`.',
							default: '',
							enum: ['', 'and', 'or'],
						},
						order_by: {
							type: 'array',
							description:
								'Sort criteria. Items are sorted within each group unless you also sort by `group`.',
							items: {
								type: 'object',
								description: 'A single sort rule.',
								properties: {
									column_id: {
										type: 'string',
										description:
											'The unique identifier of the column to sort by. Use `name` for the item name or `__creation_log__` / `__last_updated__` for creation and update dates.',
									},
									direction: {
										type: 'string',
										description: 'The sort direction. Defaults to `asc`.',
										default: '',
										enum: ['', 'asc', 'desc'],
									},
								},
								required: ['column_id'],
							},
						},
					},
					required: [],
				},
				hierarchy_scope_config: {
					type: 'string',
					description:
						'How item hierarchy is handled when filtering. `parentItems` (API default) also includes parent items related to a match; `allItems` returns only items that directly match the filter.',
					default: '',
					enum: ['', 'parentItems', 'allItems'],
				},
				limit: {
					type: 'number',
					description:
						'The number of items to return. The API default is 25, the maximum is 500.',
					minimum: 1,
					maximum: 500,
				},
				cursor: {
					type: 'string',
					description:
						'An opaque cursor from a previous page. Cannot be combined with the filter — use the filter for the first request and the cursor (or `nextItemsPage`) for the following pages.',
				},
			},
			required: ['board_id', 'group_id'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				cursor: {
					type: 'string',
					description:
						'An opaque cursor for the next page. `null` when there are no more items. Pass it to `nextItemsPage`.',
				},
				items: {
					type: 'array',
					description: 'The items of this page.',
					items: {
						type: 'object',
						description: 'A monday.com item.',
						properties: {
							id: { type: 'string', description: "The item's unique identifier." },
							name: { type: 'string', description: "The item's name." },
							state: {
								type: 'string',
								description: "The item's state: `active`, `archived` or `deleted`.",
							},
							url: { type: 'string', description: "The item's URL." },
							relative_link: {
								type: 'string',
								description: "The item's relative path.",
							},
							email: {
								type: 'string',
								description:
									"The item's email address (send an email to it to add an update).",
							},
							created_at: {
								type: 'string',
								description: "The item's creation date.",
							},
							updated_at: {
								type: 'string',
								description: 'The date the item was last updated.',
							},
							creator_id: {
								type: 'string',
								description:
									"The unique identifier of the item's creator. `null` if the item was created by default on the board.",
							},
							creator: {
								type: 'object',
								description: "The item's creator.",
								properties: {
									id: {
										type: 'string',
										description: "The user's unique identifier.",
									},
									name: { type: 'string', description: "The user's name." },
									email: { type: 'string', description: "The user's email." },
									url: { type: 'string', description: "The user's profile URL." },
								},
								required: [],
							},
							board: {
								type: 'object',
								description: 'The board that contains the item.',
								properties: {
									id: {
										type: 'string',
										description: "The board's unique identifier.",
									},
									name: { type: 'string', description: "The board's name." },
								},
								required: [],
							},
							group: {
								type: 'object',
								description: "The item's group.",
								properties: {
									id: {
										type: 'string',
										description: "The group's unique identifier.",
									},
									color: { type: 'string', description: "The group's color." },
									position: {
										type: 'string',
										description: "The group's position on the board.",
									},
									archived: {
										type: 'boolean',
										description: 'Returns `true` if the group is archived.',
									},
									deleted: {
										type: 'boolean',
										description: 'Returns `true` if the group is deleted.',
									},
								},
								required: [],
							},
							parent_item: {
								type: 'object',
								description: "A subitem's parent item. `null` for top-level items.",
								properties: {
									id: {
										type: 'string',
										description: "The parent item's unique identifier.",
									},
									name: {
										type: 'string',
										description: "The parent item's name.",
									},
									board: {
										type: 'object',
										description: "The parent item's board.",
										properties: {
											id: {
												type: 'string',
												description: "The board's unique identifier.",
											},
										},
										required: [],
									},
								},
								required: [],
							},
							subitems: {
								type: 'array',
								description: "The item's subitems.",
								items: {
									type: 'object',
									description: 'A subitem reference.',
									properties: {
										id: {
											type: 'string',
											description: "The subitem's unique identifier.",
										},
										name: {
											type: 'string',
											description: "The subitem's name.",
										},
									},
									required: [],
								},
							},
							subscribers: {
								type: 'array',
								description: "The item's subscribers.",
								items: {
									type: 'object',
									description: 'A subscribed user.',
									properties: {
										id: {
											type: 'string',
											description: "The user's unique identifier.",
										},
										name: { type: 'string', description: "The user's name." },
										email: { type: 'string', description: "The user's email." },
										url: {
											type: 'string',
											description: "The user's profile URL.",
										},
									},
									required: [],
								},
							},
							column_values: {
								type: 'array',
								description:
									"The item's column values. Common fields are always present; type-specific fields are populated only for the matching column type.",
								items: {
									type: 'object',
									description: 'A single column value.',
									properties: {
										id: {
											type: 'string',
											description: "The column's unique identifier.",
										},
										type: {
											type: 'string',
											description:
												"The column's type, e.g. `status`, `date`, `people`.",
										},
										text: {
											type: 'string',
											description:
												"The text representation of the column's value. Not every column type supports it (e.g. mirror and connect-boards columns return `display_value` instead).",
										},
										value: {
											type: 'string',
											description:
												'The column\'s raw value as a JSON-encoded string — parse it to get the structured value (e.g. `{"index":1}` for a status, `"7"` for a number). `null` when the column is empty.',
										},
										column: {
											type: 'object',
											description: 'The column the value belongs to.',
											properties: {
												id: {
													type: 'string',
													description: "The column's unique identifier.",
												},
											},
											required: [],
										},
										index: {
											type: 'number',
											description: 'Status: the label index.',
										},
										is_done: {
											type: 'boolean',
											description:
												'Status: whether the label is marked as done.',
										},
										label: {
											type: 'string',
											description: 'Status / button: the label text.',
										},
										update_id: {
											type: 'string',
											description:
												'Status: the ID of the update attached to the status change.',
										},
										label_style: {
											type: 'object',
											description: 'Status: the label colors.',
											properties: {
												color: {
													type: 'string',
													description: 'The label color in hex format.',
												},
												border: {
													type: 'string',
													description:
														'The label border color in hex format.',
												},
											},
											required: [],
										},
										date: {
											type: 'string',
											description: 'Date: the date in `YYYY-MM-DD` format.',
										},
										time: {
											type: 'string',
											description: 'Date: the time in `HH:mm:ss` format.',
										},
										icon: {
											type: 'string',
											description: 'Date: the icon set on the date.',
										},
										from: {
											type: 'string',
											description: 'Timeline: the start date.',
										},
										to: {
											type: 'string',
											description: 'Timeline: the end date.',
										},
										visualization_type: {
											type: 'string',
											description:
												'Timeline: the visualization type (e.g. `milestone`).',
										},
										persons_and_teams: {
											type: 'array',
											description: 'People: the assigned users and teams.',
											items: {
												type: 'object',
												description: 'An assigned person or team.',
												properties: {
													id: {
														type: 'string',
														description:
															"The person's or team's unique identifier.",
													},
													kind: {
														type: 'string',
														description: '`person` or `team`.',
													},
												},
												required: [],
											},
										},
										display_value: {
											type: 'string',
											description:
												'Connect boards / dependency / mirror / subitems: the displayed value.',
										},
										linked_item_ids: {
											type: 'array',
											description:
												'Connect boards / dependency: the IDs of the linked items.',
											items: {
												type: 'string',
												description: "A linked item's unique identifier.",
											},
										},
										linked_items: {
											type: 'array',
											description:
												'Connect boards / dependency: the linked items.',
											items: {
												type: 'object',
												description: 'A linked item.',
												properties: {
													id: {
														type: 'string',
														description:
															"The linked item's unique identifier.",
													},
													name: {
														type: 'string',
														description: "The linked item's name.",
													},
													updated_at: {
														type: 'string',
														description:
															'When the linked item was last updated.',
													},
												},
												required: [],
											},
										},
										subitems_ids: {
											type: 'array',
											description: 'Subitems: the IDs of the subitems.',
											items: {
												type: 'string',
												description: "A subitem's unique identifier.",
											},
										},
										values: {
											type: 'array',
											description: 'Dropdown: the selected options.',
											items: {
												type: 'object',
												description: 'A selected dropdown option.',
												properties: {
													id: {
														type: 'string',
														description:
															"The option's unique identifier.",
													},
													label: {
														type: 'string',
														description: "The option's label.",
													},
												},
												required: [],
											},
										},
										url: { type: 'string', description: 'Link: the URL.' },
										url_text: {
											type: 'string',
											description: 'Link: the displayed text.',
										},
										number: {
											type: 'number',
											description: 'Numbers: the numeric value.',
										},
										symbol: {
											type: 'string',
											description: 'Numbers: the unit symbol.',
										},
										direction: {
											type: 'string',
											description:
												'Numbers: the unit position, `left` or `right`.',
										},
										email: {
											type: 'string',
											description: 'Email: the address.',
										},
										phone: {
											type: 'string',
											description: 'Phone: the number.',
										},
										country_short_name: {
											type: 'string',
											description: 'Phone: the two-letter country code.',
										},
										checked: {
											type: 'boolean',
											description: 'Checkbox: whether it is checked.',
										},
										tag_ids: {
											type: 'array',
											description: 'Tags: the IDs of the assigned tags.',
											items: {
												type: 'number',
												description: "A tag's unique identifier.",
											},
										},
										tags: {
											type: 'array',
											description: 'Tags: the assigned tags.',
											items: {
												type: 'object',
												description: 'An assigned tag.',
												properties: {
													id: {
														type: 'string',
														description: "The tag's unique identifier.",
													},
													name: {
														type: 'string',
														description: "The tag's name.",
													},
													color: {
														type: 'string',
														description: "The tag's color.",
													},
												},
												required: [],
											},
										},
										files: {
											type: 'array',
											description: 'Files: the files in the column.',
											items: {
												type: 'object',
												description: 'A file, uploaded asset, link or doc.',
												properties: {
													__typename: {
														type: 'string',
														description:
															'`FileAssetValue` (uploaded file), `FileLinkValue` (external link) or `FileDocValue` (monday doc).',
													},
													asset_id: {
														type: 'string',
														description:
															"Uploaded file: the asset's unique identifier (use `listAssets` for URLs).",
													},
													file_id: {
														type: 'string',
														description:
															"Link / doc: the file's unique identifier.",
													},
													object_id: {
														type: 'string',
														description:
															"Doc: the doc's object identifier.",
													},
													name: {
														type: 'string',
														description: 'The file name.',
													},
													url: {
														type: 'string',
														description: 'Link / doc: the URL.',
													},
													kind: {
														type: 'string',
														description:
															'Link: `box`, `dropbox`, `google_drive`, `link` or `onedrive`.',
													},
													is_image: {
														type: 'boolean',
														description:
															'Uploaded file: whether the file is an image.',
													},
													created_at: {
														type: 'string',
														description:
															'Uploaded file: when the file was added.',
													},
													creator_id: {
														type: 'string',
														description:
															'Uploaded file: the ID of the user who added it.',
													},
												},
												required: [],
											},
										},
										address: {
											type: 'string',
											description: 'Location: the full address.',
										},
										lat: { type: 'number', description: 'Location: latitude.' },
										lng: {
											type: 'number',
											description: 'Location: longitude.',
										},
										city: { type: 'string', description: 'Location: city.' },
										city_short: {
											type: 'string',
											description: 'Location: short city name.',
										},
										country: {
											type: 'string',
											description: 'Location: the country name.',
										},
										country_value: {
											type: 'object',
											description: 'Country column: the selected country.',
											properties: {
												code: {
													type: 'string',
													description: "The country's two-letter code.",
												},
												name: {
													type: 'string',
													description: "The country's name.",
												},
											},
											required: [],
										},
										country_short: {
											type: 'string',
											description: 'Location: the two-letter country code.',
										},
										street: {
											type: 'string',
											description: 'Location: street.',
										},
										street_short: {
											type: 'string',
											description: 'Location: short street name.',
										},
										street_number: {
											type: 'string',
											description: 'Location: street number.',
										},
										street_number_short: {
											type: 'string',
											description: 'Location: short street number.',
										},
										place_id: {
											type: 'string',
											description: 'Location: the Google place ID.',
										},
										hour: {
											type: 'number',
											description: 'Hour: the hour (0–23).',
										},
										minute: {
											type: 'number',
											description: 'Hour: the minute (0–59).',
										},
										start_date: {
											type: 'string',
											description: 'Week: the first day of the week.',
										},
										end_date: {
											type: 'string',
											description: 'Week: the last day of the week.',
										},
										rating: {
											type: 'number',
											description: 'Rating: the rating value.',
										},
										duration: {
											type: 'number',
											description:
												'Time tracking: the total duration in seconds.',
										},
										running: {
											type: 'boolean',
											description:
												'Time tracking: whether the timer is running.',
										},
										started_at: {
											type: 'string',
											description:
												'Time tracking: when the running session started.',
										},
										history: {
											type: 'array',
											description:
												'Time tracking: the individual tracked sessions.',
											items: {
												type: 'object',
												description: 'One time-tracking session.',
												properties: {
													id: {
														type: 'string',
														description:
															"The session's unique identifier.",
													},
													status: {
														type: 'string',
														description:
															'The session status (e.g. `active`, `ended`).',
													},
													started_user_id: {
														type: 'string',
														description:
															'The ID of the user who started the session.',
													},
													ended_user_id: {
														type: 'string',
														description:
															'The ID of the user who ended the session.',
													},
													started_at: {
														type: 'string',
														description: 'When the session started.',
													},
													ended_at: {
														type: 'string',
														description: 'When the session ended.',
													},
													manually_entered_start_time: {
														type: 'boolean',
														description:
															'Whether the start time was entered manually.',
													},
													manually_entered_end_time: {
														type: 'boolean',
														description:
															'Whether the end time was entered manually.',
													},
													manually_entered_start_date: {
														type: 'boolean',
														description:
															'Whether the start date was entered manually.',
													},
													manually_entered_end_date: {
														type: 'boolean',
														description:
															'Whether the end date was entered manually.',
													},
													created_at: {
														type: 'string',
														description:
															'When the session record was created.',
													},
													updated_at: {
														type: 'string',
														description:
															'When the session record was last updated.',
													},
												},
												required: [],
											},
										},
										vote_count: {
											type: 'number',
											description: 'Vote: the number of votes.',
										},
										voter_ids: {
											type: 'array',
											description: 'Vote: the IDs of the users who voted.',
											items: {
												type: 'string',
												description: "A voter's unique identifier.",
											},
										},
										created_at: {
											type: 'string',
											description: 'Creation log: when the item was created.',
										},
										creator_id: {
											type: 'string',
											description:
												'Creation log: the ID of the user who created the item.',
										},
										updated_at: {
											type: 'string',
											description:
												'Last updated: when the item was last updated.',
										},
										updater_id: {
											type: 'string',
											description:
												'Last updated: the ID of the user who last updated the item.',
										},
										item_id: {
											type: 'string',
											description:
												"Item ID column: the item's unique identifier.",
										},
										color: {
											type: 'string',
											description:
												'Color picker / button: the color in hex format.',
										},
										timezone: {
											type: 'string',
											description:
												'World clock: the IANA timezone identifier.',
										},
										file: {
											type: 'object',
											description: 'monday doc: the linked doc file.',
											properties: {
												file_id: {
													type: 'string',
													description:
														"The doc file's unique identifier.",
												},
												object_id: {
													type: 'string',
													description: "The doc's object identifier.",
												},
												url: {
													type: 'string',
													description: "The doc's URL.",
												},
											},
											required: [],
										},
									},
									required: [],
								},
							},
							assets: {
								type: 'array',
								description: "The item's files.",
								items: {
									type: 'object',
									description: 'A file attached to the item.',
									properties: {
										id: {
											type: 'string',
											description: "The asset's unique identifier.",
										},
										name: {
											type: 'string',
											description: "The asset's file name.",
										},
										url: {
											type: 'string',
											description:
												"The asset's URL (requires authentication to download).",
										},
										public_url: {
											type: 'string',
											description:
												"The asset's temporary public URL, valid for one hour.",
										},
										url_thumbnail: {
											type: 'string',
											description: "The URL of the asset's thumbnail.",
										},
										file_extension: {
											type: 'string',
											description: "The asset's file extension.",
										},
										file_size: {
											type: 'number',
											description: "The asset's size in bytes.",
										},
										original_geometry: {
											type: 'string',
											description:
												"The asset's original geometry (for images).",
										},
										created_at: {
											type: 'string',
											description: "The asset's creation date.",
										},
										uploaded_by: {
											type: 'object',
											description: 'The user who uploaded the asset.',
											properties: {
												id: {
													type: 'string',
													description: "The user's unique identifier.",
												},
												name: {
													type: 'string',
													description: "The user's name.",
												},
												email: {
													type: 'string',
													description: "The user's email.",
												},
												url: {
													type: 'string',
													description: "The user's profile URL.",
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
				},
			},
			required: [],
		},
	},
	{
		appName: 'monday',
		appVersion: 2,
		endpointName: 'listGroups',
		label: 'List groups',
		description: 'Returns the groups of a board.',
		context:
			'---\nname: listGroups\ndescription: Returns the groups of a board.\n---\n\nWraps `boards { groups }` ([docs](https://developer.monday.com/api-reference/reference/groups)). Returns `{ "groups": [...] }` for the given board.\n\n- Groups can only be queried through their board; there is no root `groups` query.\n- Groups are returned in board order; `position` is a string that sorts numerically.\n- Use `listGroupItems` to read the items of a group and `getGroup` for a single group.\n',
		accounts: { monday: { scope: [] } },
		annotations: {
			readOnlyHint: true,
			destructiveHint: false,
			idempotentHint: true,
			openWorldHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				board_id: { type: 'string', description: "The board's unique identifier." },
				ids: {
					type: 'array',
					description:
						'The specific group IDs to return. Returns all visible groups when omitted.',
					items: { type: 'string', description: "A group's unique identifier." },
				},
			},
			required: ['board_id'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				groups: {
					type: 'array',
					description: "The board's groups.",
					items: {
						type: 'object',
						description: 'A board group.',
						properties: {
							id: { type: 'string', description: "The group's unique identifier." },
							color: { type: 'string', description: "The group's color." },
							position: {
								type: 'string',
								description: "The group's position on the board.",
							},
							archived: {
								type: 'boolean',
								description: 'Returns `true` if the group is archived.',
							},
							deleted: {
								type: 'boolean',
								description: 'Returns `true` if the group is deleted.',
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
		appName: 'monday',
		appVersion: 2,
		endpointName: 'listItemSubscribers',
		label: 'List item subscribers',
		description: 'Returns the users subscribed to an item.',
		context:
			'---\nname: listItemSubscribers\ndescription: Returns the users subscribed to an item.\n---\n\nWraps `items { subscribers }` ([docs](https://developer.monday.com/api-reference/reference/items)). Returns `{ "subscribers": [...] }`.\n\n- Subscribers of an item receive notifications about its updates; assignees in a people column are not automatically subscribers.\n- Returns an empty object when the item does not exist.\n',
		accounts: { monday: { scope: [] } },
		annotations: {
			readOnlyHint: true,
			destructiveHint: false,
			idempotentHint: true,
			openWorldHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				item_id: { type: 'string', description: "The item's unique identifier." },
			},
			required: ['item_id'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				subscribers: {
					type: 'array',
					description: "The item's subscribers.",
					items: {
						type: 'object',
						description: 'A subscribed user.',
						properties: {
							id: { type: 'string', description: "The user's unique identifier." },
							name: { type: 'string', description: "The user's name." },
							email: { type: 'string', description: "The user's email." },
							url: { type: 'string', description: "The user's profile URL." },
							phone: { type: 'string', description: "The user's phone number." },
							mobile_phone: {
								type: 'string',
								description: "The user's mobile phone number.",
							},
							location: { type: 'string', description: "The user's location." },
							country_code: {
								type: 'string',
								description: "The user's country code.",
							},
							birthday: {
								type: 'string',
								description: "The user's date of birth (YYYY-MM-DD).",
							},
							created_at: {
								type: 'string',
								description: "The user's creation date.",
							},
							join_date: {
								type: 'string',
								description: 'The date the user joined the account.',
							},
							last_activity: {
								type: 'string',
								description: 'The last date and time the user was active.',
							},
							enabled: {
								type: 'boolean',
								description: 'Whether the user is enabled.',
							},
							is_admin: {
								type: 'boolean',
								description: 'Whether the user is an admin.',
							},
							is_guest: {
								type: 'boolean',
								description: 'Whether the user is a guest.',
							},
							is_pending: {
								type: 'boolean',
								description: "Whether the user hasn't confirmed their email yet.",
							},
							is_view_only: {
								type: 'boolean',
								description: 'Whether the user is a viewer.',
							},
							is_verified: {
								type: 'boolean',
								description: 'Whether the user verified their email.',
							},
							current_language: {
								type: 'string',
								description: "The user's language.",
							},
							time_zone_identifier: {
								type: 'string',
								description: "The user's IANA timezone identifier.",
							},
							utc_hours_diff: {
								type: 'number',
								description: "The user's UTC offset in hours.",
							},
							photo_original: {
								type: 'string',
								description: "The URL of the user's photo in its original size.",
							},
							photo_small: {
								type: 'string',
								description:
									"The URL of the user's photo in small size (150x150 px).",
							},
							photo_thumb: {
								type: 'string',
								description:
									"The URL of the user's photo in thumbnail size (100x100 px).",
							},
							photo_thumb_small: {
								type: 'string',
								description:
									"The URL of the user's photo in small thumbnail size (50x50 px).",
							},
							photo_tiny: {
								type: 'string',
								description: "The URL of the user's photo in tiny size (30x30 px).",
							},
							sign_up_product_kind: {
								type: 'string',
								description: 'The product the user first signed up to.',
							},
							account: {
								type: 'object',
								description: "The user's account.",
								properties: {
									id: {
										type: 'string',
										description: "The account's unique identifier.",
									},
									name: { type: 'string', description: "The account's name." },
									slug: {
										type: 'string',
										description: "The account's slug (subdomain).",
									},
									tier: { type: 'string', description: "The account's tier." },
									country_code: {
										type: 'string',
										description: "The account's country code.",
									},
								},
								required: [],
							},
							out_of_office: {
								type: 'object',
								description: "The user's out-of-office status.",
								properties: {
									active: {
										type: 'boolean',
										description: 'Whether out-of-office is active.',
									},
									disable_notifications: {
										type: 'boolean',
										description:
											'Whether notifications are disabled while out of office.',
									},
									start_date: { type: 'string', description: 'The start date.' },
									end_date: { type: 'string', description: 'The end date.' },
									type: {
										type: 'string',
										description: 'The out-of-office type.',
									},
								},
								required: [],
							},
							teams: {
								type: 'array',
								description: "The user's teams.",
								items: {
									type: 'object',
									description: 'A team the user belongs to.',
									properties: {
										id: {
											type: 'string',
											description: "The team's unique identifier.",
										},
										name: { type: 'string', description: "The team's name." },
										picture_url: {
											type: 'string',
											description: "The team's picture URL.",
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
	},
	{
		appName: 'monday',
		appVersion: 2,
		endpointName: 'listItemUpdates',
		label: 'List item updates',
		description: "Returns a page of an item's updates, newest first.",
		context:
			'---\nname: listItemUpdates\ndescription: Returns a page of an item\'s updates, newest first.\n---\n\nWraps `items { updates }` ([docs](https://developer.monday.com/api-reference/reference/updates)). Returns `{ "updates": [...] }` for one item, newest first, with replies nested in each update.\n\n- Pagination is offset based (`limit` + `page`).\n- Returns an empty object when the item does not exist.\n',
		accounts: { monday: { scope: [] } },
		annotations: {
			readOnlyHint: true,
			destructiveHint: false,
			idempotentHint: true,
			openWorldHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				item_id: { type: 'string', description: "The item's unique identifier." },
				ids: {
					type: 'array',
					description: 'The specific update IDs to return.',
					items: { type: 'string', description: "An update's unique identifier." },
				},
				limit: {
					type: 'number',
					description: 'The number of updates per page. Defaults to 25, maximum 100.',
					minimum: 1,
					maximum: 100,
				},
				page: {
					type: 'number',
					description: 'The page number to return. Starts at 1.',
					minimum: 1,
				},
			},
			required: ['item_id'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				updates: {
					type: 'array',
					description: "The item's updates, newest first.",
					items: {
						type: 'object',
						description: 'An update.',
						properties: {
							id: { type: 'string', description: "The update's unique identifier." },
							body: {
								type: 'string',
								description: "The update's HTML-formatted body.",
							},
							text_body: {
								type: 'string',
								description: "The update's plain-text body.",
							},
							created_at: {
								type: 'string',
								description: "The update's creation date.",
							},
							updated_at: {
								type: 'string',
								description: 'The date the update was last edited.',
							},
							edited_at: {
								type: 'string',
								description: "The date the update's body was last edited.",
							},
							creator_id: {
								type: 'string',
								description: "The unique identifier of the update's creator.",
							},
							item_id: {
								type: 'string',
								description: "The unique identifier of the update's item.",
							},
							original_creation_date: {
								type: 'string',
								description:
									"The update's original creation date, if it was imported with one.",
							},
							creator: {
								type: 'object',
								description: "The update's creator.",
								properties: {
									id: {
										type: 'string',
										description: "The user's unique identifier.",
									},
									name: { type: 'string', description: "The user's name." },
									email: { type: 'string', description: "The user's email." },
									url: { type: 'string', description: "The user's profile URL." },
								},
								required: [],
							},
							item: {
								type: 'object',
								description: "The update's item.",
								properties: {
									id: {
										type: 'string',
										description: "The item's unique identifier.",
									},
									name: { type: 'string', description: "The item's name." },
								},
								required: [],
							},
							assets: {
								type: 'array',
								description: "The update's files.",
								items: {
									type: 'object',
									description: 'A file attached to the update.',
									properties: {
										id: {
											type: 'string',
											description: "The asset's unique identifier.",
										},
										name: {
											type: 'string',
											description: "The asset's file name.",
										},
										url: {
											type: 'string',
											description:
												"The asset's URL (requires authentication to download).",
										},
										public_url: {
											type: 'string',
											description:
												"The asset's temporary public URL, valid for one hour.",
										},
										url_thumbnail: {
											type: 'string',
											description: "The URL of the asset's thumbnail.",
										},
										file_extension: {
											type: 'string',
											description: "The asset's file extension.",
										},
										file_size: {
											type: 'number',
											description: "The asset's size in bytes.",
										},
										original_geometry: {
											type: 'string',
											description:
												"The asset's original geometry (for images).",
										},
										created_at: {
											type: 'string',
											description: "The asset's creation date.",
										},
										uploaded_by: {
											type: 'object',
											description: 'The user who uploaded the asset.',
											properties: {
												id: {
													type: 'string',
													description: "The user's unique identifier.",
												},
												name: {
													type: 'string',
													description: "The user's name.",
												},
												email: {
													type: 'string',
													description: "The user's email.",
												},
												url: {
													type: 'string',
													description: "The user's profile URL.",
												},
											},
											required: [],
										},
									},
									required: [],
								},
							},
							likes: {
								type: 'array',
								description: "The update's likes.",
								items: {
									type: 'object',
									description: 'A reaction to the update.',
									properties: {
										id: {
											type: 'string',
											description: "The like's unique identifier.",
										},
										reaction_type: {
											type: 'string',
											description:
												'The reaction type, e.g. `Like`, `Love`, `Clap`.',
										},
										creator_id: {
											type: 'string',
											description:
												'The unique identifier of the user who reacted.',
										},
										created_at: {
											type: 'string',
											description: "The like's creation date.",
										},
										updated_at: {
											type: 'string',
											description: "The like's last update date.",
										},
									},
									required: [],
								},
							},
							pinned_to_top: {
								type: 'array',
								description:
									"The update's pinned-to-top data. Non-empty when the update is pinned.",
								items: {
									type: 'object',
									description: 'A pin record.',
									properties: {
										item_id: {
											type: 'string',
											description:
												'The unique identifier of the item the update is pinned on.',
										},
									},
									required: [],
								},
							},
							viewers: {
								type: 'array',
								description: 'The users who viewed the update.',
								items: {
									type: 'object',
									description: 'A viewer record.',
									properties: {
										medium: {
											type: 'string',
											description:
												'Where the update was viewed, e.g. `web`, `mobile`, `email`.',
										},
										user_id: {
											type: 'string',
											description: "The viewer's unique identifier.",
										},
										user: {
											type: 'object',
											description: 'The viewer.',
											properties: {
												id: {
													type: 'string',
													description: "The user's unique identifier.",
												},
												name: {
													type: 'string',
													description: "The user's name.",
												},
												email: {
													type: 'string',
													description: "The user's email.",
												},
												url: {
													type: 'string',
													description: "The user's profile URL.",
												},
											},
											required: [],
										},
									},
									required: [],
								},
							},
							replies: {
								type: 'array',
								description: "The update's replies.",
								items: {
									type: 'object',
									description: 'A reply to the update.',
									properties: {
										id: {
											type: 'string',
											description: "The reply's unique identifier.",
										},
										body: {
											type: 'string',
											description: "The reply's HTML-formatted body.",
										},
										text_body: {
											type: 'string',
											description: "The reply's plain-text body.",
										},
										kind: { type: 'string', description: "The reply's kind." },
										created_at: {
											type: 'string',
											description: "The reply's creation date.",
										},
										updated_at: {
											type: 'string',
											description: 'The date the reply was last edited.',
										},
										edited_at: {
											type: 'string',
											description:
												"The date the reply's body was last edited.",
										},
										creator_id: {
											type: 'string',
											description:
												"The unique identifier of the reply's creator.",
										},
										creator: {
											type: 'object',
											description: "The reply's creator.",
											properties: {
												id: {
													type: 'string',
													description: "The user's unique identifier.",
												},
												name: {
													type: 'string',
													description: "The user's name.",
												},
												email: {
													type: 'string',
													description: "The user's email.",
												},
												url: {
													type: 'string',
													description: "The user's profile URL.",
												},
											},
											required: [],
										},
										likes: {
											type: 'array',
											description: "The reply's likes.",
											items: {
												type: 'object',
												description: 'A reaction to the reply.',
												properties: {
													id: {
														type: 'string',
														description:
															"The like's unique identifier.",
													},
													reaction_type: {
														type: 'string',
														description:
															'The reaction type, e.g. `Like`, `Love`, `Clap`.',
													},
													creator_id: {
														type: 'string',
														description:
															'The unique identifier of the user who reacted.',
													},
													created_at: {
														type: 'string',
														description: "The like's creation date.",
													},
													updated_at: {
														type: 'string',
														description: "The like's last update date.",
													},
												},
												required: [],
											},
										},
										pinned_to_top: {
											type: 'array',
											description: "The reply's pinned-to-top data.",
											items: {
												type: 'object',
												description: 'A pin record.',
												properties: {
													item_id: {
														type: 'string',
														description:
															'The unique identifier of the item the update is pinned on.',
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
				},
			},
			required: [],
		},
	},
	{
		appName: 'monday',
		appVersion: 2,
		endpointName: 'listTeams',
		label: 'List teams',
		description: 'Returns the teams of the account.',
		context:
			'---\nname: listTeams\ndescription: Returns the teams of the account.\n---\n\nWraps the root `teams` query ([docs](https://developer.monday.com/api-reference/reference/teams)). Returns `{ "teams": [...] }` with each team\'s owners and members as user references.\n\n- There is no pagination; the API returns all teams.\n- Use `getTeam` for the full member profiles of one team.\n',
		accounts: { monday: { scope: [] } },
		annotations: {
			readOnlyHint: true,
			destructiveHint: false,
			idempotentHint: true,
			openWorldHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				ids: {
					type: 'array',
					description: 'The specific team IDs to return. Returns all teams when omitted.',
					items: { type: 'string', description: "A team's unique identifier." },
				},
			},
			required: [],
		},
		outputSchema: {
			type: 'object',
			properties: {
				teams: {
					type: 'array',
					description: 'The teams.',
					items: {
						type: 'object',
						description: 'A monday.com team.',
						properties: {
							id: { type: 'string', description: "The team's unique identifier." },
							name: { type: 'string', description: "The team's name." },
							picture_url: { type: 'string', description: "The team's picture URL." },
							is_guest: {
								type: 'boolean',
								description: 'Whether this is a guest team.',
							},
							owners: {
								type: 'array',
								description: "The team's owners.",
								items: {
									type: 'object',
									description: 'A team owner.',
									properties: {
										id: {
											type: 'string',
											description: "The user's unique identifier.",
										},
										name: { type: 'string', description: "The user's name." },
										email: { type: 'string', description: "The user's email." },
										url: {
											type: 'string',
											description: "The user's profile URL.",
										},
									},
									required: [],
								},
							},
							users: {
								type: 'array',
								description: "The team's members.",
								items: {
									type: 'object',
									description: 'A team member.',
									properties: {
										id: {
											type: 'string',
											description: "The user's unique identifier.",
										},
										name: { type: 'string', description: "The user's name." },
										email: { type: 'string', description: "The user's email." },
										url: {
											type: 'string',
											description: "The user's profile URL.",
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
	},
	{
		appName: 'monday',
		appVersion: 2,
		endpointName: 'listUpdates',
		label: 'List updates',
		description:
			'Returns a page of updates across the account, newest first, optionally filtered by IDs or a date range.',
		context:
			'---\nname: listUpdates\ndescription: Returns a page of updates across the account, newest first, optionally filtered by IDs or a date range.\n---\n\nWraps the root `updates` query ([docs](https://developer.monday.com/api-reference/reference/updates)). Returns `{ "updates": [...] }` in reverse chronological order, including replies, likes, viewers and attached files.\n\n- Pagination is offset based (`limit` max 100 + `page`); an empty array means the last page was passed.\n- `from_date` / `to_date` must be given together; they are sent as `YYYY-MM-DDTHH:mm` in UTC (the API compares them in UTC).\n- Requires the `updates:read` permission. Board-level updates are included; use `listItemUpdates` for a single item\'s thread.\n',
		accounts: { monday: { scope: [] } },
		annotations: {
			readOnlyHint: true,
			destructiveHint: false,
			idempotentHint: true,
			openWorldHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				ids: {
					type: 'array',
					description: 'The specific update IDs to return.',
					items: { type: 'string', description: "An update's unique identifier." },
				},
				from_date: {
					type: 'string',
					description:
						'Returns updates created on or after this date and time (compared in UTC). Must be used together with `to_date`.',
				},
				to_date: {
					type: 'string',
					description:
						'Returns updates created on or before this date and time (compared in UTC). Must be used together with `from_date`.',
				},
				limit: {
					type: 'number',
					description: 'The number of updates per page. Defaults to 25, maximum 100.',
					minimum: 1,
					maximum: 100,
				},
				page: {
					type: 'number',
					description: 'The page number to return. Starts at 1.',
					minimum: 1,
				},
			},
			required: [],
		},
		outputSchema: {
			type: 'object',
			properties: {
				updates: {
					type: 'array',
					description: 'The updates, newest first.',
					items: {
						type: 'object',
						description: 'An update.',
						properties: {
							id: { type: 'string', description: "The update's unique identifier." },
							body: {
								type: 'string',
								description: "The update's HTML-formatted body.",
							},
							text_body: {
								type: 'string',
								description: "The update's plain-text body.",
							},
							created_at: {
								type: 'string',
								description: "The update's creation date.",
							},
							updated_at: {
								type: 'string',
								description: 'The date the update was last edited.',
							},
							edited_at: {
								type: 'string',
								description: "The date the update's body was last edited.",
							},
							creator_id: {
								type: 'string',
								description: "The unique identifier of the update's creator.",
							},
							item_id: {
								type: 'string',
								description: "The unique identifier of the update's item.",
							},
							original_creation_date: {
								type: 'string',
								description:
									"The update's original creation date, if it was imported with one.",
							},
							creator: {
								type: 'object',
								description: "The update's creator.",
								properties: {
									id: {
										type: 'string',
										description: "The user's unique identifier.",
									},
									name: { type: 'string', description: "The user's name." },
									email: { type: 'string', description: "The user's email." },
									url: { type: 'string', description: "The user's profile URL." },
								},
								required: [],
							},
							item: {
								type: 'object',
								description: "The update's item.",
								properties: {
									id: {
										type: 'string',
										description: "The item's unique identifier.",
									},
									name: { type: 'string', description: "The item's name." },
								},
								required: [],
							},
							assets: {
								type: 'array',
								description: "The update's files.",
								items: {
									type: 'object',
									description: 'A file attached to the update.',
									properties: {
										id: {
											type: 'string',
											description: "The asset's unique identifier.",
										},
										name: {
											type: 'string',
											description: "The asset's file name.",
										},
										url: {
											type: 'string',
											description:
												"The asset's URL (requires authentication to download).",
										},
										public_url: {
											type: 'string',
											description:
												"The asset's temporary public URL, valid for one hour.",
										},
										url_thumbnail: {
											type: 'string',
											description: "The URL of the asset's thumbnail.",
										},
										file_extension: {
											type: 'string',
											description: "The asset's file extension.",
										},
										file_size: {
											type: 'number',
											description: "The asset's size in bytes.",
										},
										original_geometry: {
											type: 'string',
											description:
												"The asset's original geometry (for images).",
										},
										created_at: {
											type: 'string',
											description: "The asset's creation date.",
										},
										uploaded_by: {
											type: 'object',
											description: 'The user who uploaded the asset.',
											properties: {
												id: {
													type: 'string',
													description: "The user's unique identifier.",
												},
												name: {
													type: 'string',
													description: "The user's name.",
												},
												email: {
													type: 'string',
													description: "The user's email.",
												},
												url: {
													type: 'string',
													description: "The user's profile URL.",
												},
											},
											required: [],
										},
									},
									required: [],
								},
							},
							likes: {
								type: 'array',
								description: "The update's likes.",
								items: {
									type: 'object',
									description: 'A reaction to the update.',
									properties: {
										id: {
											type: 'string',
											description: "The like's unique identifier.",
										},
										reaction_type: {
											type: 'string',
											description:
												'The reaction type, e.g. `Like`, `Love`, `Clap`.',
										},
										creator_id: {
											type: 'string',
											description:
												'The unique identifier of the user who reacted.',
										},
										created_at: {
											type: 'string',
											description: "The like's creation date.",
										},
										updated_at: {
											type: 'string',
											description: "The like's last update date.",
										},
									},
									required: [],
								},
							},
							pinned_to_top: {
								type: 'array',
								description:
									"The update's pinned-to-top data. Non-empty when the update is pinned.",
								items: {
									type: 'object',
									description: 'A pin record.',
									properties: {
										item_id: {
											type: 'string',
											description:
												'The unique identifier of the item the update is pinned on.',
										},
									},
									required: [],
								},
							},
							viewers: {
								type: 'array',
								description: 'The users who viewed the update.',
								items: {
									type: 'object',
									description: 'A viewer record.',
									properties: {
										medium: {
											type: 'string',
											description:
												'Where the update was viewed, e.g. `web`, `mobile`, `email`.',
										},
										user_id: {
											type: 'string',
											description: "The viewer's unique identifier.",
										},
										user: {
											type: 'object',
											description: 'The viewer.',
											properties: {
												id: {
													type: 'string',
													description: "The user's unique identifier.",
												},
												name: {
													type: 'string',
													description: "The user's name.",
												},
												email: {
													type: 'string',
													description: "The user's email.",
												},
												url: {
													type: 'string',
													description: "The user's profile URL.",
												},
											},
											required: [],
										},
									},
									required: [],
								},
							},
							replies: {
								type: 'array',
								description: "The update's replies.",
								items: {
									type: 'object',
									description: 'A reply to the update.',
									properties: {
										id: {
											type: 'string',
											description: "The reply's unique identifier.",
										},
										body: {
											type: 'string',
											description: "The reply's HTML-formatted body.",
										},
										text_body: {
											type: 'string',
											description: "The reply's plain-text body.",
										},
										kind: { type: 'string', description: "The reply's kind." },
										created_at: {
											type: 'string',
											description: "The reply's creation date.",
										},
										updated_at: {
											type: 'string',
											description: 'The date the reply was last edited.',
										},
										edited_at: {
											type: 'string',
											description:
												"The date the reply's body was last edited.",
										},
										creator_id: {
											type: 'string',
											description:
												"The unique identifier of the reply's creator.",
										},
										creator: {
											type: 'object',
											description: "The reply's creator.",
											properties: {
												id: {
													type: 'string',
													description: "The user's unique identifier.",
												},
												name: {
													type: 'string',
													description: "The user's name.",
												},
												email: {
													type: 'string',
													description: "The user's email.",
												},
												url: {
													type: 'string',
													description: "The user's profile URL.",
												},
											},
											required: [],
										},
										likes: {
											type: 'array',
											description: "The reply's likes.",
											items: {
												type: 'object',
												description: 'A reaction to the reply.',
												properties: {
													id: {
														type: 'string',
														description:
															"The like's unique identifier.",
													},
													reaction_type: {
														type: 'string',
														description:
															'The reaction type, e.g. `Like`, `Love`, `Clap`.',
													},
													creator_id: {
														type: 'string',
														description:
															'The unique identifier of the user who reacted.',
													},
													created_at: {
														type: 'string',
														description: "The like's creation date.",
													},
													updated_at: {
														type: 'string',
														description: "The like's last update date.",
													},
												},
												required: [],
											},
										},
										pinned_to_top: {
											type: 'array',
											description: "The reply's pinned-to-top data.",
											items: {
												type: 'object',
												description: 'A pin record.',
												properties: {
													item_id: {
														type: 'string',
														description:
															'The unique identifier of the item the update is pinned on.',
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
				},
			},
			required: [],
		},
	},
	{
		appName: 'monday',
		appVersion: 2,
		endpointName: 'listUsers',
		label: 'List users',
		description: 'Returns a page of users in the account matching the given filters.',
		context:
			'---\nname: listUsers\ndescription: Returns a page of users in the account matching the given filters.\n---\n\nWraps the root `users` query ([docs](https://developer.monday.com/api-reference/reference/users)). Returns `{ "users": [...] }`.\n\n- Pagination is offset based (`limit` + `page`). Without `limit` the API returns all users on this API version, which can be slow on large accounts — prefer paging.\n- `emails` is the cheapest way to resolve a known address to a user ID; `name` is a fuzzy match.\n- Requires the `users:read` permission of the connected user. Pending (invited) users are returned unless `kind: non_pending`.\n',
		accounts: { monday: { scope: [] } },
		annotations: {
			readOnlyHint: true,
			destructiveHint: false,
			idempotentHint: true,
			openWorldHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				ids: {
					type: 'array',
					description: 'The specific user IDs to return.',
					items: { type: 'string', description: "A user's unique identifier." },
				},
				emails: {
					type: 'array',
					description: 'The specific user emails to return.',
					items: { type: 'string', description: "A user's email address." },
				},
				name: { type: 'string', description: 'A fuzzy search of users by name.' },
				kind: {
					type: 'string',
					description: 'The kind of users to return.',
					default: '',
					enum: ['', 'all', 'guests', 'non_guests', 'non_pending'],
				},
				non_active: {
					type: 'boolean',
					description:
						"Returns the account's non-active (deactivated) users instead of active ones.",
				},
				newest_first: {
					type: 'boolean',
					description: 'Lists the most recently created users at the top.',
				},
				limit: {
					type: 'number',
					description:
						'The number of users to return per page. Without a limit the API returns all users.',
					minimum: 1,
				},
				page: {
					type: 'number',
					description: 'The page number to return. Starts at 1.',
					minimum: 1,
				},
			},
			required: [],
		},
		outputSchema: {
			type: 'object',
			properties: {
				users: {
					type: 'array',
					description: 'The users matching the filters.',
					items: {
						type: 'object',
						description: 'A monday.com user.',
						properties: {
							id: { type: 'string', description: "The user's unique identifier." },
							name: { type: 'string', description: "The user's name." },
							email: { type: 'string', description: "The user's email." },
							url: { type: 'string', description: "The user's profile URL." },
							phone: { type: 'string', description: "The user's phone number." },
							mobile_phone: {
								type: 'string',
								description: "The user's mobile phone number.",
							},
							location: { type: 'string', description: "The user's location." },
							country_code: {
								type: 'string',
								description: "The user's country code.",
							},
							birthday: {
								type: 'string',
								description: "The user's date of birth (YYYY-MM-DD).",
							},
							created_at: {
								type: 'string',
								description: "The user's creation date.",
							},
							join_date: {
								type: 'string',
								description: 'The date the user joined the account.',
							},
							last_activity: {
								type: 'string',
								description: 'The last date and time the user was active.',
							},
							enabled: {
								type: 'boolean',
								description: 'Whether the user is enabled.',
							},
							is_admin: {
								type: 'boolean',
								description: 'Whether the user is an admin.',
							},
							is_guest: {
								type: 'boolean',
								description: 'Whether the user is a guest.',
							},
							is_pending: {
								type: 'boolean',
								description: "Whether the user hasn't confirmed their email yet.",
							},
							is_view_only: {
								type: 'boolean',
								description: 'Whether the user is a viewer.',
							},
							is_verified: {
								type: 'boolean',
								description: 'Whether the user verified their email.',
							},
							current_language: {
								type: 'string',
								description: "The user's language.",
							},
							time_zone_identifier: {
								type: 'string',
								description: "The user's IANA timezone identifier.",
							},
							utc_hours_diff: {
								type: 'number',
								description: "The user's UTC offset in hours.",
							},
							photo_original: {
								type: 'string',
								description: "The URL of the user's photo in its original size.",
							},
							photo_small: {
								type: 'string',
								description:
									"The URL of the user's photo in small size (150x150 px).",
							},
							photo_thumb: {
								type: 'string',
								description:
									"The URL of the user's photo in thumbnail size (100x100 px).",
							},
							photo_thumb_small: {
								type: 'string',
								description:
									"The URL of the user's photo in small thumbnail size (50x50 px).",
							},
							photo_tiny: {
								type: 'string',
								description: "The URL of the user's photo in tiny size (30x30 px).",
							},
							sign_up_product_kind: {
								type: 'string',
								description: 'The product the user first signed up to.',
							},
							account: {
								type: 'object',
								description: "The user's account.",
								properties: {
									id: {
										type: 'string',
										description: "The account's unique identifier.",
									},
									name: { type: 'string', description: "The account's name." },
									slug: {
										type: 'string',
										description: "The account's slug (subdomain).",
									},
									tier: { type: 'string', description: "The account's tier." },
									country_code: {
										type: 'string',
										description: "The account's country code.",
									},
								},
								required: [],
							},
							out_of_office: {
								type: 'object',
								description: "The user's out-of-office status.",
								properties: {
									active: {
										type: 'boolean',
										description: 'Whether out-of-office is active.',
									},
									disable_notifications: {
										type: 'boolean',
										description:
											'Whether notifications are disabled while out of office.',
									},
									start_date: { type: 'string', description: 'The start date.' },
									end_date: { type: 'string', description: 'The end date.' },
									type: {
										type: 'string',
										description: 'The out-of-office type.',
									},
								},
								required: [],
							},
							teams: {
								type: 'array',
								description: "The user's teams.",
								items: {
									type: 'object',
									description: 'A team the user belongs to.',
									properties: {
										id: {
											type: 'string',
											description: "The team's unique identifier.",
										},
										name: { type: 'string', description: "The team's name." },
										picture_url: {
											type: 'string',
											description: "The team's picture URL.",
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
	},
	{
		appName: 'monday',
		appVersion: 2,
		endpointName: 'listWorkspaces',
		label: 'List workspaces',
		description:
			"Returns a page of the account's workspaces with their owners and subscribers.",
		context:
			'---\nname: listWorkspaces\ndescription: Returns a page of the account\'s workspaces with their owners and subscribers.\n---\n\nWraps the root `workspaces` query ([docs](https://developer.monday.com/api-reference/reference/workspaces)). Returns `{ "workspaces": [...] }`.\n\n- The account\'s Main workspace is not returned on most accounts (it has ID `null`/`-1`); boards in it have `workspace_id: null`.\n- Subscriber/owner lists are capped at 25 entries each by the API.\n- Pagination is offset based (`limit` + `page`). Requires the `workspaces:read` permission (plus `users:read`/`teams:read` for the subscriber lists).\n',
		accounts: { monday: { scope: [] } },
		annotations: {
			readOnlyHint: true,
			destructiveHint: false,
			idempotentHint: true,
			openWorldHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				ids: {
					type: 'array',
					description: 'The specific workspace IDs to return.',
					items: { type: 'string', description: "A workspace's unique identifier." },
				},
				kind: {
					type: 'string',
					description: 'The kind of workspaces to return.',
					default: '',
					enum: ['', 'open', 'closed', 'template'],
				},
				state: {
					type: 'string',
					description: 'The state of the workspaces to return. Defaults to `active`.',
					default: '',
					enum: ['', 'active', 'all', 'archived', 'deleted'],
				},
				order_by: {
					type: 'string',
					description: 'The order of the returned workspaces.',
					default: '',
					enum: ['', 'created_at'],
				},
				limit: {
					type: 'number',
					description: 'The number of workspaces per page. Defaults to 25.',
					minimum: 1,
				},
				page: {
					type: 'number',
					description: 'The page number to return. Starts at 1.',
					minimum: 1,
				},
			},
			required: [],
		},
		outputSchema: {
			type: 'object',
			properties: {
				workspaces: {
					type: 'array',
					description: 'The workspaces.',
					items: {
						type: 'object',
						description: 'A workspace.',
						properties: {
							id: {
								type: 'string',
								description: "The workspace's unique identifier.",
							},
							name: { type: 'string', description: "The workspace's name." },
							kind: {
								type: 'string',
								description:
									"The workspace's kind: `open`, `closed` or `template`.",
							},
							description: {
								type: 'string',
								description: "The workspace's description.",
							},
							state: {
								type: 'string',
								description:
									"The workspace's state: `active`, `archived` or `deleted`.",
							},
							created_at: {
								type: 'string',
								description: "The workspace's creation date.",
							},
							is_default_workspace: {
								type: 'boolean',
								description:
									'Whether the workspace is the default workspace of the product or account.',
							},
							account_product: {
								type: 'object',
								description: 'The account product that contains the workspace.',
								properties: {
									id: {
										type: 'string',
										description: "The product's unique identifier.",
									},
									kind: {
										type: 'string',
										description: 'The product kind, e.g. `core`, `crm`, `dev`.',
									},
									default_workspace_id: {
										type: 'string',
										description: "The product's default workspace.",
									},
								},
								required: [],
							},
							settings: {
								type: 'object',
								description: "The workspace's settings.",
								properties: {
									icon: {
										type: 'object',
										description: "The workspace's icon.",
										properties: {
											color: {
												type: 'string',
												description: 'The icon color (hex).',
											},
											image: {
												type: 'string',
												description: 'The icon image URL, if any.',
											},
										},
										required: [],
									},
								},
								required: [],
							},
							owners_subscribers: {
								type: 'array',
								description: "The workspace's owners (first 25).",
								items: {
									type: 'object',
									description: 'A workspace owner.',
									properties: {
										id: {
											type: 'string',
											description: "The user's unique identifier.",
										},
										name: { type: 'string', description: "The user's name." },
										email: { type: 'string', description: "The user's email." },
										url: {
											type: 'string',
											description: "The user's profile URL.",
										},
									},
									required: [],
								},
							},
							users_subscribers: {
								type: 'array',
								description: 'The users subscribed to the workspace (first 25).',
								items: {
									type: 'object',
									description: 'A subscribed user.',
									properties: {
										id: {
											type: 'string',
											description: "The user's unique identifier.",
										},
										name: { type: 'string', description: "The user's name." },
										email: { type: 'string', description: "The user's email." },
										url: {
											type: 'string',
											description: "The user's profile URL.",
										},
									},
									required: [],
								},
							},
							teams_subscribers: {
								type: 'array',
								description: 'The teams subscribed to the workspace (first 25).',
								items: {
									type: 'object',
									description: 'A subscribed team.',
									properties: {
										id: {
											type: 'string',
											description: "The team's unique identifier.",
										},
										name: { type: 'string', description: "The team's name." },
										picture_url: {
											type: 'string',
											description: "The team's picture URL.",
										},
									},
									required: [],
								},
							},
							team_owners_subscribers: {
								type: 'array',
								description: "The workspace's team owners (first 25).",
								items: {
									type: 'object',
									description: 'An owner team.',
									properties: {
										id: {
											type: 'string',
											description: "The team's unique identifier.",
										},
										name: { type: 'string', description: "The team's name." },
										picture_url: {
											type: 'string',
											description: "The team's picture URL.",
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
	},
	{
		appName: 'monday',
		appVersion: 2,
		endpointName: 'moveItemToGroup',
		label: 'Move an item to a group',
		description: 'Moves an item to another group on the same board.',
		context:
			'---\nname: moveItemToGroup\ndescription: Moves an item to another group on the same board.\n---\n\nWraps the `move_item_to_group` mutation ([docs](https://developer.monday.com/api-reference/reference/items)) and returns the moved item.\n\n- Only groups of the same board are valid targets. Moving to another board requires `move_item_to_board` (use `arbitraryCall`).\n- Items are returned with their column values (common fields `id`, `type`, `text`, `value` plus type-specific fields such as `label`, `date`, `persons_and_teams`, `linked_item_ids` plus `linked_items { id name updated_at }` for connect-boards/dependency columns, and `history[]` sessions for time-tracking columns), their group, creator, subscribers, assets and subitem references. Updates are not included — use `listItemUpdates`.\n- Nested `subitems` carry only `id` and `name`; `parent_item` (subitems only, `null` otherwise) carries `id`, `name` and `board.id`. Read the full objects with `getItem`.\n',
		accounts: { monday: { scope: [] } },
		annotations: {
			readOnlyHint: false,
			destructiveHint: false,
			idempotentHint: true,
			openWorldHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				item_id: { type: 'string', description: "The item's unique identifier." },
				group_id: {
					type: 'string',
					description: 'The unique identifier of the target group on the same board.',
				},
			},
			required: ['item_id', 'group_id'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				id: { type: 'string', description: "The item's unique identifier." },
				name: { type: 'string', description: "The item's name." },
				state: {
					type: 'string',
					description: "The item's state: `active`, `archived` or `deleted`.",
				},
				url: { type: 'string', description: "The item's URL." },
				relative_link: { type: 'string', description: "The item's relative path." },
				email: {
					type: 'string',
					description: "The item's email address (send an email to it to add an update).",
				},
				created_at: { type: 'string', description: "The item's creation date." },
				updated_at: { type: 'string', description: 'The date the item was last updated.' },
				creator_id: {
					type: 'string',
					description:
						"The unique identifier of the item's creator. `null` if the item was created by default on the board.",
				},
				creator: {
					type: 'object',
					description: "The item's creator.",
					properties: {
						id: { type: 'string', description: "The user's unique identifier." },
						name: { type: 'string', description: "The user's name." },
						email: { type: 'string', description: "The user's email." },
						url: { type: 'string', description: "The user's profile URL." },
					},
					required: [],
				},
				board: {
					type: 'object',
					description: 'The board that contains the item.',
					properties: {
						id: { type: 'string', description: "The board's unique identifier." },
						name: { type: 'string', description: "The board's name." },
					},
					required: [],
				},
				group: {
					type: 'object',
					description: "The item's group.",
					properties: {
						id: { type: 'string', description: "The group's unique identifier." },
						color: { type: 'string', description: "The group's color." },
						position: {
							type: 'string',
							description: "The group's position on the board.",
						},
						archived: {
							type: 'boolean',
							description: 'Returns `true` if the group is archived.',
						},
						deleted: {
							type: 'boolean',
							description: 'Returns `true` if the group is deleted.',
						},
					},
					required: [],
				},
				parent_item: {
					type: 'object',
					description: "A subitem's parent item. `null` for top-level items.",
					properties: {
						id: { type: 'string', description: "The parent item's unique identifier." },
						name: { type: 'string', description: "The parent item's name." },
						board: {
							type: 'object',
							description: "The parent item's board.",
							properties: {
								id: {
									type: 'string',
									description: "The board's unique identifier.",
								},
							},
							required: [],
						},
					},
					required: [],
				},
				subitems: {
					type: 'array',
					description: "The item's subitems.",
					items: {
						type: 'object',
						description: 'A subitem reference.',
						properties: {
							id: { type: 'string', description: "The subitem's unique identifier." },
							name: { type: 'string', description: "The subitem's name." },
						},
						required: [],
					},
				},
				subscribers: {
					type: 'array',
					description: "The item's subscribers.",
					items: {
						type: 'object',
						description: 'A subscribed user.',
						properties: {
							id: { type: 'string', description: "The user's unique identifier." },
							name: { type: 'string', description: "The user's name." },
							email: { type: 'string', description: "The user's email." },
							url: { type: 'string', description: "The user's profile URL." },
						},
						required: [],
					},
				},
				column_values: {
					type: 'array',
					description:
						"The item's column values. Common fields are always present; type-specific fields are populated only for the matching column type.",
					items: {
						type: 'object',
						description: 'A single column value.',
						properties: {
							id: { type: 'string', description: "The column's unique identifier." },
							type: {
								type: 'string',
								description: "The column's type, e.g. `status`, `date`, `people`.",
							},
							text: {
								type: 'string',
								description:
									"The text representation of the column's value. Not every column type supports it (e.g. mirror and connect-boards columns return `display_value` instead).",
							},
							value: {
								type: 'string',
								description:
									'The column\'s raw value as a JSON-encoded string — parse it to get the structured value (e.g. `{"index":1}` for a status, `"7"` for a number). `null` when the column is empty.',
							},
							column: {
								type: 'object',
								description: 'The column the value belongs to.',
								properties: {
									id: {
										type: 'string',
										description: "The column's unique identifier.",
									},
								},
								required: [],
							},
							index: { type: 'number', description: 'Status: the label index.' },
							is_done: {
								type: 'boolean',
								description: 'Status: whether the label is marked as done.',
							},
							label: {
								type: 'string',
								description: 'Status / button: the label text.',
							},
							update_id: {
								type: 'string',
								description:
									'Status: the ID of the update attached to the status change.',
							},
							label_style: {
								type: 'object',
								description: 'Status: the label colors.',
								properties: {
									color: {
										type: 'string',
										description: 'The label color in hex format.',
									},
									border: {
										type: 'string',
										description: 'The label border color in hex format.',
									},
								},
								required: [],
							},
							date: {
								type: 'string',
								description: 'Date: the date in `YYYY-MM-DD` format.',
							},
							time: {
								type: 'string',
								description: 'Date: the time in `HH:mm:ss` format.',
							},
							icon: {
								type: 'string',
								description: 'Date: the icon set on the date.',
							},
							from: { type: 'string', description: 'Timeline: the start date.' },
							to: { type: 'string', description: 'Timeline: the end date.' },
							visualization_type: {
								type: 'string',
								description: 'Timeline: the visualization type (e.g. `milestone`).',
							},
							persons_and_teams: {
								type: 'array',
								description: 'People: the assigned users and teams.',
								items: {
									type: 'object',
									description: 'An assigned person or team.',
									properties: {
										id: {
											type: 'string',
											description:
												"The person's or team's unique identifier.",
										},
										kind: {
											type: 'string',
											description: '`person` or `team`.',
										},
									},
									required: [],
								},
							},
							display_value: {
								type: 'string',
								description:
									'Connect boards / dependency / mirror / subitems: the displayed value.',
							},
							linked_item_ids: {
								type: 'array',
								description:
									'Connect boards / dependency: the IDs of the linked items.',
								items: {
									type: 'string',
									description: "A linked item's unique identifier.",
								},
							},
							linked_items: {
								type: 'array',
								description: 'Connect boards / dependency: the linked items.',
								items: {
									type: 'object',
									description: 'A linked item.',
									properties: {
										id: {
											type: 'string',
											description: "The linked item's unique identifier.",
										},
										name: {
											type: 'string',
											description: "The linked item's name.",
										},
										updated_at: {
											type: 'string',
											description: 'When the linked item was last updated.',
										},
									},
									required: [],
								},
							},
							subitems_ids: {
								type: 'array',
								description: 'Subitems: the IDs of the subitems.',
								items: {
									type: 'string',
									description: "A subitem's unique identifier.",
								},
							},
							values: {
								type: 'array',
								description: 'Dropdown: the selected options.',
								items: {
									type: 'object',
									description: 'A selected dropdown option.',
									properties: {
										id: {
											type: 'string',
											description: "The option's unique identifier.",
										},
										label: {
											type: 'string',
											description: "The option's label.",
										},
									},
									required: [],
								},
							},
							url: { type: 'string', description: 'Link: the URL.' },
							url_text: { type: 'string', description: 'Link: the displayed text.' },
							number: { type: 'number', description: 'Numbers: the numeric value.' },
							symbol: { type: 'string', description: 'Numbers: the unit symbol.' },
							direction: {
								type: 'string',
								description: 'Numbers: the unit position, `left` or `right`.',
							},
							email: { type: 'string', description: 'Email: the address.' },
							phone: { type: 'string', description: 'Phone: the number.' },
							country_short_name: {
								type: 'string',
								description: 'Phone: the two-letter country code.',
							},
							checked: {
								type: 'boolean',
								description: 'Checkbox: whether it is checked.',
							},
							tag_ids: {
								type: 'array',
								description: 'Tags: the IDs of the assigned tags.',
								items: {
									type: 'number',
									description: "A tag's unique identifier.",
								},
							},
							tags: {
								type: 'array',
								description: 'Tags: the assigned tags.',
								items: {
									type: 'object',
									description: 'An assigned tag.',
									properties: {
										id: {
											type: 'string',
											description: "The tag's unique identifier.",
										},
										name: { type: 'string', description: "The tag's name." },
										color: { type: 'string', description: "The tag's color." },
									},
									required: [],
								},
							},
							files: {
								type: 'array',
								description: 'Files: the files in the column.',
								items: {
									type: 'object',
									description: 'A file, uploaded asset, link or doc.',
									properties: {
										__typename: {
											type: 'string',
											description:
												'`FileAssetValue` (uploaded file), `FileLinkValue` (external link) or `FileDocValue` (monday doc).',
										},
										asset_id: {
											type: 'string',
											description:
												"Uploaded file: the asset's unique identifier (use `listAssets` for URLs).",
										},
										file_id: {
											type: 'string',
											description:
												"Link / doc: the file's unique identifier.",
										},
										object_id: {
											type: 'string',
											description: "Doc: the doc's object identifier.",
										},
										name: { type: 'string', description: 'The file name.' },
										url: {
											type: 'string',
											description: 'Link / doc: the URL.',
										},
										kind: {
											type: 'string',
											description:
												'Link: `box`, `dropbox`, `google_drive`, `link` or `onedrive`.',
										},
										is_image: {
											type: 'boolean',
											description:
												'Uploaded file: whether the file is an image.',
										},
										created_at: {
											type: 'string',
											description: 'Uploaded file: when the file was added.',
										},
										creator_id: {
											type: 'string',
											description:
												'Uploaded file: the ID of the user who added it.',
										},
									},
									required: [],
								},
							},
							address: { type: 'string', description: 'Location: the full address.' },
							lat: { type: 'number', description: 'Location: latitude.' },
							lng: { type: 'number', description: 'Location: longitude.' },
							city: { type: 'string', description: 'Location: city.' },
							city_short: {
								type: 'string',
								description: 'Location: short city name.',
							},
							country: { type: 'string', description: 'Location: the country name.' },
							country_value: {
								type: 'object',
								description: 'Country column: the selected country.',
								properties: {
									code: {
										type: 'string',
										description: "The country's two-letter code.",
									},
									name: { type: 'string', description: "The country's name." },
								},
								required: [],
							},
							country_short: {
								type: 'string',
								description: 'Location: the two-letter country code.',
							},
							street: { type: 'string', description: 'Location: street.' },
							street_short: {
								type: 'string',
								description: 'Location: short street name.',
							},
							street_number: {
								type: 'string',
								description: 'Location: street number.',
							},
							street_number_short: {
								type: 'string',
								description: 'Location: short street number.',
							},
							place_id: {
								type: 'string',
								description: 'Location: the Google place ID.',
							},
							hour: { type: 'number', description: 'Hour: the hour (0–23).' },
							minute: { type: 'number', description: 'Hour: the minute (0–59).' },
							start_date: {
								type: 'string',
								description: 'Week: the first day of the week.',
							},
							end_date: {
								type: 'string',
								description: 'Week: the last day of the week.',
							},
							rating: { type: 'number', description: 'Rating: the rating value.' },
							duration: {
								type: 'number',
								description: 'Time tracking: the total duration in seconds.',
							},
							running: {
								type: 'boolean',
								description: 'Time tracking: whether the timer is running.',
							},
							started_at: {
								type: 'string',
								description: 'Time tracking: when the running session started.',
							},
							history: {
								type: 'array',
								description: 'Time tracking: the individual tracked sessions.',
								items: {
									type: 'object',
									description: 'One time-tracking session.',
									properties: {
										id: {
											type: 'string',
											description: "The session's unique identifier.",
										},
										status: {
											type: 'string',
											description:
												'The session status (e.g. `active`, `ended`).',
										},
										started_user_id: {
											type: 'string',
											description:
												'The ID of the user who started the session.',
										},
										ended_user_id: {
											type: 'string',
											description:
												'The ID of the user who ended the session.',
										},
										started_at: {
											type: 'string',
											description: 'When the session started.',
										},
										ended_at: {
											type: 'string',
											description: 'When the session ended.',
										},
										manually_entered_start_time: {
											type: 'boolean',
											description:
												'Whether the start time was entered manually.',
										},
										manually_entered_end_time: {
											type: 'boolean',
											description:
												'Whether the end time was entered manually.',
										},
										manually_entered_start_date: {
											type: 'boolean',
											description:
												'Whether the start date was entered manually.',
										},
										manually_entered_end_date: {
											type: 'boolean',
											description:
												'Whether the end date was entered manually.',
										},
										created_at: {
											type: 'string',
											description: 'When the session record was created.',
										},
										updated_at: {
											type: 'string',
											description:
												'When the session record was last updated.',
										},
									},
									required: [],
								},
							},
							vote_count: {
								type: 'number',
								description: 'Vote: the number of votes.',
							},
							voter_ids: {
								type: 'array',
								description: 'Vote: the IDs of the users who voted.',
								items: {
									type: 'string',
									description: "A voter's unique identifier.",
								},
							},
							created_at: {
								type: 'string',
								description: 'Creation log: when the item was created.',
							},
							creator_id: {
								type: 'string',
								description:
									'Creation log: the ID of the user who created the item.',
							},
							updated_at: {
								type: 'string',
								description: 'Last updated: when the item was last updated.',
							},
							updater_id: {
								type: 'string',
								description:
									'Last updated: the ID of the user who last updated the item.',
							},
							item_id: {
								type: 'string',
								description: "Item ID column: the item's unique identifier.",
							},
							color: {
								type: 'string',
								description: 'Color picker / button: the color in hex format.',
							},
							timezone: {
								type: 'string',
								description: 'World clock: the IANA timezone identifier.',
							},
							file: {
								type: 'object',
								description: 'monday doc: the linked doc file.',
								properties: {
									file_id: {
										type: 'string',
										description: "The doc file's unique identifier.",
									},
									object_id: {
										type: 'string',
										description: "The doc's object identifier.",
									},
									url: { type: 'string', description: "The doc's URL." },
								},
								required: [],
							},
						},
						required: [],
					},
				},
				assets: {
					type: 'array',
					description: "The item's files.",
					items: {
						type: 'object',
						description: 'A file attached to the item.',
						properties: {
							id: { type: 'string', description: "The asset's unique identifier." },
							name: { type: 'string', description: "The asset's file name." },
							url: {
								type: 'string',
								description:
									"The asset's URL (requires authentication to download).",
							},
							public_url: {
								type: 'string',
								description:
									"The asset's temporary public URL, valid for one hour.",
							},
							url_thumbnail: {
								type: 'string',
								description: "The URL of the asset's thumbnail.",
							},
							file_extension: {
								type: 'string',
								description: "The asset's file extension.",
							},
							file_size: {
								type: 'number',
								description: "The asset's size in bytes.",
							},
							original_geometry: {
								type: 'string',
								description: "The asset's original geometry (for images).",
							},
							created_at: {
								type: 'string',
								description: "The asset's creation date.",
							},
							uploaded_by: {
								type: 'object',
								description: 'The user who uploaded the asset.',
								properties: {
									id: {
										type: 'string',
										description: "The user's unique identifier.",
									},
									name: { type: 'string', description: "The user's name." },
									email: { type: 'string', description: "The user's email." },
									url: { type: 'string', description: "The user's profile URL." },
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
	},
	{
		appName: 'monday',
		appVersion: 2,
		endpointName: 'nextItemsPage',
		label: 'Get the next items page',
		description: 'Returns the next page of items for a cursor returned by an items page query.',
		context:
			'---\nname: nextItemsPage\ndescription: Returns the next page of items for a cursor returned by an items page query.\n---\n\nWraps the root `next_items_page` query ([docs](https://developer.monday.com/api-reference/reference/items-page#cursor-based-pagination-using-next_items_page)). Continues any items-page cursor without re-nesting the query under a board, which costs less complexity.\n\n- Keep calling with the returned `cursor` until it is `null`.\n- Cursors are valid for 60 minutes; after that restart from the first page.\n- Items are returned with their column values (common fields `id`, `type`, `text`, `value` plus type-specific fields such as `label`, `date`, `persons_and_teams`, `linked_item_ids` plus `linked_items { id name updated_at }` for connect-boards/dependency columns, and `history[]` sessions for time-tracking columns), their group, creator, subscribers, assets and subitem references. Updates are not included — use `listItemUpdates`.\n- Nested `subitems` carry only `id` and `name`; `parent_item` (subitems only, `null` otherwise) carries `id`, `name` and `board.id`. Read the full objects with `getItem`.\n',
		accounts: { monday: { scope: [] } },
		annotations: {
			readOnlyHint: true,
			destructiveHint: false,
			idempotentHint: true,
			openWorldHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				cursor: {
					type: 'string',
					description:
						'The cursor returned by `listBoardItems`, `listGroupItems`, `searchItemsByColumnValues` or a previous `nextItemsPage` call.',
				},
				limit: {
					type: 'number',
					description:
						'The number of items to return. The API default is 25, the maximum is 500.',
					minimum: 1,
					maximum: 500,
				},
			},
			required: ['cursor'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				cursor: {
					type: 'string',
					description:
						'An opaque cursor for the next page. `null` when there are no more items. Pass it to `nextItemsPage`.',
				},
				items: {
					type: 'array',
					description: 'The items of this page.',
					items: {
						type: 'object',
						description: 'A monday.com item.',
						properties: {
							id: { type: 'string', description: "The item's unique identifier." },
							name: { type: 'string', description: "The item's name." },
							state: {
								type: 'string',
								description: "The item's state: `active`, `archived` or `deleted`.",
							},
							url: { type: 'string', description: "The item's URL." },
							relative_link: {
								type: 'string',
								description: "The item's relative path.",
							},
							email: {
								type: 'string',
								description:
									"The item's email address (send an email to it to add an update).",
							},
							created_at: {
								type: 'string',
								description: "The item's creation date.",
							},
							updated_at: {
								type: 'string',
								description: 'The date the item was last updated.',
							},
							creator_id: {
								type: 'string',
								description:
									"The unique identifier of the item's creator. `null` if the item was created by default on the board.",
							},
							creator: {
								type: 'object',
								description: "The item's creator.",
								properties: {
									id: {
										type: 'string',
										description: "The user's unique identifier.",
									},
									name: { type: 'string', description: "The user's name." },
									email: { type: 'string', description: "The user's email." },
									url: { type: 'string', description: "The user's profile URL." },
								},
								required: [],
							},
							board: {
								type: 'object',
								description: 'The board that contains the item.',
								properties: {
									id: {
										type: 'string',
										description: "The board's unique identifier.",
									},
									name: { type: 'string', description: "The board's name." },
								},
								required: [],
							},
							group: {
								type: 'object',
								description: "The item's group.",
								properties: {
									id: {
										type: 'string',
										description: "The group's unique identifier.",
									},
									color: { type: 'string', description: "The group's color." },
									position: {
										type: 'string',
										description: "The group's position on the board.",
									},
									archived: {
										type: 'boolean',
										description: 'Returns `true` if the group is archived.',
									},
									deleted: {
										type: 'boolean',
										description: 'Returns `true` if the group is deleted.',
									},
								},
								required: [],
							},
							parent_item: {
								type: 'object',
								description: "A subitem's parent item. `null` for top-level items.",
								properties: {
									id: {
										type: 'string',
										description: "The parent item's unique identifier.",
									},
									name: {
										type: 'string',
										description: "The parent item's name.",
									},
									board: {
										type: 'object',
										description: "The parent item's board.",
										properties: {
											id: {
												type: 'string',
												description: "The board's unique identifier.",
											},
										},
										required: [],
									},
								},
								required: [],
							},
							subitems: {
								type: 'array',
								description: "The item's subitems.",
								items: {
									type: 'object',
									description: 'A subitem reference.',
									properties: {
										id: {
											type: 'string',
											description: "The subitem's unique identifier.",
										},
										name: {
											type: 'string',
											description: "The subitem's name.",
										},
									},
									required: [],
								},
							},
							subscribers: {
								type: 'array',
								description: "The item's subscribers.",
								items: {
									type: 'object',
									description: 'A subscribed user.',
									properties: {
										id: {
											type: 'string',
											description: "The user's unique identifier.",
										},
										name: { type: 'string', description: "The user's name." },
										email: { type: 'string', description: "The user's email." },
										url: {
											type: 'string',
											description: "The user's profile URL.",
										},
									},
									required: [],
								},
							},
							column_values: {
								type: 'array',
								description:
									"The item's column values. Common fields are always present; type-specific fields are populated only for the matching column type.",
								items: {
									type: 'object',
									description: 'A single column value.',
									properties: {
										id: {
											type: 'string',
											description: "The column's unique identifier.",
										},
										type: {
											type: 'string',
											description:
												"The column's type, e.g. `status`, `date`, `people`.",
										},
										text: {
											type: 'string',
											description:
												"The text representation of the column's value. Not every column type supports it (e.g. mirror and connect-boards columns return `display_value` instead).",
										},
										value: {
											type: 'string',
											description:
												'The column\'s raw value as a JSON-encoded string — parse it to get the structured value (e.g. `{"index":1}` for a status, `"7"` for a number). `null` when the column is empty.',
										},
										column: {
											type: 'object',
											description: 'The column the value belongs to.',
											properties: {
												id: {
													type: 'string',
													description: "The column's unique identifier.",
												},
											},
											required: [],
										},
										index: {
											type: 'number',
											description: 'Status: the label index.',
										},
										is_done: {
											type: 'boolean',
											description:
												'Status: whether the label is marked as done.',
										},
										label: {
											type: 'string',
											description: 'Status / button: the label text.',
										},
										update_id: {
											type: 'string',
											description:
												'Status: the ID of the update attached to the status change.',
										},
										label_style: {
											type: 'object',
											description: 'Status: the label colors.',
											properties: {
												color: {
													type: 'string',
													description: 'The label color in hex format.',
												},
												border: {
													type: 'string',
													description:
														'The label border color in hex format.',
												},
											},
											required: [],
										},
										date: {
											type: 'string',
											description: 'Date: the date in `YYYY-MM-DD` format.',
										},
										time: {
											type: 'string',
											description: 'Date: the time in `HH:mm:ss` format.',
										},
										icon: {
											type: 'string',
											description: 'Date: the icon set on the date.',
										},
										from: {
											type: 'string',
											description: 'Timeline: the start date.',
										},
										to: {
											type: 'string',
											description: 'Timeline: the end date.',
										},
										visualization_type: {
											type: 'string',
											description:
												'Timeline: the visualization type (e.g. `milestone`).',
										},
										persons_and_teams: {
											type: 'array',
											description: 'People: the assigned users and teams.',
											items: {
												type: 'object',
												description: 'An assigned person or team.',
												properties: {
													id: {
														type: 'string',
														description:
															"The person's or team's unique identifier.",
													},
													kind: {
														type: 'string',
														description: '`person` or `team`.',
													},
												},
												required: [],
											},
										},
										display_value: {
											type: 'string',
											description:
												'Connect boards / dependency / mirror / subitems: the displayed value.',
										},
										linked_item_ids: {
											type: 'array',
											description:
												'Connect boards / dependency: the IDs of the linked items.',
											items: {
												type: 'string',
												description: "A linked item's unique identifier.",
											},
										},
										linked_items: {
											type: 'array',
											description:
												'Connect boards / dependency: the linked items.',
											items: {
												type: 'object',
												description: 'A linked item.',
												properties: {
													id: {
														type: 'string',
														description:
															"The linked item's unique identifier.",
													},
													name: {
														type: 'string',
														description: "The linked item's name.",
													},
													updated_at: {
														type: 'string',
														description:
															'When the linked item was last updated.',
													},
												},
												required: [],
											},
										},
										subitems_ids: {
											type: 'array',
											description: 'Subitems: the IDs of the subitems.',
											items: {
												type: 'string',
												description: "A subitem's unique identifier.",
											},
										},
										values: {
											type: 'array',
											description: 'Dropdown: the selected options.',
											items: {
												type: 'object',
												description: 'A selected dropdown option.',
												properties: {
													id: {
														type: 'string',
														description:
															"The option's unique identifier.",
													},
													label: {
														type: 'string',
														description: "The option's label.",
													},
												},
												required: [],
											},
										},
										url: { type: 'string', description: 'Link: the URL.' },
										url_text: {
											type: 'string',
											description: 'Link: the displayed text.',
										},
										number: {
											type: 'number',
											description: 'Numbers: the numeric value.',
										},
										symbol: {
											type: 'string',
											description: 'Numbers: the unit symbol.',
										},
										direction: {
											type: 'string',
											description:
												'Numbers: the unit position, `left` or `right`.',
										},
										email: {
											type: 'string',
											description: 'Email: the address.',
										},
										phone: {
											type: 'string',
											description: 'Phone: the number.',
										},
										country_short_name: {
											type: 'string',
											description: 'Phone: the two-letter country code.',
										},
										checked: {
											type: 'boolean',
											description: 'Checkbox: whether it is checked.',
										},
										tag_ids: {
											type: 'array',
											description: 'Tags: the IDs of the assigned tags.',
											items: {
												type: 'number',
												description: "A tag's unique identifier.",
											},
										},
										tags: {
											type: 'array',
											description: 'Tags: the assigned tags.',
											items: {
												type: 'object',
												description: 'An assigned tag.',
												properties: {
													id: {
														type: 'string',
														description: "The tag's unique identifier.",
													},
													name: {
														type: 'string',
														description: "The tag's name.",
													},
													color: {
														type: 'string',
														description: "The tag's color.",
													},
												},
												required: [],
											},
										},
										files: {
											type: 'array',
											description: 'Files: the files in the column.',
											items: {
												type: 'object',
												description: 'A file, uploaded asset, link or doc.',
												properties: {
													__typename: {
														type: 'string',
														description:
															'`FileAssetValue` (uploaded file), `FileLinkValue` (external link) or `FileDocValue` (monday doc).',
													},
													asset_id: {
														type: 'string',
														description:
															"Uploaded file: the asset's unique identifier (use `listAssets` for URLs).",
													},
													file_id: {
														type: 'string',
														description:
															"Link / doc: the file's unique identifier.",
													},
													object_id: {
														type: 'string',
														description:
															"Doc: the doc's object identifier.",
													},
													name: {
														type: 'string',
														description: 'The file name.',
													},
													url: {
														type: 'string',
														description: 'Link / doc: the URL.',
													},
													kind: {
														type: 'string',
														description:
															'Link: `box`, `dropbox`, `google_drive`, `link` or `onedrive`.',
													},
													is_image: {
														type: 'boolean',
														description:
															'Uploaded file: whether the file is an image.',
													},
													created_at: {
														type: 'string',
														description:
															'Uploaded file: when the file was added.',
													},
													creator_id: {
														type: 'string',
														description:
															'Uploaded file: the ID of the user who added it.',
													},
												},
												required: [],
											},
										},
										address: {
											type: 'string',
											description: 'Location: the full address.',
										},
										lat: { type: 'number', description: 'Location: latitude.' },
										lng: {
											type: 'number',
											description: 'Location: longitude.',
										},
										city: { type: 'string', description: 'Location: city.' },
										city_short: {
											type: 'string',
											description: 'Location: short city name.',
										},
										country: {
											type: 'string',
											description: 'Location: the country name.',
										},
										country_value: {
											type: 'object',
											description: 'Country column: the selected country.',
											properties: {
												code: {
													type: 'string',
													description: "The country's two-letter code.",
												},
												name: {
													type: 'string',
													description: "The country's name.",
												},
											},
											required: [],
										},
										country_short: {
											type: 'string',
											description: 'Location: the two-letter country code.',
										},
										street: {
											type: 'string',
											description: 'Location: street.',
										},
										street_short: {
											type: 'string',
											description: 'Location: short street name.',
										},
										street_number: {
											type: 'string',
											description: 'Location: street number.',
										},
										street_number_short: {
											type: 'string',
											description: 'Location: short street number.',
										},
										place_id: {
											type: 'string',
											description: 'Location: the Google place ID.',
										},
										hour: {
											type: 'number',
											description: 'Hour: the hour (0–23).',
										},
										minute: {
											type: 'number',
											description: 'Hour: the minute (0–59).',
										},
										start_date: {
											type: 'string',
											description: 'Week: the first day of the week.',
										},
										end_date: {
											type: 'string',
											description: 'Week: the last day of the week.',
										},
										rating: {
											type: 'number',
											description: 'Rating: the rating value.',
										},
										duration: {
											type: 'number',
											description:
												'Time tracking: the total duration in seconds.',
										},
										running: {
											type: 'boolean',
											description:
												'Time tracking: whether the timer is running.',
										},
										started_at: {
											type: 'string',
											description:
												'Time tracking: when the running session started.',
										},
										history: {
											type: 'array',
											description:
												'Time tracking: the individual tracked sessions.',
											items: {
												type: 'object',
												description: 'One time-tracking session.',
												properties: {
													id: {
														type: 'string',
														description:
															"The session's unique identifier.",
													},
													status: {
														type: 'string',
														description:
															'The session status (e.g. `active`, `ended`).',
													},
													started_user_id: {
														type: 'string',
														description:
															'The ID of the user who started the session.',
													},
													ended_user_id: {
														type: 'string',
														description:
															'The ID of the user who ended the session.',
													},
													started_at: {
														type: 'string',
														description: 'When the session started.',
													},
													ended_at: {
														type: 'string',
														description: 'When the session ended.',
													},
													manually_entered_start_time: {
														type: 'boolean',
														description:
															'Whether the start time was entered manually.',
													},
													manually_entered_end_time: {
														type: 'boolean',
														description:
															'Whether the end time was entered manually.',
													},
													manually_entered_start_date: {
														type: 'boolean',
														description:
															'Whether the start date was entered manually.',
													},
													manually_entered_end_date: {
														type: 'boolean',
														description:
															'Whether the end date was entered manually.',
													},
													created_at: {
														type: 'string',
														description:
															'When the session record was created.',
													},
													updated_at: {
														type: 'string',
														description:
															'When the session record was last updated.',
													},
												},
												required: [],
											},
										},
										vote_count: {
											type: 'number',
											description: 'Vote: the number of votes.',
										},
										voter_ids: {
											type: 'array',
											description: 'Vote: the IDs of the users who voted.',
											items: {
												type: 'string',
												description: "A voter's unique identifier.",
											},
										},
										created_at: {
											type: 'string',
											description: 'Creation log: when the item was created.',
										},
										creator_id: {
											type: 'string',
											description:
												'Creation log: the ID of the user who created the item.',
										},
										updated_at: {
											type: 'string',
											description:
												'Last updated: when the item was last updated.',
										},
										updater_id: {
											type: 'string',
											description:
												'Last updated: the ID of the user who last updated the item.',
										},
										item_id: {
											type: 'string',
											description:
												"Item ID column: the item's unique identifier.",
										},
										color: {
											type: 'string',
											description:
												'Color picker / button: the color in hex format.',
										},
										timezone: {
											type: 'string',
											description:
												'World clock: the IANA timezone identifier.',
										},
										file: {
											type: 'object',
											description: 'monday doc: the linked doc file.',
											properties: {
												file_id: {
													type: 'string',
													description:
														"The doc file's unique identifier.",
												},
												object_id: {
													type: 'string',
													description: "The doc's object identifier.",
												},
												url: {
													type: 'string',
													description: "The doc's URL.",
												},
											},
											required: [],
										},
									},
									required: [],
								},
							},
							assets: {
								type: 'array',
								description: "The item's files.",
								items: {
									type: 'object',
									description: 'A file attached to the item.',
									properties: {
										id: {
											type: 'string',
											description: "The asset's unique identifier.",
										},
										name: {
											type: 'string',
											description: "The asset's file name.",
										},
										url: {
											type: 'string',
											description:
												"The asset's URL (requires authentication to download).",
										},
										public_url: {
											type: 'string',
											description:
												"The asset's temporary public URL, valid for one hour.",
										},
										url_thumbnail: {
											type: 'string',
											description: "The URL of the asset's thumbnail.",
										},
										file_extension: {
											type: 'string',
											description: "The asset's file extension.",
										},
										file_size: {
											type: 'number',
											description: "The asset's size in bytes.",
										},
										original_geometry: {
											type: 'string',
											description:
												"The asset's original geometry (for images).",
										},
										created_at: {
											type: 'string',
											description: "The asset's creation date.",
										},
										uploaded_by: {
											type: 'object',
											description: 'The user who uploaded the asset.',
											properties: {
												id: {
													type: 'string',
													description: "The user's unique identifier.",
												},
												name: {
													type: 'string',
													description: "The user's name.",
												},
												email: {
													type: 'string',
													description: "The user's email.",
												},
												url: {
													type: 'string',
													description: "The user's profile URL.",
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
				},
			},
			required: [],
		},
	},
	{
		appName: 'monday',
		appVersion: 2,
		endpointName: 'runMondayAi',
		label: 'Run monday.com AI',
		description:
			'Sends a chat conversation to monday.com AI (OpenAI-compatible chat completions) and returns the generated reply.',
		context:
			'---\nname: runMondayAi\ndescription: Sends a chat conversation to monday.com AI (OpenAI-compatible chat completions) and returns the generated reply.\n---\n\nWraps `POST /platform-ai-gateway/openai/v1/chat/completions` — the monday.com Models API ([docs](https://developer.monday.com/api-reference/docs/getting-started-with-the-models-api)). The request and response follow the OpenAI chat completions format; the reply is in `choices[0].message.content`.\n\n- Uses the connected user\'s monday token. Requirements: a Pro or Enterprise monday account with AI features enabled, and for app tokens the `ai:consume` scope. Consumption counts against the account\'s monday AI credits (`monday_credits_used`).\n- `model` defaults to `monday-standard`. Aliases map to current Anthropic tiers and are the stable choice; see the [supported models](https://developer.monday.com/api-reference/docs/models-api-supported-models).\n- No conversation state is kept server side — resend earlier turns in `messages` for multi-turn chats. For an agent with memory and tool use, see `runPlatformAgent`.\n- Streaming, tools/function calling, embeddings, images and audio exist on the same gateway but are not wrapped here; reach them via a direct HTTP call.\n- Errors come back as `{ "error": { "message", "type", "param", "code" } }` (OpenAI format): 401 for tokens without AI access, 400 for invalid parameters. The endpoint error message is `[status] message (code)` when a code is present.\n- Out of AI credits: **HTTP 403** `{ "error": { "message": "AI credits limit reached", "type": "permission_error", "code": "insufficient_credits" } }` → `RuntimeError` `[403] AI credits limit reached (insufficient_credits). The monday account has no AI credits left; a monday account admin has to add credits before AI calls can succeed.` — the same message `runPlatformAgent` raises for its 200 variant. Retrying without a top-up fails the same way.\n',
		accounts: { monday: { scope: [] } },
		annotations: {
			readOnlyHint: false,
			destructiveHint: false,
			idempotentHint: false,
			openWorldHint: true,
		},
		inputSchema: {
			type: 'object',
			properties: {
				messages: {
					type: 'array',
					description:
						'The conversation so far, in order. Put instructions in a `system` message, the request in a `user` message, and prior replies as `assistant` messages for multi-turn use.',
					items: {
						type: 'object',
						description: 'A single chat message.',
						properties: {
							role: {
								type: 'string',
								description: 'Who the message is from.',
								enum: ['system', 'user', 'assistant'],
							},
							content: { type: 'string', description: 'The message text.' },
						},
						required: ['role', 'content'],
					},
				},
				model: {
					type: 'string',
					description:
						'The model alias or ID. Aliases: `monday-fast`, `monday-standard` (default), `monday-powerful`. Direct vendor IDs such as `gpt-4.1` or `claude-sonnet-4-6` are also accepted; prefer aliases.',
				},
				temperature: {
					type: 'number',
					description:
						'Sampling temperature between 0 and 2. Lower values are more focused and deterministic; higher values are more creative. Defaults to 1.',
					minimum: 0,
					maximum: 2,
				},
				max_tokens: {
					type: 'number',
					description:
						'The maximum number of tokens to generate. Omit to let the model decide.',
					minimum: 1,
				},
				top_p: {
					type: 'number',
					description:
						'Nucleus sampling: only tokens within this cumulative probability mass are considered (0–1). Alter this or `temperature`, not both.',
					minimum: 0,
					maximum: 1,
				},
				stop: {
					type: 'array',
					description: 'Up to 4 sequences at which generation stops.',
					items: { type: 'string', description: 'A stop sequence.' },
				},
				response_format: {
					type: 'string',
					description:
						'Forces the reply to be a valid JSON object. Also ask for JSON in your messages. Omit for plain text.',
					default: '',
					enum: ['', 'json_object'],
				},
			},
			required: ['messages'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				id: { type: 'string', description: 'The unique identifier of the completion.' },
				object: {
					type: 'string',
					description: 'The object type, always `chat.completion`.',
				},
				created: {
					type: 'number',
					description: 'The Unix timestamp (seconds) of when the completion was created.',
				},
				model: { type: 'string', description: 'The model that generated the reply.' },
				choices: {
					type: 'array',
					description: 'The generated replies. Normally one.',
					items: {
						type: 'object',
						description: 'A generated reply.',
						properties: {
							index: { type: 'number', description: 'The index of the choice.' },
							message: {
								type: 'object',
								description: 'The generated message.',
								properties: {
									role: {
										type: 'string',
										description: 'The role of the author, `assistant`.',
									},
									content: {
										type: 'string',
										description:
											'The reply text (a JSON string when `response_format` is `json_object`).',
									},
								},
								required: [],
							},
							finish_reason: {
								type: 'string',
								description:
									'Why generation stopped: `stop` (natural end or stop sequence), `length` (max tokens reached), or `content_filter`.',
							},
						},
						required: [],
					},
				},
				usage: {
					type: 'object',
					description: 'Token usage for the request.',
					properties: {
						prompt_tokens: {
							type: 'number',
							description: 'Tokens in the input messages.',
						},
						completion_tokens: {
							type: 'number',
							description: 'Tokens in the generated reply.',
						},
						total_tokens: { type: 'number', description: 'Total tokens used.' },
					},
					required: [],
				},
				monday_credits_used: {
					type: 'number',
					description:
						'The monday.com AI credits consumed by this request, as reported by the gateway.',
				},
			},
			required: [],
		},
	},
	{
		appName: 'monday',
		appVersion: 2,
		endpointName: 'runPlatformAgent',
		label: 'Run platform agent',
		description:
			"Sends a prompt to monday.com's Platform Agent (Sidekick), which can read and act on the account's data, and returns its reply.",
		context:
			'---\nname: runPlatformAgent\ndescription: Sends a prompt to monday.com\'s Platform Agent (Sidekick), which can read and act on the account\'s data, and returns its reply.\n---\n\nWraps `POST /platform-ai-gateway/platform-agent` — monday.com\'s Platform Agent (Sidekick). Unlike `runMondayAi`, the agent is fully managed: no model choice, and it can read and modify the account\'s boards under the connected user\'s permissions.\n\n- Request body: `{ prompt, contextId?, systemInstructions?: { timezone?, noHumanInTheLoop? } }`; the inputs use the same camelCase names as the gateway (`contextId`, `noHumanInTheLoop`, `timezone`), and optional fields are omitted entirely when empty (the API rejects `null`/`""`).\n- Response: `{ response, contextId? }`. `contextId` is only present when it was sent.\n- Any run may change data: the agent decides on its own which tools to use for a prompt, so even a question-like prompt in interactive mode (`noHumanInTheLoop: false`) can create or update items. Autonomous mode only removes the pause for confirmation. Delete operations are not supported by the agent. The endpoint is therefore annotated `destructiveHint: true`.\n- Requirements: a paid monday plan with AI features — Sidekick is included from Basic upwards and not on Free (monday pricing page) — with AI credits available. Every run consumes the account\'s monday AI credits (monday lists Sidekick at roughly 10–150+ credits per message depending on complexity); complex prompts also take longer than plain GraphQL calls. This is a beta feature without public reference documentation, so no token scope is published for it; the related Models API requires `ai:consume` on app tokens, which is the closest documented reference. The contract above is what the gateway currently accepts.\n- Errors: 401 `{ "errors": ["Not Authenticated"] }` when the token lacks AI access; 400 `{ "message": "Validation error", "fields": {...} }` for a missing prompt.\n- Out of AI credits: the gateway answers **HTTP 200** with the message as the reply text, `{ "response": "AI credits limit reached" }` (no code, no `contextId`). The endpoint recognises this exact body and raises a `RuntimeError` `[200] AI credits limit reached (insufficient_credits). The monday account has no AI credits left; a monday account admin has to add credits before AI calls can succeed.` instead of returning it as an answer — the same message `runMondayAi` raises for its 403. Retrying without a top-up fails the same way.\n',
		accounts: { monday: { scope: [] } },
		annotations: {
			readOnlyHint: false,
			destructiveHint: true,
			idempotentHint: false,
			openWorldHint: true,
		},
		inputSchema: {
			type: 'object',
			properties: {
				prompt: {
					type: 'string',
					description:
						'The instruction or question for the agent. It can reference boards, items and people by name; the agent reads the current time rounded down to 5 minutes.',
				},
				contextId: {
					type: 'string',
					description:
						'Your own stable identifier for a conversation, e.g. an item ID or `support-thread-42`. Reuse it to let the agent recall earlier turns; a new value starts a fresh conversation. Omitted from the request when empty.',
				},
				noHumanInTheLoop: {
					type: 'boolean',
					description:
						'When true the agent completes the whole task in one pass without pausing for confirmation, even for risky actions — use for unattended workflows. When false (default) it may stop and ask a clarifying question instead of acting.',
				},
				timezone: {
					type: 'string',
					description:
						'The timezone used to resolve relative times in the prompt (e.g. "tomorrow 9am").',
				},
			},
			required: ['prompt'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				response: {
					type: 'string',
					description:
						"The agent's reply text. In interactive mode this may be a clarifying question rather than a result.",
				},
				contextId: {
					type: 'string',
					description:
						'The conversation identifier, echoed back when one was sent; `null` otherwise.',
				},
			},
			required: [],
		},
	},
	{
		appName: 'monday',
		appVersion: 2,
		endpointName: 'searchItemsByColumnValues',
		label: 'Search items by column values',
		description: 'Returns a page of items on a board whose columns match the given values.',
		context:
			'---\nname: searchItemsByColumnValues\ndescription: Returns a page of items on a board whose columns match the given values.\n---\n\nWraps the root `items_page_by_column_values` query ([docs](https://developer.monday.com/api-reference/reference/items-page-by-column-values)). Returns `{ "cursor": ..., "items": [...] }`.\n\n- Matching is exact per column type (status label text, full text value, date `YYYY-MM-DD`, people ID or display name, …). Unsupported column types (auto number, color picker, connect boards, creation log, file, formula, item ID, last updated, location, mirror, rating, tags, time tracking, vote) raise an error — use `listBoardItems` with filter rules instead.\n- Continue with the returned `cursor` via `nextItemsPage`.\n- Items are returned with their column values (common fields `id`, `type`, `text`, `value` plus type-specific fields such as `label`, `date`, `persons_and_teams`, `linked_item_ids` plus `linked_items { id name updated_at }` for connect-boards/dependency columns, and `history[]` sessions for time-tracking columns), their group, creator, subscribers, assets and subitem references. Updates are not included — use `listItemUpdates`.\n- Nested `subitems` carry only `id` and `name`; `parent_item` (subitems only, `null` otherwise) carries `id`, `name` and `board.id`. Read the full objects with `getItem`.\n',
		accounts: { monday: { scope: [] } },
		annotations: {
			readOnlyHint: true,
			destructiveHint: false,
			idempotentHint: true,
			openWorldHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				board_id: { type: 'string', description: "The board's unique identifier." },
				columns: {
					type: 'array',
					description:
						'The columns and values to match. Items must match every column (AND) and any of the values within a column (OR). Cannot be combined with `cursor`.',
					items: {
						type: 'object',
						description: 'A column and the values to match.',
						properties: {
							column_id: {
								type: 'string',
								description: "The column's unique identifier.",
							},
							column_values: {
								type: 'array',
								description:
									'The values to match, as strings — e.g. status label text `"Done"`, date `"2024-01-31"`, people user ID or name, country name or code, checkbox `"true"`. Use `""` or `null` to match empty values. See the [supported columns](https://developer.monday.com/api-reference/reference/items-page-by-column-values#supported-and-unsupported-columns).',
								items: { type: 'string', description: 'A value to match.' },
							},
						},
						required: ['column_id', 'column_values'],
					},
				},
				limit: {
					type: 'number',
					description:
						'The number of items to return. The API default is 25, the maximum is 500.',
					minimum: 1,
					maximum: 500,
				},
				cursor: {
					type: 'string',
					description:
						'An opaque cursor from a previous page. Cannot be combined with `columns`.',
				},
			},
			required: ['board_id'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				cursor: {
					type: 'string',
					description:
						'An opaque cursor for the next page. `null` when there are no more items. Pass it to `nextItemsPage`.',
				},
				items: {
					type: 'array',
					description: 'The items of this page.',
					items: {
						type: 'object',
						description: 'A monday.com item.',
						properties: {
							id: { type: 'string', description: "The item's unique identifier." },
							name: { type: 'string', description: "The item's name." },
							state: {
								type: 'string',
								description: "The item's state: `active`, `archived` or `deleted`.",
							},
							url: { type: 'string', description: "The item's URL." },
							relative_link: {
								type: 'string',
								description: "The item's relative path.",
							},
							email: {
								type: 'string',
								description:
									"The item's email address (send an email to it to add an update).",
							},
							created_at: {
								type: 'string',
								description: "The item's creation date.",
							},
							updated_at: {
								type: 'string',
								description: 'The date the item was last updated.',
							},
							creator_id: {
								type: 'string',
								description:
									"The unique identifier of the item's creator. `null` if the item was created by default on the board.",
							},
							creator: {
								type: 'object',
								description: "The item's creator.",
								properties: {
									id: {
										type: 'string',
										description: "The user's unique identifier.",
									},
									name: { type: 'string', description: "The user's name." },
									email: { type: 'string', description: "The user's email." },
									url: { type: 'string', description: "The user's profile URL." },
								},
								required: [],
							},
							board: {
								type: 'object',
								description: 'The board that contains the item.',
								properties: {
									id: {
										type: 'string',
										description: "The board's unique identifier.",
									},
									name: { type: 'string', description: "The board's name." },
								},
								required: [],
							},
							group: {
								type: 'object',
								description: "The item's group.",
								properties: {
									id: {
										type: 'string',
										description: "The group's unique identifier.",
									},
									color: { type: 'string', description: "The group's color." },
									position: {
										type: 'string',
										description: "The group's position on the board.",
									},
									archived: {
										type: 'boolean',
										description: 'Returns `true` if the group is archived.',
									},
									deleted: {
										type: 'boolean',
										description: 'Returns `true` if the group is deleted.',
									},
								},
								required: [],
							},
							parent_item: {
								type: 'object',
								description: "A subitem's parent item. `null` for top-level items.",
								properties: {
									id: {
										type: 'string',
										description: "The parent item's unique identifier.",
									},
									name: {
										type: 'string',
										description: "The parent item's name.",
									},
									board: {
										type: 'object',
										description: "The parent item's board.",
										properties: {
											id: {
												type: 'string',
												description: "The board's unique identifier.",
											},
										},
										required: [],
									},
								},
								required: [],
							},
							subitems: {
								type: 'array',
								description: "The item's subitems.",
								items: {
									type: 'object',
									description: 'A subitem reference.',
									properties: {
										id: {
											type: 'string',
											description: "The subitem's unique identifier.",
										},
										name: {
											type: 'string',
											description: "The subitem's name.",
										},
									},
									required: [],
								},
							},
							subscribers: {
								type: 'array',
								description: "The item's subscribers.",
								items: {
									type: 'object',
									description: 'A subscribed user.',
									properties: {
										id: {
											type: 'string',
											description: "The user's unique identifier.",
										},
										name: { type: 'string', description: "The user's name." },
										email: { type: 'string', description: "The user's email." },
										url: {
											type: 'string',
											description: "The user's profile URL.",
										},
									},
									required: [],
								},
							},
							column_values: {
								type: 'array',
								description:
									"The item's column values. Common fields are always present; type-specific fields are populated only for the matching column type.",
								items: {
									type: 'object',
									description: 'A single column value.',
									properties: {
										id: {
											type: 'string',
											description: "The column's unique identifier.",
										},
										type: {
											type: 'string',
											description:
												"The column's type, e.g. `status`, `date`, `people`.",
										},
										text: {
											type: 'string',
											description:
												"The text representation of the column's value. Not every column type supports it (e.g. mirror and connect-boards columns return `display_value` instead).",
										},
										value: {
											type: 'string',
											description:
												'The column\'s raw value as a JSON-encoded string — parse it to get the structured value (e.g. `{"index":1}` for a status, `"7"` for a number). `null` when the column is empty.',
										},
										column: {
											type: 'object',
											description: 'The column the value belongs to.',
											properties: {
												id: {
													type: 'string',
													description: "The column's unique identifier.",
												},
											},
											required: [],
										},
										index: {
											type: 'number',
											description: 'Status: the label index.',
										},
										is_done: {
											type: 'boolean',
											description:
												'Status: whether the label is marked as done.',
										},
										label: {
											type: 'string',
											description: 'Status / button: the label text.',
										},
										update_id: {
											type: 'string',
											description:
												'Status: the ID of the update attached to the status change.',
										},
										label_style: {
											type: 'object',
											description: 'Status: the label colors.',
											properties: {
												color: {
													type: 'string',
													description: 'The label color in hex format.',
												},
												border: {
													type: 'string',
													description:
														'The label border color in hex format.',
												},
											},
											required: [],
										},
										date: {
											type: 'string',
											description: 'Date: the date in `YYYY-MM-DD` format.',
										},
										time: {
											type: 'string',
											description: 'Date: the time in `HH:mm:ss` format.',
										},
										icon: {
											type: 'string',
											description: 'Date: the icon set on the date.',
										},
										from: {
											type: 'string',
											description: 'Timeline: the start date.',
										},
										to: {
											type: 'string',
											description: 'Timeline: the end date.',
										},
										visualization_type: {
											type: 'string',
											description:
												'Timeline: the visualization type (e.g. `milestone`).',
										},
										persons_and_teams: {
											type: 'array',
											description: 'People: the assigned users and teams.',
											items: {
												type: 'object',
												description: 'An assigned person or team.',
												properties: {
													id: {
														type: 'string',
														description:
															"The person's or team's unique identifier.",
													},
													kind: {
														type: 'string',
														description: '`person` or `team`.',
													},
												},
												required: [],
											},
										},
										display_value: {
											type: 'string',
											description:
												'Connect boards / dependency / mirror / subitems: the displayed value.',
										},
										linked_item_ids: {
											type: 'array',
											description:
												'Connect boards / dependency: the IDs of the linked items.',
											items: {
												type: 'string',
												description: "A linked item's unique identifier.",
											},
										},
										linked_items: {
											type: 'array',
											description:
												'Connect boards / dependency: the linked items.',
											items: {
												type: 'object',
												description: 'A linked item.',
												properties: {
													id: {
														type: 'string',
														description:
															"The linked item's unique identifier.",
													},
													name: {
														type: 'string',
														description: "The linked item's name.",
													},
													updated_at: {
														type: 'string',
														description:
															'When the linked item was last updated.',
													},
												},
												required: [],
											},
										},
										subitems_ids: {
											type: 'array',
											description: 'Subitems: the IDs of the subitems.',
											items: {
												type: 'string',
												description: "A subitem's unique identifier.",
											},
										},
										values: {
											type: 'array',
											description: 'Dropdown: the selected options.',
											items: {
												type: 'object',
												description: 'A selected dropdown option.',
												properties: {
													id: {
														type: 'string',
														description:
															"The option's unique identifier.",
													},
													label: {
														type: 'string',
														description: "The option's label.",
													},
												},
												required: [],
											},
										},
										url: { type: 'string', description: 'Link: the URL.' },
										url_text: {
											type: 'string',
											description: 'Link: the displayed text.',
										},
										number: {
											type: 'number',
											description: 'Numbers: the numeric value.',
										},
										symbol: {
											type: 'string',
											description: 'Numbers: the unit symbol.',
										},
										direction: {
											type: 'string',
											description:
												'Numbers: the unit position, `left` or `right`.',
										},
										email: {
											type: 'string',
											description: 'Email: the address.',
										},
										phone: {
											type: 'string',
											description: 'Phone: the number.',
										},
										country_short_name: {
											type: 'string',
											description: 'Phone: the two-letter country code.',
										},
										checked: {
											type: 'boolean',
											description: 'Checkbox: whether it is checked.',
										},
										tag_ids: {
											type: 'array',
											description: 'Tags: the IDs of the assigned tags.',
											items: {
												type: 'number',
												description: "A tag's unique identifier.",
											},
										},
										tags: {
											type: 'array',
											description: 'Tags: the assigned tags.',
											items: {
												type: 'object',
												description: 'An assigned tag.',
												properties: {
													id: {
														type: 'string',
														description: "The tag's unique identifier.",
													},
													name: {
														type: 'string',
														description: "The tag's name.",
													},
													color: {
														type: 'string',
														description: "The tag's color.",
													},
												},
												required: [],
											},
										},
										files: {
											type: 'array',
											description: 'Files: the files in the column.',
											items: {
												type: 'object',
												description: 'A file, uploaded asset, link or doc.',
												properties: {
													__typename: {
														type: 'string',
														description:
															'`FileAssetValue` (uploaded file), `FileLinkValue` (external link) or `FileDocValue` (monday doc).',
													},
													asset_id: {
														type: 'string',
														description:
															"Uploaded file: the asset's unique identifier (use `listAssets` for URLs).",
													},
													file_id: {
														type: 'string',
														description:
															"Link / doc: the file's unique identifier.",
													},
													object_id: {
														type: 'string',
														description:
															"Doc: the doc's object identifier.",
													},
													name: {
														type: 'string',
														description: 'The file name.',
													},
													url: {
														type: 'string',
														description: 'Link / doc: the URL.',
													},
													kind: {
														type: 'string',
														description:
															'Link: `box`, `dropbox`, `google_drive`, `link` or `onedrive`.',
													},
													is_image: {
														type: 'boolean',
														description:
															'Uploaded file: whether the file is an image.',
													},
													created_at: {
														type: 'string',
														description:
															'Uploaded file: when the file was added.',
													},
													creator_id: {
														type: 'string',
														description:
															'Uploaded file: the ID of the user who added it.',
													},
												},
												required: [],
											},
										},
										address: {
											type: 'string',
											description: 'Location: the full address.',
										},
										lat: { type: 'number', description: 'Location: latitude.' },
										lng: {
											type: 'number',
											description: 'Location: longitude.',
										},
										city: { type: 'string', description: 'Location: city.' },
										city_short: {
											type: 'string',
											description: 'Location: short city name.',
										},
										country: {
											type: 'string',
											description: 'Location: the country name.',
										},
										country_value: {
											type: 'object',
											description: 'Country column: the selected country.',
											properties: {
												code: {
													type: 'string',
													description: "The country's two-letter code.",
												},
												name: {
													type: 'string',
													description: "The country's name.",
												},
											},
											required: [],
										},
										country_short: {
											type: 'string',
											description: 'Location: the two-letter country code.',
										},
										street: {
											type: 'string',
											description: 'Location: street.',
										},
										street_short: {
											type: 'string',
											description: 'Location: short street name.',
										},
										street_number: {
											type: 'string',
											description: 'Location: street number.',
										},
										street_number_short: {
											type: 'string',
											description: 'Location: short street number.',
										},
										place_id: {
											type: 'string',
											description: 'Location: the Google place ID.',
										},
										hour: {
											type: 'number',
											description: 'Hour: the hour (0–23).',
										},
										minute: {
											type: 'number',
											description: 'Hour: the minute (0–59).',
										},
										start_date: {
											type: 'string',
											description: 'Week: the first day of the week.',
										},
										end_date: {
											type: 'string',
											description: 'Week: the last day of the week.',
										},
										rating: {
											type: 'number',
											description: 'Rating: the rating value.',
										},
										duration: {
											type: 'number',
											description:
												'Time tracking: the total duration in seconds.',
										},
										running: {
											type: 'boolean',
											description:
												'Time tracking: whether the timer is running.',
										},
										started_at: {
											type: 'string',
											description:
												'Time tracking: when the running session started.',
										},
										history: {
											type: 'array',
											description:
												'Time tracking: the individual tracked sessions.',
											items: {
												type: 'object',
												description: 'One time-tracking session.',
												properties: {
													id: {
														type: 'string',
														description:
															"The session's unique identifier.",
													},
													status: {
														type: 'string',
														description:
															'The session status (e.g. `active`, `ended`).',
													},
													started_user_id: {
														type: 'string',
														description:
															'The ID of the user who started the session.',
													},
													ended_user_id: {
														type: 'string',
														description:
															'The ID of the user who ended the session.',
													},
													started_at: {
														type: 'string',
														description: 'When the session started.',
													},
													ended_at: {
														type: 'string',
														description: 'When the session ended.',
													},
													manually_entered_start_time: {
														type: 'boolean',
														description:
															'Whether the start time was entered manually.',
													},
													manually_entered_end_time: {
														type: 'boolean',
														description:
															'Whether the end time was entered manually.',
													},
													manually_entered_start_date: {
														type: 'boolean',
														description:
															'Whether the start date was entered manually.',
													},
													manually_entered_end_date: {
														type: 'boolean',
														description:
															'Whether the end date was entered manually.',
													},
													created_at: {
														type: 'string',
														description:
															'When the session record was created.',
													},
													updated_at: {
														type: 'string',
														description:
															'When the session record was last updated.',
													},
												},
												required: [],
											},
										},
										vote_count: {
											type: 'number',
											description: 'Vote: the number of votes.',
										},
										voter_ids: {
											type: 'array',
											description: 'Vote: the IDs of the users who voted.',
											items: {
												type: 'string',
												description: "A voter's unique identifier.",
											},
										},
										created_at: {
											type: 'string',
											description: 'Creation log: when the item was created.',
										},
										creator_id: {
											type: 'string',
											description:
												'Creation log: the ID of the user who created the item.',
										},
										updated_at: {
											type: 'string',
											description:
												'Last updated: when the item was last updated.',
										},
										updater_id: {
											type: 'string',
											description:
												'Last updated: the ID of the user who last updated the item.',
										},
										item_id: {
											type: 'string',
											description:
												"Item ID column: the item's unique identifier.",
										},
										color: {
											type: 'string',
											description:
												'Color picker / button: the color in hex format.',
										},
										timezone: {
											type: 'string',
											description:
												'World clock: the IANA timezone identifier.',
										},
										file: {
											type: 'object',
											description: 'monday doc: the linked doc file.',
											properties: {
												file_id: {
													type: 'string',
													description:
														"The doc file's unique identifier.",
												},
												object_id: {
													type: 'string',
													description: "The doc's object identifier.",
												},
												url: {
													type: 'string',
													description: "The doc's URL.",
												},
											},
											required: [],
										},
									},
									required: [],
								},
							},
							assets: {
								type: 'array',
								description: "The item's files.",
								items: {
									type: 'object',
									description: 'A file attached to the item.',
									properties: {
										id: {
											type: 'string',
											description: "The asset's unique identifier.",
										},
										name: {
											type: 'string',
											description: "The asset's file name.",
										},
										url: {
											type: 'string',
											description:
												"The asset's URL (requires authentication to download).",
										},
										public_url: {
											type: 'string',
											description:
												"The asset's temporary public URL, valid for one hour.",
										},
										url_thumbnail: {
											type: 'string',
											description: "The URL of the asset's thumbnail.",
										},
										file_extension: {
											type: 'string',
											description: "The asset's file extension.",
										},
										file_size: {
											type: 'number',
											description: "The asset's size in bytes.",
										},
										original_geometry: {
											type: 'string',
											description:
												"The asset's original geometry (for images).",
										},
										created_at: {
											type: 'string',
											description: "The asset's creation date.",
										},
										uploaded_by: {
											type: 'object',
											description: 'The user who uploaded the asset.',
											properties: {
												id: {
													type: 'string',
													description: "The user's unique identifier.",
												},
												name: {
													type: 'string',
													description: "The user's name.",
												},
												email: {
													type: 'string',
													description: "The user's email.",
												},
												url: {
													type: 'string',
													description: "The user's profile URL.",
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
				},
			},
			required: [],
		},
	},
];
