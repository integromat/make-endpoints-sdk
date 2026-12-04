// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult, JSONValue } from '../../../shared.ts';

export type GetAggregateInput = {
	/**
	 * The unique identifier of the board whose items are aggregated.
	 */
	board_id: string;
	/**
	 * The values to compute. Add one `FUNCTION` entry per aggregation and one `COLUMN` entry per `group_by` column so the group value is returned alongside the aggregates. The `as` alias of such a `COLUMN` entry must equal the `group_by` `column_id`, otherwise the API rejects the query.
	 *
	 * Items: A single select entry.
	 */
	select: {
		/**
		 * Whether this entry is an aggregation function or a plain column (columns are typically the `group_by` columns).
		 */
		type: 'FUNCTION' | 'COLUMN';
		/**
		 * The aggregation to compute. Required when `type` is `FUNCTION`.
		 */
		function?: {
			/**
			 * The aggregation function. `COUNT_ITEMS` and `COUNT_SUBITEMS` take no parameters; the other aggregation functions take one column parameter. `DATE_TRUNC_*` are transformative functions for `group_by` — their `as` alias must match the `column_id` in `group_by`.
			 */
			function?:
				| ''
				| 'COUNT_ITEMS'
				| 'COUNT_SUBITEMS'
				| 'COUNT'
				| 'COUNT_DISTINCT'
				| 'SUM'
				| 'AVERAGE'
				| 'MEDIAN'
				| 'MIN'
				| 'MAX'
				| 'DATE_TRUNC_DAY'
				| 'DATE_TRUNC_WEEK'
				| 'DATE_TRUNC_MONTH'
				| 'DATE_TRUNC_QUARTER'
				| 'DATE_TRUNC_YEAR';
			/**
			 * The function parameters — usually a single column reference, e.g. `[{ "type": "COLUMN", "column": { "column_id": "numbers" }, "as": "numbers" }]`. Every parameter needs an `as` alias. Send an empty array for `COUNT_ITEMS`.
			 *
			 * Items: A function parameter.
			 */
			params?: {
				/**
				 * The parameter type.
				 */
				type?: '' | 'COLUMN';
				/**
				 * The column reference.
				 */
				column?: {
					/**
					 * The column's unique identifier.
					 */
					column_id?: string;
				};
				/**
				 * The alias of the parameter. The API requires it; use the column ID, e.g. `numbers`.
				 */
				as: string;
			}[];
		};
		/**
		 * The column reference. Required when `type` is `COLUMN`.
		 */
		column?: {
			/**
			 * The column's unique identifier.
			 */
			column_id?: string;
		};
		/**
		 * The alias under which the value is returned in `results.entries[].alias`. For a `COLUMN` entry that mirrors a `group_by` column, the alias must equal that `column_id`.
		 */
		as: string;
	}[];
	/**
	 * The columns to group the results by. Without grouping a single result row is returned.
	 *
	 * Items: A single group-by column.
	 */
	group_by?: {
		/**
		 * The unique identifier of the column to group by. Add a `COLUMN` entry to `select` with the same `column_id` and `as` set to this value, otherwise the API returns `Failed to find a matching select elements for groupBy elements`.
		 */
		column_id: string;
		/**
		 * The maximum number of distinct groups to return for this column.
		 */
		limit?: number;
	}[];
	/**
	 * Filters the items that take part in the aggregation. Same structure as the `items_page` `query_params`.
	 */
	query?: {
		/**
		 * The filter rules. Each rule targets one column. Use `column_id: "name"` for the item name and `column_id: "group"` for the group.
		 *
		 * Items: A single filter rule.
		 */
		rules?: {
			/**
			 * The unique identifier of the column to filter by.
			 */
			column_id: string;
			/**
			 * The values to compare against. The expected format depends on the column type and operator, e.g. status label indexes `[1]`, date strings `["2024-01-01", "2024-01-31"]` for `between`, `["assigned_to_me"]` or `["person-123"]` for people columns, `["new_group"]` for the `group` pseudo-column. Leave it empty (or send `[]`) for `is_empty` / `is_not_empty` — the endpoint sends `compare_value: []`, which is what the API requires; `null` is rejected. See the [column types reference](https://developer.monday.com/api-reference/reference/column-types-reference).
			 *
			 * Items: A compare value (string or number, depending on the column type).
			 */
			compare_value?: Record<string, JSONValue>[];
			/**
			 * The comparison operator. Defaults to `any_of`. `is_empty` / `is_not_empty` take no compare values. Not every operator is valid for every column type — see the column type reference pages.
			 */
			operator?:
				| ''
				| 'any_of'
				| 'not_any_of'
				| 'is_empty'
				| 'is_not_empty'
				| 'greater_than'
				| 'greater_than_or_equals'
				| 'lower_than'
				| 'lower_than_or_equal'
				| 'between'
				| 'not_contains_text'
				| 'contains_text'
				| 'contains_terms'
				| 'starts_with'
				| 'ends_with'
				| 'within_the_next'
				| 'within_the_last';
			/**
			 * The column attribute to compare (used by columns with sub-attributes, e.g. `START_DATE` / `END_DATE` on a timeline column).
			 */
			compare_attribute?: string;
		}[];
		/**
		 * Restricts the query to these item IDs (maximum 100).
		 *
		 * Items: An item's unique identifier.
		 */
		ids?: string[];
		/**
		 * Additional rule groups combined with the top-level rules by `operator`. Each group has its own `rules` and `operator`, which lets you express e.g. `A and (B or C)`.
		 *
		 * Items: A group of rules combined by its own operator.
		 */
		groups?: {
			/**
			 * The rules of this group.
			 *
			 * Items: A single filter rule.
			 */
			rules?: {
				/**
				 * The unique identifier of the column to filter by.
				 */
				column_id: string;
				/**
				 * The values to compare against; format depends on the column type and operator. Leave it empty for `is_empty` / `is_not_empty` (sent as `[]`).
				 *
				 * Items: A compare value (string or number, depending on the column type).
				 */
				compare_value?: Record<string, JSONValue>[];
				/**
				 * The comparison operator. Defaults to `any_of`. `is_empty` / `is_not_empty` take no compare values.
				 */
				operator?:
					| ''
					| 'any_of'
					| 'not_any_of'
					| 'is_empty'
					| 'is_not_empty'
					| 'greater_than'
					| 'greater_than_or_equals'
					| 'lower_than'
					| 'lower_than_or_equal'
					| 'between'
					| 'not_contains_text'
					| 'contains_text'
					| 'contains_terms'
					| 'starts_with'
					| 'ends_with'
					| 'within_the_next'
					| 'within_the_last';
				/**
				 * The column attribute to compare (used by columns with sub-attributes).
				 */
				compare_attribute?: string;
			}[];
			/**
			 * How the rules of this group are combined. Defaults to `and`.
			 */
			operator?: '' | 'and' | 'or';
		}[];
		/**
		 * How the top-level rules and rule groups are combined. Defaults to `and`.
		 */
		operator?: '' | 'and' | 'or';
		/**
		 * Sort criteria. Items are sorted within each group unless you also sort by `group`.
		 *
		 * Items: A single sort rule.
		 */
		order_by?: {
			/**
			 * The unique identifier of the column to sort by. Use `name` for the item name or `__creation_log__` / `__last_updated__` for creation and update dates.
			 */
			column_id: string;
			/**
			 * The sort direction. Defaults to `asc`.
			 */
			direction?: '' | 'asc' | 'desc';
		}[];
	};
	/**
	 * The maximum number of result rows to return.
	 */
	limit?: number;
};

export type GetAggregateOutput = {
	/**
	 * One result row per group (a single row when no `group_by` is given).
	 *
	 * Items: A result row.
	 */
	results?: {
		/**
		 * The computed values of this row, one per `select` entry.
		 *
		 * Items: A single computed value.
		 */
		entries?: {
			/**
			 * The alias given in the `select` entry.
			 */
			alias?: string;
			/**
			 * The computed value.
			 */
			value?: {
				/**
				 * The aggregation result (for `FUNCTION` entries).
				 */
				result?: Record<string, JSONValue>;
				/**
				 * The group value (for `COLUMN` entries used with `group_by`).
				 */
				value?: Record<string, JSONValue>;
			};
		}[];
	}[];
};

/**
 * Get an aggregate
 * Runs an aggregation (sum, average, count, min, max, …) over the items of a board, optionally grouped and filtered.
 */
export async function getAggregate(
	this: EndpointFunctionThis,
	payload: {
		input: GetAggregateInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<GetAggregateOutput>> {
	const response = await this.endpointCaller<GetAggregateOutput>(
		{
			appName: 'monday',
			appVersion: 2,
			endpointName: 'getAggregate',
		},
		payload,
	);
	return response;
}
