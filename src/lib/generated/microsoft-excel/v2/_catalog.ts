// Generated file. Do not edit by hand.
import type { EndpointsSdkOptions } from '../../../base-endpoints-sdk.ts';
import { BaseEndpointsSdk } from '../../../base-endpoints-sdk.ts';
import type { EndpointCaller } from '../../../shared.ts';

import { addTable } from './add-table.ts';
import { addTableColumn } from './add-table-column.ts';
import { addTableRow } from './add-table-row.ts';
import { addWorksheet } from './add-worksheet.ts';
import { addWorksheetTableRow } from './add-worksheet-table-row.ts';
import { arbitraryCall } from './arbitrary-call.ts';
import { closeWorkbookSession } from './close-workbook-session.ts';
import { createWorkbookSession } from './create-workbook-session.ts';
import { deleteTable } from './delete-table.ts';
import { deleteWorksheetRange } from './delete-worksheet-range.ts';
import { getTable } from './get-table.ts';
import { getWorksheetRange } from './get-worksheet-range.ts';
import { getWorksheetUsedRange } from './get-worksheet-used-range.ts';
import { listTableColumns } from './list-table-columns.ts';
import { listTableRows } from './list-table-rows.ts';
import { listTables } from './list-tables.ts';
import { listWorksheets } from './list-worksheets.ts';
import { updateTable } from './update-table.ts';
import { updateTableColumn } from './update-table-column.ts';
import { updateWorksheetRange } from './update-worksheet-range.ts';

export type { EndpointsSdkOptions } from '../../../base-endpoints-sdk.ts';
export type { AddTableInput, AddTableOutput } from './add-table.ts';
export type { AddTableColumnInput, AddTableColumnOutput } from './add-table-column.ts';
export type { AddTableRowInput, AddTableRowOutput } from './add-table-row.ts';
export type { AddWorksheetInput, AddWorksheetOutput } from './add-worksheet.ts';
export type {
	AddWorksheetTableRowInput,
	AddWorksheetTableRowOutput,
} from './add-worksheet-table-row.ts';
export type { ArbitraryCallInput, ArbitraryCallOutput } from './arbitrary-call.ts';
export type {
	CloseWorkbookSessionInput,
	CloseWorkbookSessionOutput,
} from './close-workbook-session.ts';
export type {
	CreateWorkbookSessionInput,
	CreateWorkbookSessionOutput,
} from './create-workbook-session.ts';
export type { DeleteTableInput, DeleteTableOutput } from './delete-table.ts';
export type {
	DeleteWorksheetRangeInput,
	DeleteWorksheetRangeOutput,
} from './delete-worksheet-range.ts';
export type { GetTableInput, GetTableOutput } from './get-table.ts';
export type { GetWorksheetRangeInput, GetWorksheetRangeOutput } from './get-worksheet-range.ts';
export type {
	GetWorksheetUsedRangeInput,
	GetWorksheetUsedRangeOutput,
} from './get-worksheet-used-range.ts';
export type { ListTableColumnsInput, ListTableColumnsOutput } from './list-table-columns.ts';
export type { ListTableRowsInput, ListTableRowsOutput } from './list-table-rows.ts';
export type { ListTablesInput, ListTablesOutput } from './list-tables.ts';
export type { ListWorksheetsInput, ListWorksheetsOutput } from './list-worksheets.ts';
export type { UpdateTableInput, UpdateTableOutput } from './update-table.ts';
export type { UpdateTableColumnInput, UpdateTableColumnOutput } from './update-table-column.ts';
export type {
	UpdateWorksheetRangeInput,
	UpdateWorksheetRangeOutput,
} from './update-worksheet-range.ts';

export const endpoints = (endpointCaller: EndpointCaller) => {
	return {
		addTable: addTable.bind({ endpointCaller }),
		addTableColumn: addTableColumn.bind({ endpointCaller }),
		addTableRow: addTableRow.bind({ endpointCaller }),
		addWorksheet: addWorksheet.bind({ endpointCaller }),
		addWorksheetTableRow: addWorksheetTableRow.bind({ endpointCaller }),
		arbitraryCall: arbitraryCall.bind({ endpointCaller }),
		closeWorkbookSession: closeWorkbookSession.bind({ endpointCaller }),
		createWorkbookSession: createWorkbookSession.bind({ endpointCaller }),
		deleteTable: deleteTable.bind({ endpointCaller }),
		deleteWorksheetRange: deleteWorksheetRange.bind({ endpointCaller }),
		getTable: getTable.bind({ endpointCaller }),
		getWorksheetRange: getWorksheetRange.bind({ endpointCaller }),
		getWorksheetUsedRange: getWorksheetUsedRange.bind({ endpointCaller }),
		listTableColumns: listTableColumns.bind({ endpointCaller }),
		listTableRows: listTableRows.bind({ endpointCaller }),
		listTables: listTables.bind({ endpointCaller }),
		listWorksheets: listWorksheets.bind({ endpointCaller }),
		updateTable: updateTable.bind({ endpointCaller }),
		updateTableColumn: updateTableColumn.bind({ endpointCaller }),
		updateWorksheetRange: updateWorksheetRange.bind({ endpointCaller }),
	};
};

export class MicrosoftExcelV2Sdk extends BaseEndpointsSdk<ReturnType<typeof endpoints>> {
	constructor(options: EndpointsSdkOptions) {
		super(options, endpoints);
	}
}
