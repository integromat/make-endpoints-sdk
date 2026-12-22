// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult, JSONValue } from '../../../shared.ts';

export type GetTableInput = {
	/**
	 * The ID of the drive that holds the workbook. Take it from `parentReference.driveId` of the file's drive item, or from `GET /v1.0/me/drive` for the signed-in user's OneDrive.
	 */
	driveId: string;
	/**
	 * The drive item ID of the workbook file (`.xlsx` or `.xlsm`). It is the `id` of the file's drive item: find it with the arbitraryCall endpoint, for example `GET /v1.0/drives/{driveId}/root/search(q='Book.xlsx')` or `GET /v1.0/me/drive/root/search(q='Book.xlsx')`, or by listing a folder with `GET /v1.0/drives/{driveId}/root/children`.
	 */
	itemId: string;
	/**
	 * The session ID returned by the createWorkbookSession endpoint. Sent as the `workbook-session-id` header. Omit it to run the call without a session; Excel then persists the change immediately. Do not mix session and sessionless calls on one workbook: a change made in a session can take a while to show up in a sessionless call.
	 */
	workbookSessionId?: string;
	/**
	 * The ID or the name of the table, for example `Table1`. Table names are unique within the workbook.
	 */
	tableIdOrName: string;
	/**
	 * A comma-separated list of properties to return, for example `id,name,style,showHeaders`. Sent as `$select`.
	 */
	select?: string;
	/**
	 * A comma-separated list of relationships to include inline: `columns`, `rows`, `sort`, `worksheet`, for example `columns,rows`. Sent as `$expand`. Each one comes back as a property of the same name.
	 */
	expand?: string;
};

export type GetTableOutput = {
	/**
	 * The OData metadata URL that describes the response.
	 */
	'@odata.context'?: string;
	/**
	 * The OData type of the resource, for example `#microsoft.graph.workbookTable`. May be absent.
	 */
	'@odata.type'?: string;
	/**
	 * The OData entity reference of the resource. May be absent.
	 */
	'@odata.id'?: string;
	/**
	 * The unique identifier of the table in the workbook. Stays the same when the table is renamed.
	 */
	id?: string;
	/**
	 * The name of the table.
	 */
	name?: string;
	/**
	 * Whether the header row is visible.
	 */
	showHeaders?: boolean;
	/**
	 * Whether the total row is visible.
	 */
	showTotals?: boolean;
	/**
	 * The table style, for example `TableStyleMedium2`, or the name of a custom style of the workbook.
	 */
	style?: string;
	/**
	 * Whether the first column has special formatting.
	 */
	highlightFirstColumn?: boolean;
	/**
	 * Whether the last column has special formatting.
	 */
	highlightLastColumn?: boolean;
	/**
	 * Whether odd and even columns are highlighted differently.
	 */
	showBandedColumns?: boolean;
	/**
	 * Whether odd and even rows are highlighted differently.
	 */
	showBandedRows?: boolean;
	/**
	 * Whether the filter buttons are visible at the top of each column header.
	 */
	showFilterButton?: boolean;
	/**
	 * A legacy identifier used by older Excel clients. Stays the same when the table is renamed.
	 */
	legacyId?: string;
	/**
	 * The OData metadata URL of the expanded `columns` relation. Present only when `expand` includes `columns`.
	 */
	'columns@odata.context'?: string;
	/**
	 * The columns of the table, in table order. Present only when `expand` includes `columns`.
	 *
	 * Items: A column of the table.
	 */
	columns?: {
		/**
		 * The OData entity reference of the resource. May be absent.
		 */
		'@odata.id'?: string;
		/**
		 * The OData type of the resource, for example `#microsoft.graph.workbookTableColumn`. May be absent.
		 */
		'@odata.type'?: string;
		/**
		 * The unique identifier of the column within the table.
		 */
		id?: string;
		/**
		 * The zero-based index of the column within the columns collection of the table.
		 */
		index?: number;
		/**
		 * The name of the table column.
		 */
		name?: string;
		/**
		 * A two-dimensional array with the raw value of each cell of the column, header and total rows included: a string, a number or a boolean. A cell with an error returns the error string.
		 */
		values?: Record<string, JSONValue>[][];
	}[];
	/**
	 * The OData metadata URL of the expanded `rows` relation. Present only when `expand` includes `rows`.
	 */
	'rows@odata.context'?: string;
	/**
	 * The rows of the table, in table order. Present only when `expand` includes `rows`.
	 *
	 * Items: A row of the table.
	 */
	rows?: {
		/**
		 * The OData entity reference of the resource. May be absent.
		 */
		'@odata.id'?: string;
		/**
		 * The OData type of the resource, for example `#microsoft.graph.workbookTableRow`. May be absent.
		 */
		'@odata.type'?: string;
		/**
		 * The zero-based index of the row within the rows collection of the table.
		 */
		index?: number;
		/**
		 * A two-dimensional array with the raw value of each cell of the row: a string, a number or a boolean. A cell with an error returns the error string.
		 */
		values?: Record<string, JSONValue>[][];
	}[];
	/**
	 * The OData metadata URL of the expanded `sort` relation. Present only when `expand` includes `sort`.
	 */
	'sort@odata.context'?: string;
	/**
	 * The sort state of the table. Present only when `expand` includes `sort`.
	 */
	sort?: {
		/**
		 * The OData entity reference of the resource. May be absent.
		 */
		'@odata.id'?: string;
		/**
		 * The OData type of the resource, for example `#microsoft.graph.workbookTableSort`. May be absent.
		 */
		'@odata.type'?: string;
		/**
		 * The Chinese character ordering method used by the last sort: `PinYin` or `StrokeCount`.
		 */
		method?: string;
		/**
		 * Whether the last sort was case-sensitive.
		 */
		matchCase?: boolean;
		/**
		 * The conditions of the last sort of the table, in priority order. Empty when the table was never sorted.
		 *
		 * Items: One sort condition.
		 */
		fields?: {
			/**
			 * The zero-based column offset within the table that the condition sorts on.
			 */
			key?: number;
			/**
			 * Whether the sort is ascending.
			 */
			ascending?: boolean;
			/**
			 * What the condition sorts on: `Value`, `CellColor`, `FontColor` or `Icon`.
			 */
			sortOn?: string;
			/**
			 * Additional sorting options: `Normal` or `TextAsNumber`.
			 */
			dataOption?: string;
			/**
			 * The HTML color of the cell or font sorted on, when `sortOn` is `CellColor` or `FontColor`.
			 */
			color?: string;
			/**
			 * The icon sorted on, when `sortOn` is `Icon`.
			 */
			icon?: {
				/**
				 * The icon set, for example `ThreeArrows`.
				 */
				set?: string;
				/**
				 * The zero-based index of the icon within its set.
				 */
				index?: number;
			};
		}[];
	};
	/**
	 * The OData metadata URL of the expanded `worksheet` relation. Present only when `expand` includes `worksheet`.
	 */
	'worksheet@odata.context'?: string;
	/**
	 * The worksheet that holds the table. Present only when `expand` includes `worksheet`.
	 */
	worksheet?: {
		/**
		 * The OData entity reference of the resource. May be absent.
		 */
		'@odata.id'?: string;
		/**
		 * The OData type of the resource, for example `#microsoft.graph.workbookWorksheet`. May be absent.
		 */
		'@odata.type'?: string;
		/**
		 * The unique identifier of the worksheet in the workbook. Stays the same when the worksheet is renamed or moved.
		 */
		id?: string;
		/**
		 * The display name of the worksheet.
		 */
		name?: string;
		/**
		 * The zero-based position of the worksheet within the workbook.
		 */
		position?: number;
		/**
		 * The visibility of the worksheet: `Visible`, `Hidden` or `VeryHidden`.
		 */
		visibility?: string;
	};
};

/**
 * Get a table
 * Retrieves a table of a workbook by its ID or name.
 */
export async function getTable(
	this: EndpointFunctionThis,
	payload: {
		input: GetTableInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<GetTableOutput>> {
	const response = await this.endpointCaller<GetTableOutput>(
		{
			appName: 'microsoft-excel',
			appVersion: 2,
			endpointName: 'getTable',
		},
		payload,
	);
	return response;
}
