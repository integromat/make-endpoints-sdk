// Generated file. Do not edit by hand.
import type { EndpointDefinition } from '../../../shared.ts';

export const definitions: EndpointDefinition[] = [
	{
		appName: 'miro',
		appVersion: 2,
		endpointName: 'arbitraryCall',
		label: 'Arbitrary call',
		description: 'Performs an arbitrary authorized API call.',
		context:
			'---\nname: arbitraryCall\ndescription: Performs an arbitrary authorized API call.\n---\n\nThis Endpoint is not scoped to a single route — it forwards an arbitrary call (method, path, query string,\nheaders and body) to the Miro API, mirroring the "Make an API Call" module.\n\nThe base URL is `https://api.miro.com/`. Provide the remaining path in the URL parameter, including the API version\n(e.g. `v2/boards` or `v1/oauth-token`). Authentication is handled automatically via the app\'s connection.\n\n- The base URL deliberately has no version segment, so both the `v1` and `v2` APIs (and `v2-experimental`) can be reached.\n- When `links.next`, `links.self` or another absolute Miro URL is returned, remove `https://api.miro.com/` and pass only the remaining path and query string in `url`, but write board IDs with a plain `=` instead of `%3D`. Miro returns board-scoped links with the board ID percent-encoded (the trailing `=` comes back as `%3D`), and `url` is encoded again before the request is sent, so `v2/boards/<board id>%3D/items?limit=10` reaches Miro as `%253D` and fails with `400 Ambiguous URI path encoding`. Use `v2/boards/<board id>=/items?limit=10` instead. This applies to every board-scoped path, for example `links.next` of the items list or `links.self` of a board.\n- Send `Content-Type: application/json` in `headers` on `POST`, `PUT` and `PATCH` requests with a JSON body.\n\nRefer to the [Miro API reference](https://developers.miro.com/reference/api-reference) for available endpoints, required parameters, and response schemas.\n',
		accounts: { miro: { scope: [] } },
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
						'Enter the part of the URL that comes after `https://api.miro.com/`. For example, `v2/boards`. Write board IDs with a plain `=` and not `%3D`, because the URL is encoded again before it is sent.',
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
		appName: 'miro',
		appVersion: 2,
		endpointName: 'copyBoard',
		label: 'Copy a board',
		description: 'Creates a copy of an existing board.',
		context:
			'---\nname: copyBoard\ndescription: Creates a copy of an existing board.\n---\n\nCreates a new board as a copy of the board given in `copy_from`. The source board is not changed. Although Miro uses the HTTP method PUT for this call, every call creates another board.\n\n- `name`, `description`, `policy` and `teamId` apply to the new board.\n- This call does not accept a project (space). To move the copy to a project, use the updateBoard endpoint with `projectId` afterwards.\n- This call has Miro rate limiting level 4 (the strictest level).\n\n[Miro REST API reference](https://developers.miro.com/reference/api-reference)\n',
		accounts: { miro: { scope: ['boards:write'] } },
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
				copy_from: {
					type: 'string',
					description:
						'Unique identifier (ID) of the board that you want to copy. Sent as the `copy_from` query parameter.',
				},
				name: {
					type: 'string',
					description: 'Name of the board, from 1 to 60 characters.',
					minimum: 1,
					maximum: 60,
				},
				description: {
					type: 'string',
					description: 'Description of the board, up to 300 characters.',
					maximum: 300,
				},
				policy: {
					type: 'object',
					description:
						'Defines the permissions policies and sharing policies for the board.',
					properties: {
						permissionsPolicy: {
							type: 'object',
							description: 'Defines the permissions policies for the board.',
							properties: {
								collaborationToolsStartAccess: {
									type: 'string',
									description:
										'Defines who can start or stop the timer, voting, video chat, screen sharing, and attention management. Others can only join. Default: `all_editors`. To change this value, contact Miro Customer Support.',
									default: '',
									enum: ['', 'all_editors', 'board_owners_and_coowners'],
								},
								copyAccess: {
									type: 'string',
									description:
										'Defines who can copy the board, copy objects, download images, and save the board as a template or PDF. Default: `anyone`.',
									default: '',
									enum: [
										'',
										'anyone',
										'team_members',
										'team_editors',
										'board_owner',
									],
								},
								sharingAccess: {
									type: 'string',
									description:
										'Defines who can change access and invite users to this board. Default: `team_members_with_editing_rights`. To change this value, contact Miro Customer Support.',
									default: '',
									enum: [
										'',
										'team_members_with_editing_rights',
										'owner_and_coowners',
									],
								},
							},
							required: [],
						},
						sharingPolicy: {
							type: 'object',
							description:
								'Defines the public-level, organization-level, and team-level access for the board. A user gets the highest access level that results from the public-level, team-level, organization-level, and direct sharing access.',
							properties: {
								access: {
									type: 'string',
									description:
										'Defines the public-level access to the board. Default: `private`.',
									default: '',
									enum: ['', 'private', 'view', 'edit', 'comment'],
								},
								inviteToAccountAndBoardLinkAccess: {
									type: 'string',
									description:
										'Defines the user role when inviting a user via the invite to team and board link. Default: `no_access`. For Enterprise users, the value is always `no_access` regardless of what you send.',
									default: '',
									enum: ['', 'viewer', 'commenter', 'editor', 'no_access'],
								},
								organizationAccess: {
									type: 'string',
									description:
										'Defines the organization-level access to the board. Default: `private`. If the board belongs to a team that is not part of an organization, the default value is always used.',
									default: '',
									enum: ['', 'private', 'view', 'comment', 'edit'],
								},
								teamAccess: {
									type: 'string',
									description:
										'Defines the team-level access to the board. Default: `edit` on the Free plan and `private` on other plans.',
									default: '',
									enum: ['', 'private', 'view', 'comment', 'edit'],
								},
							},
							required: [],
						},
					},
					required: [],
				},
				teamId: {
					type: 'string',
					description:
						'Unique identifier (ID) of the team where the new board is placed.',
				},
			},
			required: ['copy_from'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				id: { type: 'string', description: 'Unique identifier (ID) of the board.' },
				name: { type: 'string', description: 'Name of the board.' },
				description: { type: 'string', description: 'Description of the board.' },
				organization: {
					type: 'object',
					description:
						'Contains information about the organization with which the board is associated.',
					properties: {
						id: {
							type: 'string',
							description:
								'Unique identifier (ID) of the organization with which the board is associated.',
						},
						type: {
							type: 'string',
							description:
								'Type of the object that is returned. In this case, `type` returns `organization`.',
						},
					},
					required: [],
				},
				team: {
					type: 'object',
					description: 'Contains information about the team the board belongs to.',
					properties: {
						id: { type: 'string', description: 'Team ID.' },
						name: { type: 'string', description: 'Team name.' },
						picture: {
							type: 'object',
							description: 'Contains information about the team picture.',
							properties: {
								id: { type: 'number', description: 'ID of the picture.' },
								imageURL: { type: 'string', description: 'URL of the picture.' },
								originalUrl: {
									type: 'string',
									description: 'Original team picture URL for icon generation.',
								},
								type: {
									type: 'string',
									description: 'Type of the object returned.',
								},
							},
							required: [],
						},
						type: { type: 'string', description: 'Type of the object returned.' },
					},
					required: [],
				},
				picture: {
					type: 'object',
					description: 'Contains information about the board picture.',
					properties: {
						id: { type: 'number', description: 'ID of the picture.' },
						imageURL: { type: 'string', description: 'URL of the picture.' },
						originalUrl: {
							type: 'string',
							description: 'Original team picture URL for icon generation.',
						},
						type: { type: 'string', description: 'Type of the object returned.' },
					},
					required: [],
				},
				policy: {
					type: 'object',
					description:
						'Defines the permissions policies and sharing policies for the board.',
					properties: {
						permissionsPolicy: {
							type: 'object',
							description: 'Defines the permissions policies for the board.',
							properties: {
								collaborationToolsStartAccess: {
									type: 'string',
									description:
										'Defines who can start or stop timer, voting, video chat, screen sharing, attention management. Others will only be able to join. To change the value for the `collaborationToolsStartAccess` parameter, contact Miro Customer Support. Possible values: `all_editors`, `board_owners_and_coowners`.',
								},
								copyAccess: {
									type: 'string',
									description:
										'Defines who can copy the board, copy objects, download images, and save the board as a template or PDF. Possible values: `anyone`, `team_members`, `team_editors`, `board_owner`.',
								},
								sharingAccess: {
									type: 'string',
									description:
										'Defines who can change access and invite users to this board. To change the value for the `sharingAccess` parameter, contact Miro Customer Support. Possible values: `team_members_with_editing_rights`, `owner_and_coowners`.',
								},
							},
							required: [],
						},
						sharingPolicy: {
							type: 'object',
							description:
								'Defines the public-level, organization-level, and team-level access for the board. The access level that a user gets depends on the highest level of access that results from considering the public-level, team-level, organization-level, and direct sharing access.',
							properties: {
								access: {
									type: 'string',
									description:
										'Defines the public-level access to the board. Possible values: `private`, `view`, `edit`, `comment`.',
								},
								accessPasswordRequired: {
									type: 'boolean',
									description:
										'Defines if a password is required to access the board.',
								},
								inviteToAccountAndBoardLinkAccess: {
									type: 'string',
									description:
										'Defines the user role when inviting a user via the invite to team and board link. For Enterprise users, the `inviteToAccountAndBoardLinkAccess` parameter is always set to `no_access`. Possible values: `viewer`, `commenter`, `editor`, `coowner`, `owner`, `guest`, `no_access`.',
								},
								organizationAccess: {
									type: 'string',
									description:
										'Defines the organization-level access to the board. If the board is created for a team that does not belong to an organization, the `organizationAccess` parameter is always set to the default value. Possible values: `private`, `view`, `comment`, `edit`.',
								},
								teamAccess: {
									type: 'string',
									description:
										'Defines the team-level access to the board. Possible values: `private`, `view`, `comment`, `edit`.',
								},
							},
							required: [],
						},
					},
					required: [],
				},
				viewLink: { type: 'string', description: 'URL to view the board.' },
				owner: {
					type: 'object',
					description: 'Contains information about the user who created the board.',
					properties: {
						id: { type: 'string', description: 'Unique identifier (ID) of the user.' },
						name: { type: 'string', description: 'Name of the user.' },
						type: {
							type: 'string',
							description:
								'Indicates the type of object returned. In this case, `type` returns `user`.',
						},
					},
					required: [],
				},
				currentUserMembership: {
					type: 'object',
					description:
						"Contains the current user's board membership details. The current user could be different from the board owner.",
					properties: {
						id: { type: 'string', description: 'Unique identifier (ID) of the user.' },
						name: { type: 'string', description: 'Name of the user.' },
						role: {
							type: 'string',
							description:
								'Role of the board member. Possible values: `viewer`, `commenter`, `editor`, `coowner`, `owner`.',
						},
						type: {
							type: 'string',
							description:
								'Type of the object that is returned. In this case, `type` returns `board_member`.',
						},
					},
					required: [],
				},
				createdAt: {
					type: 'string',
					description:
						'Date and time when the board was created. Format: UTC, adheres to [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601), includes a [trailing Z offset](https://en.wikipedia.org/wiki/ISO_8601#Coordinated_Universal_Time_(UTC)).',
				},
				createdBy: {
					type: 'object',
					description: 'Contains information about the user who created the board.',
					properties: {
						id: { type: 'string', description: 'Unique identifier (ID) of the user.' },
						name: { type: 'string', description: 'Name of the user.' },
						type: {
							type: 'string',
							description:
								'Indicates the type of object returned. In this case, `type` returns `user`.',
						},
					},
					required: [],
				},
				modifiedAt: {
					type: 'string',
					description:
						'Date and time when the board was last modified. Format: UTC, adheres to [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601), includes a [trailing Z offset](https://en.wikipedia.org/wiki/ISO_8601#Coordinated_Universal_Time_(UTC)).',
				},
				modifiedBy: {
					type: 'object',
					description: 'Contains information about the user who created the board.',
					properties: {
						id: { type: 'string', description: 'Unique identifier (ID) of the user.' },
						name: { type: 'string', description: 'Name of the user.' },
						type: {
							type: 'string',
							description:
								'Indicates the type of object returned. In this case, `type` returns `user`.',
						},
					},
					required: [],
				},
				links: {
					type: 'object',
					description: 'Contains applicable links for the board.',
					properties: {
						related: {
							type: 'string',
							description:
								'Link to obtain information about the board members associated with the board.',
						},
						self: {
							type: 'string',
							description: 'Link to obtain information about the current board.',
						},
					},
					required: [],
				},
				type: {
					type: 'string',
					description:
						'Type of the object that is returned. In this case, type returns `board`.',
				},
			},
			required: [],
		},
	},
	{
		appName: 'miro',
		appVersion: 2,
		endpointName: 'createBoard',
		label: 'Create a board',
		description: 'Creates a board with the specified name and sharing policies.',
		context:
			'---\nname: createBoard\ndescription: Creates a board with the specified name and sharing policies.\n---\n\nCreates a new board. All inputs are optional; without a name the board is called `Untitled`.\n\n- On the Free plan, you can create up to 3 team boards.\n- To change `policy.permissionsPolicy.collaborationToolsStartAccess` or `policy.permissionsPolicy.sharingAccess`, contact Miro Customer Support.\n- The response is the created board, including its `id` and `viewLink`.\n\n[Miro REST API reference](https://developers.miro.com/reference/api-reference)\n',
		accounts: { miro: { scope: ['boards:write'] } },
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
				name: {
					type: 'string',
					description: 'Name of the board, from 1 to 60 characters.',
					minimum: 1,
					maximum: 60,
				},
				description: {
					type: 'string',
					description: 'Description of the board, up to 300 characters.',
					maximum: 300,
				},
				policy: {
					type: 'object',
					description:
						'Defines the permissions policies and sharing policies for the board.',
					properties: {
						permissionsPolicy: {
							type: 'object',
							description: 'Defines the permissions policies for the board.',
							properties: {
								collaborationToolsStartAccess: {
									type: 'string',
									description:
										'Defines who can start or stop the timer, voting, video chat, screen sharing, and attention management. Others can only join. Default: `all_editors`. To change this value, contact Miro Customer Support.',
									default: '',
									enum: ['', 'all_editors', 'board_owners_and_coowners'],
								},
								copyAccess: {
									type: 'string',
									description:
										'Defines who can copy the board, copy objects, download images, and save the board as a template or PDF. Default: `anyone`.',
									default: '',
									enum: [
										'',
										'anyone',
										'team_members',
										'team_editors',
										'board_owner',
									],
								},
								sharingAccess: {
									type: 'string',
									description:
										'Defines who can change access and invite users to this board. Default: `team_members_with_editing_rights`. To change this value, contact Miro Customer Support.',
									default: '',
									enum: [
										'',
										'team_members_with_editing_rights',
										'owner_and_coowners',
									],
								},
							},
							required: [],
						},
						sharingPolicy: {
							type: 'object',
							description:
								'Defines the public-level, organization-level, and team-level access for the board. A user gets the highest access level that results from the public-level, team-level, organization-level, and direct sharing access.',
							properties: {
								access: {
									type: 'string',
									description:
										'Defines the public-level access to the board. Default: `private`.',
									default: '',
									enum: ['', 'private', 'view', 'edit', 'comment'],
								},
								inviteToAccountAndBoardLinkAccess: {
									type: 'string',
									description:
										'Defines the user role when inviting a user via the invite to team and board link. Default: `no_access`. For Enterprise users, the value is always `no_access` regardless of what you send.',
									default: '',
									enum: ['', 'viewer', 'commenter', 'editor', 'no_access'],
								},
								organizationAccess: {
									type: 'string',
									description:
										'Defines the organization-level access to the board. Default: `private`. If the board belongs to a team that is not part of an organization, the default value is always used.',
									default: '',
									enum: ['', 'private', 'view', 'comment', 'edit'],
								},
								teamAccess: {
									type: 'string',
									description:
										'Defines the team-level access to the board. Default: `edit` on the Free plan and `private` on other plans.',
									default: '',
									enum: ['', 'private', 'view', 'comment', 'edit'],
								},
							},
							required: [],
						},
					},
					required: [],
				},
				teamId: {
					type: 'string',
					description:
						'Unique identifier (ID) of the team where the board must be placed.',
				},
				projectId: {
					type: 'string',
					description:
						'Unique identifier (ID) of the project to which the board is added. Projects have been renamed to Spaces in Miro; use the ID of the space. Projects are not available on the Free plan.',
				},
			},
			required: [],
		},
		outputSchema: {
			type: 'object',
			properties: {
				id: { type: 'string', description: 'Unique identifier (ID) of the board.' },
				name: { type: 'string', description: 'Name of the board.' },
				description: { type: 'string', description: 'Description of the board.' },
				organization: {
					type: 'object',
					description:
						'Contains information about the organization with which the board is associated.',
					properties: {
						id: {
							type: 'string',
							description:
								'Unique identifier (ID) of the organization with which the board is associated.',
						},
						type: {
							type: 'string',
							description:
								'Type of the object that is returned. In this case, `type` returns `organization`.',
						},
					},
					required: [],
				},
				team: {
					type: 'object',
					description: 'Contains information about the team the board belongs to.',
					properties: {
						id: { type: 'string', description: 'Team ID.' },
						name: { type: 'string', description: 'Team name.' },
						picture: {
							type: 'object',
							description: 'Contains information about the team picture.',
							properties: {
								id: { type: 'number', description: 'ID of the picture.' },
								imageURL: { type: 'string', description: 'URL of the picture.' },
								originalUrl: {
									type: 'string',
									description: 'Original team picture URL for icon generation.',
								},
								type: {
									type: 'string',
									description: 'Type of the object returned.',
								},
							},
							required: [],
						},
						type: { type: 'string', description: 'Type of the object returned.' },
					},
					required: [],
				},
				project: {
					type: 'object',
					description:
						'Contains information about the project with which the board is associated.',
					properties: {
						id: {
							type: 'string',
							description: 'Unique identifier (ID) of the project.',
						},
					},
					required: [],
				},
				picture: {
					type: 'object',
					description: 'Contains information about the board picture.',
					properties: {
						id: { type: 'number', description: 'ID of the picture.' },
						imageURL: { type: 'string', description: 'URL of the picture.' },
						originalUrl: {
							type: 'string',
							description: 'Original team picture URL for icon generation.',
						},
						type: { type: 'string', description: 'Type of the object returned.' },
					},
					required: [],
				},
				policy: {
					type: 'object',
					description:
						'Defines the permissions policies and sharing policies for the board.',
					properties: {
						permissionsPolicy: {
							type: 'object',
							description: 'Defines the permissions policies for the board.',
							properties: {
								collaborationToolsStartAccess: {
									type: 'string',
									description:
										'Defines who can start or stop timer, voting, video chat, screen sharing, attention management. Others will only be able to join. To change the value for the `collaborationToolsStartAccess` parameter, contact Miro Customer Support. Possible values: `all_editors`, `board_owners_and_coowners`.',
								},
								copyAccess: {
									type: 'string',
									description:
										'Defines who can copy the board, copy objects, download images, and save the board as a template or PDF. Possible values: `anyone`, `team_members`, `team_editors`, `board_owner`.',
								},
								sharingAccess: {
									type: 'string',
									description:
										'Defines who can change access and invite users to this board. To change the value for the `sharingAccess` parameter, contact Miro Customer Support. Possible values: `team_members_with_editing_rights`, `owner_and_coowners`.',
								},
							},
							required: [],
						},
						sharingPolicy: {
							type: 'object',
							description:
								'Defines the public-level, organization-level, and team-level access for the board. The access level that a user gets depends on the highest level of access that results from considering the public-level, team-level, organization-level, and direct sharing access.',
							properties: {
								access: {
									type: 'string',
									description:
										'Defines the public-level access to the board. Possible values: `private`, `view`, `edit`, `comment`.',
								},
								accessPasswordRequired: {
									type: 'boolean',
									description:
										'Defines if a password is required to access the board.',
								},
								inviteToAccountAndBoardLinkAccess: {
									type: 'string',
									description:
										'Defines the user role when inviting a user via the invite to team and board link. For Enterprise users, the `inviteToAccountAndBoardLinkAccess` parameter is always set to `no_access`. Possible values: `viewer`, `commenter`, `editor`, `coowner`, `owner`, `guest`, `no_access`.',
								},
								organizationAccess: {
									type: 'string',
									description:
										'Defines the organization-level access to the board. If the board is created for a team that does not belong to an organization, the `organizationAccess` parameter is always set to the default value. Possible values: `private`, `view`, `comment`, `edit`.',
								},
								teamAccess: {
									type: 'string',
									description:
										'Defines the team-level access to the board. Possible values: `private`, `view`, `comment`, `edit`.',
								},
							},
							required: [],
						},
					},
					required: [],
				},
				viewLink: { type: 'string', description: 'URL to view the board.' },
				owner: {
					type: 'object',
					description: 'Contains information about the user who created the board.',
					properties: {
						id: { type: 'string', description: 'Unique identifier (ID) of the user.' },
						name: { type: 'string', description: 'Name of the user.' },
						type: {
							type: 'string',
							description:
								'Indicates the type of object returned. In this case, `type` returns `user`.',
						},
					},
					required: [],
				},
				currentUserMembership: {
					type: 'object',
					description:
						"Contains the current user's board membership details. The current user could be different from the board owner.",
					properties: {
						id: { type: 'string', description: 'Unique identifier (ID) of the user.' },
						name: { type: 'string', description: 'Name of the user.' },
						role: {
							type: 'string',
							description:
								'Role of the board member. Possible values: `viewer`, `commenter`, `editor`, `coowner`, `owner`.',
						},
						type: {
							type: 'string',
							description:
								'Type of the object that is returned. In this case, `type` returns `board_member`.',
						},
					},
					required: [],
				},
				createdAt: {
					type: 'string',
					description:
						'Date and time when the board was created. Format: UTC, adheres to [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601), includes a [trailing Z offset](https://en.wikipedia.org/wiki/ISO_8601#Coordinated_Universal_Time_(UTC)).',
				},
				createdBy: {
					type: 'object',
					description: 'Contains information about the user who created the board.',
					properties: {
						id: { type: 'string', description: 'Unique identifier (ID) of the user.' },
						name: { type: 'string', description: 'Name of the user.' },
						type: {
							type: 'string',
							description:
								'Indicates the type of object returned. In this case, `type` returns `user`.',
						},
					},
					required: [],
				},
				modifiedAt: {
					type: 'string',
					description:
						'Date and time when the board was last modified. Format: UTC, adheres to [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601), includes a [trailing Z offset](https://en.wikipedia.org/wiki/ISO_8601#Coordinated_Universal_Time_(UTC)).',
				},
				modifiedBy: {
					type: 'object',
					description: 'Contains information about the user who created the board.',
					properties: {
						id: { type: 'string', description: 'Unique identifier (ID) of the user.' },
						name: { type: 'string', description: 'Name of the user.' },
						type: {
							type: 'string',
							description:
								'Indicates the type of object returned. In this case, `type` returns `user`.',
						},
					},
					required: [],
				},
				links: {
					type: 'object',
					description: 'Contains applicable links for the board.',
					properties: {
						related: {
							type: 'string',
							description:
								'Link to obtain information about the board members associated with the board.',
						},
						self: {
							type: 'string',
							description: 'Link to obtain information about the current board.',
						},
					},
					required: [],
				},
				type: {
					type: 'string',
					description:
						'Type of the object that is returned. In this case, type returns `board`.',
				},
			},
			required: [],
		},
	},
	{
		appName: 'miro',
		appVersion: 2,
		endpointName: 'createShapeItem',
		label: 'Create a shape item',
		description: 'Adds a shape item to a board.',
		context:
			'---\nname: createShapeItem\ndescription: Adds a shape item to a board.\n---\n\nAdds one shape item to a board and returns the created item.\n\n- Supports the basic shapes listed in `data.shape`. Flowchart shapes are only available in Miro\'s experimental API (`v2-experimental/boards/{board_id}/shapes`), which this endpoint does not call; use the arbitraryCall endpoint for them.\n- Numeric style values (`borderOpacity`, `borderWidth`, `fillOpacity`, `fontSize`) are strings in the Miro API, for example `"0.5"` or `"14"`.\n- `parent.id` places the shape inside a frame. The response then reports `position.relativeTo` as `parent_top_left`.\n\n[Miro REST API reference](https://developers.miro.com/reference/api-reference)\n',
		accounts: { miro: { scope: ['boards:write'] } },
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
				boardId: {
					type: 'string',
					description:
						'Unique identifier (ID) of the board where you want to create the shape.',
				},
				data: {
					type: 'object',
					description:
						'Contains the shape item data, such as the text content and the type of the shape.',
					properties: {
						content: { type: 'string', description: 'Text displayed on the shape.' },
						shape: {
							type: 'string',
							description: 'Geometric shape of the item. Default: `rectangle`.',
							default: '',
							enum: [
								'',
								'rectangle',
								'round_rectangle',
								'circle',
								'triangle',
								'rhombus',
								'parallelogram',
								'trapezoid',
								'pentagon',
								'hexagon',
								'octagon',
								'wedge_round_rectangle_callout',
								'star',
								'flow_chart_predefined_process',
								'cloud',
								'cross',
								'can',
								'right_arrow',
								'left_arrow',
								'left_right_arrow',
								'left_brace',
								'right_brace',
							],
						},
					},
					required: [],
				},
				style: {
					type: 'object',
					description:
						'Contains the shape style, such as the border color, fill color, and font. Numeric style values are sent as strings, as the Miro API expects.',
					properties: {
						borderColor: {
							type: 'string',
							description:
								'Color of the shape border, as a hex value. Default: `#1a1a1a` (dark gray).',
						},
						borderOpacity: {
							type: 'string',
							description:
								'Opacity level of the shape border, a number between `0.0` (transparent) and `1.0` (solid). Default: `1.0`.',
						},
						borderStyle: {
							type: 'string',
							description: 'Style of the shape border. Default: `normal`.',
							default: '',
							enum: ['', 'normal', 'dotted', 'dashed'],
						},
						borderWidth: {
							type: 'string',
							description:
								'Thickness of the shape border in dp, a number between `1` and `24`. Default: `2.0`.',
						},
						color: {
							type: 'string',
							description:
								'Color of the text on the shape, as a hex value. Default: `#1a1a1a`.',
						},
						fillColor: {
							type: 'string',
							description:
								'Fill color of the shape, as a hex value (for example `#f5f6f8`, `#d5f692`, `#fff9b1`, `#000000`). Default: `#ffffff`.',
						},
						fillOpacity: {
							type: 'string',
							description:
								'Opacity level of the fill color, a number between `0.0` (transparent) and `1.0` (solid). Default: `1.0` when `fillColor` is set, otherwise `0.0`.',
						},
						fontFamily: {
							type: 'string',
							description: 'Font of the text on the shape. Default: `arial`.',
							default: '',
							enum: [
								'',
								'arial',
								'abril_fatface',
								'bangers',
								'eb_garamond',
								'georgia',
								'graduate',
								'gravitas_one',
								'fredoka_one',
								'nixie_one',
								'open_sans',
								'permanent_marker',
								'pt_sans',
								'pt_sans_narrow',
								'pt_serif',
								'rammetto_one',
								'roboto',
								'roboto_condensed',
								'roboto_slab',
								'caveat',
								'times_new_roman',
								'titan_one',
								'lemon_tuesday',
								'roboto_mono',
								'noto_sans',
								'plex_sans',
								'plex_serif',
								'plex_mono',
								'spoof',
								'tiempos_text',
								'formular',
							],
						},
						fontSize: {
							type: 'string',
							description:
								'Font size of the text on the shape in dp, a number between `10` and `288`. Default: `14`.',
						},
						textAlign: {
							type: 'string',
							description:
								'Horizontal alignment of the text on the shape. Default: `left`.',
							default: '',
							enum: ['', 'left', 'right', 'center'],
						},
						textAlignVertical: {
							type: 'string',
							description:
								'Vertical alignment of the text on the shape. Default: `top`.',
							default: '',
							enum: ['', 'top', 'middle', 'bottom'],
						},
					},
					required: [],
				},
				position: {
					type: 'object',
					description:
						'Position of the shape on the board. The center point of the board has `x: 0` and `y: 0`.',
					properties: {
						x: {
							type: 'number',
							description:
								'X-axis coordinate of the center of the shape. Default: `0`.',
						},
						y: {
							type: 'number',
							description:
								'Y-axis coordinate of the center of the shape. Default: `0`.',
						},
					},
					required: [],
				},
				geometry: {
					type: 'object',
					description: 'Size and rotation of the shape.',
					properties: {
						height: { type: 'number', description: 'Height of the shape, in pixels.' },
						width: { type: 'number', description: 'Width of the shape, in pixels.' },
						rotation: {
							type: 'number',
							description:
								'Rotation angle of the shape in degrees, relative to the board. Positive values rotate clockwise, negative values counterclockwise.',
						},
					},
					required: [],
				},
				parent: {
					type: 'object',
					description:
						'Parent frame of the shape. Omit it to place the shape directly on the board canvas.',
					properties: {
						id: {
							type: 'string',
							description:
								'Unique identifier (ID) of the frame in which the shape is placed.',
						},
					},
					required: [],
				},
			},
			required: ['boardId'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				id: { type: 'string', description: 'Unique identifier (ID) of an item.' },
				data: {
					type: 'object',
					description:
						'Contains shape item data, such as the content or the type of the shape.',
					properties: {
						content: {
							type: 'string',
							description:
								'The text you want to display on the shape. **Not supported for shapes:** flow_chart_or flow_chart_summing_junction.',
						},
						shape: {
							type: 'string',
							description:
								'Geometric shape of the item, for example `rectangle`, `circle`, or `triangle`.',
						},
					},
					required: [],
				},
				style: {
					type: 'object',
					description:
						'Contains information about the shape style, such as the border color or opacity.',
					properties: {
						borderColor: {
							type: 'string',
							description:
								'Defines the color of the border of the shape. Default: `#1a1a1a` (dark gray).',
						},
						borderOpacity: {
							type: 'string',
							description:
								'Opacity level of the shape border, a number between `0.0` (transparent) and `1.0` (solid), returned as a string.',
						},
						borderStyle: {
							type: 'string',
							description:
								'Defines the style used to represent the border of the shape. Default: `normal`. Possible values: `normal`, `dotted`, `dashed`.',
						},
						borderWidth: {
							type: 'string',
							description:
								'Thickness of the shape border, in dp, returned as a string.',
						},
						color: {
							type: 'string',
							description:
								'Hex value representing the color for the text within the shape item. Default: `#1a1a1a`.',
						},
						fillColor: {
							type: 'string',
							description: 'Fill color of the shape, as a hex value.',
						},
						fillOpacity: {
							type: 'string',
							description:
								'Opacity level of the fill color, a number between `0.0` (transparent) and `1.0` (solid), returned as a string.',
						},
						fontFamily: {
							type: 'string',
							description:
								'Defines the font type for the text in the shape item. Default: `arial`. Possible values: `arial`, `abril_fatface`, `bangers`, `eb_garamond`, `georgia`, `graduate`, `gravitas_one`, `fredoka_one`, `nixie_one`, `open_sans`, `permanent_marker`, `pt_sans`, `pt_sans_narrow`, `pt_serif`, `rammetto_one`, `roboto`, `roboto_condensed`, `roboto_slab`, `caveat`, `times_new_roman`, `titan_one`, `lemon_tuesday`, `roboto_mono`, `noto_sans`, `plex_sans`, `plex_serif`, `plex_mono`, `spoof`, `tiempos_text`, `formular`.',
						},
						fontSize: {
							type: 'string',
							description:
								'Font size, in dp, of the text on the shape, returned as a string.',
						},
						textAlign: {
							type: 'string',
							description:
								'Defines how the shape text is horizontally aligned. Default: Flowchart shapes: `center`. Basic shapes: `left`. `unknown` is returned for unsupported shapes. Possible values: `left`, `right`, `center`, `unknown`.',
						},
						textAlignVertical: {
							type: 'string',
							description:
								'Defines how the shape text is vertically aligned. Default: Flowchart shapes: `middle`. Basic shapes: `top`. `unknown` is returned for unsupported shapes. Possible values: `top`, `middle`, `bottom`, `unknown`.',
						},
					},
					required: [],
				},
				position: {
					type: 'object',
					description:
						'Contains location information about the item, such as its x coordinate, y coordinate, and the origin of the x and y coordinates.',
					properties: {
						origin: {
							type: 'string',
							description:
								'Area of the item that is referenced by its x and y coordinates. For example, an item with a center origin will have its x and y coordinates point to its center. The center point of the board has x: 0 and y: 0 coordinates. Currently, only one option is supported. Possible values: `center`.',
						},
						relativeTo: {
							type: 'string',
							description: 'Possible values: `canvas_center`, `parent_top_left`.',
						},
						x: {
							type: 'number',
							description:
								'X-axis coordinate of the location of the item on the board. By default, all items have absolute positioning to the board, not the current viewport. Default: 0. The center point of the board has `x: 0` and `y: 0` coordinates.',
						},
						y: {
							type: 'number',
							description:
								'Y-axis coordinate of the location of the item on the board. By default, all items have absolute positioning to the board, not the current viewport. Default: 0. The center point of the board has `x: 0` and `y: 0` coordinates.',
						},
					},
					required: [],
				},
				geometry: {
					type: 'object',
					description:
						'Contains geometrical information about the item, such as its width or height.',
					properties: {
						height: { type: 'number', description: 'Height of the item, in pixels.' },
						rotation: {
							type: 'number',
							description:
								'Rotation angle of an item, in degrees, relative to the board. You can rotate items clockwise (right) and counterclockwise (left) by specifying positive and negative values, respectively.',
						},
						width: { type: 'number', description: 'Width of the item, in pixels.' },
					},
					required: [],
				},
				createdAt: {
					type: 'string',
					description:
						'Date and time when the item was created. Format: UTC, adheres to [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601), includes a [trailing Z offset](https://en.wikipedia.org/wiki/ISO_8601#Coordinated_Universal_Time_(UTC)).',
				},
				createdBy: {
					type: 'object',
					description: 'Contains information about the user who created the item.',
					properties: {
						id: { type: 'string', description: 'Unique identifier (ID) of the user.' },
						type: {
							type: 'string',
							description:
								'Indicates the type of object returned. In this case, `type` returns `user`.',
						},
					},
					required: [],
				},
				modifiedAt: {
					type: 'string',
					description:
						'Date and time when the item was last modified. Format: UTC, adheres to [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601), includes a [trailing Z offset](https://en.wikipedia.org/wiki/ISO_8601#Coordinated_Universal_Time_(UTC)).',
				},
				modifiedBy: {
					type: 'object',
					description: 'Contains information about the user who last modified the item.',
					properties: {
						id: { type: 'string', description: 'Unique identifier (ID) of the user.' },
						type: {
							type: 'string',
							description:
								'Indicates the type of object returned. In this case, `type` returns `user`.',
						},
					},
					required: [],
				},
				parent: {
					type: 'object',
					description: 'Contains information about the parent frame for the item.',
					properties: {
						id: {
							type: 'string',
							description: 'Unique identifier (ID) of the parent frame for the item.',
						},
						links: {
							type: 'object',
							description: 'Contains applicable links for the current object.',
							properties: {
								self: {
									type: 'string',
									description:
										'Link to obtain more information about the current object.',
								},
							},
							required: [],
						},
					},
					required: [],
				},
				links: {
					type: 'object',
					description: 'Contains applicable links for the item.',
					properties: {
						related: {
							type: 'string',
							description:
								'Link to obtain information about the child items related to the frame.',
						},
						self: {
							type: 'string',
							description: 'Link to obtain information about the current item.',
						},
					},
					required: [],
				},
				type: { type: 'string', description: 'Type of item that is returned.' },
			},
			required: [],
		},
	},
	{
		appName: 'miro',
		appVersion: 2,
		endpointName: 'getBoard',
		label: 'Get a board',
		description: 'Returns information about a board.',
		context:
			"---\nname: getBoard\ndescription: Returns information about a board.\n---\n\nReturns the details of one board: name, description, team, project, sharing and permissions policy, owner, the current user's membership, and creation and modification metadata.\n\n[Miro REST API reference](https://developers.miro.com/reference/api-reference)\n",
		accounts: { miro: { scope: ['boards:read'] } },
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
				boardId: {
					type: 'string',
					description:
						'Unique identifier (ID) of the board that you want to retrieve. Use the listBoards endpoint to find board IDs.',
				},
			},
			required: ['boardId'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				id: { type: 'string', description: 'Unique identifier (ID) of the board.' },
				name: { type: 'string', description: 'Name of the board.' },
				description: { type: 'string', description: 'Description of the board.' },
				organization: {
					type: 'object',
					description:
						'Contains information about the organization with which the board is associated.',
					properties: {
						id: {
							type: 'string',
							description:
								'Unique identifier (ID) of the organization with which the board is associated.',
						},
						type: {
							type: 'string',
							description:
								'Type of the object that is returned. In this case, `type` returns `organization`.',
						},
					},
					required: [],
				},
				team: {
					type: 'object',
					description: 'Contains information about the team the board belongs to.',
					properties: {
						id: { type: 'string', description: 'Team ID.' },
						name: { type: 'string', description: 'Team name.' },
						picture: {
							type: 'object',
							description: 'Contains information about the team picture.',
							properties: {
								id: { type: 'number', description: 'ID of the picture.' },
								imageURL: { type: 'string', description: 'URL of the picture.' },
								originalUrl: {
									type: 'string',
									description: 'Original team picture URL for icon generation.',
								},
								type: {
									type: 'string',
									description: 'Type of the object returned.',
								},
							},
							required: [],
						},
						type: { type: 'string', description: 'Type of the object returned.' },
					},
					required: [],
				},
				project: {
					type: 'object',
					description:
						'Contains information about the project with which the board is associated.',
					properties: {
						id: {
							type: 'string',
							description: 'Unique identifier (ID) of the project.',
						},
					},
					required: [],
				},
				picture: {
					type: 'object',
					description: 'Contains information about the board picture.',
					properties: {
						id: { type: 'number', description: 'ID of the picture.' },
						imageURL: { type: 'string', description: 'URL of the picture.' },
						originalUrl: {
							type: 'string',
							description: 'Original team picture URL for icon generation.',
						},
						type: { type: 'string', description: 'Type of the object returned.' },
					},
					required: [],
				},
				policy: {
					type: 'object',
					description:
						'Defines the permissions policies and sharing policies for the board.',
					properties: {
						permissionsPolicy: {
							type: 'object',
							description: 'Defines the permissions policies for the board.',
							properties: {
								collaborationToolsStartAccess: {
									type: 'string',
									description:
										'Defines who can start or stop timer, voting, video chat, screen sharing, attention management. Others will only be able to join. To change the value for the `collaborationToolsStartAccess` parameter, contact Miro Customer Support. Possible values: `all_editors`, `board_owners_and_coowners`.',
								},
								copyAccess: {
									type: 'string',
									description:
										'Defines who can copy the board, copy objects, download images, and save the board as a template or PDF. Possible values: `anyone`, `team_members`, `team_editors`, `board_owner`.',
								},
								sharingAccess: {
									type: 'string',
									description:
										'Defines who can change access and invite users to this board. To change the value for the `sharingAccess` parameter, contact Miro Customer Support. Possible values: `team_members_with_editing_rights`, `owner_and_coowners`.',
								},
							},
							required: [],
						},
						sharingPolicy: {
							type: 'object',
							description:
								'Defines the public-level, organization-level, and team-level access for the board. The access level that a user gets depends on the highest level of access that results from considering the public-level, team-level, organization-level, and direct sharing access.',
							properties: {
								access: {
									type: 'string',
									description:
										'Defines the public-level access to the board. Possible values: `private`, `view`, `edit`, `comment`.',
								},
								accessPasswordRequired: {
									type: 'boolean',
									description:
										'Defines if a password is required to access the board.',
								},
								inviteToAccountAndBoardLinkAccess: {
									type: 'string',
									description:
										'Defines the user role when inviting a user via the invite to team and board link. For Enterprise users, the `inviteToAccountAndBoardLinkAccess` parameter is always set to `no_access`. Possible values: `viewer`, `commenter`, `editor`, `coowner`, `owner`, `guest`, `no_access`.',
								},
								organizationAccess: {
									type: 'string',
									description:
										'Defines the organization-level access to the board. If the board is created for a team that does not belong to an organization, the `organizationAccess` parameter is always set to the default value. Possible values: `private`, `view`, `comment`, `edit`.',
								},
								teamAccess: {
									type: 'string',
									description:
										'Defines the team-level access to the board. Possible values: `private`, `view`, `comment`, `edit`.',
								},
							},
							required: [],
						},
					},
					required: [],
				},
				viewLink: { type: 'string', description: 'URL to view the board.' },
				owner: {
					type: 'object',
					description: 'Contains information about the user who created the board.',
					properties: {
						id: { type: 'string', description: 'Unique identifier (ID) of the user.' },
						name: { type: 'string', description: 'Name of the user.' },
						type: {
							type: 'string',
							description:
								'Indicates the type of object returned. In this case, `type` returns `user`.',
						},
					},
					required: [],
				},
				currentUserMembership: {
					type: 'object',
					description:
						"Contains the current user's board membership details. The current user could be different from the board owner.",
					properties: {
						id: { type: 'string', description: 'Unique identifier (ID) of the user.' },
						name: { type: 'string', description: 'Name of the user.' },
						role: {
							type: 'string',
							description:
								'Role of the board member. Possible values: `viewer`, `commenter`, `editor`, `coowner`, `owner`.',
						},
						type: {
							type: 'string',
							description:
								'Type of the object that is returned. In this case, `type` returns `board_member`.',
						},
					},
					required: [],
				},
				createdAt: {
					type: 'string',
					description:
						'Date and time when the board was created. Format: UTC, adheres to [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601), includes a [trailing Z offset](https://en.wikipedia.org/wiki/ISO_8601#Coordinated_Universal_Time_(UTC)).',
				},
				createdBy: {
					type: 'object',
					description: 'Contains information about the user who created the board.',
					properties: {
						id: { type: 'string', description: 'Unique identifier (ID) of the user.' },
						name: { type: 'string', description: 'Name of the user.' },
						type: {
							type: 'string',
							description:
								'Indicates the type of object returned. In this case, `type` returns `user`.',
						},
					},
					required: [],
				},
				lastOpenedAt: {
					type: 'string',
					description:
						'Date and time when the board was last opened by any user. Format: UTC, adheres to [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601), includes a [trailing Z offset](https://en.wikipedia.org/wiki/ISO_8601#Coordinated_Universal_Time_(UTC)).',
				},
				lastOpenedBy: {
					type: 'object',
					description: 'Contains information about the user who last opened the board.',
					properties: {
						id: { type: 'string', description: 'Unique identifier (ID) of the user.' },
						name: { type: 'string', description: 'Name of the user.' },
						type: {
							type: 'string',
							description:
								'Indicates the type of object returned. In this case, `type` returns `user`.',
						},
					},
					required: [],
				},
				modifiedAt: {
					type: 'string',
					description:
						'Date and time when the board was last modified. Format: UTC, adheres to [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601), includes a [trailing Z offset](https://en.wikipedia.org/wiki/ISO_8601#Coordinated_Universal_Time_(UTC)).',
				},
				modifiedBy: {
					type: 'object',
					description: 'Contains information about the user who created the board.',
					properties: {
						id: { type: 'string', description: 'Unique identifier (ID) of the user.' },
						name: { type: 'string', description: 'Name of the user.' },
						type: {
							type: 'string',
							description:
								'Indicates the type of object returned. In this case, `type` returns `user`.',
						},
					},
					required: [],
				},
				links: {
					type: 'object',
					description: 'Contains applicable links for the board.',
					properties: {
						related: {
							type: 'string',
							description:
								'Link to obtain information about the board members associated with the board.',
						},
						self: {
							type: 'string',
							description: 'Link to obtain information about the current board.',
						},
					},
					required: [],
				},
				type: {
					type: 'string',
					description:
						'Type of the object that is returned. In this case, type returns `board`.',
				},
			},
			required: [],
		},
	},
	{
		appName: 'miro',
		appVersion: 2,
		endpointName: 'getItem',
		label: 'Get an item',
		description: 'Returns information about an item on a board.',
		context:
			'---\nname: getItem\ndescription: Returns information about an item on a board.\n---\n\nReturns one item of any type from a board: its data, position, geometry, parent frame, and creation and modification metadata.\n\nThe fields inside `data` depend on the item `type` (for example `content` for sticky notes, text and shapes, `title` for cards and frames, `imageUrl` for images).\n\n[Miro REST API reference](https://developers.miro.com/reference/api-reference)\n',
		accounts: { miro: { scope: ['boards:read'] } },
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
				boardId: {
					type: 'string',
					description:
						'Unique identifier (ID) of the board from which you want to retrieve the item.',
				},
				itemId: {
					type: 'string',
					description:
						'Unique identifier (ID) of the item that you want to retrieve. Use the listItems endpoint to find item IDs.',
				},
			},
			required: ['boardId', 'itemId'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				createdAt: {
					type: 'string',
					description:
						'Date and time when the item was created. Format: UTC, adheres to [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601), includes a [trailing Z offset](https://en.wikipedia.org/wiki/ISO_8601#Coordinated_Universal_Time_(UTC)).',
				},
				createdBy: {
					type: 'object',
					description: 'Contains information about the user who created the item.',
					properties: {
						id: { type: 'string', description: 'Unique identifier (ID) of the user.' },
						type: {
							type: 'string',
							description:
								'Indicates the type of object returned. In this case, `type` returns `user`.',
						},
					},
					required: [],
				},
				data: {
					type: 'object',
					description:
						'Contains the item data. Which fields are present depends on the item `type`.',
					properties: {
						content: {
							type: 'string',
							description: 'Text content of a text, shape, or sticky note item.',
						},
						contentType: {
							type: 'string',
							description: 'Type of the content of an embed item.',
						},
						description: {
							type: 'string',
							description: 'Description of a card, app card, or embed item.',
						},
						html: { type: 'string', description: 'HTML code of an embed item.' },
						mode: {
							type: 'string',
							description:
								'How the content of an embed item is displayed on the board. Possible values: `inline` (directly on the board), `modal` (in a modal overlay).',
						},
						previewUrl: {
							type: 'string',
							description:
								'URL to download the preview of an embed item. The request needs the access token. The returned resource URL is valid for 60 seconds.',
						},
						providerName: {
							type: 'string',
							description: 'Name of the content provider of an embed item.',
						},
						providerUrl: {
							type: 'string',
							description: 'URL of the content provider of an embed item.',
						},
						url: {
							type: 'string',
							description: 'URL of the content resource embedded in an embed item.',
						},
						assigneeId: {
							type: 'string',
							description: 'Numeric ID of the user assigned to a card item.',
						},
						dueDate: {
							type: 'string',
							description: 'Due date of a card item, in UTC ISO 8601 format.',
						},
						fields: {
							type: 'array',
							description:
								'Custom preview fields of an app card item, displayed on the bottom half of the card in the compact view.',
							items: {
								type: 'object',
								description: 'A custom preview field of the app card.',
								properties: {
									fillColor: {
										type: 'string',
										description:
											"Hex value representing the color that fills the background area of the preview field, when it's displayed on the app card.",
									},
									iconShape: {
										type: 'string',
										description:
											'The shape of the icon on the preview field. Possible values: `round`, `square`.',
									},
									iconUrl: {
										type: 'string',
										description:
											'A valid URL pointing to an image available online. The transport protocol must be HTTPS. Possible image file formats: JPG/JPEG, PNG, SVG.',
									},
									textColor: {
										type: 'string',
										description:
											'Hex value representing the color of the text string assigned to `value`.',
									},
									tooltip: {
										type: 'string',
										description:
											'A short text displayed in a tooltip when clicking or hovering over the preview field.',
									},
									value: {
										type: 'string',
										description:
											'The actual data value of the custom field. It can be any type of information that you want to convey.',
									},
								},
								required: [],
							},
						},
						owned: {
							type: 'boolean',
							description:
								'Whether the app card item is owned by the application making the call.',
						},
						status: {
							type: 'string',
							description:
								'Whether an app card item is in sync with its source. Possible values: `disconnected`, `connected`, `disabled` (the source was deleted).',
						},
						imageUrl: {
							type: 'string',
							description:
								'URL to download an image item. The request needs the access token. Add `format=original` to the URL to get the original image instead of the preview.',
						},
						documentUrl: {
							type: 'string',
							description:
								'URL to download a document item. The request needs the access token. The returned resource URL is valid for 60 seconds.',
						},
						shape: {
							type: 'string',
							description:
								'Shape of a shape item (for example `rectangle`, `circle`, `star`) or of a sticky note item (`square` or `rectangle`).',
						},
						format: {
							type: 'string',
							description:
								'Format of a frame item. Possible values: `custom`, `desktop`, `phone`, `tablet`, `a4`, `letter`, `ratio_1x1`, `ratio_4x3`, `ratio_16x9`.',
						},
						type: {
							type: 'string',
							description:
								'Type of a frame item. Possible values: `freeform`, `heap`, `grid`, `rows`, `columns`.',
						},
					},
					required: [],
				},
				geometry: {
					type: 'object',
					description:
						'Contains geometrical information about the item, such as its width or height.',
					properties: {
						height: { type: 'number', description: 'Height of the item, in pixels.' },
						rotation: {
							type: 'number',
							description:
								'Rotation angle of an item, in degrees, relative to the board. You can rotate items clockwise (right) and counterclockwise (left) by specifying positive and negative values, respectively.',
						},
						width: { type: 'number', description: 'Width of the item, in pixels.' },
					},
					required: [],
				},
				id: { type: 'string', description: 'Unique identifier (ID) of an item.' },
				modifiedAt: {
					type: 'string',
					description:
						'Date and time when the item was last modified. Format: UTC, adheres to [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601), includes a [trailing Z offset](https://en.wikipedia.org/wiki/ISO_8601#Coordinated_Universal_Time_(UTC)).',
				},
				modifiedBy: {
					type: 'object',
					description: 'Contains information about the user who last modified the item.',
					properties: {
						id: { type: 'string', description: 'Unique identifier (ID) of the user.' },
						type: {
							type: 'string',
							description:
								'Indicates the type of object returned. In this case, `type` returns `user`.',
						},
					},
					required: [],
				},
				parent: {
					type: 'object',
					description: 'Contains information about the parent frame for the item.',
					properties: {
						id: {
							type: 'string',
							description: 'Unique identifier (ID) of the parent frame for the item.',
						},
					},
					required: [],
				},
				position: {
					type: 'object',
					description:
						'Contains location information about the item, such as its x coordinate, y coordinate, and the origin of the x and y coordinates.',
					properties: {
						origin: {
							type: 'string',
							description:
								'Area of the item that is referenced by its x and y coordinates. For example, an item with a center origin will have its x and y coordinates point to its center. The center point of the board has x: 0 and y: 0 coordinates. Currently, only one option is supported. Possible values: `center`.',
						},
						relativeTo: {
							type: 'string',
							description: 'Possible values: `canvas_center`, `parent_top_left`.',
						},
						x: {
							type: 'number',
							description:
								'X-axis coordinate of the location of the item on the board. By default, all items have absolute positioning to the board, not the current viewport. Default: 0. The center point of the board has `x: 0` and `y: 0` coordinates.',
						},
						y: {
							type: 'number',
							description:
								'Y-axis coordinate of the location of the item on the board. By default, all items have absolute positioning to the board, not the current viewport. Default: 0. The center point of the board has `x: 0` and `y: 0` coordinates.',
						},
					},
					required: [],
				},
				type: {
					type: 'string',
					description:
						'Type of the item, for example `sticky_note`, `shape`, `text`, `card`, `app_card`, `image`, `document`, `embed`, or `frame`.',
				},
			},
			required: [],
		},
	},
	{
		appName: 'miro',
		appVersion: 2,
		endpointName: 'getTeam',
		label: 'Get a team',
		description: 'Returns information about a team in an organization.',
		context:
			'---\nname: getTeam\ndescription: Returns information about a team in an organization.\n---\n\nReturns the ID, name, and picture of a team.\n\n- Available only on the Miro Enterprise plan, and only for users with the Company Admin role. Other accounts get an error from Miro.\n- To find the organization ID and the ID of the connected team, call the arbitraryCall endpoint with `GET` and URL `v1/oauth-token`; the response contains `organization.id` and `team.id`.\n\n[Miro REST API reference](https://developers.miro.com/reference/api-reference)\n',
		accounts: { miro: { scope: ['organizations:teams:read'] } },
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
				orgId: {
					type: 'string',
					description: 'Unique identifier (ID) of the organization.',
				},
				teamId: {
					type: 'string',
					description: 'Unique identifier (ID) of the team that you want to retrieve.',
				},
			},
			required: ['orgId', 'teamId'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				id: { type: 'string', description: 'Team ID.' },
				name: { type: 'string', description: 'Team name.' },
				picture: {
					type: 'object',
					description: 'Contains information about the team picture.',
					properties: {
						id: { type: 'number', description: 'ID of the picture.' },
						imageURL: { type: 'string', description: 'URL of the picture.' },
						originalUrl: {
							type: 'string',
							description: 'Original team picture URL for icon generation.',
						},
						type: { type: 'string', description: 'Type of the object returned.' },
					},
					required: [],
				},
				type: { type: 'string', description: 'Type of the object returned.' },
			},
			required: [],
		},
	},
	{
		appName: 'miro',
		appVersion: 2,
		endpointName: 'listBoards',
		label: 'List boards',
		description: 'Returns a list of boards accessible to the connected user.',
		context:
			'---\nname: listBoards\ndescription: Returns a list of boards accessible to the connected user.\n---\n\nReturns one page of boards accessible to the connected user, ordered and filtered by the query parameters.\n\n- Filtering by `team_id` or `project_id` returns results instantly and ignores `query` and `owner`. Other filters need a few seconds before newly created boards are indexed.\n- `sort` applies only together with `team_id` or `project_id`.\n- Offset pagination: `limit` (1-50, default 20) and `offset` (default 0). The response contains `total`, `size`, `offset`, `limit` and `links.next`. To get the next page, call again with `offset` increased by `size` until `offset + size >= total`.\n- Enterprise Company Admins with Content Admin permissions also see private boards, but cannot read their contents.\n\n[Miro REST API reference](https://developers.miro.com/reference/api-reference)\n',
		accounts: { miro: { scope: ['boards:read'] } },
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
				team_id: {
					type: 'string',
					description:
						'ID of the team for which you want to retrieve the list of boards. When set, `query` and `owner` are ignored.',
				},
				project_id: {
					type: 'string',
					description:
						'ID of the project (space) for which you want to retrieve the list of boards. Projects have been renamed to Spaces in Miro. When set, `query` and `owner` are ignored.',
				},
				query: {
					type: 'string',
					description:
						'Returns boards whose name or description contains this text, up to 500 characters. Can be combined with `owner`.',
					maximum: 500,
				},
				owner: {
					type: 'string',
					description:
						'Returns boards that belong to this owner. Pass the owner ID (for example `3074457353169356300`), not the owner name. Ignored when `team_id` is set.',
				},
				sort: {
					type: 'string',
					description:
						'Sort order of the results. Applies only when you search by `team_id` or `project_id`. `default` sorts by `last_created` when `team_id` is set, otherwise by `last_opened`.',
					default: '',
					enum: [
						'',
						'default',
						'last_modified',
						'last_opened',
						'last_created',
						'alphabetically',
					],
				},
				limit: {
					type: 'number',
					description: 'Maximum number of boards to return, from 1 to 50. Default: `20`.',
					minimum: 1,
					maximum: 50,
				},
				offset: {
					type: 'number',
					description:
						'Zero-based offset of the first board to return. To get the next page, add the returned `size` to the previous `offset`. Default: `0`.',
				},
			},
			required: [],
		},
		outputSchema: {
			type: 'object',
			properties: {
				data: {
					type: 'array',
					description: 'Contains the result data.',
					items: {
						type: 'object',
						description: 'A board accessible to the connected user.',
						properties: {
							createdAt: {
								type: 'string',
								description:
									'Date and time when the board was created. Format: UTC, adheres to [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601), includes a [trailing Z offset](https://en.wikipedia.org/wiki/ISO_8601#Coordinated_Universal_Time_(UTC)).',
							},
							createdBy: {
								type: 'object',
								description:
									'Contains information about the user who created the board.',
								properties: {
									id: {
										type: 'string',
										description: 'Unique identifier (ID) of the user.',
									},
									name: { type: 'string', description: 'Name of the user.' },
									type: {
										type: 'string',
										description:
											'Indicates the type of object returned. In this case, `type` returns `user`.',
									},
								},
								required: [],
							},
							currentUserMembership: {
								type: 'object',
								description:
									"Contains the current user's board membership details. The current user could be different from the board owner.",
								properties: {
									id: {
										type: 'string',
										description: 'Unique identifier (ID) of the user.',
									},
									name: { type: 'string', description: 'Name of the user.' },
									role: {
										type: 'string',
										description:
											'Role of the board member. Possible values: `viewer`, `commenter`, `editor`, `coowner`, `owner`.',
									},
									type: {
										type: 'string',
										description:
											'Type of the object that is returned. In this case, `type` returns `board_member`.',
									},
								},
								required: [],
							},
							description: {
								type: 'string',
								description: 'Description of the board.',
							},
							id: {
								type: 'string',
								description: 'Unique identifier (ID) of the board.',
							},
							lastOpenedAt: {
								type: 'string',
								description:
									'Date and time when the board was last opened by any user. Format: UTC, adheres to [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601), includes a [trailing Z offset](https://en.wikipedia.org/wiki/ISO_8601#Coordinated_Universal_Time_(UTC)).',
							},
							lastOpenedBy: {
								type: 'object',
								description:
									'Contains information about the user who opened the board last.',
								properties: {
									id: {
										type: 'string',
										description: 'Unique identifier (ID) of the user.',
									},
									name: { type: 'string', description: 'Name of the user.' },
									type: {
										type: 'string',
										description:
											'Indicates the type of object returned. In this case, `type` returns `user`.',
									},
								},
								required: [],
							},
							modifiedAt: {
								type: 'string',
								description:
									'Date and time when the board was last modified. Format: UTC, adheres to [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601), includes a [trailing Z offset](https://en.wikipedia.org/wiki/ISO_8601#Coordinated_Universal_Time_(UTC)).',
							},
							modifiedBy: {
								type: 'object',
								description:
									'Contains information about the user who created the board.',
								properties: {
									id: {
										type: 'string',
										description: 'Unique identifier (ID) of the user.',
									},
									name: { type: 'string', description: 'Name of the user.' },
									type: {
										type: 'string',
										description:
											'Indicates the type of object returned. In this case, `type` returns `user`.',
									},
								},
								required: [],
							},
							name: { type: 'string', description: 'Name of the board.' },
							owner: {
								type: 'object',
								description:
									'Contains information about the user who created the board.',
								properties: {
									id: {
										type: 'string',
										description: 'Unique identifier (ID) of the user.',
									},
									name: { type: 'string', description: 'Name of the user.' },
									type: {
										type: 'string',
										description:
											'Indicates the type of object returned. In this case, `type` returns `user`.',
									},
								},
								required: [],
							},
							picture: {
								type: 'object',
								description: 'Contains information about the board picture.',
								properties: {
									id: { type: 'number', description: 'ID of the picture.' },
									imageURL: {
										type: 'string',
										description: 'URL of the picture.',
									},
									originalUrl: {
										type: 'string',
										description:
											'Original team picture URL for icon generation.',
									},
									type: {
										type: 'string',
										description: 'Type of the object returned.',
									},
								},
								required: [],
							},
							policy: {
								type: 'object',
								description:
									'Defines the permissions policies and sharing policies for the board.',
								properties: {
									permissionsPolicy: {
										type: 'object',
										description:
											'Defines the permissions policies for the board.',
										properties: {
											collaborationToolsStartAccess: {
												type: 'string',
												description:
													'Defines who can start or stop timer, voting, video chat, screen sharing, attention management. Others will only be able to join. To change the value for the `collaborationToolsStartAccess` parameter, contact Miro Customer Support. Possible values: `all_editors`, `board_owners_and_coowners`.',
											},
											copyAccess: {
												type: 'string',
												description:
													'Defines who can copy the board, copy objects, download images, and save the board as a template or PDF. Possible values: `anyone`, `team_members`, `team_editors`, `board_owner`.',
											},
											sharingAccess: {
												type: 'string',
												description:
													'Defines who can change access and invite users to this board. To change the value for the `sharingAccess` parameter, contact Miro Customer Support. Possible values: `team_members_with_editing_rights`, `owner_and_coowners`.',
											},
										},
										required: [],
									},
									sharingPolicy: {
										type: 'object',
										description:
											'Defines the public-level, organization-level, and team-level access for the board. The access level that a user gets depends on the highest level of access that results from considering the public-level, team-level, organization-level, and direct sharing access.',
										properties: {
											access: {
												type: 'string',
												description:
													'Defines the public-level access to the board. Possible values: `private`, `view`, `edit`, `comment`.',
											},
											accessPasswordRequired: {
												type: 'boolean',
												description:
													'Defines if a password is required to access the board.',
											},
											inviteToAccountAndBoardLinkAccess: {
												type: 'string',
												description:
													'Defines the user role when inviting a user via the invite to team and board link. For Enterprise users, the `inviteToAccountAndBoardLinkAccess` parameter is always set to `no_access`. Possible values: `viewer`, `commenter`, `editor`, `coowner`, `owner`, `guest`, `no_access`.',
											},
											organizationAccess: {
												type: 'string',
												description:
													'Defines the organization-level access to the board. If the board is created for a team that does not belong to an organization, the `organizationAccess` parameter is always set to the default value. Possible values: `private`, `view`, `comment`, `edit`.',
											},
											teamAccess: {
												type: 'string',
												description:
													'Defines the team-level access to the board. Possible values: `private`, `view`, `comment`, `edit`.',
											},
										},
										required: [],
									},
								},
								required: [],
							},
							team: {
								type: 'object',
								description:
									'Contains information about the team the board belongs to.',
								properties: {
									id: { type: 'string', description: 'Team ID.' },
									name: { type: 'string', description: 'Team name.' },
									picture: {
										type: 'object',
										description: 'Contains information about the team picture.',
										properties: {
											id: {
												type: 'number',
												description: 'ID of the picture.',
											},
											imageURL: {
												type: 'string',
												description: 'URL of the picture.',
											},
											originalUrl: {
												type: 'string',
												description:
													'Original team picture URL for icon generation.',
											},
											type: {
												type: 'string',
												description: 'Type of the object returned.',
											},
										},
										required: [],
									},
									type: {
										type: 'string',
										description: 'Type of the object returned.',
									},
								},
								required: [],
							},
							project: {
								type: 'object',
								description:
									'Contains information about the project with which the board is associated.',
								properties: {
									id: {
										type: 'string',
										description: 'Unique identifier (ID) of the project.',
									},
								},
								required: [],
							},
							type: {
								type: 'string',
								description:
									'Type of the object that is returned. In this case, type returns `board`.',
							},
							viewLink: { type: 'string', description: 'URL to view the board.' },
						},
						required: [],
					},
				},
				total: {
					type: 'number',
					description:
						'Total number of results available. If the value of the `total` parameter is higher than the value of the `size` parameter, this means that there are more results that you can retrieve. To retrieve more results, you can make another request and set the `offset` value accordingly. For example, if there are `30` results, and the request has the `offset` set to `0` and the `limit` set to `20`, the `size` parameter will return `20` and the `total` parameter will return `30`. This means that there are 9 more results to retrieve (as the offset is zero-based).',
				},
				size: {
					type: 'number',
					description:
						'Number of results returned in the response. The `size` is the number of results returned considering the `offset` and the `limit` values sent in the request. For example, if there are `30` results, and the request has the offset set to `0` and the `limit` set to `20`, the `size` of the results will be `20`. If there are `10` results, and the request has the offset set to `0` and the `limit` set to `20`, the `size` of the results will be `10`. If there are `30` results, and the request has the offset set to `28` and the `limit` set to `20`, the `size` of the results will be `2` as the `offset` is the zero-based offset of the first item in the collection.',
				},
				offset: {
					type: 'number',
					description:
						'Zero-based index of the first item in the collection. For example, If there are `30` results, and the request has the offset set to `28`, the response will return `2` results.',
				},
				limit: {
					type: 'number',
					description:
						'Maximum number of results returned based on the `limit` specified in the request. For example, if there are `30` results, and the request has the offset set to `0` and the `limit` set to `20`, the `size` of the results will be `20`. The rest of the results will not be returned. To retrieve the rest of the results, you must make another request and set the appropriate value for the offset parameter. In this example, you will set the offset parameter to 20 as the offset is zero-based.',
				},
				links: {
					type: 'object',
					description: 'Contains pagination links for the collection.',
					properties: {
						first: {
							type: 'string',
							description:
								'Link to retrieve information in the first page of the collection.',
						},
						last: {
							type: 'string',
							description:
								'Link to the retrieve information in the last page of the collection.',
						},
						next: {
							type: 'string',
							description:
								'Link to retrieve information in the next page of the collection.',
						},
						prev: {
							type: 'string',
							description:
								'Link to retrieve information in the previous page of the collection.',
						},
						self: {
							type: 'string',
							description:
								'Link to retrieve information in the current page of the collection.',
						},
					},
					required: [],
				},
				type: { type: 'string', description: 'Type of the returned object.' },
			},
			required: [],
		},
	},
	{
		appName: 'miro',
		appVersion: 2,
		endpointName: 'listItems',
		label: 'List items',
		description: 'Returns a list of items on a board.',
		context:
			'---\nname: listItems\ndescription: Returns a list of items on a board.\n---\n\nReturns one page of items on a board, optionally filtered by item type.\n\n- Cursor pagination: `limit` (10-50, default 10) and `cursor`. When the response contains `cursor`, call again with that value to get the next page. No `cursor` in the response means the last page was reached.\n- The fields inside `data` depend on the item `type` (for example `content` for sticky notes, text and shapes, `title` for cards and frames).\n- Use the getItem endpoint to read a single item by ID.\n\n[Miro REST API reference](https://developers.miro.com/reference/api-reference)\n',
		accounts: { miro: { scope: ['boards:read'] } },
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
				boardId: {
					type: 'string',
					description:
						'Unique identifier (ID) of the board for which you want to retrieve the list of items.',
				},
				type: {
					type: 'string',
					description:
						'Returns only items of this type. `document` is an uploaded document such as a PDF, `doc_format` is a Miro structured document.',
					default: '',
					enum: [
						'',
						'text',
						'shape',
						'sticky_note',
						'image',
						'document',
						'card',
						'app_card',
						'preview',
						'frame',
						'embed',
						'doc_format',
						'data_table_format',
					],
				},
				limit: {
					type: 'number',
					description: 'Maximum number of items to return, from 10 to 50. Default: `10`.',
					minimum: 10,
					maximum: 50,
				},
				cursor: {
					type: 'string',
					description:
						'Cursor that points to the next portion of the results. Pass the `cursor` value returned by the previous call. Omit it for the first page.',
				},
			},
			required: ['boardId'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				data: {
					type: 'array',
					description: 'Contains the result data.',
					items: {
						type: 'object',
						description: 'An item on the board.',
						properties: {
							createdAt: {
								type: 'string',
								description:
									'Date and time when the item was created. Format: UTC, adheres to [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601), includes a [trailing Z offset](https://en.wikipedia.org/wiki/ISO_8601#Coordinated_Universal_Time_(UTC)).',
							},
							createdBy: {
								type: 'object',
								description:
									'Contains information about the user who created the item.',
								properties: {
									id: {
										type: 'string',
										description: 'Unique identifier (ID) of the user.',
									},
									type: {
										type: 'string',
										description:
											'Indicates the type of object returned. In this case, `type` returns `user`.',
									},
								},
								required: [],
							},
							data: {
								type: 'object',
								description:
									'Contains the item data. Which fields are present depends on the item `type`.',
								properties: {
									content: {
										type: 'string',
										description:
											'Text content of a text, shape, or sticky note item.',
									},
									contentType: {
										type: 'string',
										description: 'Type of the content of an embed item.',
									},
									description: {
										type: 'string',
										description:
											'Description of a card, app card, or embed item.',
									},
									html: {
										type: 'string',
										description: 'HTML code of an embed item.',
									},
									mode: {
										type: 'string',
										description:
											'How the content of an embed item is displayed on the board. Possible values: `inline` (directly on the board), `modal` (in a modal overlay).',
									},
									previewUrl: {
										type: 'string',
										description:
											'URL to download the preview of an embed item. The request needs the access token. The returned resource URL is valid for 60 seconds.',
									},
									providerName: {
										type: 'string',
										description:
											'Name of the content provider of an embed item.',
									},
									providerUrl: {
										type: 'string',
										description:
											'URL of the content provider of an embed item.',
									},
									url: {
										type: 'string',
										description:
											'URL of the content resource embedded in an embed item.',
									},
									assigneeId: {
										type: 'string',
										description:
											'Numeric ID of the user assigned to a card item.',
									},
									dueDate: {
										type: 'string',
										description:
											'Due date of a card item, in UTC ISO 8601 format.',
									},
									fields: {
										type: 'array',
										description:
											'Custom preview fields of an app card item, displayed on the bottom half of the card in the compact view.',
										items: {
											type: 'object',
											description: 'A custom preview field of the app card.',
											properties: {
												fillColor: {
													type: 'string',
													description:
														"Hex value representing the color that fills the background area of the preview field, when it's displayed on the app card.",
												},
												iconShape: {
													type: 'string',
													description:
														'The shape of the icon on the preview field. Possible values: `round`, `square`.',
												},
												iconUrl: {
													type: 'string',
													description:
														'A valid URL pointing to an image available online. The transport protocol must be HTTPS. Possible image file formats: JPG/JPEG, PNG, SVG.',
												},
												textColor: {
													type: 'string',
													description:
														'Hex value representing the color of the text string assigned to `value`.',
												},
												tooltip: {
													type: 'string',
													description:
														'A short text displayed in a tooltip when clicking or hovering over the preview field.',
												},
												value: {
													type: 'string',
													description:
														'The actual data value of the custom field. It can be any type of information that you want to convey.',
												},
											},
											required: [],
										},
									},
									owned: {
										type: 'boolean',
										description:
											'Whether the app card item is owned by the application making the call.',
									},
									status: {
										type: 'string',
										description:
											'Whether an app card item is in sync with its source. Possible values: `disconnected`, `connected`, `disabled` (the source was deleted).',
									},
									imageUrl: {
										type: 'string',
										description:
											'URL to download an image item. The request needs the access token. Add `format=original` to the URL to get the original image instead of the preview.',
									},
									documentUrl: {
										type: 'string',
										description:
											'URL to download a document item. The request needs the access token. The returned resource URL is valid for 60 seconds.',
									},
									shape: {
										type: 'string',
										description:
											'Shape of a shape item (for example `rectangle`, `circle`, `star`) or of a sticky note item (`square` or `rectangle`).',
									},
									format: {
										type: 'string',
										description:
											'Format of a frame item. Possible values: `custom`, `desktop`, `phone`, `tablet`, `a4`, `letter`, `ratio_1x1`, `ratio_4x3`, `ratio_16x9`.',
									},
									type: {
										type: 'string',
										description:
											'Type of a frame item. Possible values: `freeform`, `heap`, `grid`, `rows`, `columns`.',
									},
								},
								required: [],
							},
							geometry: {
								type: 'object',
								description:
									'Contains geometrical information about the item, such as its width or height.',
								properties: {
									height: {
										type: 'number',
										description: 'Height of the item, in pixels.',
									},
									rotation: {
										type: 'number',
										description:
											'Rotation angle of an item, in degrees, relative to the board. You can rotate items clockwise (right) and counterclockwise (left) by specifying positive and negative values, respectively.',
									},
									width: {
										type: 'number',
										description: 'Width of the item, in pixels.',
									},
								},
								required: [],
							},
							id: {
								type: 'string',
								description: 'Unique identifier (ID) of an item.',
							},
							modifiedAt: {
								type: 'string',
								description:
									'Date and time when the item was last modified. Format: UTC, adheres to [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601), includes a [trailing Z offset](https://en.wikipedia.org/wiki/ISO_8601#Coordinated_Universal_Time_(UTC)).',
							},
							modifiedBy: {
								type: 'object',
								description:
									'Contains information about the user who last modified the item.',
								properties: {
									id: {
										type: 'string',
										description: 'Unique identifier (ID) of the user.',
									},
									type: {
										type: 'string',
										description:
											'Indicates the type of object returned. In this case, `type` returns `user`.',
									},
								},
								required: [],
							},
							parent: {
								type: 'object',
								description:
									'Contains information about the parent frame for the item.',
								properties: {
									id: {
										type: 'string',
										description:
											'Unique identifier (ID) of the parent frame for the item.',
									},
								},
								required: [],
							},
							position: {
								type: 'object',
								description:
									'Contains location information about the item, such as its x coordinate, y coordinate, and the origin of the x and y coordinates.',
								properties: {
									origin: {
										type: 'string',
										description:
											'Area of the item that is referenced by its x and y coordinates. For example, an item with a center origin will have its x and y coordinates point to its center. The center point of the board has x: 0 and y: 0 coordinates. Currently, only one option is supported. Possible values: `center`.',
									},
									relativeTo: {
										type: 'string',
										description:
											'Possible values: `canvas_center`, `parent_top_left`.',
									},
									x: {
										type: 'number',
										description:
											'X-axis coordinate of the location of the item on the board. By default, all items have absolute positioning to the board, not the current viewport. Default: 0. The center point of the board has `x: 0` and `y: 0` coordinates.',
									},
									y: {
										type: 'number',
										description:
											'Y-axis coordinate of the location of the item on the board. By default, all items have absolute positioning to the board, not the current viewport. Default: 0. The center point of the board has `x: 0` and `y: 0` coordinates.',
									},
								},
								required: [],
							},
							type: {
								type: 'string',
								description:
									'Type of the item, for example `sticky_note`, `shape`, `text`, `card`, `app_card`, `image`, `document`, `embed`, or `frame`.',
							},
						},
						required: [],
					},
				},
				total: {
					type: 'number',
					description:
						'Total number of results available. If the value of the `total` parameter is higher than the value of the `size` parameter, this means that there are more results that you can retrieve. To retrieve more results, you can make another request and set the `offset` value accordingly. For example, if there are `30` results, and the request has the `offset` set to `0` and the `limit` set to `20`, the `size` parameter will return `20` and the `total` parameter will return `30`. This means that there are 9 more results to retrieve (as the offset is zero-based).',
				},
				size: {
					type: 'number',
					description:
						'Number of results returned in the response considering the `cursor` and the `limit` values sent in the request. For example, if there are `20` results, the request does not have a `cursor` value, and the `limit` set to `10`, the `size` of the results will be `10`. In this example, the response will also return a cursor value that can be used to retrieve the next set of 10 remaining results in the collection.',
				},
				cursor: {
					type: 'string',
					description:
						'Cursor that points to the next portion of the results. Pass it as `cursor` in the next call. Missing when there are no more results.',
				},
				limit: {
					type: 'number',
					description:
						'Maximum number of results returned based on the `limit` specified in the request. For example, if there are `20` results, the request has no `cursor` value, and the `limit` is set to `20`,the `size` of the results will be `20`. The rest of the results will not be returned. To retrieve the rest of the results, you must make another request and set the appropriate value for the `cursor` parameter value that you obtained from the response.',
				},
				links: {
					type: 'object',
					description: 'Contains pagination links for the collection.',
					properties: {
						first: {
							type: 'string',
							description:
								'Link to retrieve information in the first page of the collection.',
						},
						last: {
							type: 'string',
							description:
								'Link to the retrieve information in the last page of the collection.',
						},
						next: {
							type: 'string',
							description:
								'Link to retrieve information in the next page of the collection.',
						},
						prev: {
							type: 'string',
							description:
								'Link to retrieve information in the previous page of the collection.',
						},
						self: {
							type: 'string',
							description:
								'Link to retrieve information in the current page of the collection.',
						},
					},
					required: [],
				},
			},
			required: [],
		},
	},
	{
		appName: 'miro',
		appVersion: 2,
		endpointName: 'updateBoard',
		label: 'Update a board',
		description: 'Updates the name, description, policies, team, or project of a board.',
		context:
			'---\nname: updateBoard\ndescription: Updates the name, description, policies, team, or project of a board.\n---\n\nUpdates a board with PATCH semantics: only the fields you send are changed, omitted fields keep their current values.\n\n- Call the getBoard endpoint first when you need the current values, for example to change one policy setting and keep the others.\n- `description` is sent as is, without an empty-value guard, so an empty string (`""`) clears the board description. Miro accepts it (`minLength: 0`, `maxLength: 300`).\n- `teamId` and `projectId` move the board. Who may move boards depends on the plan (see the field help).\n- Annotated as idempotent and destructive: repeating the same call has no further effect, but it overwrites the existing values.\n\n[Miro REST API reference](https://developers.miro.com/reference/api-reference)\n',
		accounts: { miro: { scope: ['boards:write'] } },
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
				boardId: {
					type: 'string',
					description: 'Unique identifier (ID) of the board that you want to update.',
				},
				name: {
					type: 'string',
					description: 'Name of the board, from 1 to 60 characters.',
					minimum: 1,
					maximum: 60,
				},
				description: {
					type: 'string',
					description:
						'Description of the board, up to 300 characters. Send an empty string to clear the description.',
					maximum: 300,
				},
				policy: {
					type: 'object',
					description:
						'Defines the permissions policies and sharing policies for the board.',
					properties: {
						permissionsPolicy: {
							type: 'object',
							description: 'Defines the permissions policies for the board.',
							properties: {
								collaborationToolsStartAccess: {
									type: 'string',
									description:
										'Defines who can start or stop the timer, voting, video chat, screen sharing, and attention management. Others can only join. Default: `all_editors`. To change this value, contact Miro Customer Support.',
									default: '',
									enum: ['', 'all_editors', 'board_owners_and_coowners'],
								},
								copyAccess: {
									type: 'string',
									description:
										'Defines who can copy the board, copy objects, download images, and save the board as a template or PDF. Default: `anyone`.',
									default: '',
									enum: [
										'',
										'anyone',
										'team_members',
										'team_editors',
										'board_owner',
									],
								},
								sharingAccess: {
									type: 'string',
									description:
										'Defines who can change access and invite users to this board. Default: `team_members_with_editing_rights`. To change this value, contact Miro Customer Support.',
									default: '',
									enum: [
										'',
										'team_members_with_editing_rights',
										'owner_and_coowners',
									],
								},
							},
							required: [],
						},
						sharingPolicy: {
							type: 'object',
							description:
								'Defines the public-level, organization-level, and team-level access for the board. A user gets the highest access level that results from the public-level, team-level, organization-level, and direct sharing access.',
							properties: {
								access: {
									type: 'string',
									description:
										'Defines the public-level access to the board. Default: `private`.',
									default: '',
									enum: ['', 'private', 'view', 'edit', 'comment'],
								},
								inviteToAccountAndBoardLinkAccess: {
									type: 'string',
									description:
										'Defines the user role when inviting a user via the invite to team and board link. Default: `no_access`. For Enterprise users, the value is always `no_access` regardless of what you send.',
									default: '',
									enum: ['', 'viewer', 'commenter', 'editor', 'no_access'],
								},
								organizationAccess: {
									type: 'string',
									description:
										'Defines the organization-level access to the board. Default: `private`. If the board belongs to a team that is not part of an organization, the default value is always used.',
									default: '',
									enum: ['', 'private', 'view', 'comment', 'edit'],
								},
								teamAccess: {
									type: 'string',
									description:
										'Defines the team-level access to the board. Default: `edit` on the Free plan and `private` on other plans.',
									default: '',
									enum: ['', 'private', 'view', 'comment', 'edit'],
								},
							},
							required: [],
						},
					},
					required: [],
				},
				teamId: {
					type: 'string',
					description:
						'Unique identifier (ID) of the team to which the board is moved. On the Enterprise plan, Board Owners, Co-Owners, and Content Admins can move boards via the API. On other plans, only Board Owners can move boards between teams.',
				},
				projectId: {
					type: 'string',
					description:
						'Unique identifier (ID) of the project to which the board is moved. Projects have been renamed to Spaces in Miro; use the ID of the space. Projects are not available on the Free plan. On Starter and Edu plans, Team Admins must be direct Board Editors to move boards between projects of the same team.',
				},
			},
			required: ['boardId'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				id: { type: 'string', description: 'Unique identifier (ID) of the board.' },
				name: { type: 'string', description: 'Name of the board.' },
				description: { type: 'string', description: 'Description of the board.' },
				organization: {
					type: 'object',
					description:
						'Contains information about the organization with which the board is associated.',
					properties: {
						id: {
							type: 'string',
							description:
								'Unique identifier (ID) of the organization with which the board is associated.',
						},
						type: {
							type: 'string',
							description:
								'Type of the object that is returned. In this case, `type` returns `organization`.',
						},
					},
					required: [],
				},
				team: {
					type: 'object',
					description: 'Contains information about the team the board belongs to.',
					properties: {
						id: { type: 'string', description: 'Team ID.' },
						name: { type: 'string', description: 'Team name.' },
						picture: {
							type: 'object',
							description: 'Contains information about the team picture.',
							properties: {
								id: { type: 'number', description: 'ID of the picture.' },
								imageURL: { type: 'string', description: 'URL of the picture.' },
								originalUrl: {
									type: 'string',
									description: 'Original team picture URL for icon generation.',
								},
								type: {
									type: 'string',
									description: 'Type of the object returned.',
								},
							},
							required: [],
						},
						type: { type: 'string', description: 'Type of the object returned.' },
					},
					required: [],
				},
				project: {
					type: 'object',
					description:
						'Contains information about the project with which the board is associated.',
					properties: {
						id: {
							type: 'string',
							description: 'Unique identifier (ID) of the project.',
						},
					},
					required: [],
				},
				picture: {
					type: 'object',
					description: 'Contains information about the board picture.',
					properties: {
						id: { type: 'number', description: 'ID of the picture.' },
						imageURL: { type: 'string', description: 'URL of the picture.' },
						originalUrl: {
							type: 'string',
							description: 'Original team picture URL for icon generation.',
						},
						type: { type: 'string', description: 'Type of the object returned.' },
					},
					required: [],
				},
				policy: {
					type: 'object',
					description:
						'Defines the permissions policies and sharing policies for the board.',
					properties: {
						permissionsPolicy: {
							type: 'object',
							description: 'Defines the permissions policies for the board.',
							properties: {
								collaborationToolsStartAccess: {
									type: 'string',
									description:
										'Defines who can start or stop timer, voting, video chat, screen sharing, attention management. Others will only be able to join. To change the value for the `collaborationToolsStartAccess` parameter, contact Miro Customer Support. Possible values: `all_editors`, `board_owners_and_coowners`.',
								},
								copyAccess: {
									type: 'string',
									description:
										'Defines who can copy the board, copy objects, download images, and save the board as a template or PDF. Possible values: `anyone`, `team_members`, `team_editors`, `board_owner`.',
								},
								sharingAccess: {
									type: 'string',
									description:
										'Defines who can change access and invite users to this board. To change the value for the `sharingAccess` parameter, contact Miro Customer Support. Possible values: `team_members_with_editing_rights`, `owner_and_coowners`.',
								},
							},
							required: [],
						},
						sharingPolicy: {
							type: 'object',
							description:
								'Defines the public-level, organization-level, and team-level access for the board. The access level that a user gets depends on the highest level of access that results from considering the public-level, team-level, organization-level, and direct sharing access.',
							properties: {
								access: {
									type: 'string',
									description:
										'Defines the public-level access to the board. Possible values: `private`, `view`, `edit`, `comment`.',
								},
								accessPasswordRequired: {
									type: 'boolean',
									description:
										'Defines if a password is required to access the board.',
								},
								inviteToAccountAndBoardLinkAccess: {
									type: 'string',
									description:
										'Defines the user role when inviting a user via the invite to team and board link. For Enterprise users, the `inviteToAccountAndBoardLinkAccess` parameter is always set to `no_access`. Possible values: `viewer`, `commenter`, `editor`, `coowner`, `owner`, `guest`, `no_access`.',
								},
								organizationAccess: {
									type: 'string',
									description:
										'Defines the organization-level access to the board. If the board is created for a team that does not belong to an organization, the `organizationAccess` parameter is always set to the default value. Possible values: `private`, `view`, `comment`, `edit`.',
								},
								teamAccess: {
									type: 'string',
									description:
										'Defines the team-level access to the board. Possible values: `private`, `view`, `comment`, `edit`.',
								},
							},
							required: [],
						},
					},
					required: [],
				},
				viewLink: { type: 'string', description: 'URL to view the board.' },
				owner: {
					type: 'object',
					description: 'Contains information about the user who created the board.',
					properties: {
						id: { type: 'string', description: 'Unique identifier (ID) of the user.' },
						name: { type: 'string', description: 'Name of the user.' },
						type: {
							type: 'string',
							description:
								'Indicates the type of object returned. In this case, `type` returns `user`.',
						},
					},
					required: [],
				},
				currentUserMembership: {
					type: 'object',
					description:
						"Contains the current user's board membership details. The current user could be different from the board owner.",
					properties: {
						id: { type: 'string', description: 'Unique identifier (ID) of the user.' },
						name: { type: 'string', description: 'Name of the user.' },
						role: {
							type: 'string',
							description:
								'Role of the board member. Possible values: `viewer`, `commenter`, `editor`, `coowner`, `owner`.',
						},
						type: {
							type: 'string',
							description:
								'Type of the object that is returned. In this case, `type` returns `board_member`.',
						},
					},
					required: [],
				},
				createdAt: {
					type: 'string',
					description:
						'Date and time when the board was created. Format: UTC, adheres to [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601), includes a [trailing Z offset](https://en.wikipedia.org/wiki/ISO_8601#Coordinated_Universal_Time_(UTC)).',
				},
				createdBy: {
					type: 'object',
					description: 'Contains information about the user who created the board.',
					properties: {
						id: { type: 'string', description: 'Unique identifier (ID) of the user.' },
						name: { type: 'string', description: 'Name of the user.' },
						type: {
							type: 'string',
							description:
								'Indicates the type of object returned. In this case, `type` returns `user`.',
						},
					},
					required: [],
				},
				modifiedAt: {
					type: 'string',
					description:
						'Date and time when the board was last modified. Format: UTC, adheres to [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601), includes a [trailing Z offset](https://en.wikipedia.org/wiki/ISO_8601#Coordinated_Universal_Time_(UTC)).',
				},
				modifiedBy: {
					type: 'object',
					description: 'Contains information about the user who created the board.',
					properties: {
						id: { type: 'string', description: 'Unique identifier (ID) of the user.' },
						name: { type: 'string', description: 'Name of the user.' },
						type: {
							type: 'string',
							description:
								'Indicates the type of object returned. In this case, `type` returns `user`.',
						},
					},
					required: [],
				},
				links: {
					type: 'object',
					description: 'Contains applicable links for the board.',
					properties: {
						related: {
							type: 'string',
							description:
								'Link to obtain information about the board members associated with the board.',
						},
						self: {
							type: 'string',
							description: 'Link to obtain information about the current board.',
						},
					},
					required: [],
				},
				type: {
					type: 'string',
					description:
						'Type of the object that is returned. In this case, type returns `board`.',
				},
			},
			required: [],
		},
	},
];
