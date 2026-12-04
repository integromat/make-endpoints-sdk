// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult, JSONValue } from '../../../shared.ts';

export type CreateColumnInput = {
	/**
	 * The unique identifier of the board where the new column should be created.
	 */
	board_id: string;
	/**
	 * The type of column to create. Determines which properties are valid in `defaults`.
	 */
	column_type:
		| 'auto_number'
		| 'board_relation'
		| 'button'
		| 'checkbox'
		| 'color_picker'
		| 'country'
		| 'creation_log'
		| 'date'
		| 'dependency'
		| 'doc'
		| 'dropdown'
		| 'email'
		| 'file'
		| 'formula'
		| 'hour'
		| 'item_id'
		| 'last_updated'
		| 'link'
		| 'location'
		| 'long_text'
		| 'mirror'
		| 'numbers'
		| 'people'
		| 'phone'
		| 'progress'
		| 'rating'
		| 'status'
		| 'subtasks'
		| 'tags'
		| 'text'
		| 'time_tracking'
		| 'timeline'
		| 'vote'
		| 'week'
		| 'world_clock';
	/**
	 * The new column's description.
	 */
	description?: string;
	/**
	 * The new column's defaults as a JSON object or a JSON-encoded string (either form is sent to monday as a JSON string), e.g. `{"labels": {"1": "Done", "2": "Working on it"}}` for a status column. Validated against the column-type schema (`get_column_type_schema`).
	 */
	defaults?: Record<string, JSONValue>;
	/**
	 * A user-specified unique identifier for the column. 1–20 characters, lowercase letters and underscores only, unique on the board and never reused. Auto-generated when omitted.
	 */
	id?: string;
	/**
	 * The unique identifier of the column after which the new column is created.
	 */
	after_column_id?: string;
	/**
	 * Rollup (calculated) capability of the new column — relevant on multi-level boards only. If omitted, number, date, timeline and status columns on multi-level boards get the default rollup function; pass `NONE` to create the column without rollup (an empty object does not disable it).
	 */
	capabilities?: {
		/**
		 * Rollup configuration of the column.
		 */
		calculated?: {
			/**
			 * Aggregation applied to child items. Supported per column type: numbers `SUM`/`MIN`/`MAX`; date `MIN`/`MAX`; timeline `MIN_MAX`; status `COUNT_KEYS`. `NONE` disables rollup while keeping the capability metadata.
			 */
			function?: '' | 'SUM' | 'MIN' | 'MAX' | 'MIN_MAX' | 'COUNT_KEYS' | 'NONE';
		};
	};
};

export type CreateColumnOutput = {
	/**
	 * The column's unique identifier.
	 */
	id?: string;
	/**
	 * The column's type, e.g. `status`, `text`, `date`, `people`.
	 */
	type?: string;
	/**
	 * The column's description.
	 */
	description?: string;
	/**
	 * The column's dynamic JSON settings, e.g. status labels or dropdown options.
	 */
	settings?: Record<string, JSONValue>;
	/**
	 * Returns `true` if the column is archived.
	 */
	archived?: boolean;
	/**
	 * The column's width in pixels.
	 */
	width?: number;
	/**
	 * The column's capabilities (rollup metadata on multi-level boards).
	 */
	capabilities?: {
		/**
		 * Rollup configuration; `null` when the column has no rollup capability.
		 */
		calculated?: {
			/**
			 * Aggregation function: `SUM`, `MIN`, `MAX`, `MIN_MAX`, `COUNT_KEYS` or `NONE`.
			 */
			function?: string;
			/**
			 * Column type of the calculated value, e.g. `numbers` or `timeline`; `null` for status rollups.
			 */
			calculated_type?: string;
		};
		/**
		 * Visibility capability of the column, if any.
		 */
		visibility?: string;
	};
};

/**
 * Create a column
 * Creates a new column on a board.
 */
export async function createColumn(
	this: EndpointFunctionThis,
	payload: {
		input: CreateColumnInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<CreateColumnOutput>> {
	const response = await this.endpointCaller<CreateColumnOutput>(
		{
			appName: 'monday',
			appVersion: 2,
			endpointName: 'createColumn',
		},
		payload,
	);
	return response;
}
