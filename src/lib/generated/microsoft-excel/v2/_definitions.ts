// Generated file. Do not edit by hand.
import type { EndpointDefinition } from '../../../shared.ts';

export const definitions: EndpointDefinition[] = [
	{
		appName: 'microsoft-excel',
		appVersion: 2,
		endpointName: 'addTable',
		label: 'Add a table',
		description: 'Creates a table from a range of cells.',
		context:
			"---\nname: addTable\ndescription: Creates a table from a range of cells.\n---\n\n# Add a table\n\nCreates a table over an existing range and returns it. Excel assigns the table name (`Table1`, `Table2`, ...); rename it with the updateTable endpoint.\n\nThe workbook is addressed by `driveId` and `itemId` of the file. For a file in the signed-in user's OneDrive, `driveId` is the `id` of `GET /v1.0/me/drive`; for a SharePoint or group library it is `parentReference.driveId` of the drive item. `itemId` is the `id` of the file's drive item; when you only know the file name, find it through the arbitraryCall endpoint with `GET /v1.0/drives/{driveId}/root/search(q='Book.xlsx')` (or `/v1.0/me/drive/root/search(...)` for the user's OneDrive), or list a folder with `GET /v1.0/drives/{driveId}/root/children`.\n\nInclude the sheet name in `address` so that the table lands on the intended worksheet.\n\n`hasHeaders` is required. Microsoft Graph accepts the call without it but treats the missing value as `false`: it inserts a generated header row (`Column1`, `Column2`, ...) and the first row of the range becomes data. Pass `true` when the first row holds the column names.\n\nWorkbook sessions: this endpoint does not create or close a session. To group several calls in one session, call the createWorkbookSession endpoint first, pass its `id` as `workbookSessionId` to every call, and finish with the closeWorkbookSession endpoint. Without `workbookSessionId` the call runs sessionless and Excel persists any change immediately.\n\nTransformations: the only one is the empty-input guard. An empty `workbookSessionId` (no value or an empty string) leaves the `workbook-session-id` header out of the request; `address` and `hasHeaders` are required and passed to Microsoft Graph as given.\n\nErrors: a failed call raises an error whose message is built from the Microsoft Graph error object as `[<HTTP status>] <error.code>: <error.message> (<innerError.code>) request-id: <innerError.request-id>`. The parenthesised inner code appears only when Graph sends one (workbook-engine errors), for example `[404] ItemNotFound: The requested resource doesn't exist. (itemNotFound) request-id: 227c3dd8-…`; a drive-level error reads `[404] itemNotFound: The resource could not be found. request-id: 4a886364-…`. Only `innerError.date` and `client-request-id` are left out.\n\nDocs: [Add a table (Microsoft Graph)](https://learn.microsoft.com/en-us/graph/api/tablecollection-add)\n",
		accounts: { azure: { scope: ['Files.ReadWrite'] } },
		annotations: {
			readOnlyHint: false,
			destructiveHint: false,
			idempotentHint: false,
			openWorldHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				driveId: {
					type: 'string',
					description:
						"The ID of the drive that holds the workbook. Take it from `parentReference.driveId` of the file's drive item, or from `GET /v1.0/me/drive` for the signed-in user's OneDrive.",
				},
				itemId: {
					type: 'string',
					description:
						"The drive item ID of the workbook file (`.xlsx` or `.xlsm`). It is the `id` of the file's drive item: find it with the arbitraryCall endpoint, for example `GET /v1.0/drives/{driveId}/root/search(q='Book.xlsx')` or `GET /v1.0/me/drive/root/search(q='Book.xlsx')`, or by listing a folder with `GET /v1.0/drives/{driveId}/root/children`.",
				},
				workbookSessionId: {
					type: 'string',
					description:
						'The session ID returned by the createWorkbookSession endpoint. Sent as the `workbook-session-id` header. Omit it to run the call without a session; Excel then persists the change immediately. Do not mix session and sessionless calls on one workbook: a change made in a session can take a while to show up in a sessionless call.',
				},
				address: {
					type: 'string',
					description:
						"The address of the range that becomes the table, including the sheet name, for example `Sheet1!A1:D10`. Quote the sheet name whenever it contains anything other than letters and digits, such as a space, a hyphen or `&`: `'My Sheet'!A1:D10`, `'report-2026'!A1:D10`; unquoted, such a name is rejected with `400`. Without a sheet name the currently active sheet is used.",
				},
				hasHeaders: {
					type: 'boolean',
					description:
						'Whether the first row of the range holds the column names. When `false`, Excel inserts a generated header row (`Column1`, `Column2`, ...) and shifts the data down by one row. Required: Microsoft Graph treats a missing value as `false`, which silently turns an intended header row into data.',
				},
			},
			required: ['driveId', 'itemId', 'address', 'hasHeaders'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				'@odata.context': {
					type: 'string',
					description: 'The OData metadata URL that describes the response.',
				},
				'@odata.type': {
					type: 'string',
					description:
						'The OData type of the resource, for example `#microsoft.graph.workbookTable`. May be absent.',
				},
				'@odata.id': {
					type: 'string',
					description: 'The OData entity reference of the resource. May be absent.',
				},
				id: {
					type: 'string',
					description:
						'The unique identifier of the table in the workbook. Stays the same when the table is renamed.',
				},
				name: { type: 'string', description: 'The name of the table.' },
				showHeaders: { type: 'boolean', description: 'Whether the header row is visible.' },
				showTotals: { type: 'boolean', description: 'Whether the total row is visible.' },
				style: {
					type: 'string',
					description:
						'The table style, for example `TableStyleMedium2`, or the name of a custom style of the workbook.',
				},
				highlightFirstColumn: {
					type: 'boolean',
					description: 'Whether the first column has special formatting.',
				},
				highlightLastColumn: {
					type: 'boolean',
					description: 'Whether the last column has special formatting.',
				},
				showBandedColumns: {
					type: 'boolean',
					description: 'Whether odd and even columns are highlighted differently.',
				},
				showBandedRows: {
					type: 'boolean',
					description: 'Whether odd and even rows are highlighted differently.',
				},
				showFilterButton: {
					type: 'boolean',
					description:
						'Whether the filter buttons are visible at the top of each column header.',
				},
				legacyId: {
					type: 'string',
					description:
						'A legacy identifier used by older Excel clients. Stays the same when the table is renamed.',
				},
			},
			required: [],
		},
	},
	{
		appName: 'microsoft-excel',
		appVersion: 2,
		endpointName: 'addTableColumn',
		label: 'Add a table column',
		description: 'Adds a column to a table.',
		context:
			"---\nname: addTableColumn\ndescription: Adds a column to a table.\n---\n\n# Add a table column\n\nAdds a column to a table and returns it. Provide `values` to fill the column in the same call, or leave it out to add an empty column and fill it later with the updateTableColumn endpoint.\n\nThe workbook is addressed by `driveId` and `itemId` of the file. For a file in the signed-in user's OneDrive, `driveId` is the `id` of `GET /v1.0/me/drive`; for a SharePoint or group library it is `parentReference.driveId` of the drive item. `itemId` is the `id` of the file's drive item; when you only know the file name, find it through the arbitraryCall endpoint with `GET /v1.0/drives/{driveId}/root/search(q='Book.xlsx')` (or `/v1.0/me/drive/root/search(...)` for the user's OneDrive), or list a folder with `GET /v1.0/drives/{driveId}/root/children`.\n\nWorkbook sessions: this endpoint does not create or close a session. To group several calls in one session, call the createWorkbookSession endpoint first, pass its `id` as `workbookSessionId` to every call, and finish with the closeWorkbookSession endpoint. Without `workbookSessionId` the call runs sessionless and Excel persists any change immediately.\n\nTransformations: the only one is the empty-input guard. An empty `workbookSessionId` (no value or an empty string) leaves the `workbook-session-id` header out of the request. `values` is left out when it is empty (no value, an empty string, an empty array, or rows that are all empty); a non-empty array is sent exactly as given, including `\"\"` and `null` cells. `name` and `index` are left out when empty and sent as given otherwise, including `0`. Everything else is passed to Microsoft Graph as given.\n\nErrors: a failed call raises an error whose message is built from the Microsoft Graph error object as `[<HTTP status>] <error.code>: <error.message> (<innerError.code>) request-id: <innerError.request-id>`. The parenthesised inner code appears only when Graph sends one (workbook-engine errors), for example `[404] ItemNotFound: The requested resource doesn't exist. (itemNotFound) request-id: 227c3dd8-…`; a drive-level error reads `[404] itemNotFound: The resource could not be found. request-id: 4a886364-…`. Only `innerError.date` and `client-request-id` are left out.\n\nDocs: [Add a table column (Microsoft Graph)](https://learn.microsoft.com/en-us/graph/api/table-post-columns)\n",
		accounts: { azure: { scope: ['Files.ReadWrite'] } },
		annotations: {
			readOnlyHint: false,
			destructiveHint: false,
			idempotentHint: false,
			openWorldHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				driveId: {
					type: 'string',
					description:
						"The ID of the drive that holds the workbook. Take it from `parentReference.driveId` of the file's drive item, or from `GET /v1.0/me/drive` for the signed-in user's OneDrive.",
				},
				itemId: {
					type: 'string',
					description:
						"The drive item ID of the workbook file (`.xlsx` or `.xlsm`). It is the `id` of the file's drive item: find it with the arbitraryCall endpoint, for example `GET /v1.0/drives/{driveId}/root/search(q='Book.xlsx')` or `GET /v1.0/me/drive/root/search(q='Book.xlsx')`, or by listing a folder with `GET /v1.0/drives/{driveId}/root/children`.",
				},
				workbookSessionId: {
					type: 'string',
					description:
						'The session ID returned by the createWorkbookSession endpoint. Sent as the `workbook-session-id` header. Omit it to run the call without a session; Excel then persists the change immediately. Do not mix session and sessionless calls on one workbook: a change made in a session can take a while to show up in a sessionless call.',
				},
				tableIdOrName: {
					type: 'string',
					description:
						'The ID or the name of the table, for example `Table1`. Table names are unique within the workbook.',
				},
				name: {
					type: 'string',
					description:
						'The name of the new column (its header cell). When omitted, Excel generates one (`Column1`, `Column2`, ...).',
				},
				index: {
					type: 'number',
					description:
						'The zero-based position of the new column within the table. Columns to the right move right. Omit it to append at the end.',
				},
				values: {
					type: 'array',
					description:
						'A two-dimensional array with one value per cell of the column, header first, one inner array per cell, for example `[["Price"], [1.5], [2]]`. Must match the number of rows of the table including the header.',
					items: {
						type: 'array',
						description: 'One row of the range: the cells in column order.',
						items: {
							description:
								'A raw cell value: text, number, boolean, a formula string starting with `=`, or an empty string to clear the cell.',
						},
					},
				},
			},
			required: ['driveId', 'itemId', 'tableIdOrName'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				'@odata.context': {
					type: 'string',
					description: 'The OData metadata URL that describes the response.',
				},
				'@odata.type': {
					type: 'string',
					description:
						'The OData type of the resource, for example `#microsoft.graph.workbookTableColumn`. May be absent.',
				},
				'@odata.id': {
					type: 'string',
					description: 'The OData entity reference of the resource. May be absent.',
				},
				id: {
					type: 'string',
					description: 'The unique identifier of the column within the table.',
				},
				index: {
					type: 'number',
					description:
						'The zero-based index of the column within the columns collection of the table.',
				},
				name: { type: 'string', description: 'The name of the table column.' },
				values: {
					type: 'array',
					description:
						'A two-dimensional array with the raw value of each cell of the column, header and total rows included: a string, a number or a boolean. A cell with an error returns the error string.',
					items: {
						type: 'array',
						description: 'One row of the range: the cells in column order.',
						items: {
							description:
								'A raw cell value: text, number, boolean, or an empty string for an empty cell.',
						},
					},
				},
			},
			required: [],
		},
	},
	{
		appName: 'microsoft-excel',
		appVersion: 2,
		endpointName: 'addTableRow',
		label: 'Add a table row',
		description: 'Adds a row to a table addressed directly on the workbook.',
		context:
			"---\nname: addTableRow\ndescription: Adds a row to a table addressed directly on the workbook.\n---\n\n# Add a table row\n\nAdds one or more rows to a table addressed directly on the workbook by `tableIdOrName` (table names are unique within a workbook). The addWorksheetTableRow endpoint does the same for a table addressed through its worksheet; pick the one that matches the identifiers you have.\n\nThe workbook is addressed by `driveId` and `itemId` of the file. For a file in the signed-in user's OneDrive, `driveId` is the `id` of `GET /v1.0/me/drive`; for a SharePoint or group library it is `parentReference.driveId` of the drive item. `itemId` is the `id` of the file's drive item; when you only know the file name, find it through the arbitraryCall endpoint with `GET /v1.0/drives/{driveId}/root/search(q='Book.xlsx')` (or `/v1.0/me/drive/root/search(...)` for the user's OneDrive), or list a folder with `GET /v1.0/drives/{driveId}/root/children`.\n\n`values` must have one value per table column; get the column order from the listTableColumns endpoint. Batch several rows in one call rather than adding them one by one. The response describes the first added row only (`index` of that row and one inner array in `values`), even when several rows were added. Microsoft Graph may answer with `504` under load; repeat the request in that case.\n\nWorkbook sessions: this endpoint does not create or close a session. To group several calls in one session, call the createWorkbookSession endpoint first, pass its `id` as `workbookSessionId` to every call, and finish with the closeWorkbookSession endpoint. Without `workbookSessionId` the call runs sessionless and Excel persists any change immediately.\n\nTransformations: the only one is the empty-input guard. An empty optional input (no value or an empty string) is left out of the request: the `workbook-session-id` header when `workbookSessionId` is empty, and each optional body property when its input is empty. `false`, `0`, `[]` and `{}` are sent as given. Everything else is passed to Microsoft Graph as given.\n\nErrors: a failed call raises an error whose message is built from the Microsoft Graph error object as `[<HTTP status>] <error.code>: <error.message> (<innerError.code>) request-id: <innerError.request-id>`. The parenthesised inner code appears only when Graph sends one (workbook-engine errors), for example `[404] ItemNotFound: The requested resource doesn't exist. (itemNotFound) request-id: 227c3dd8-…`; a drive-level error reads `[404] itemNotFound: The resource could not be found. request-id: 4a886364-…`. Only `innerError.date` and `client-request-id` are left out.\n\nDocs: [Add a table row (Microsoft Graph)](https://learn.microsoft.com/en-us/graph/api/table-post-rows)\n",
		accounts: { azure: { scope: ['Files.ReadWrite'] } },
		annotations: {
			readOnlyHint: false,
			destructiveHint: false,
			idempotentHint: false,
			openWorldHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				driveId: {
					type: 'string',
					description:
						"The ID of the drive that holds the workbook. Take it from `parentReference.driveId` of the file's drive item, or from `GET /v1.0/me/drive` for the signed-in user's OneDrive.",
				},
				itemId: {
					type: 'string',
					description:
						"The drive item ID of the workbook file (`.xlsx` or `.xlsm`). It is the `id` of the file's drive item: find it with the arbitraryCall endpoint, for example `GET /v1.0/drives/{driveId}/root/search(q='Book.xlsx')` or `GET /v1.0/me/drive/root/search(q='Book.xlsx')`, or by listing a folder with `GET /v1.0/drives/{driveId}/root/children`.",
				},
				workbookSessionId: {
					type: 'string',
					description:
						'The session ID returned by the createWorkbookSession endpoint. Sent as the `workbook-session-id` header. Omit it to run the call without a session; Excel then persists the change immediately. Do not mix session and sessionless calls on one workbook: a change made in a session can take a while to show up in a sessionless call.',
				},
				tableIdOrName: {
					type: 'string',
					description:
						'The ID or the name of the table, for example `Table1`. Table names are unique within the workbook.',
				},
				values: {
					type: 'array',
					description:
						'A two-dimensional array of raw cell values, one inner array per row, with one value per table column, for example `[["Pen", 3, 1.5]]`. Several inner arrays add several rows in one call. The response returns the first added row only.',
					items: {
						type: 'array',
						description: 'One row of the range: the cells in column order.',
						items: {
							description:
								'A raw cell value: text, number, boolean, a formula string starting with `=`, or an empty string to clear the cell.',
						},
					},
				},
				index: {
					type: 'number',
					description:
						'The zero-based position of the new row within the data rows. Rows below it move down. Omit it to append at the end of the table.',
				},
			},
			required: ['driveId', 'itemId', 'tableIdOrName', 'values'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				'@odata.context': {
					type: 'string',
					description: 'The OData metadata URL that describes the response.',
				},
				'@odata.type': {
					type: 'string',
					description:
						'The OData type of the resource, for example `#microsoft.graph.workbookTableRow`. May be absent.',
				},
				'@odata.id': {
					type: 'string',
					description: 'The OData entity reference of the resource. May be absent.',
				},
				index: {
					type: 'number',
					description:
						'The zero-based index of the row within the rows collection of the table.',
				},
				values: {
					type: 'array',
					description:
						'A two-dimensional array with the raw value of each cell of the row: a string, a number or a boolean. A cell with an error returns the error string.',
					items: {
						type: 'array',
						description: 'One row of the range: the cells in column order.',
						items: {
							description:
								'A raw cell value: text, number, boolean, or an empty string for an empty cell.',
						},
					},
				},
			},
			required: [],
		},
	},
	{
		appName: 'microsoft-excel',
		appVersion: 2,
		endpointName: 'addWorksheet',
		label: 'Add a worksheet',
		description: 'Adds a new worksheet to a workbook.',
		context:
			"---\nname: addWorksheet\ndescription: Adds a new worksheet to a workbook.\n---\n\n# Add a worksheet\n\nAdds a worksheet at the end of the workbook and returns it. The new worksheet is empty; write its first rows with the updateWorksheetRange endpoint.\n\nThe workbook is addressed by `driveId` and `itemId` of the file. For a file in the signed-in user's OneDrive, `driveId` is the `id` of `GET /v1.0/me/drive`; for a SharePoint or group library it is `parentReference.driveId` of the drive item. `itemId` is the `id` of the file's drive item; when you only know the file name, find it through the arbitraryCall endpoint with `GET /v1.0/drives/{driveId}/root/search(q='Book.xlsx')` (or `/v1.0/me/drive/root/search(...)` for the user's OneDrive), or list a folder with `GET /v1.0/drives/{driveId}/root/children`.\n\nWorkbook sessions: this endpoint does not create or close a session. To group several calls in one session, call the createWorkbookSession endpoint first, pass its `id` as `workbookSessionId` to every call, and finish with the closeWorkbookSession endpoint. Without `workbookSessionId` the call runs sessionless and Excel persists any change immediately.\n\nTransformations: the only one is the empty-input guard. An empty optional input (no value or an empty string) is left out of the request: the `workbook-session-id` header when `workbookSessionId` is empty, and each optional body property when its input is empty (`name` here; Excel then names the sheet itself). `false`, `0`, `[]` and `{}` are sent as given. Everything else is passed to Microsoft Graph as given.\n\nErrors: a failed call raises an error whose message is built from the Microsoft Graph error object as `[<HTTP status>] <error.code>: <error.message> (<innerError.code>) request-id: <innerError.request-id>`. The parenthesised inner code appears only when Graph sends one (workbook-engine errors), for example `[404] ItemNotFound: The requested resource doesn't exist. (itemNotFound) request-id: 227c3dd8-…`; a drive-level error reads `[404] itemNotFound: The resource could not be found. request-id: 4a886364-…`. Only `innerError.date` and `client-request-id` are left out.\n\nDocs: [Add a worksheet (Microsoft Graph)](https://learn.microsoft.com/en-us/graph/api/worksheetcollection-add)\n",
		accounts: { azure: { scope: ['Files.ReadWrite'] } },
		annotations: {
			readOnlyHint: false,
			destructiveHint: false,
			idempotentHint: false,
			openWorldHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				driveId: {
					type: 'string',
					description:
						"The ID of the drive that holds the workbook. Take it from `parentReference.driveId` of the file's drive item, or from `GET /v1.0/me/drive` for the signed-in user's OneDrive.",
				},
				itemId: {
					type: 'string',
					description:
						"The drive item ID of the workbook file (`.xlsx` or `.xlsm`). It is the `id` of the file's drive item: find it with the arbitraryCall endpoint, for example `GET /v1.0/drives/{driveId}/root/search(q='Book.xlsx')` or `GET /v1.0/me/drive/root/search(q='Book.xlsx')`, or by listing a folder with `GET /v1.0/drives/{driveId}/root/children`.",
				},
				workbookSessionId: {
					type: 'string',
					description:
						'The session ID returned by the createWorkbookSession endpoint. Sent as the `workbook-session-id` header. Omit it to run the call without a session; Excel then persists the change immediately. Do not mix session and sessionless calls on one workbook: a change made in a session can take a while to show up in a sessionless call.',
				},
				name: {
					type: 'string',
					description:
						'The name of the new worksheet. Must be unique in the workbook. When omitted, Excel picks the name (`Sheet2`, `Sheet3`, ...).',
				},
			},
			required: ['driveId', 'itemId'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				'@odata.context': {
					type: 'string',
					description: 'The OData metadata URL that describes the response.',
				},
				'@odata.type': {
					type: 'string',
					description:
						'The OData type of the resource, for example `#microsoft.graph.workbookWorksheet`. May be absent.',
				},
				'@odata.id': {
					type: 'string',
					description: 'The OData entity reference of the resource. May be absent.',
				},
				id: {
					type: 'string',
					description:
						'The unique identifier of the worksheet in the workbook. Stays the same when the worksheet is renamed or moved.',
				},
				name: { type: 'string', description: 'The display name of the worksheet.' },
				position: {
					type: 'number',
					description: 'The zero-based position of the worksheet within the workbook.',
				},
				visibility: {
					type: 'string',
					description:
						'The visibility of the worksheet: `Visible`, `Hidden` or `VeryHidden`.',
				},
			},
			required: [],
		},
	},
	{
		appName: 'microsoft-excel',
		appVersion: 2,
		endpointName: 'addWorksheetTableRow',
		label: 'Add a table row on a worksheet',
		description: 'Adds a row to a table addressed through its worksheet.',
		context:
			"---\nname: addWorksheetTableRow\ndescription: Adds a row to a table addressed through its worksheet.\n---\n\n# Add a table row on a worksheet\n\nAdds one or more rows to a table that is addressed through its worksheet (`worksheetIdOrName` and `tableIdOrName`). The addTableRow endpoint does the same for a table addressed directly on the workbook; pick the one that matches the identifiers you have.\n\nThe workbook is addressed by `driveId` and `itemId` of the file. For a file in the signed-in user's OneDrive, `driveId` is the `id` of `GET /v1.0/me/drive`; for a SharePoint or group library it is `parentReference.driveId` of the drive item. `itemId` is the `id` of the file's drive item; when you only know the file name, find it through the arbitraryCall endpoint with `GET /v1.0/drives/{driveId}/root/search(q='Book.xlsx')` (or `/v1.0/me/drive/root/search(...)` for the user's OneDrive), or list a folder with `GET /v1.0/drives/{driveId}/root/children`.\n\n`values` must have one value per table column; get the column order from the listTableColumns endpoint. Batch several rows in one call rather than adding them one by one. The response describes the first added row only (`index` of that row and one inner array in `values`), even when several rows were added. Microsoft Graph may answer with `504` under load; repeat the request in that case.\n\nWorkbook sessions: this endpoint does not create or close a session. To group several calls in one session, call the createWorkbookSession endpoint first, pass its `id` as `workbookSessionId` to every call, and finish with the closeWorkbookSession endpoint. Without `workbookSessionId` the call runs sessionless and Excel persists any change immediately.\n\nTransformations: the only one is the empty-input guard. An empty optional input (no value or an empty string) is left out of the request: the `workbook-session-id` header when `workbookSessionId` is empty, and each optional body property when its input is empty. `false`, `0`, `[]` and `{}` are sent as given. Everything else is passed to Microsoft Graph as given.\n\nErrors: a failed call raises an error whose message is built from the Microsoft Graph error object as `[<HTTP status>] <error.code>: <error.message> (<innerError.code>) request-id: <innerError.request-id>`. The parenthesised inner code appears only when Graph sends one (workbook-engine errors), for example `[404] ItemNotFound: The requested resource doesn't exist. (itemNotFound) request-id: 227c3dd8-…`; a drive-level error reads `[404] itemNotFound: The resource could not be found. request-id: 4a886364-…`. Only `innerError.date` and `client-request-id` are left out.\n\nDocs: [Add a table row on a worksheet (Microsoft Graph)](https://learn.microsoft.com/en-us/graph/api/table-post-rows)\n",
		accounts: { azure: { scope: ['Files.ReadWrite'] } },
		annotations: {
			readOnlyHint: false,
			destructiveHint: false,
			idempotentHint: false,
			openWorldHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				driveId: {
					type: 'string',
					description:
						"The ID of the drive that holds the workbook. Take it from `parentReference.driveId` of the file's drive item, or from `GET /v1.0/me/drive` for the signed-in user's OneDrive.",
				},
				itemId: {
					type: 'string',
					description:
						"The drive item ID of the workbook file (`.xlsx` or `.xlsm`). It is the `id` of the file's drive item: find it with the arbitraryCall endpoint, for example `GET /v1.0/drives/{driveId}/root/search(q='Book.xlsx')` or `GET /v1.0/me/drive/root/search(q='Book.xlsx')`, or by listing a folder with `GET /v1.0/drives/{driveId}/root/children`.",
				},
				workbookSessionId: {
					type: 'string',
					description:
						'The session ID returned by the createWorkbookSession endpoint. Sent as the `workbook-session-id` header. Omit it to run the call without a session; Excel then persists the change immediately. Do not mix session and sessionless calls on one workbook: a change made in a session can take a while to show up in a sessionless call.',
				},
				worksheetIdOrName: {
					type: 'string',
					description:
						'The ID or the display name of the worksheet, for example `Sheet1` or `{00000000-0001-0000-0000-000000000000}`. A name that contains `#` cannot be sent in the URL; address such a sheet by its `{GUID}` ID (from the listWorksheets endpoint).',
				},
				tableIdOrName: {
					type: 'string',
					description:
						'The ID or the name of the table, for example `Table1`. Table names are unique within the workbook.',
				},
				values: {
					type: 'array',
					description:
						'A two-dimensional array of raw cell values, one inner array per row, with one value per table column, for example `[["Pen", 3, 1.5]]`. Several inner arrays add several rows in one call. The response returns the first added row only.',
					items: {
						type: 'array',
						description: 'One row of the range: the cells in column order.',
						items: {
							description:
								'A raw cell value: text, number, boolean, a formula string starting with `=`, or an empty string to clear the cell.',
						},
					},
				},
				index: {
					type: 'number',
					description:
						'The zero-based position of the new row within the data rows. Rows below it move down. Omit it to append at the end of the table.',
				},
			},
			required: ['driveId', 'itemId', 'worksheetIdOrName', 'tableIdOrName', 'values'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				'@odata.context': {
					type: 'string',
					description: 'The OData metadata URL that describes the response.',
				},
				'@odata.type': {
					type: 'string',
					description:
						'The OData type of the resource, for example `#microsoft.graph.workbookTableRow`. May be absent.',
				},
				'@odata.id': {
					type: 'string',
					description: 'The OData entity reference of the resource. May be absent.',
				},
				index: {
					type: 'number',
					description:
						'The zero-based index of the row within the rows collection of the table.',
				},
				values: {
					type: 'array',
					description:
						'A two-dimensional array with the raw value of each cell of the row: a string, a number or a boolean. A cell with an error returns the error string.',
					items: {
						type: 'array',
						description: 'One row of the range: the cells in column order.',
						items: {
							description:
								'A raw cell value: text, number, boolean, or an empty string for an empty cell.',
						},
					},
				},
			},
			required: [],
		},
	},
	{
		appName: 'microsoft-excel',
		appVersion: 2,
		endpointName: 'arbitraryCall',
		label: 'Arbitrary call',
		description: 'Performs an arbitrary authorized API call.',
		context:
			"---\nname: arbitraryCall\ndescription: Performs an arbitrary authorized API call.\n---\n\n# Arbitrary call\n\nSends one HTTP request to Microsoft Graph. The base URL is hardcoded to `https://graph.microsoft.com`. Put the versioned path in `url`, for example `/v1.0/me`.\n\nUses the Microsoft 365 Excel connection. This endpoint adds no extra scope.\n\nCheap read: method `GET`, url `/v1.0/me`, no body and no query string.\n\nErrors: a failed call raises an error whose message is built from the Microsoft Graph error object as `[<HTTP status>] <error.code>: <error.message> (<innerError.code>) request-id: <innerError.request-id>`. The parenthesised inner code appears only when Graph sends one (workbook-engine errors), for example `[404] ItemNotFound: The requested resource doesn't exist. (itemNotFound) request-id: 227c3dd8-…`; a drive-level error reads `[404] itemNotFound: The resource could not be found. request-id: 4a886364-…`. Only `innerError.date` and `client-request-id` are left out.\n\nDocs: [Excel REST API in Microsoft Graph](https://learn.microsoft.com/en-us/graph/api/resources/excel)\n\n`qs` becomes the query string. `body` is the JSON body and is ignored for `GET`. Do not send an Authorization header; the connection adds it. On `POST`, `PUT` and `PATCH` requests send the header `Content-Type: application/json` explicitly in `headers`; the default is not applied when `headers` is omitted.\n\nTo follow an `@odata.nextLink` returned by a list call, strip `https://graph.microsoft.com` from it and pass only the remaining path and query string in `url`, for example `/v1.0/drives/{driveId}/items/{itemId}/workbook/worksheets?$skip=20`.\n\nIf a call needs a workbook session, send header `workbook-session-id` in `headers`. The header name is matched case-insensitively, its value is masked in the execution log, and it is sent to Microsoft Graph unchanged; when several entries carry that name the last one is used. This endpoint does not create a session; the createWorkbookSession endpoint does.",
		accounts: { azure: { scope: [] } },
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
						'Enter a path relative to `https://graph.microsoft.com`, e.g.`/v1.0/me`',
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
						'The HTTP request query body. This input will be ignored if the HTTP request method is `GET`.',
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
		appName: 'microsoft-excel',
		appVersion: 2,
		endpointName: 'closeWorkbookSession',
		label: 'Close a workbook session',
		description: 'Closes an existing workbook session.',
		context:
			"---\nname: closeWorkbookSession\ndescription: Closes an existing workbook session.\n---\n\n# Close a workbook session\n\nCloses the workbook session identified by `workbookSessionId`. Returns an empty response on success.\n\nThe workbook is addressed by `driveId` and `itemId` of the file. For a file in the signed-in user's OneDrive, `driveId` is the `id` of `GET /v1.0/me/drive`; for a SharePoint or group library it is `parentReference.driveId` of the drive item. `itemId` is the `id` of the file's drive item; when you only know the file name, find it through the arbitraryCall endpoint with `GET /v1.0/drives/{driveId}/root/search(q='Book.xlsx')` (or `/v1.0/me/drive/root/search(...)` for the user's OneDrive), or list a folder with `GET /v1.0/drives/{driveId}/root/children`.\n\nClose every session you opened with the createWorkbookSession endpoint once the sequence of calls is finished. Closing a session a second time succeeds with the same empty response; it is using a closed or expired session on another endpoint that fails, with `[400] InvalidSession: The target session is invalid. (invalidSessionReCreatable)`. The call is marked destructive because it ends the session for good: a session created with `persistChanges: false` loses every change made in it when it closes. It is idempotent: a repeat has no further effect.\n\nTransformations: none. The `workbook-session-id` header is sent as given.\n\nErrors: a failed call raises an error whose message is built from the Microsoft Graph error object as `[<HTTP status>] <error.code>: <error.message> (<innerError.code>) request-id: <innerError.request-id>`. The parenthesised inner code appears only when Graph sends one (workbook-engine errors), for example `[404] ItemNotFound: The requested resource doesn't exist. (itemNotFound) request-id: 227c3dd8-…`; a drive-level error reads `[404] itemNotFound: The resource could not be found. request-id: 4a886364-…`. Only `innerError.date` and `client-request-id` are left out.\n\nDocs: [Close a workbook session (Microsoft Graph)](https://learn.microsoft.com/en-us/graph/api/workbook-closesession)\n",
		accounts: { azure: { scope: ['Files.ReadWrite'] } },
		annotations: {
			readOnlyHint: false,
			destructiveHint: true,
			idempotentHint: true,
			openWorldHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				driveId: {
					type: 'string',
					description:
						"The ID of the drive that holds the workbook. Take it from `parentReference.driveId` of the file's drive item, or from `GET /v1.0/me/drive` for the signed-in user's OneDrive.",
				},
				itemId: {
					type: 'string',
					description:
						"The drive item ID of the workbook file (`.xlsx` or `.xlsm`). It is the `id` of the file's drive item: find it with the arbitraryCall endpoint, for example `GET /v1.0/drives/{driveId}/root/search(q='Book.xlsx')` or `GET /v1.0/me/drive/root/search(q='Book.xlsx')`, or by listing a folder with `GET /v1.0/drives/{driveId}/root/children`.",
				},
				workbookSessionId: {
					type: 'string',
					description:
						'The session ID returned by the createWorkbookSession endpoint. Sent as the `workbook-session-id` header.',
				},
			},
			required: ['driveId', 'itemId', 'workbookSessionId'],
		},
		outputSchema: { type: 'object', properties: {}, required: [] },
	},
	{
		appName: 'microsoft-excel',
		appVersion: 2,
		endpointName: 'createWorkbookSession',
		label: 'Create a workbook session',
		description: 'Creates a new session on a workbook so that several calls can share it.',
		context:
			"---\nname: createWorkbookSession\ndescription: Creates a new session on a workbook so that several calls can share it.\n---\n\n# Create a workbook session\n\nCreates a workbook session and returns its `id`. A session is optional for every other endpoint of this app, but it speeds up a sequence of calls and lets you choose between persisting changes (`persistChanges: true`, the default when the input is omitted) and working on a temporary copy (`persistChanges: false`).\n\nThe workbook is addressed by `driveId` and `itemId` of the file. For a file in the signed-in user's OneDrive, `driveId` is the `id` of `GET /v1.0/me/drive`; for a SharePoint or group library it is `parentReference.driveId` of the drive item. `itemId` is the `id` of the file's drive item; when you only know the file name, find it through the arbitraryCall endpoint with `GET /v1.0/drives/{driveId}/root/search(q='Book.xlsx')` (or `/v1.0/me/drive/root/search(...)` for the user's OneDrive), or list a folder with `GET /v1.0/drives/{driveId}/root/children`.\n\nPass the returned `id` as `workbookSessionId` to the other workbook endpoints, and close the session with the closeWorkbookSession endpoint when you are done. Sessions expire on their own after a period of inactivity.\n\nChanges made inside a session are not immediately visible to calls made without `workbookSessionId`: a worksheet added in a session answered `404` to a sessionless read seconds later and appeared about a minute after. Stay in one mode for a workbook (all calls in the session, or none), or close the session before reading without it.\n\nGraph may answer with `504` when the workbook is large; repeat the request in that case.\n\nTransformations: the only one is the empty-input guard. An empty `persistChanges` (no value) is left out of the body and Microsoft Graph then creates a persistent session (the response shows `persistChanges: true`). `false` is sent as given. Everything else is passed to Microsoft Graph as given.\n\nErrors: a failed call raises an error whose message is built from the Microsoft Graph error object as `[<HTTP status>] <error.code>: <error.message> (<innerError.code>) request-id: <innerError.request-id>`. The parenthesised inner code appears only when Graph sends one (workbook-engine errors), for example `[404] ItemNotFound: The requested resource doesn't exist. (itemNotFound) request-id: 227c3dd8-…`; a drive-level error reads `[404] itemNotFound: The resource could not be found. request-id: 4a886364-…`. Only `innerError.date` and `client-request-id` are left out.\n\nDocs: [Create a workbook session (Microsoft Graph)](https://learn.microsoft.com/en-us/graph/api/workbook-createsession)\n",
		accounts: { azure: { scope: ['Files.ReadWrite'] } },
		annotations: {
			readOnlyHint: false,
			destructiveHint: false,
			idempotentHint: false,
			openWorldHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				driveId: {
					type: 'string',
					description:
						"The ID of the drive that holds the workbook. Take it from `parentReference.driveId` of the file's drive item, or from `GET /v1.0/me/drive` for the signed-in user's OneDrive.",
				},
				itemId: {
					type: 'string',
					description:
						"The drive item ID of the workbook file (`.xlsx` or `.xlsm`). It is the `id` of the file's drive item: find it with the arbitraryCall endpoint, for example `GET /v1.0/drives/{driveId}/root/search(q='Book.xlsx')` or `GET /v1.0/me/drive/root/search(q='Book.xlsx')`, or by listing a folder with `GET /v1.0/drives/{driveId}/root/children`.",
				},
				persistChanges: {
					type: 'boolean',
					description:
						'Whether changes made in the session are saved to the file. `true` creates a persistent session. `false` creates a non-persistent session whose changes are discarded when the session expires, useful for calculations or analysis that must not alter the file. Omitted, the session is persistent (`true`).',
				},
			},
			required: ['driveId', 'itemId'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				'@odata.context': {
					type: 'string',
					description: 'The OData metadata URL that describes the response.',
				},
				id: {
					type: 'string',
					description:
						'The session ID. Pass it as `workbookSessionId` to the other workbook endpoints and to the closeWorkbookSession endpoint.',
				},
				persistChanges: {
					type: 'boolean',
					description: 'Whether changes made in this session are saved to the file.',
				},
			},
			required: [],
		},
	},
	{
		appName: 'microsoft-excel',
		appVersion: 2,
		endpointName: 'deleteTable',
		label: 'Delete a table',
		description: 'Deletes a table and its cells from a workbook.',
		context:
			"---\nname: deleteTable\ndescription: Deletes a table and its cells from a workbook.\n---\n\n# Delete a table\n\nDeletes the table together with its cells: the header row, the data rows and their values are removed from the worksheet (the used range shrinks accordingly). This is not a \"convert to range\"; to keep the values, read them with the getWorksheetRange endpoint first. The deletion cannot be undone. Returns an empty response on success.\n\nThe workbook is addressed by `driveId` and `itemId` of the file. For a file in the signed-in user's OneDrive, `driveId` is the `id` of `GET /v1.0/me/drive`; for a SharePoint or group library it is `parentReference.driveId` of the drive item. `itemId` is the `id` of the file's drive item; when you only know the file name, find it through the arbitraryCall endpoint with `GET /v1.0/drives/{driveId}/root/search(q='Book.xlsx')` (or `/v1.0/me/drive/root/search(...)` for the user's OneDrive), or list a folder with `GET /v1.0/drives/{driveId}/root/children`.\n\nWorkbook sessions: this endpoint does not create or close a session. To group several calls in one session, call the createWorkbookSession endpoint first, pass its `id` as `workbookSessionId` to every call, and finish with the closeWorkbookSession endpoint. Without `workbookSessionId` the call runs sessionless and Excel persists any change immediately.\n\nTransformations: the only one is the empty-input guard. An empty `workbookSessionId` (no value or an empty string) leaves the `workbook-session-id` header out of the request; everything else is passed to Microsoft Graph as given.\n\nErrors: a failed call raises an error whose message is built from the Microsoft Graph error object as `[<HTTP status>] <error.code>: <error.message> (<innerError.code>) request-id: <innerError.request-id>`. The parenthesised inner code appears only when Graph sends one (workbook-engine errors), for example `[404] ItemNotFound: The requested resource doesn't exist. (itemNotFound) request-id: 227c3dd8-…`; a drive-level error reads `[404] itemNotFound: The resource could not be found. request-id: 4a886364-…`. Only `innerError.date` and `client-request-id` are left out.\n\nDocs: [Delete a table (Microsoft Graph)](https://learn.microsoft.com/en-us/graph/api/table-delete)\n",
		accounts: { azure: { scope: ['Files.ReadWrite'] } },
		annotations: {
			readOnlyHint: false,
			destructiveHint: true,
			idempotentHint: true,
			openWorldHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				driveId: {
					type: 'string',
					description:
						"The ID of the drive that holds the workbook. Take it from `parentReference.driveId` of the file's drive item, or from `GET /v1.0/me/drive` for the signed-in user's OneDrive.",
				},
				itemId: {
					type: 'string',
					description:
						"The drive item ID of the workbook file (`.xlsx` or `.xlsm`). It is the `id` of the file's drive item: find it with the arbitraryCall endpoint, for example `GET /v1.0/drives/{driveId}/root/search(q='Book.xlsx')` or `GET /v1.0/me/drive/root/search(q='Book.xlsx')`, or by listing a folder with `GET /v1.0/drives/{driveId}/root/children`.",
				},
				workbookSessionId: {
					type: 'string',
					description:
						'The session ID returned by the createWorkbookSession endpoint. Sent as the `workbook-session-id` header. Omit it to run the call without a session; Excel then persists the change immediately. Do not mix session and sessionless calls on one workbook: a change made in a session can take a while to show up in a sessionless call.',
				},
				tableIdOrName: {
					type: 'string',
					description:
						'The ID or the name of the table, for example `Table1`. Table names are unique within the workbook.',
				},
			},
			required: ['driveId', 'itemId', 'tableIdOrName'],
		},
		outputSchema: { type: 'object', properties: {}, required: [] },
	},
	{
		appName: 'microsoft-excel',
		appVersion: 2,
		endpointName: 'deleteWorksheetRange',
		label: 'Delete a worksheet range',
		description: 'Deletes the cells of a range of a worksheet and shifts the remaining cells.',
		context:
			"---\nname: deleteWorksheetRange\ndescription: Deletes the cells of a range of a worksheet and shifts the remaining cells.\n---\n\n# Delete a worksheet range\n\nDeletes the cells of the given address. With `shift: Up` the rows below move up (delete a row by giving its full data width, for example `A5:D5`); with `shift: Left` the columns to the right move left. Returns an empty response on success.\n\nThe workbook is addressed by `driveId` and `itemId` of the file. For a file in the signed-in user's OneDrive, `driveId` is the `id` of `GET /v1.0/me/drive`; for a SharePoint or group library it is `parentReference.driveId` of the drive item. `itemId` is the `id` of the file's drive item; when you only know the file name, find it through the arbitraryCall endpoint with `GET /v1.0/drives/{driveId}/root/search(q='Book.xlsx')` (or `/v1.0/me/drive/root/search(...)` for the user's OneDrive), or list a folder with `GET /v1.0/drives/{driveId}/root/children`.\n\nFind the data width first with the getWorksheetUsedRange endpoint so that the whole row is removed. The deletion cannot be undone. The call is not idempotent: repeating it deletes the cells that shifted into the range; check the used range before retrying.\n\nWorkbook sessions: this endpoint does not create or close a session. To group several calls in one session, call the createWorkbookSession endpoint first, pass its `id` as `workbookSessionId` to every call, and finish with the closeWorkbookSession endpoint. Without `workbookSessionId` the call runs sessionless and Excel persists any change immediately.\n\nTransformations: the only one is the empty-input guard. An empty `workbookSessionId` (no value or an empty string) leaves the `workbook-session-id` header out of the request; everything else is passed to Microsoft Graph as given.\n\nErrors: a failed call raises an error whose message is built from the Microsoft Graph error object as `[<HTTP status>] <error.code>: <error.message> (<innerError.code>) request-id: <innerError.request-id>`. The parenthesised inner code appears only when Graph sends one (workbook-engine errors), for example `[404] ItemNotFound: The requested resource doesn't exist. (itemNotFound) request-id: 227c3dd8-…`; a drive-level error reads `[404] itemNotFound: The resource could not be found. request-id: 4a886364-…`. Only `innerError.date` and `client-request-id` are left out.\n\nDocs: [Delete a worksheet range (Microsoft Graph)](https://learn.microsoft.com/en-us/graph/api/range-delete)\n",
		accounts: { azure: { scope: ['Files.ReadWrite'] } },
		annotations: {
			readOnlyHint: false,
			destructiveHint: true,
			idempotentHint: false,
			openWorldHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				driveId: {
					type: 'string',
					description:
						"The ID of the drive that holds the workbook. Take it from `parentReference.driveId` of the file's drive item, or from `GET /v1.0/me/drive` for the signed-in user's OneDrive.",
				},
				itemId: {
					type: 'string',
					description:
						"The drive item ID of the workbook file (`.xlsx` or `.xlsm`). It is the `id` of the file's drive item: find it with the arbitraryCall endpoint, for example `GET /v1.0/drives/{driveId}/root/search(q='Book.xlsx')` or `GET /v1.0/me/drive/root/search(q='Book.xlsx')`, or by listing a folder with `GET /v1.0/drives/{driveId}/root/children`.",
				},
				workbookSessionId: {
					type: 'string',
					description:
						'The session ID returned by the createWorkbookSession endpoint. Sent as the `workbook-session-id` header. Omit it to run the call without a session; Excel then persists the change immediately. Do not mix session and sessionless calls on one workbook: a change made in a session can take a while to show up in a sessionless call.',
				},
				worksheetIdOrName: {
					type: 'string',
					description:
						'The ID or the display name of the worksheet, for example `Sheet1` or `{00000000-0001-0000-0000-000000000000}`. A name that contains `#` cannot be sent in the URL; address such a sheet by its `{GUID}` ID (from the listWorksheets endpoint).',
				},
				address: {
					type: 'string',
					description:
						'The range address in A1 notation relative to the worksheet, for example `A1:C10` or `B2`. A named range of the worksheet is accepted too.',
				},
				shift: {
					type: 'string',
					description:
						'The direction in which the remaining cells move to fill the deleted range.',
					enum: ['Up', 'Left'],
				},
			},
			required: ['driveId', 'itemId', 'worksheetIdOrName', 'address', 'shift'],
		},
		outputSchema: { type: 'object', properties: {}, required: [] },
	},
	{
		appName: 'microsoft-excel',
		appVersion: 2,
		endpointName: 'getTable',
		label: 'Get a table',
		description: 'Retrieves a table of a workbook by its ID or name.',
		context:
			"---\nname: getTable\ndescription: Retrieves a table of a workbook by its ID or name.\n---\n\n# Get a table\n\nReturns one table of the workbook. Table names are unique within a workbook, so the table is addressed directly on the workbook without a worksheet. Use `expand` to get related data in the same call: `columns` and `rows` return the contents of the table (the same items as the listTableColumns and listTableRows endpoints), `worksheet` returns the sheet that holds the table (`id`, `name`, `position`, `visibility`), `sort` returns the current sort state of the table (`method`, `matchCase` and the `fields` of the last sort, empty when the table was never sorted). Each expanded relation comes back as a property of that name, together with a `<relation>@odata.context` annotation; without `expand` none of them is present.\n\nThe workbook is addressed by `driveId` and `itemId` of the file. For a file in the signed-in user's OneDrive, `driveId` is the `id` of `GET /v1.0/me/drive`; for a SharePoint or group library it is `parentReference.driveId` of the drive item. `itemId` is the `id` of the file's drive item; when you only know the file name, find it through the arbitraryCall endpoint with `GET /v1.0/drives/{driveId}/root/search(q='Book.xlsx')` (or `/v1.0/me/drive/root/search(...)` for the user's OneDrive), or list a folder with `GET /v1.0/drives/{driveId}/root/children`.\n\nWorkbook sessions: this endpoint does not create or close a session. To group several calls in one session, call the createWorkbookSession endpoint first, pass its `id` as `workbookSessionId` to every call, and finish with the closeWorkbookSession endpoint. Without `workbookSessionId` the call runs sessionless and Excel persists any change immediately.\n\nTransformations: the only one is the empty-input guard. An empty `workbookSessionId` (no value or an empty string) leaves the `workbook-session-id` header out of the request; everything else is passed to Microsoft Graph as given.\n\nErrors: a failed call raises an error whose message is built from the Microsoft Graph error object as `[<HTTP status>] <error.code>: <error.message> (<innerError.code>) request-id: <innerError.request-id>`. The parenthesised inner code appears only when Graph sends one (workbook-engine errors), for example `[404] ItemNotFound: The requested resource doesn't exist. (itemNotFound) request-id: 227c3dd8-…`; a drive-level error reads `[404] itemNotFound: The resource could not be found. request-id: 4a886364-…`. Only `innerError.date` and `client-request-id` are left out.\n\nDocs: [Get a table (Microsoft Graph)](https://learn.microsoft.com/en-us/graph/api/table-get)\n",
		accounts: { azure: { scope: ['Files.ReadWrite', 'Files.Read.All'] } },
		annotations: {
			readOnlyHint: true,
			destructiveHint: false,
			idempotentHint: true,
			openWorldHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				driveId: {
					type: 'string',
					description:
						"The ID of the drive that holds the workbook. Take it from `parentReference.driveId` of the file's drive item, or from `GET /v1.0/me/drive` for the signed-in user's OneDrive.",
				},
				itemId: {
					type: 'string',
					description:
						"The drive item ID of the workbook file (`.xlsx` or `.xlsm`). It is the `id` of the file's drive item: find it with the arbitraryCall endpoint, for example `GET /v1.0/drives/{driveId}/root/search(q='Book.xlsx')` or `GET /v1.0/me/drive/root/search(q='Book.xlsx')`, or by listing a folder with `GET /v1.0/drives/{driveId}/root/children`.",
				},
				workbookSessionId: {
					type: 'string',
					description:
						'The session ID returned by the createWorkbookSession endpoint. Sent as the `workbook-session-id` header. Omit it to run the call without a session; Excel then persists the change immediately. Do not mix session and sessionless calls on one workbook: a change made in a session can take a while to show up in a sessionless call.',
				},
				tableIdOrName: {
					type: 'string',
					description:
						'The ID or the name of the table, for example `Table1`. Table names are unique within the workbook.',
				},
				select: {
					type: 'string',
					description:
						'A comma-separated list of properties to return, for example `id,name,style,showHeaders`. Sent as `$select`.',
				},
				expand: {
					type: 'string',
					description:
						'A comma-separated list of relationships to include inline: `columns`, `rows`, `sort`, `worksheet`, for example `columns,rows`. Sent as `$expand`. Each one comes back as a property of the same name.',
				},
			},
			required: ['driveId', 'itemId', 'tableIdOrName'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				'@odata.context': {
					type: 'string',
					description: 'The OData metadata URL that describes the response.',
				},
				'@odata.type': {
					type: 'string',
					description:
						'The OData type of the resource, for example `#microsoft.graph.workbookTable`. May be absent.',
				},
				'@odata.id': {
					type: 'string',
					description: 'The OData entity reference of the resource. May be absent.',
				},
				id: {
					type: 'string',
					description:
						'The unique identifier of the table in the workbook. Stays the same when the table is renamed.',
				},
				name: { type: 'string', description: 'The name of the table.' },
				showHeaders: { type: 'boolean', description: 'Whether the header row is visible.' },
				showTotals: { type: 'boolean', description: 'Whether the total row is visible.' },
				style: {
					type: 'string',
					description:
						'The table style, for example `TableStyleMedium2`, or the name of a custom style of the workbook.',
				},
				highlightFirstColumn: {
					type: 'boolean',
					description: 'Whether the first column has special formatting.',
				},
				highlightLastColumn: {
					type: 'boolean',
					description: 'Whether the last column has special formatting.',
				},
				showBandedColumns: {
					type: 'boolean',
					description: 'Whether odd and even columns are highlighted differently.',
				},
				showBandedRows: {
					type: 'boolean',
					description: 'Whether odd and even rows are highlighted differently.',
				},
				showFilterButton: {
					type: 'boolean',
					description:
						'Whether the filter buttons are visible at the top of each column header.',
				},
				legacyId: {
					type: 'string',
					description:
						'A legacy identifier used by older Excel clients. Stays the same when the table is renamed.',
				},
				'columns@odata.context': {
					type: 'string',
					description:
						'The OData metadata URL of the expanded `columns` relation. Present only when `expand` includes `columns`.',
				},
				columns: {
					type: 'array',
					description:
						'The columns of the table, in table order. Present only when `expand` includes `columns`.',
					items: {
						type: 'object',
						description: 'A column of the table.',
						properties: {
							'@odata.id': {
								type: 'string',
								description:
									'The OData entity reference of the resource. May be absent.',
							},
							'@odata.type': {
								type: 'string',
								description:
									'The OData type of the resource, for example `#microsoft.graph.workbookTableColumn`. May be absent.',
							},
							id: {
								type: 'string',
								description:
									'The unique identifier of the column within the table.',
							},
							index: {
								type: 'number',
								description:
									'The zero-based index of the column within the columns collection of the table.',
							},
							name: { type: 'string', description: 'The name of the table column.' },
							values: {
								type: 'array',
								description:
									'A two-dimensional array with the raw value of each cell of the column, header and total rows included: a string, a number or a boolean. A cell with an error returns the error string.',
								items: {
									type: 'array',
									description: 'One row of the range: the cells in column order.',
									items: {
										description:
											'A raw cell value: text, number, boolean, or an empty string for an empty cell.',
									},
								},
							},
						},
						required: [],
					},
				},
				'rows@odata.context': {
					type: 'string',
					description:
						'The OData metadata URL of the expanded `rows` relation. Present only when `expand` includes `rows`.',
				},
				rows: {
					type: 'array',
					description:
						'The rows of the table, in table order. Present only when `expand` includes `rows`.',
					items: {
						type: 'object',
						description: 'A row of the table.',
						properties: {
							'@odata.id': {
								type: 'string',
								description:
									'The OData entity reference of the resource. May be absent.',
							},
							'@odata.type': {
								type: 'string',
								description:
									'The OData type of the resource, for example `#microsoft.graph.workbookTableRow`. May be absent.',
							},
							index: {
								type: 'number',
								description:
									'The zero-based index of the row within the rows collection of the table.',
							},
							values: {
								type: 'array',
								description:
									'A two-dimensional array with the raw value of each cell of the row: a string, a number or a boolean. A cell with an error returns the error string.',
								items: {
									type: 'array',
									description: 'One row of the range: the cells in column order.',
									items: {
										description:
											'A raw cell value: text, number, boolean, or an empty string for an empty cell.',
									},
								},
							},
						},
						required: [],
					},
				},
				'sort@odata.context': {
					type: 'string',
					description:
						'The OData metadata URL of the expanded `sort` relation. Present only when `expand` includes `sort`.',
				},
				sort: {
					type: 'object',
					description:
						'The sort state of the table. Present only when `expand` includes `sort`.',
					properties: {
						'@odata.id': {
							type: 'string',
							description:
								'The OData entity reference of the resource. May be absent.',
						},
						'@odata.type': {
							type: 'string',
							description:
								'The OData type of the resource, for example `#microsoft.graph.workbookTableSort`. May be absent.',
						},
						method: {
							type: 'string',
							description:
								'The Chinese character ordering method used by the last sort: `PinYin` or `StrokeCount`.',
						},
						matchCase: {
							type: 'boolean',
							description: 'Whether the last sort was case-sensitive.',
						},
						fields: {
							type: 'array',
							description:
								'The conditions of the last sort of the table, in priority order. Empty when the table was never sorted.',
							items: {
								type: 'object',
								description: 'One sort condition.',
								properties: {
									key: {
										type: 'number',
										description:
											'The zero-based column offset within the table that the condition sorts on.',
									},
									ascending: {
										type: 'boolean',
										description: 'Whether the sort is ascending.',
									},
									sortOn: {
										type: 'string',
										description:
											'What the condition sorts on: `Value`, `CellColor`, `FontColor` or `Icon`.',
									},
									dataOption: {
										type: 'string',
										description:
											'Additional sorting options: `Normal` or `TextAsNumber`.',
									},
									color: {
										type: 'string',
										description:
											'The HTML color of the cell or font sorted on, when `sortOn` is `CellColor` or `FontColor`.',
									},
									icon: {
										type: 'object',
										description: 'The icon sorted on, when `sortOn` is `Icon`.',
										properties: {
											set: {
												type: 'string',
												description:
													'The icon set, for example `ThreeArrows`.',
											},
											index: {
												type: 'number',
												description:
													'The zero-based index of the icon within its set.',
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
				'worksheet@odata.context': {
					type: 'string',
					description:
						'The OData metadata URL of the expanded `worksheet` relation. Present only when `expand` includes `worksheet`.',
				},
				worksheet: {
					type: 'object',
					description:
						'The worksheet that holds the table. Present only when `expand` includes `worksheet`.',
					properties: {
						'@odata.id': {
							type: 'string',
							description:
								'The OData entity reference of the resource. May be absent.',
						},
						'@odata.type': {
							type: 'string',
							description:
								'The OData type of the resource, for example `#microsoft.graph.workbookWorksheet`. May be absent.',
						},
						id: {
							type: 'string',
							description:
								'The unique identifier of the worksheet in the workbook. Stays the same when the worksheet is renamed or moved.',
						},
						name: { type: 'string', description: 'The display name of the worksheet.' },
						position: {
							type: 'number',
							description:
								'The zero-based position of the worksheet within the workbook.',
						},
						visibility: {
							type: 'string',
							description:
								'The visibility of the worksheet: `Visible`, `Hidden` or `VeryHidden`.',
						},
					},
					required: [],
				},
			},
			required: [],
		},
	},
	{
		appName: 'microsoft-excel',
		appVersion: 2,
		endpointName: 'getWorksheetRange',
		label: 'Get a worksheet range',
		description: 'Retrieves a range of cells of a worksheet by its address.',
		context:
			"---\nname: getWorksheetRange\ndescription: Retrieves a range of cells of a worksheet by its address.\n---\n\n# Get a worksheet range\n\nReads the cells of the given address and returns the range with `values`, `text`, `formulas`, `numberFormat` and `valueTypes` as two-dimensional arrays (rows, then columns).\n\nThe workbook is addressed by `driveId` and `itemId` of the file. For a file in the signed-in user's OneDrive, `driveId` is the `id` of `GET /v1.0/me/drive`; for a SharePoint or group library it is `parentReference.driveId` of the drive item. `itemId` is the `id` of the file's drive item; when you only know the file name, find it through the arbitraryCall endpoint with `GET /v1.0/drives/{driveId}/root/search(q='Book.xlsx')` (or `/v1.0/me/drive/root/search(...)` for the user's OneDrive), or list a folder with `GET /v1.0/drives/{driveId}/root/children`.\n\nRows of a sheet are read by address: row 5 of columns A to D is `A5:D5`. Find the data extent first with the getWorksheetUsedRange endpoint. Use `select` to return only the properties you need, for example `values`.\n\nWorkbook sessions: this endpoint does not create or close a session. To group several calls in one session, call the createWorkbookSession endpoint first, pass its `id` as `workbookSessionId` to every call, and finish with the closeWorkbookSession endpoint. Without `workbookSessionId` the call runs sessionless and Excel persists any change immediately.\n\nTransformations: the only one is the empty-input guard. An empty `workbookSessionId` (no value or an empty string) leaves the `workbook-session-id` header out of the request; everything else is passed to Microsoft Graph as given.\n\nErrors: a failed call raises an error whose message is built from the Microsoft Graph error object as `[<HTTP status>] <error.code>: <error.message> (<innerError.code>) request-id: <innerError.request-id>`. The parenthesised inner code appears only when Graph sends one (workbook-engine errors), for example `[404] ItemNotFound: The requested resource doesn't exist. (itemNotFound) request-id: 227c3dd8-…`; a drive-level error reads `[404] itemNotFound: The resource could not be found. request-id: 4a886364-…`. Only `innerError.date` and `client-request-id` are left out.\n\nDocs: [Get a worksheet range (Microsoft Graph)](https://learn.microsoft.com/en-us/graph/api/worksheet-range)\n",
		accounts: { azure: { scope: ['Files.ReadWrite', 'Files.Read.All'] } },
		annotations: {
			readOnlyHint: true,
			destructiveHint: false,
			idempotentHint: true,
			openWorldHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				driveId: {
					type: 'string',
					description:
						"The ID of the drive that holds the workbook. Take it from `parentReference.driveId` of the file's drive item, or from `GET /v1.0/me/drive` for the signed-in user's OneDrive.",
				},
				itemId: {
					type: 'string',
					description:
						"The drive item ID of the workbook file (`.xlsx` or `.xlsm`). It is the `id` of the file's drive item: find it with the arbitraryCall endpoint, for example `GET /v1.0/drives/{driveId}/root/search(q='Book.xlsx')` or `GET /v1.0/me/drive/root/search(q='Book.xlsx')`, or by listing a folder with `GET /v1.0/drives/{driveId}/root/children`.",
				},
				workbookSessionId: {
					type: 'string',
					description:
						'The session ID returned by the createWorkbookSession endpoint. Sent as the `workbook-session-id` header. Omit it to run the call without a session; Excel then persists the change immediately. Do not mix session and sessionless calls on one workbook: a change made in a session can take a while to show up in a sessionless call.',
				},
				worksheetIdOrName: {
					type: 'string',
					description:
						'The ID or the display name of the worksheet, for example `Sheet1` or `{00000000-0001-0000-0000-000000000000}`. A name that contains `#` cannot be sent in the URL; address such a sheet by its `{GUID}` ID (from the listWorksheets endpoint).',
				},
				address: {
					type: 'string',
					description:
						'The range address in A1 notation relative to the worksheet, for example `A1:C10` or `B2`. A named range of the worksheet is accepted too.',
				},
				select: {
					type: 'string',
					description:
						'A comma-separated list of properties to return, for example `address,values`. Sent as `$select`.',
				},
			},
			required: ['driveId', 'itemId', 'worksheetIdOrName', 'address'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				'@odata.context': {
					type: 'string',
					description: 'The OData metadata URL that describes the response.',
				},
				'@odata.type': {
					type: 'string',
					description:
						'The OData type of the resource, for example `#microsoft.graph.workbookRange`. May be absent.',
				},
				'@odata.id': {
					type: 'string',
					description: 'The OData entity reference of the resource. May be absent.',
				},
				address: {
					type: 'string',
					description:
						'The range reference in A1 style, including the sheet name, for example `Sheet1!A1:B4`.',
				},
				addressLocal: {
					type: 'string',
					description: 'The range reference in the language of the user.',
				},
				cellCount: { type: 'number', description: 'The number of cells in the range.' },
				columnCount: {
					type: 'number',
					description: 'The total number of columns in the range.',
				},
				columnHidden: {
					type: 'boolean',
					description: 'Whether all columns of the range are hidden.',
				},
				columnIndex: {
					type: 'number',
					description: 'The zero-based column number of the first cell in the range.',
				},
				formulas: {
					type: 'array',
					description:
						'A two-dimensional array with the formula of each cell in A1-style notation.',
					items: {
						type: 'array',
						description: 'One row of the range: the cells in column order.',
						items: {
							description:
								'The cell formula in A1 notation, or the raw value when the cell holds no formula.',
						},
					},
				},
				formulasLocal: {
					type: 'array',
					description:
						"A two-dimensional array with the formula of each cell in A1-style notation in the user's language and number-formatting locale.",
					items: {
						type: 'array',
						description: 'One row of the range: the cells in column order.',
						items: {
							description:
								'The cell formula in the user locale, or the raw value when the cell holds no formula.',
						},
					},
				},
				formulasR1C1: {
					type: 'array',
					description:
						'A two-dimensional array with the formula of each cell in R1C1-style notation.',
					items: {
						type: 'array',
						description: 'One row of the range: the cells in column order.',
						items: {
							description:
								'The cell formula in R1C1 notation, or the raw value when the cell holds no formula.',
						},
					},
				},
				hidden: {
					type: 'boolean',
					description: 'Whether all cells of the range are hidden.',
				},
				numberFormat: {
					type: 'array',
					description:
						'A two-dimensional array with the Excel number format code of each cell.',
					items: {
						type: 'array',
						description: 'One row of the range: the cells in column order.',
						items: {
							type: 'string',
							description:
								'The Excel number format code of the cell, for example `General` or `0.00`.',
						},
					},
				},
				rowCount: { type: 'number', description: 'The total number of rows in the range.' },
				rowHidden: {
					type: 'boolean',
					description: 'Whether all rows of the range are hidden.',
				},
				rowIndex: {
					type: 'number',
					description: 'The zero-based row number of the first cell in the range.',
				},
				text: {
					type: 'array',
					description:
						'A two-dimensional array with the displayed text of each cell. Independent of the cell width.',
					items: {
						type: 'array',
						description: 'One row of the range: the cells in column order.',
						items: { type: 'string', description: 'The displayed text of the cell.' },
					},
				},
				valueTypes: {
					type: 'array',
					description:
						'A two-dimensional array with the data type of each cell: `Unknown`, `Empty`, `String`, `Integer`, `Double`, `Boolean` or `Error`.',
					items: {
						type: 'array',
						description: 'One row of the range: the cells in column order.',
						items: {
							type: 'string',
							description:
								'The value type of the cell: `Boolean`, `Double`, `Empty`, `Error`, `Integer`, `String`, `Unknown`, `RichValue`.',
						},
					},
				},
				values: {
					type: 'array',
					description:
						'A two-dimensional array with the raw value of each cell: a string, a number or a boolean. A cell with an error returns the error string.',
					items: {
						type: 'array',
						description: 'One row of the range: the cells in column order.',
						items: {
							description:
								'A raw cell value: text, number, boolean, or an empty string for an empty cell.',
						},
					},
				},
			},
			required: [],
		},
	},
	{
		appName: 'microsoft-excel',
		appVersion: 2,
		endpointName: 'getWorksheetUsedRange',
		label: 'Get the used range of a worksheet',
		description:
			'Retrieves the smallest range that contains all the used cells of a worksheet.',
		context:
			"---\nname: getWorksheetUsedRange\ndescription: Retrieves the smallest range that contains all the used cells of a worksheet.\n---\n\n# Get the used range of a worksheet\n\nReturns the used range of a worksheet: the `address` tells you the extent of the data (for example `Sheet1!A1:D25`) and `values` holds the cell contents. Use it to learn how many rows a sheet has before reading, appending or deleting rows with the getWorksheetRange, updateWorksheetRange and deleteWorksheetRange endpoints.\n\nThe workbook is addressed by `driveId` and `itemId` of the file. For a file in the signed-in user's OneDrive, `driveId` is the `id` of `GET /v1.0/me/drive`; for a SharePoint or group library it is `parentReference.driveId` of the drive item. `itemId` is the `id` of the file's drive item; when you only know the file name, find it through the arbitraryCall endpoint with `GET /v1.0/drives/{driveId}/root/search(q='Book.xlsx')` (or `/v1.0/me/drive/root/search(...)` for the user's OneDrive), or list a folder with `GET /v1.0/drives/{driveId}/root/children`.\n\nUse `select` to limit the returned properties (for example `address`) on large sheets.\n\nAn empty worksheet returns a one-cell range at `A1`.\n\nWorkbook sessions: this endpoint does not create or close a session. To group several calls in one session, call the createWorkbookSession endpoint first, pass its `id` as `workbookSessionId` to every call, and finish with the closeWorkbookSession endpoint. Without `workbookSessionId` the call runs sessionless and Excel persists any change immediately.\n\nTransformations: two empty-input guards. An empty `workbookSessionId` (no value or an empty string) leaves the `workbook-session-id` header out of the request. `valuesOnly` is a function parameter of the URL, so an omitted or empty value is sent as `usedRange(valuesOnly=false)`, which is the Microsoft Graph default. Everything else is passed to Microsoft Graph as given.\n\nErrors: a failed call raises an error whose message is built from the Microsoft Graph error object as `[<HTTP status>] <error.code>: <error.message> (<innerError.code>) request-id: <innerError.request-id>`. The parenthesised inner code appears only when Graph sends one (workbook-engine errors), for example `[404] ItemNotFound: The requested resource doesn't exist. (itemNotFound) request-id: 227c3dd8-…`; a drive-level error reads `[404] itemNotFound: The resource could not be found. request-id: 4a886364-…`. Only `innerError.date` and `client-request-id` are left out.\n\nDocs: [Get the used range of a worksheet (Microsoft Graph)](https://learn.microsoft.com/en-us/graph/api/worksheet-usedrange)\n",
		accounts: { azure: { scope: ['Files.ReadWrite', 'Files.Read.All'] } },
		annotations: {
			readOnlyHint: true,
			destructiveHint: false,
			idempotentHint: true,
			openWorldHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				driveId: {
					type: 'string',
					description:
						"The ID of the drive that holds the workbook. Take it from `parentReference.driveId` of the file's drive item, or from `GET /v1.0/me/drive` for the signed-in user's OneDrive.",
				},
				itemId: {
					type: 'string',
					description:
						"The drive item ID of the workbook file (`.xlsx` or `.xlsm`). It is the `id` of the file's drive item: find it with the arbitraryCall endpoint, for example `GET /v1.0/drives/{driveId}/root/search(q='Book.xlsx')` or `GET /v1.0/me/drive/root/search(q='Book.xlsx')`, or by listing a folder with `GET /v1.0/drives/{driveId}/root/children`.",
				},
				workbookSessionId: {
					type: 'string',
					description:
						'The session ID returned by the createWorkbookSession endpoint. Sent as the `workbook-session-id` header. Omit it to run the call without a session; Excel then persists the change immediately. Do not mix session and sessionless calls on one workbook: a change made in a session can take a while to show up in a sessionless call.',
				},
				worksheetIdOrName: {
					type: 'string',
					description:
						'The ID or the display name of the worksheet, for example `Sheet1` or `{00000000-0001-0000-0000-000000000000}`. A name that contains `#` cannot be sent in the URL; address such a sheet by its `{GUID}` ID (from the listWorksheets endpoint).',
				},
				valuesOnly: {
					type: 'boolean',
					description:
						'When `true`, only cells with a value count as used; formatting alone does not. When `false` or omitted, formatted empty cells count as used too.',
				},
				select: {
					type: 'string',
					description:
						'A comma-separated list of properties to return, for example `address,values`. Sent as `$select`.',
				},
			},
			required: ['driveId', 'itemId', 'worksheetIdOrName'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				'@odata.context': {
					type: 'string',
					description: 'The OData metadata URL that describes the response.',
				},
				'@odata.type': {
					type: 'string',
					description:
						'The OData type of the resource, for example `#microsoft.graph.workbookRange`. May be absent.',
				},
				'@odata.id': {
					type: 'string',
					description: 'The OData entity reference of the resource. May be absent.',
				},
				address: {
					type: 'string',
					description:
						'The range reference in A1 style, including the sheet name, for example `Sheet1!A1:B4`.',
				},
				addressLocal: {
					type: 'string',
					description: 'The range reference in the language of the user.',
				},
				cellCount: { type: 'number', description: 'The number of cells in the range.' },
				columnCount: {
					type: 'number',
					description: 'The total number of columns in the range.',
				},
				columnHidden: {
					type: 'boolean',
					description: 'Whether all columns of the range are hidden.',
				},
				columnIndex: {
					type: 'number',
					description: 'The zero-based column number of the first cell in the range.',
				},
				formulas: {
					type: 'array',
					description:
						'A two-dimensional array with the formula of each cell in A1-style notation.',
					items: {
						type: 'array',
						description: 'One row of the range: the cells in column order.',
						items: {
							description:
								'The cell formula in A1 notation, or the raw value when the cell holds no formula.',
						},
					},
				},
				formulasLocal: {
					type: 'array',
					description:
						"A two-dimensional array with the formula of each cell in A1-style notation in the user's language and number-formatting locale.",
					items: {
						type: 'array',
						description: 'One row of the range: the cells in column order.',
						items: {
							description:
								'The cell formula in the user locale, or the raw value when the cell holds no formula.',
						},
					},
				},
				formulasR1C1: {
					type: 'array',
					description:
						'A two-dimensional array with the formula of each cell in R1C1-style notation.',
					items: {
						type: 'array',
						description: 'One row of the range: the cells in column order.',
						items: {
							description:
								'The cell formula in R1C1 notation, or the raw value when the cell holds no formula.',
						},
					},
				},
				hidden: {
					type: 'boolean',
					description: 'Whether all cells of the range are hidden.',
				},
				numberFormat: {
					type: 'array',
					description:
						'A two-dimensional array with the Excel number format code of each cell.',
					items: {
						type: 'array',
						description: 'One row of the range: the cells in column order.',
						items: {
							type: 'string',
							description:
								'The Excel number format code of the cell, for example `General` or `0.00`.',
						},
					},
				},
				rowCount: { type: 'number', description: 'The total number of rows in the range.' },
				rowHidden: {
					type: 'boolean',
					description: 'Whether all rows of the range are hidden.',
				},
				rowIndex: {
					type: 'number',
					description: 'The zero-based row number of the first cell in the range.',
				},
				text: {
					type: 'array',
					description:
						'A two-dimensional array with the displayed text of each cell. Independent of the cell width.',
					items: {
						type: 'array',
						description: 'One row of the range: the cells in column order.',
						items: { type: 'string', description: 'The displayed text of the cell.' },
					},
				},
				valueTypes: {
					type: 'array',
					description:
						'A two-dimensional array with the data type of each cell: `Unknown`, `Empty`, `String`, `Integer`, `Double`, `Boolean` or `Error`.',
					items: {
						type: 'array',
						description: 'One row of the range: the cells in column order.',
						items: {
							type: 'string',
							description:
								'The value type of the cell: `Boolean`, `Double`, `Empty`, `Error`, `Integer`, `String`, `Unknown`, `RichValue`.',
						},
					},
				},
				values: {
					type: 'array',
					description:
						'A two-dimensional array with the raw value of each cell: a string, a number or a boolean. A cell with an error returns the error string.',
					items: {
						type: 'array',
						description: 'One row of the range: the cells in column order.',
						items: {
							description:
								'A raw cell value: text, number, boolean, or an empty string for an empty cell.',
						},
					},
				},
			},
			required: [],
		},
	},
	{
		appName: 'microsoft-excel',
		appVersion: 2,
		endpointName: 'listTableColumns',
		label: 'List table columns',
		description: 'Retrieves the columns of a table of a worksheet.',
		context:
			"---\nname: listTableColumns\ndescription: Retrieves the columns of a table of a worksheet.\n---\n\n# List table columns\n\nLists the columns of a table with their `name`, zero-based `index` and `values` (the whole column including the header and total rows). Use it to learn the column order before adding rows with the addWorksheetTableRow or addTableRow endpoint.\n\nThe workbook is addressed by `driveId` and `itemId` of the file. For a file in the signed-in user's OneDrive, `driveId` is the `id` of `GET /v1.0/me/drive`; for a SharePoint or group library it is `parentReference.driveId` of the drive item. `itemId` is the `id` of the file's drive item; when you only know the file name, find it through the arbitraryCall endpoint with `GET /v1.0/drives/{driveId}/root/search(q='Book.xlsx')` (or `/v1.0/me/drive/root/search(...)` for the user's OneDrive), or list a folder with `GET /v1.0/drives/{driveId}/root/children`.\n\nPaging: use `top` and `skip`. When `top` or `skip` is set, Microsoft Graph returns no `@odata.nextLink`; raise `skip` by `top` on each call until `value` comes back empty. Without them, follow `@odata.nextLink` when it is returned. The endpoint sends one request and does not page on its own.\n\nSorting: Microsoft Graph accepts `orderby` on workbook collections but returns the items in their position order regardless of it (observed on worksheets).\n\nFiltering: `filter` is sent as `$filter`, but Microsoft Graph returns every item of the collection regardless; filter the returned `value` yourself.\n\nWorkbook sessions: this endpoint does not create or close a session. To group several calls in one session, call the createWorkbookSession endpoint first, pass its `id` as `workbookSessionId` to every call, and finish with the closeWorkbookSession endpoint. Without `workbookSessionId` the call runs sessionless and Excel persists any change immediately.\n\nTransformations: the only one is the empty-input guard. An empty `workbookSessionId` (no value or an empty string) leaves the `workbook-session-id` header out of the request; everything else is passed to Microsoft Graph as given.\n\nErrors: a failed call raises an error whose message is built from the Microsoft Graph error object as `[<HTTP status>] <error.code>: <error.message> (<innerError.code>) request-id: <innerError.request-id>`. The parenthesised inner code appears only when Graph sends one (workbook-engine errors), for example `[404] ItemNotFound: The requested resource doesn't exist. (itemNotFound) request-id: 227c3dd8-…`; a drive-level error reads `[404] itemNotFound: The resource could not be found. request-id: 4a886364-…`. Only `innerError.date` and `client-request-id` are left out.\n\nDocs: [List table columns (Microsoft Graph)](https://learn.microsoft.com/en-us/graph/api/tablecolumn-list)\n",
		accounts: { azure: { scope: ['Files.ReadWrite', 'Files.Read.All'] } },
		annotations: {
			readOnlyHint: true,
			destructiveHint: false,
			idempotentHint: true,
			openWorldHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				driveId: {
					type: 'string',
					description:
						"The ID of the drive that holds the workbook. Take it from `parentReference.driveId` of the file's drive item, or from `GET /v1.0/me/drive` for the signed-in user's OneDrive.",
				},
				itemId: {
					type: 'string',
					description:
						"The drive item ID of the workbook file (`.xlsx` or `.xlsm`). It is the `id` of the file's drive item: find it with the arbitraryCall endpoint, for example `GET /v1.0/drives/{driveId}/root/search(q='Book.xlsx')` or `GET /v1.0/me/drive/root/search(q='Book.xlsx')`, or by listing a folder with `GET /v1.0/drives/{driveId}/root/children`.",
				},
				workbookSessionId: {
					type: 'string',
					description:
						'The session ID returned by the createWorkbookSession endpoint. Sent as the `workbook-session-id` header. Omit it to run the call without a session; Excel then persists the change immediately. Do not mix session and sessionless calls on one workbook: a change made in a session can take a while to show up in a sessionless call.',
				},
				worksheetIdOrName: {
					type: 'string',
					description:
						'The ID or the display name of the worksheet, for example `Sheet1` or `{00000000-0001-0000-0000-000000000000}`. A name that contains `#` cannot be sent in the URL; address such a sheet by its `{GUID}` ID (from the listWorksheets endpoint).',
				},
				tableIdOrName: {
					type: 'string',
					description:
						'The ID or the name of the table, for example `Table1`. Table names are unique within the workbook.',
				},
				select: {
					type: 'string',
					description:
						'A comma-separated list of properties to return, for example `id,name,index`. Sent as `$select`.',
				},
				filter: {
					type: 'string',
					description:
						"An OData `$filter` expression, for example `name eq 'Price'`. Sent as `$filter`. Microsoft Graph accepts it on workbook collections but returns every item regardless (a no-match filter still returned all items, observed on worksheets, tables, columns and rows).",
				},
				orderby: {
					type: 'string',
					description:
						'An OData `$orderby` expression, for example `name desc`. Sent as `$orderby`. Microsoft Graph accepts it on workbook collections but returns the items in position order regardless.',
				},
				top: {
					type: 'number',
					description: 'The number of items to return in this page. Sent as `$top`.',
				},
				skip: {
					type: 'number',
					description:
						'The number of items to skip before the first returned item. Sent as `$skip`. Use it together with `top` to page through the collection. With `top` or `skip` set, no `@odata.nextLink` is returned; raise `skip` until `value` is empty.',
				},
			},
			required: ['driveId', 'itemId', 'worksheetIdOrName', 'tableIdOrName'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				'@odata.context': {
					type: 'string',
					description: 'The OData metadata URL that describes the response.',
				},
				value: {
					type: 'array',
					description: 'The columns of the table, in table order.',
					items: {
						type: 'object',
						description: 'A column of the table.',
						properties: {
							'@odata.id': {
								type: 'string',
								description:
									'The OData entity reference of the resource. May be absent.',
							},
							'@odata.type': {
								type: 'string',
								description:
									'The OData type of the resource, for example `#microsoft.graph.workbookTableColumn`. May be absent.',
							},
							id: {
								type: 'string',
								description:
									'The unique identifier of the column within the table.',
							},
							index: {
								type: 'number',
								description:
									'The zero-based index of the column within the columns collection of the table.',
							},
							name: { type: 'string', description: 'The name of the table column.' },
							values: {
								type: 'array',
								description:
									'A two-dimensional array with the raw value of each cell of the column, header and total rows included: a string, a number or a boolean. A cell with an error returns the error string.',
								items: {
									type: 'array',
									description: 'One row of the range: the cells in column order.',
									items: {
										description:
											'A raw cell value: text, number, boolean, or an empty string for an empty cell.',
									},
								},
							},
						},
						required: [],
					},
				},
				'@odata.nextLink': {
					type: 'string',
					description:
						'The URL of the next page of results. Absent on the last page. To follow it with the arbitraryCall endpoint, strip `https://graph.microsoft.com` and pass the remaining path and query string in `url`.',
				},
			},
			required: [],
		},
	},
	{
		appName: 'microsoft-excel',
		appVersion: 2,
		endpointName: 'listTableRows',
		label: 'List table rows',
		description: 'Retrieves the rows of a table of a worksheet.',
		context:
			"---\nname: listTableRows\ndescription: Retrieves the rows of a table of a worksheet.\n---\n\n# List table rows\n\nLists the data rows of a table (the header row is not included). Each row has a zero-based `index` and `values`, a two-dimensional array with one inner array of cell values. Column names come from the listTableColumns endpoint.\n\nThe workbook is addressed by `driveId` and `itemId` of the file. For a file in the signed-in user's OneDrive, `driveId` is the `id` of `GET /v1.0/me/drive`; for a SharePoint or group library it is `parentReference.driveId` of the drive item. `itemId` is the `id` of the file's drive item; when you only know the file name, find it through the arbitraryCall endpoint with `GET /v1.0/drives/{driveId}/root/search(q='Book.xlsx')` (or `/v1.0/me/drive/root/search(...)` for the user's OneDrive), or list a folder with `GET /v1.0/drives/{driveId}/root/children`.\n\nPaging: use `top` and `skip`. When `top` or `skip` is set, Microsoft Graph returns no `@odata.nextLink`; raise `skip` by `top` on each call until `value` comes back empty. Without them, follow `@odata.nextLink` when it is returned. The endpoint sends one request and does not page on its own.\n\nSorting: Microsoft Graph accepts `orderby` on workbook collections but returns the items in their position order regardless of it (observed on worksheets).\n\nFiltering: `filter` is sent as `$filter`, but Microsoft Graph returns every item of the collection regardless (a no-match filter such as `index ge 100000` still returned all rows); filter the returned `value` yourself.\n\nWorkbook sessions: this endpoint does not create or close a session. To group several calls in one session, call the createWorkbookSession endpoint first, pass its `id` as `workbookSessionId` to every call, and finish with the closeWorkbookSession endpoint. Without `workbookSessionId` the call runs sessionless and Excel persists any change immediately.\n\nTransformations: the only one is the empty-input guard. An empty `workbookSessionId` (no value or an empty string) leaves the `workbook-session-id` header out of the request; everything else is passed to Microsoft Graph as given.\n\nErrors: a failed call raises an error whose message is built from the Microsoft Graph error object as `[<HTTP status>] <error.code>: <error.message> (<innerError.code>) request-id: <innerError.request-id>`. The parenthesised inner code appears only when Graph sends one (workbook-engine errors), for example `[404] ItemNotFound: The requested resource doesn't exist. (itemNotFound) request-id: 227c3dd8-…`; a drive-level error reads `[404] itemNotFound: The resource could not be found. request-id: 4a886364-…`. Only `innerError.date` and `client-request-id` are left out.\n\nDocs: [List table rows (Microsoft Graph)](https://learn.microsoft.com/en-us/graph/api/tablerow-list)\n",
		accounts: { azure: { scope: ['Files.ReadWrite', 'Files.Read.All'] } },
		annotations: {
			readOnlyHint: true,
			destructiveHint: false,
			idempotentHint: true,
			openWorldHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				driveId: {
					type: 'string',
					description:
						"The ID of the drive that holds the workbook. Take it from `parentReference.driveId` of the file's drive item, or from `GET /v1.0/me/drive` for the signed-in user's OneDrive.",
				},
				itemId: {
					type: 'string',
					description:
						"The drive item ID of the workbook file (`.xlsx` or `.xlsm`). It is the `id` of the file's drive item: find it with the arbitraryCall endpoint, for example `GET /v1.0/drives/{driveId}/root/search(q='Book.xlsx')` or `GET /v1.0/me/drive/root/search(q='Book.xlsx')`, or by listing a folder with `GET /v1.0/drives/{driveId}/root/children`.",
				},
				workbookSessionId: {
					type: 'string',
					description:
						'The session ID returned by the createWorkbookSession endpoint. Sent as the `workbook-session-id` header. Omit it to run the call without a session; Excel then persists the change immediately. Do not mix session and sessionless calls on one workbook: a change made in a session can take a while to show up in a sessionless call.',
				},
				worksheetIdOrName: {
					type: 'string',
					description:
						'The ID or the display name of the worksheet, for example `Sheet1` or `{00000000-0001-0000-0000-000000000000}`. A name that contains `#` cannot be sent in the URL; address such a sheet by its `{GUID}` ID (from the listWorksheets endpoint).',
				},
				tableIdOrName: {
					type: 'string',
					description:
						'The ID or the name of the table, for example `Table1`. Table names are unique within the workbook.',
				},
				select: {
					type: 'string',
					description:
						'A comma-separated list of properties to return, for example `index,values`. Sent as `$select`.',
				},
				filter: {
					type: 'string',
					description:
						'An OData `$filter` expression, for example `index ge 10`. Sent as `$filter`. Microsoft Graph accepts it on workbook collections but returns every item regardless (a no-match filter still returned all items, observed on worksheets, tables, columns and rows).',
				},
				orderby: {
					type: 'string',
					description:
						'An OData `$orderby` expression, for example `index desc`. Sent as `$orderby`. Microsoft Graph accepts it on workbook collections but returns the items in position order regardless.',
				},
				top: {
					type: 'number',
					description: 'The number of items to return in this page. Sent as `$top`.',
				},
				skip: {
					type: 'number',
					description:
						'The number of items to skip before the first returned item. Sent as `$skip`. Use it together with `top` to page through the collection. With `top` or `skip` set, no `@odata.nextLink` is returned; raise `skip` until `value` is empty.',
				},
			},
			required: ['driveId', 'itemId', 'worksheetIdOrName', 'tableIdOrName'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				'@odata.context': {
					type: 'string',
					description: 'The OData metadata URL that describes the response.',
				},
				value: {
					type: 'array',
					description: 'The rows of the table, in table order.',
					items: {
						type: 'object',
						description: 'A row of the table.',
						properties: {
							'@odata.id': {
								type: 'string',
								description:
									'The OData entity reference of the resource. May be absent.',
							},
							'@odata.type': {
								type: 'string',
								description:
									'The OData type of the resource, for example `#microsoft.graph.workbookTableRow`. May be absent.',
							},
							index: {
								type: 'number',
								description:
									'The zero-based index of the row within the rows collection of the table.',
							},
							values: {
								type: 'array',
								description:
									'A two-dimensional array with the raw value of each cell of the row: a string, a number or a boolean. A cell with an error returns the error string.',
								items: {
									type: 'array',
									description: 'One row of the range: the cells in column order.',
									items: {
										description:
											'A raw cell value: text, number, boolean, or an empty string for an empty cell.',
									},
								},
							},
						},
						required: [],
					},
				},
				'@odata.nextLink': {
					type: 'string',
					description:
						'The URL of the next page of results. Absent on the last page. To follow it with the arbitraryCall endpoint, strip `https://graph.microsoft.com` and pass the remaining path and query string in `url`.',
				},
			},
			required: [],
		},
	},
	{
		appName: 'microsoft-excel',
		appVersion: 2,
		endpointName: 'listTables',
		label: 'List tables of a worksheet',
		description: 'Retrieves the tables of a worksheet.',
		context:
			"---\nname: listTables\ndescription: Retrieves the tables of a worksheet.\n---\n\n# List tables of a worksheet\n\nLists the tables placed on one worksheet. Use the getTable endpoint for a single table by ID or name.\n\nThe workbook is addressed by `driveId` and `itemId` of the file. For a file in the signed-in user's OneDrive, `driveId` is the `id` of `GET /v1.0/me/drive`; for a SharePoint or group library it is `parentReference.driveId` of the drive item. `itemId` is the `id` of the file's drive item; when you only know the file name, find it through the arbitraryCall endpoint with `GET /v1.0/drives/{driveId}/root/search(q='Book.xlsx')` (or `/v1.0/me/drive/root/search(...)` for the user's OneDrive), or list a folder with `GET /v1.0/drives/{driveId}/root/children`.\n\nPaging: use `top` and `skip`. When `top` or `skip` is set, Microsoft Graph returns no `@odata.nextLink`; raise `skip` by `top` on each call until `value` comes back empty. Without them, follow `@odata.nextLink` when it is returned. The endpoint sends one request and does not page on its own.\n\nSorting: Microsoft Graph accepts `orderby` on workbook collections but returns the items in their position order regardless of it (observed on worksheets).\n\nFiltering: `filter` is sent as `$filter`, but Microsoft Graph returns every item of the collection regardless; filter the returned `value` yourself.\n\nWorkbook sessions: this endpoint does not create or close a session. To group several calls in one session, call the createWorkbookSession endpoint first, pass its `id` as `workbookSessionId` to every call, and finish with the closeWorkbookSession endpoint. Without `workbookSessionId` the call runs sessionless and Excel persists any change immediately.\n\nTransformations: the only one is the empty-input guard. An empty `workbookSessionId` (no value or an empty string) leaves the `workbook-session-id` header out of the request; everything else is passed to Microsoft Graph as given.\n\nErrors: a failed call raises an error whose message is built from the Microsoft Graph error object as `[<HTTP status>] <error.code>: <error.message> (<innerError.code>) request-id: <innerError.request-id>`. The parenthesised inner code appears only when Graph sends one (workbook-engine errors), for example `[404] ItemNotFound: The requested resource doesn't exist. (itemNotFound) request-id: 227c3dd8-…`; a drive-level error reads `[404] itemNotFound: The resource could not be found. request-id: 4a886364-…`. Only `innerError.date` and `client-request-id` are left out.\n\nDocs: [List tables of a worksheet (Microsoft Graph)](https://learn.microsoft.com/en-us/graph/api/worksheet-list-tables)\n",
		accounts: { azure: { scope: ['Files.ReadWrite', 'Files.Read.All'] } },
		annotations: {
			readOnlyHint: true,
			destructiveHint: false,
			idempotentHint: true,
			openWorldHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				driveId: {
					type: 'string',
					description:
						"The ID of the drive that holds the workbook. Take it from `parentReference.driveId` of the file's drive item, or from `GET /v1.0/me/drive` for the signed-in user's OneDrive.",
				},
				itemId: {
					type: 'string',
					description:
						"The drive item ID of the workbook file (`.xlsx` or `.xlsm`). It is the `id` of the file's drive item: find it with the arbitraryCall endpoint, for example `GET /v1.0/drives/{driveId}/root/search(q='Book.xlsx')` or `GET /v1.0/me/drive/root/search(q='Book.xlsx')`, or by listing a folder with `GET /v1.0/drives/{driveId}/root/children`.",
				},
				workbookSessionId: {
					type: 'string',
					description:
						'The session ID returned by the createWorkbookSession endpoint. Sent as the `workbook-session-id` header. Omit it to run the call without a session; Excel then persists the change immediately. Do not mix session and sessionless calls on one workbook: a change made in a session can take a while to show up in a sessionless call.',
				},
				worksheetIdOrName: {
					type: 'string',
					description:
						'The ID or the display name of the worksheet, for example `Sheet1` or `{00000000-0001-0000-0000-000000000000}`. A name that contains `#` cannot be sent in the URL; address such a sheet by its `{GUID}` ID (from the listWorksheets endpoint).',
				},
				select: {
					type: 'string',
					description:
						'A comma-separated list of properties to return, for example `id,name,style,showHeaders`. Sent as `$select`.',
				},
				filter: {
					type: 'string',
					description:
						'An OData `$filter` expression, for example `showHeaders eq true`. Sent as `$filter`. Microsoft Graph accepts it on workbook collections but returns every item regardless (a no-match filter still returned all items, observed on worksheets, tables, columns and rows).',
				},
				orderby: {
					type: 'string',
					description:
						'An OData `$orderby` expression, for example `name desc`. Sent as `$orderby`. Microsoft Graph accepts it on workbook collections but returns the items in position order regardless.',
				},
				top: {
					type: 'number',
					description: 'The number of items to return in this page. Sent as `$top`.',
				},
				skip: {
					type: 'number',
					description:
						'The number of items to skip before the first returned item. Sent as `$skip`. Use it together with `top` to page through the collection. With `top` or `skip` set, no `@odata.nextLink` is returned; raise `skip` until `value` is empty.',
				},
			},
			required: ['driveId', 'itemId', 'worksheetIdOrName'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				'@odata.context': {
					type: 'string',
					description: 'The OData metadata URL that describes the response.',
				},
				value: {
					type: 'array',
					description: 'The tables of the worksheet.',
					items: {
						type: 'object',
						description: 'A table of the worksheet.',
						properties: {
							'@odata.id': {
								type: 'string',
								description:
									'The OData entity reference of the resource. May be absent.',
							},
							'@odata.type': {
								type: 'string',
								description:
									'The OData type of the resource, for example `#microsoft.graph.workbookTable`. May be absent.',
							},
							id: {
								type: 'string',
								description:
									'The unique identifier of the table in the workbook. Stays the same when the table is renamed.',
							},
							name: { type: 'string', description: 'The name of the table.' },
							showHeaders: {
								type: 'boolean',
								description: 'Whether the header row is visible.',
							},
							showTotals: {
								type: 'boolean',
								description: 'Whether the total row is visible.',
							},
							style: {
								type: 'string',
								description:
									'The table style, for example `TableStyleMedium2`, or the name of a custom style of the workbook.',
							},
							highlightFirstColumn: {
								type: 'boolean',
								description: 'Whether the first column has special formatting.',
							},
							highlightLastColumn: {
								type: 'boolean',
								description: 'Whether the last column has special formatting.',
							},
							showBandedColumns: {
								type: 'boolean',
								description:
									'Whether odd and even columns are highlighted differently.',
							},
							showBandedRows: {
								type: 'boolean',
								description:
									'Whether odd and even rows are highlighted differently.',
							},
							showFilterButton: {
								type: 'boolean',
								description:
									'Whether the filter buttons are visible at the top of each column header.',
							},
							legacyId: {
								type: 'string',
								description:
									'A legacy identifier used by older Excel clients. Stays the same when the table is renamed.',
							},
						},
						required: [],
					},
				},
				'@odata.nextLink': {
					type: 'string',
					description:
						'The URL of the next page of results. Absent on the last page. To follow it with the arbitraryCall endpoint, strip `https://graph.microsoft.com` and pass the remaining path and query string in `url`.',
				},
			},
			required: [],
		},
	},
	{
		appName: 'microsoft-excel',
		appVersion: 2,
		endpointName: 'listWorksheets',
		label: 'List worksheets',
		description: 'Retrieves the worksheets of a workbook.',
		context:
			"---\nname: listWorksheets\ndescription: Retrieves the worksheets of a workbook.\n---\n\n# List worksheets\n\nLists the worksheets (tabs) of a workbook in their position order.\n\nThe workbook is addressed by `driveId` and `itemId` of the file. For a file in the signed-in user's OneDrive, `driveId` is the `id` of `GET /v1.0/me/drive`; for a SharePoint or group library it is `parentReference.driveId` of the drive item. `itemId` is the `id` of the file's drive item; when you only know the file name, find it through the arbitraryCall endpoint with `GET /v1.0/drives/{driveId}/root/search(q='Book.xlsx')` (or `/v1.0/me/drive/root/search(...)` for the user's OneDrive), or list a folder with `GET /v1.0/drives/{driveId}/root/children`.\n\nPaging: use `top` and `skip`. When `top` or `skip` is set, Microsoft Graph returns no `@odata.nextLink`; raise `skip` by `top` on each call until `value` comes back empty. Without them, follow `@odata.nextLink` when it is returned. The endpoint sends one request and does not page on its own.\n\nSorting: Microsoft Graph accepts `orderby` on workbook collections but returns the items in their position order regardless of it (observed on worksheets).\n\nFiltering: `filter` is sent as `$filter`, but Microsoft Graph returns every item of the collection regardless; filter the returned `value` yourself.\n\nWorkbook sessions: this endpoint does not create or close a session. To group several calls in one session, call the createWorkbookSession endpoint first, pass its `id` as `workbookSessionId` to every call, and finish with the closeWorkbookSession endpoint. Without `workbookSessionId` the call runs sessionless and Excel persists any change immediately.\n\nTransformations: the only one is the empty-input guard. An empty `workbookSessionId` (no value or an empty string) leaves the `workbook-session-id` header out of the request; everything else is passed to Microsoft Graph as given.\n\nErrors: a failed call raises an error whose message is built from the Microsoft Graph error object as `[<HTTP status>] <error.code>: <error.message> (<innerError.code>) request-id: <innerError.request-id>`. The parenthesised inner code appears only when Graph sends one (workbook-engine errors), for example `[404] ItemNotFound: The requested resource doesn't exist. (itemNotFound) request-id: 227c3dd8-…`; a drive-level error reads `[404] itemNotFound: The resource could not be found. request-id: 4a886364-…`. Only `innerError.date` and `client-request-id` are left out.\n\nDocs: [List worksheets (Microsoft Graph)](https://learn.microsoft.com/en-us/graph/api/worksheet-list)\n",
		accounts: { azure: { scope: ['Files.ReadWrite', 'Files.Read.All'] } },
		annotations: {
			readOnlyHint: true,
			destructiveHint: false,
			idempotentHint: true,
			openWorldHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				driveId: {
					type: 'string',
					description:
						"The ID of the drive that holds the workbook. Take it from `parentReference.driveId` of the file's drive item, or from `GET /v1.0/me/drive` for the signed-in user's OneDrive.",
				},
				itemId: {
					type: 'string',
					description:
						"The drive item ID of the workbook file (`.xlsx` or `.xlsm`). It is the `id` of the file's drive item: find it with the arbitraryCall endpoint, for example `GET /v1.0/drives/{driveId}/root/search(q='Book.xlsx')` or `GET /v1.0/me/drive/root/search(q='Book.xlsx')`, or by listing a folder with `GET /v1.0/drives/{driveId}/root/children`.",
				},
				workbookSessionId: {
					type: 'string',
					description:
						'The session ID returned by the createWorkbookSession endpoint. Sent as the `workbook-session-id` header. Omit it to run the call without a session; Excel then persists the change immediately. Do not mix session and sessionless calls on one workbook: a change made in a session can take a while to show up in a sessionless call.',
				},
				select: {
					type: 'string',
					description:
						'A comma-separated list of properties to return, for example `id,name,position,visibility`. Sent as `$select`.',
				},
				filter: {
					type: 'string',
					description:
						"An OData `$filter` expression, for example `visibility eq 'Visible'`. Sent as `$filter`. Microsoft Graph accepts it on workbook collections but returns every item regardless (a no-match filter still returned all items, observed on worksheets, tables, columns and rows).",
				},
				orderby: {
					type: 'string',
					description:
						'An OData `$orderby` expression, for example `name desc`. Sent as `$orderby`. Microsoft Graph accepts it on workbook collections but returns the items in position order regardless.',
				},
				top: {
					type: 'number',
					description: 'The number of items to return in this page. Sent as `$top`.',
				},
				skip: {
					type: 'number',
					description:
						'The number of items to skip before the first returned item. Sent as `$skip`. Use it together with `top` to page through the collection. With `top` or `skip` set, no `@odata.nextLink` is returned; raise `skip` until `value` is empty.',
				},
			},
			required: ['driveId', 'itemId'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				'@odata.context': {
					type: 'string',
					description: 'The OData metadata URL that describes the response.',
				},
				value: {
					type: 'array',
					description: 'The worksheets of the workbook.',
					items: {
						type: 'object',
						description: 'A worksheet of the workbook.',
						properties: {
							'@odata.id': {
								type: 'string',
								description:
									'The OData entity reference of the resource. May be absent.',
							},
							'@odata.type': {
								type: 'string',
								description:
									'The OData type of the resource, for example `#microsoft.graph.workbookWorksheet`. May be absent.',
							},
							id: {
								type: 'string',
								description:
									'The unique identifier of the worksheet in the workbook. Stays the same when the worksheet is renamed or moved.',
							},
							name: {
								type: 'string',
								description: 'The display name of the worksheet.',
							},
							position: {
								type: 'number',
								description:
									'The zero-based position of the worksheet within the workbook.',
							},
							visibility: {
								type: 'string',
								description:
									'The visibility of the worksheet: `Visible`, `Hidden` or `VeryHidden`.',
							},
						},
						required: [],
					},
				},
				'@odata.nextLink': {
					type: 'string',
					description:
						'The URL of the next page of results. Absent on the last page. To follow it with the arbitraryCall endpoint, strip `https://graph.microsoft.com` and pass the remaining path and query string in `url`.',
				},
			},
			required: [],
		},
	},
	{
		appName: 'microsoft-excel',
		appVersion: 2,
		endpointName: 'updateTable',
		label: 'Update a table',
		description: 'Updates the name, header row, total row or style of a table.',
		context:
			"---\nname: updateTable\ndescription: Updates the name, header row, total row or style of a table.\n---\n\n# Update a table\n\nUpdates the properties of a table and returns the updated table. Only the properties you send change; omitted properties keep their current values. Read the current state with the getTable endpoint first when you need it.\n\nThe workbook is addressed by `driveId` and `itemId` of the file. For a file in the signed-in user's OneDrive, `driveId` is the `id` of `GET /v1.0/me/drive`; for a SharePoint or group library it is `parentReference.driveId` of the drive item. `itemId` is the `id` of the file's drive item; when you only know the file name, find it through the arbitraryCall endpoint with `GET /v1.0/drives/{driveId}/root/search(q='Book.xlsx')` (or `/v1.0/me/drive/root/search(...)` for the user's OneDrive), or list a folder with `GET /v1.0/drives/{driveId}/root/children`.\n\nWorkbook sessions: this endpoint does not create or close a session. To group several calls in one session, call the createWorkbookSession endpoint first, pass its `id` as `workbookSessionId` to every call, and finish with the closeWorkbookSession endpoint. Without `workbookSessionId` the call runs sessionless and Excel persists any change immediately.\n\nTransformations: the only one is the empty-input guard. An empty optional input (no value or an empty string) is left out of the request: the `workbook-session-id` header when `workbookSessionId` is empty, and each optional body property when its input is empty. `false`, `0`, `[]` and `{}` are sent as given. Everything else is passed to Microsoft Graph as given.\n\nErrors: a failed call raises an error whose message is built from the Microsoft Graph error object as `[<HTTP status>] <error.code>: <error.message> (<innerError.code>) request-id: <innerError.request-id>`. The parenthesised inner code appears only when Graph sends one (workbook-engine errors), for example `[404] ItemNotFound: The requested resource doesn't exist. (itemNotFound) request-id: 227c3dd8-…`; a drive-level error reads `[404] itemNotFound: The resource could not be found. request-id: 4a886364-…`. Only `innerError.date` and `client-request-id` are left out.\n\nDocs: [Update a table (Microsoft Graph)](https://learn.microsoft.com/en-us/graph/api/table-update)\n",
		accounts: { azure: { scope: ['Files.ReadWrite'] } },
		annotations: {
			readOnlyHint: false,
			destructiveHint: true,
			idempotentHint: true,
			openWorldHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				driveId: {
					type: 'string',
					description:
						"The ID of the drive that holds the workbook. Take it from `parentReference.driveId` of the file's drive item, or from `GET /v1.0/me/drive` for the signed-in user's OneDrive.",
				},
				itemId: {
					type: 'string',
					description:
						"The drive item ID of the workbook file (`.xlsx` or `.xlsm`). It is the `id` of the file's drive item: find it with the arbitraryCall endpoint, for example `GET /v1.0/drives/{driveId}/root/search(q='Book.xlsx')` or `GET /v1.0/me/drive/root/search(q='Book.xlsx')`, or by listing a folder with `GET /v1.0/drives/{driveId}/root/children`.",
				},
				workbookSessionId: {
					type: 'string',
					description:
						'The session ID returned by the createWorkbookSession endpoint. Sent as the `workbook-session-id` header. Omit it to run the call without a session; Excel then persists the change immediately. Do not mix session and sessionless calls on one workbook: a change made in a session can take a while to show up in a sessionless call.',
				},
				tableIdOrName: {
					type: 'string',
					description:
						'The ID or the name of the table, for example `Table1`. Table names are unique within the workbook.',
				},
				name: {
					type: 'string',
					description: 'The new name of the table. Must be unique in the workbook.',
				},
				showHeaders: {
					type: 'boolean',
					description: 'Set to `true` to show the header row, `false` to remove it.',
				},
				showTotals: {
					type: 'boolean',
					description: 'Set to `true` to show the total row, `false` to remove it.',
				},
				style: {
					type: 'string',
					description:
						'The table style: `TableStyleLight1` to `TableStyleLight21`, `TableStyleMedium1` to `TableStyleMedium28`, `TableStyleDark1` to `TableStyleDark11`, or the name of a custom style present in the workbook.',
				},
			},
			required: ['driveId', 'itemId', 'tableIdOrName'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				'@odata.context': {
					type: 'string',
					description: 'The OData metadata URL that describes the response.',
				},
				'@odata.type': {
					type: 'string',
					description:
						'The OData type of the resource, for example `#microsoft.graph.workbookTable`. May be absent.',
				},
				'@odata.id': {
					type: 'string',
					description: 'The OData entity reference of the resource. May be absent.',
				},
				id: {
					type: 'string',
					description:
						'The unique identifier of the table in the workbook. Stays the same when the table is renamed.',
				},
				name: { type: 'string', description: 'The name of the table.' },
				showHeaders: { type: 'boolean', description: 'Whether the header row is visible.' },
				showTotals: { type: 'boolean', description: 'Whether the total row is visible.' },
				style: {
					type: 'string',
					description:
						'The table style, for example `TableStyleMedium2`, or the name of a custom style of the workbook.',
				},
				highlightFirstColumn: {
					type: 'boolean',
					description: 'Whether the first column has special formatting.',
				},
				highlightLastColumn: {
					type: 'boolean',
					description: 'Whether the last column has special formatting.',
				},
				showBandedColumns: {
					type: 'boolean',
					description: 'Whether odd and even columns are highlighted differently.',
				},
				showBandedRows: {
					type: 'boolean',
					description: 'Whether odd and even rows are highlighted differently.',
				},
				showFilterButton: {
					type: 'boolean',
					description:
						'Whether the filter buttons are visible at the top of each column header.',
				},
				legacyId: {
					type: 'string',
					description:
						'A legacy identifier used by older Excel clients. Stays the same when the table is renamed.',
				},
			},
			required: [],
		},
	},
	{
		appName: 'microsoft-excel',
		appVersion: 2,
		endpointName: 'updateTableColumn',
		label: 'Update a table column',
		description: 'Updates the name or the values of a table column.',
		context:
			"---\nname: updateTableColumn\ndescription: Updates the name or the values of a table column.\n---\n\n# Update a table column\n\nUpdates a table column and returns it. Send `name` to rename the column, `values` to rewrite its cells, or both; omitted properties keep their current values. Read the column first with the listTableColumns endpoint to get its ID, current name and values; `values` replaces every cell of the column, including the header, so resend the cells you want to keep.\n\nThe workbook is addressed by `driveId` and `itemId` of the file. For a file in the signed-in user's OneDrive, `driveId` is the `id` of `GET /v1.0/me/drive`; for a SharePoint or group library it is `parentReference.driveId` of the drive item. `itemId` is the `id` of the file's drive item; when you only know the file name, find it through the arbitraryCall endpoint with `GET /v1.0/drives/{driveId}/root/search(q='Book.xlsx')` (or `/v1.0/me/drive/root/search(...)` for the user's OneDrive), or list a folder with `GET /v1.0/drives/{driveId}/root/children`.\n\nWorkbook sessions: this endpoint does not create or close a session. To group several calls in one session, call the createWorkbookSession endpoint first, pass its `id` as `workbookSessionId` to every call, and finish with the closeWorkbookSession endpoint. Without `workbookSessionId` the call runs sessionless and Excel persists any change immediately.\n\nTransformations: the only one is the empty-input guard. An empty `workbookSessionId` (no value or an empty string) leaves the `workbook-session-id` header out of the request. `values` is left out when it is empty (no value, an empty string, an empty array, or rows that are all empty); a non-empty array is sent exactly as given, including `\"\"` cells (clear the cell) and `null` cells (leave the cell unchanged). `name` is left out when empty. Everything else is passed to Microsoft Graph as given.\n\nErrors: a failed call raises an error whose message is built from the Microsoft Graph error object as `[<HTTP status>] <error.code>: <error.message> (<innerError.code>) request-id: <innerError.request-id>`. The parenthesised inner code appears only when Graph sends one (workbook-engine errors), for example `[404] ItemNotFound: The requested resource doesn't exist. (itemNotFound) request-id: 227c3dd8-…`; a drive-level error reads `[404] itemNotFound: The resource could not be found. request-id: 4a886364-…`. Only `innerError.date` and `client-request-id` are left out.\n\nDocs: [Update a table column (Microsoft Graph)](https://learn.microsoft.com/en-us/graph/api/tablecolumn-update)\n",
		accounts: { azure: { scope: ['Files.ReadWrite'] } },
		annotations: {
			readOnlyHint: false,
			destructiveHint: true,
			idempotentHint: true,
			openWorldHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				driveId: {
					type: 'string',
					description:
						"The ID of the drive that holds the workbook. Take it from `parentReference.driveId` of the file's drive item, or from `GET /v1.0/me/drive` for the signed-in user's OneDrive.",
				},
				itemId: {
					type: 'string',
					description:
						"The drive item ID of the workbook file (`.xlsx` or `.xlsm`). It is the `id` of the file's drive item: find it with the arbitraryCall endpoint, for example `GET /v1.0/drives/{driveId}/root/search(q='Book.xlsx')` or `GET /v1.0/me/drive/root/search(q='Book.xlsx')`, or by listing a folder with `GET /v1.0/drives/{driveId}/root/children`.",
				},
				workbookSessionId: {
					type: 'string',
					description:
						'The session ID returned by the createWorkbookSession endpoint. Sent as the `workbook-session-id` header. Omit it to run the call without a session; Excel then persists the change immediately. Do not mix session and sessionless calls on one workbook: a change made in a session can take a while to show up in a sessionless call.',
				},
				tableIdOrName: {
					type: 'string',
					description:
						'The ID or the name of the table, for example `Table1`. Table names are unique within the workbook.',
				},
				columnIdOrName: {
					type: 'string',
					description: 'The ID or the name of the table column.',
				},
				name: {
					type: 'string',
					description: 'The new name of the column (its header cell).',
				},
				values: {
					type: 'array',
					description:
						'A two-dimensional array with one value per cell of the column, header first, one inner array per cell, for example `[["Price"], [1.5], [2]]`. A `null` cell is left unchanged.',
					items: {
						type: 'array',
						description: 'One row of the range: the cells in column order.',
						items: {
							description:
								'A raw cell value: text, number, boolean, a formula string starting with `=`, or an empty string to clear the cell.',
						},
					},
				},
			},
			required: ['driveId', 'itemId', 'tableIdOrName', 'columnIdOrName'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				'@odata.context': {
					type: 'string',
					description: 'The OData metadata URL that describes the response.',
				},
				'@odata.type': {
					type: 'string',
					description:
						'The OData type of the resource, for example `#microsoft.graph.workbookTableColumn`. May be absent.',
				},
				'@odata.id': {
					type: 'string',
					description: 'The OData entity reference of the resource. May be absent.',
				},
				id: {
					type: 'string',
					description: 'The unique identifier of the column within the table.',
				},
				index: {
					type: 'number',
					description:
						'The zero-based index of the column within the columns collection of the table.',
				},
				name: { type: 'string', description: 'The name of the table column.' },
				values: {
					type: 'array',
					description:
						'A two-dimensional array with the raw value of each cell of the column, header and total rows included: a string, a number or a boolean. A cell with an error returns the error string.',
					items: {
						type: 'array',
						description: 'One row of the range: the cells in column order.',
						items: {
							description:
								'A raw cell value: text, number, boolean, or an empty string for an empty cell.',
						},
					},
				},
			},
			required: [],
		},
	},
	{
		appName: 'microsoft-excel',
		appVersion: 2,
		endpointName: 'updateWorksheetRange',
		label: 'Update a worksheet range',
		description:
			'Writes values, formulas or number formats into a range of cells of a worksheet.',
		context:
			"---\nname: updateWorksheetRange\ndescription: Writes values, formulas or number formats into a range of cells of a worksheet.\n---\n\n# Update a worksheet range\n\nUpdates the cells of the given address and returns the updated range. Provide at least one of `values`, `formulas`, `formulasLocal`, `formulasR1C1`, `numberFormat`, `columnHidden` or `rowHidden`. Every two-dimensional array must match the dimensions of the range (rows, then columns); a `null` cell leaves that cell unchanged. Omitted properties are not sent and keep their current values.\n\nThe workbook is addressed by `driveId` and `itemId` of the file. For a file in the signed-in user's OneDrive, `driveId` is the `id` of `GET /v1.0/me/drive`; for a SharePoint or group library it is `parentReference.driveId` of the drive item. `itemId` is the `id` of the file's drive item; when you only know the file name, find it through the arbitraryCall endpoint with `GET /v1.0/drives/{driveId}/root/search(q='Book.xlsx')` (or `/v1.0/me/drive/root/search(...)` for the user's OneDrive), or list a folder with `GET /v1.0/drives/{driveId}/root/children`.\n\nTypical uses: append a row by writing to the first empty row below the used range (find it with the getWorksheetUsedRange endpoint, for example used range `A1:D25` means the next row is `A26:D26`); update a row by writing to its address; set headers of a new worksheet with `A1:C1`.\n\nWorkbook sessions: this endpoint does not create or close a session. To group several calls in one session, call the createWorkbookSession endpoint first, pass its `id` as `workbookSessionId` to every call, and finish with the closeWorkbookSession endpoint. Without `workbookSessionId` the call runs sessionless and Excel persists any change immediately.\n\nTransformations: the only one is the empty-input guard. An empty `workbookSessionId` (no value or an empty string) leaves the `workbook-session-id` header out of the request. Each optional cell array (`values`, `formulas`, `formulasLocal`, `formulasR1C1`, `numberFormat`) is left out when it is empty (no value, an empty string, an empty array, or rows that are all empty); a non-empty array is sent exactly as given, including `\"\"` cells (clear the cell) and `null` cells (leave the cell unchanged), `false` and `0`. `columnHidden` and `rowHidden` are left out when empty and sent as given otherwise, including `false`. Everything else is passed to Microsoft Graph as given.\n\nErrors: a failed call raises an error whose message is built from the Microsoft Graph error object as `[<HTTP status>] <error.code>: <error.message> (<innerError.code>) request-id: <innerError.request-id>`. The parenthesised inner code appears only when Graph sends one (workbook-engine errors), for example `[404] ItemNotFound: The requested resource doesn't exist. (itemNotFound) request-id: 227c3dd8-…`; a drive-level error reads `[404] itemNotFound: The resource could not be found. request-id: 4a886364-…`. Only `innerError.date` and `client-request-id` are left out.\n\nDocs: [Update a worksheet range (Microsoft Graph)](https://learn.microsoft.com/en-us/graph/api/range-update)\n",
		accounts: { azure: { scope: ['Files.ReadWrite'] } },
		annotations: {
			readOnlyHint: false,
			destructiveHint: true,
			idempotentHint: true,
			openWorldHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				driveId: {
					type: 'string',
					description:
						"The ID of the drive that holds the workbook. Take it from `parentReference.driveId` of the file's drive item, or from `GET /v1.0/me/drive` for the signed-in user's OneDrive.",
				},
				itemId: {
					type: 'string',
					description:
						"The drive item ID of the workbook file (`.xlsx` or `.xlsm`). It is the `id` of the file's drive item: find it with the arbitraryCall endpoint, for example `GET /v1.0/drives/{driveId}/root/search(q='Book.xlsx')` or `GET /v1.0/me/drive/root/search(q='Book.xlsx')`, or by listing a folder with `GET /v1.0/drives/{driveId}/root/children`.",
				},
				workbookSessionId: {
					type: 'string',
					description:
						'The session ID returned by the createWorkbookSession endpoint. Sent as the `workbook-session-id` header. Omit it to run the call without a session; Excel then persists the change immediately. Do not mix session and sessionless calls on one workbook: a change made in a session can take a while to show up in a sessionless call.',
				},
				worksheetIdOrName: {
					type: 'string',
					description:
						'The ID or the display name of the worksheet, for example `Sheet1` or `{00000000-0001-0000-0000-000000000000}`. A name that contains `#` cannot be sent in the URL; address such a sheet by its `{GUID}` ID (from the listWorksheets endpoint).',
				},
				address: {
					type: 'string',
					description:
						'The range address in A1 notation relative to the worksheet, for example `A1:C10` or `B2`. A named range of the worksheet is accepted too.',
				},
				values: {
					type: 'array',
					description:
						'A two-dimensional array of raw cell values (rows, then columns) with the same dimensions as the range, for example `[["Name", "Qty"], ["Pen", 3]]`. A `null` cell is left unchanged.',
					items: {
						type: 'array',
						description: 'One row of the range: the cells in column order.',
						items: {
							description:
								'A raw cell value: text, number, boolean, a formula string starting with `=`, or an empty string to clear the cell.',
						},
					},
				},
				formulas: {
					type: 'array',
					description:
						'A two-dimensional array of formulas in A1-style notation with the same dimensions as the range, for example `[[null, "=B1*2"]]`. A `null` cell is left unchanged.',
					items: {
						type: 'array',
						description: 'One row of the range: the cells in column order.',
						items: {
							description:
								'The cell formula in A1 notation, for example `=SUM(A1:A3)`, or a raw value.',
						},
					},
				},
				formulasLocal: {
					type: 'array',
					description:
						"A two-dimensional array of formulas in A1-style notation in the user's language and number-formatting locale. A `null` cell is left unchanged.",
					items: {
						type: 'array',
						description: 'One row of the range: the cells in column order.',
						items: {
							description: 'The cell formula in the user locale, or a raw value.',
						},
					},
				},
				formulasR1C1: {
					type: 'array',
					description:
						'A two-dimensional array of formulas in R1C1-style notation. A `null` cell is left unchanged.',
					items: {
						type: 'array',
						description: 'One row of the range: the cells in column order.',
						items: {
							description:
								'The cell formula in R1C1 notation, for example `=SUM(R[-3]C:R[-1]C)`, or a raw value.',
						},
					},
				},
				numberFormat: {
					type: 'array',
					description:
						'A two-dimensional array of Excel number format codes, for example `[["m-ddd", "0.00"]]`. A `null` cell is left unchanged.',
					items: {
						type: 'array',
						description: 'One row of the range: the cells in column order.',
						items: {
							type: 'string',
							description:
								'The Excel number format code for the cell, for example `General`, `0.00` or `yyyy-mm-dd`.',
						},
					},
				},
				columnHidden: {
					type: 'boolean',
					description:
						'Set to `true` to hide all columns of the range, `false` to show them.',
				},
				rowHidden: {
					type: 'boolean',
					description:
						'Set to `true` to hide all rows of the range, `false` to show them.',
				},
			},
			required: ['driveId', 'itemId', 'worksheetIdOrName', 'address'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				'@odata.context': {
					type: 'string',
					description: 'The OData metadata URL that describes the response.',
				},
				'@odata.type': {
					type: 'string',
					description:
						'The OData type of the resource, for example `#microsoft.graph.workbookRange`. May be absent.',
				},
				'@odata.id': {
					type: 'string',
					description: 'The OData entity reference of the resource. May be absent.',
				},
				address: {
					type: 'string',
					description:
						'The range reference in A1 style, including the sheet name, for example `Sheet1!A1:B4`.',
				},
				addressLocal: {
					type: 'string',
					description: 'The range reference in the language of the user.',
				},
				cellCount: { type: 'number', description: 'The number of cells in the range.' },
				columnCount: {
					type: 'number',
					description: 'The total number of columns in the range.',
				},
				columnHidden: {
					type: 'boolean',
					description: 'Whether all columns of the range are hidden.',
				},
				columnIndex: {
					type: 'number',
					description: 'The zero-based column number of the first cell in the range.',
				},
				formulas: {
					type: 'array',
					description:
						'A two-dimensional array with the formula of each cell in A1-style notation.',
					items: {
						type: 'array',
						description: 'One row of the range: the cells in column order.',
						items: {
							description:
								'The cell formula in A1 notation, or the raw value when the cell holds no formula.',
						},
					},
				},
				formulasLocal: {
					type: 'array',
					description:
						"A two-dimensional array with the formula of each cell in A1-style notation in the user's language and number-formatting locale.",
					items: {
						type: 'array',
						description: 'One row of the range: the cells in column order.',
						items: {
							description:
								'The cell formula in the user locale, or the raw value when the cell holds no formula.',
						},
					},
				},
				formulasR1C1: {
					type: 'array',
					description:
						'A two-dimensional array with the formula of each cell in R1C1-style notation.',
					items: {
						type: 'array',
						description: 'One row of the range: the cells in column order.',
						items: {
							description:
								'The cell formula in R1C1 notation, or the raw value when the cell holds no formula.',
						},
					},
				},
				hidden: {
					type: 'boolean',
					description: 'Whether all cells of the range are hidden.',
				},
				numberFormat: {
					type: 'array',
					description:
						'A two-dimensional array with the Excel number format code of each cell.',
					items: {
						type: 'array',
						description: 'One row of the range: the cells in column order.',
						items: {
							type: 'string',
							description:
								'The Excel number format code of the cell, for example `General` or `0.00`.',
						},
					},
				},
				rowCount: { type: 'number', description: 'The total number of rows in the range.' },
				rowHidden: {
					type: 'boolean',
					description: 'Whether all rows of the range are hidden.',
				},
				rowIndex: {
					type: 'number',
					description: 'The zero-based row number of the first cell in the range.',
				},
				text: {
					type: 'array',
					description:
						'A two-dimensional array with the displayed text of each cell. Independent of the cell width.',
					items: {
						type: 'array',
						description: 'One row of the range: the cells in column order.',
						items: { type: 'string', description: 'The displayed text of the cell.' },
					},
				},
				valueTypes: {
					type: 'array',
					description:
						'A two-dimensional array with the data type of each cell: `Unknown`, `Empty`, `String`, `Integer`, `Double`, `Boolean` or `Error`.',
					items: {
						type: 'array',
						description: 'One row of the range: the cells in column order.',
						items: {
							type: 'string',
							description:
								'The value type of the cell: `Boolean`, `Double`, `Empty`, `Error`, `Integer`, `String`, `Unknown`, `RichValue`.',
						},
					},
				},
				values: {
					type: 'array',
					description:
						'A two-dimensional array with the raw value of each cell: a string, a number or a boolean. A cell with an error returns the error string.',
					items: {
						type: 'array',
						description: 'One row of the range: the cells in column order.',
						items: {
							description:
								'A raw cell value: text, number, boolean, or an empty string for an empty cell.',
						},
					},
				},
			},
			required: [],
		},
	},
];
