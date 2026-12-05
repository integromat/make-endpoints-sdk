// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult, JSONValue } from '../../../shared.ts';

export type RunReportInput = {
	/**
	 * The numeric ID of the Google Analytics 4 property to report on, for example `123456789`, without the `properties/` prefix. Use the listAccountSummaries endpoint to find the IDs of the properties you can access. When empty, the Property ID from the connection is used.
	 */
	property?: string;
	/**
	 * The dimensions requested and displayed. See [API dimensions](https://developers.google.com/analytics/devguides/reporting/data/v1/api-schema#dimensions) or call the getMetadata endpoint for the dimension names available on the property.
	 *
	 * Items: A dimension of the report.
	 */
	dimensions?: {
		/**
		 * The API name of the dimension, for example `country` or `date`. When `dimensionExpression` is set, this is any name you choose for the derived dimension; use the same name in filters and `orderBys`.
		 */
		name: string;
		/**
		 * Derives this dimension from other dimensions of the request. Set exactly one of `lowerCase`, `upperCase`, or `concatenate`.
		 */
		dimensionExpression?: {
			/**
			 * Converts a dimension value to lower case.
			 */
			lowerCase?: {
				/**
				 * Name of a dimension. The name must refer back to a name in the `dimensions` field of the request.
				 */
				dimensionName?: string;
			};
			/**
			 * Converts a dimension value to upper case.
			 */
			upperCase?: {
				/**
				 * Name of a dimension. The name must refer back to a name in the `dimensions` field of the request.
				 */
				dimensionName?: string;
			};
			/**
			 * Combines the values of several dimensions into a single dimension, for example `country, city`.
			 */
			concatenate?: {
				/**
				 * Names of dimensions. The names must refer back to names in the `dimensions` field of the request.
				 *
				 * Items: Name of a dimension from the `dimensions` field of the request.
				 */
				dimensionNames?: string[];
				/**
				 * The delimiter placed between dimension values, for example `|` or `, `. If a dimension value contains the delimiter, both are present in the response with no distinction.
				 */
				delimiter?: string;
			};
		};
	}[];
	/**
	 * The metrics requested and displayed. See [API metrics](https://developers.google.com/analytics/devguides/reporting/data/v1/api-schema#metrics) or call the getMetadata endpoint for the metric names available on the property.
	 *
	 * Items: A metric of the report.
	 */
	metrics?: {
		/**
		 * The API name of the metric, for example `activeUsers` or `eventCount`. When `expression` is set, this is any name you choose for the derived metric; use the same name in filters and `orderBys`.
		 */
		name: string;
		/**
		 * A mathematical expression for a derived metric, for example `eventCount/totalUsers`.
		 */
		expression?: string;
		/**
		 * If true, the metric does not produce a column in the response, but can still be used in `metricFilter`, `orderBys`, or a metric `expression`.
		 */
		invisible?: boolean;
	}[];
	/**
	 * Date ranges of data to read. If multiple date ranges are requested, each response row contains a zero-based date range index. Overlapping days are included in the rows of both date ranges. Leave empty in a cohort request (when `cohortSpec` is set).
	 *
	 * Items: A contiguous set of days.
	 */
	dateRanges?: {
		/**
		 * The inclusive start date in `YYYY-MM-DD` format, or a relative value: `today`, `yesterday`, or `NdaysAgo` (for example `7daysAgo`). Relative values use the property's reporting time zone. Cannot be after `endDate`.
		 */
		startDate: string;
		/**
		 * The inclusive end date in `YYYY-MM-DD` format, or a relative value: `today`, `yesterday`, or `NdaysAgo`. Relative values use the property's reporting time zone. Cannot be before `startDate`.
		 */
		endDate: string;
		/**
		 * A name for this date range. The `dateRange` dimension is valued to this name in the response. Cannot begin with `date_range_` or `RESERVED_`. If not set, date ranges are named by their zero-based index: `date_range_0`, `date_range_1`, and so on.
		 */
		name?: string;
	}[];
	/**
	 * Filters the rows by dimension values before aggregation, similar to an SQL WHERE clause. Metrics cannot be used in this filter. See [Dimension filters](https://developers.google.com/analytics/devguides/reporting/data/v1/basics#dimension_filters). Pass a FilterExpression JSON object with exactly one of `filter`, `andGroup`, `orGroup`, or `notExpression`. `andGroup` and `orGroup` hold `expressions`, an array of FilterExpression objects; `notExpression` holds one FilterExpression. A `filter` has `fieldName` and exactly one of `stringFilter` (`matchType`: `EXACT`, `BEGINS_WITH`, `ENDS_WITH`, `CONTAINS`, `FULL_REGEXP`, `PARTIAL_REGEXP`; `value`; `caseSensitive`), `inListFilter` (`values`, `caseSensitive`), `numericFilter` (`operation`: `EQUAL`, `LESS_THAN`, `LESS_THAN_OR_EQUAL`, `GREATER_THAN`, `GREATER_THAN_OR_EQUAL`; `value`), `betweenFilter` (`fromValue`, `toValue`), or `emptyFilter` (`{}`). Numeric values are objects with `int64Value` or `doubleValue`. Example: `{"filter": {"fieldName": "country", "stringFilter": {"matchType": "EXACT", "value": "France"}}}`.
	 */
	dimensionFilter?: Record<string, JSONValue>;
	/**
	 * Filters the rows by metric values after aggregation, similar to an SQL HAVING clause. Dimensions cannot be used in this filter. Pass a FilterExpression JSON object with exactly one of `filter`, `andGroup`, `orGroup`, or `notExpression`. `andGroup` and `orGroup` hold `expressions`, an array of FilterExpression objects; `notExpression` holds one FilterExpression. A `filter` has `fieldName` and exactly one of `stringFilter` (`matchType`: `EXACT`, `BEGINS_WITH`, `ENDS_WITH`, `CONTAINS`, `FULL_REGEXP`, `PARTIAL_REGEXP`; `value`; `caseSensitive`), `inListFilter` (`values`, `caseSensitive`), `numericFilter` (`operation`: `EQUAL`, `LESS_THAN`, `LESS_THAN_OR_EQUAL`, `GREATER_THAN`, `GREATER_THAN_OR_EQUAL`; `value`), `betweenFilter` (`fromValue`, `toValue`), or `emptyFilter` (`{}`). Numeric values are objects with `int64Value` or `doubleValue`. Example: `{"filter": {"fieldName": "activeUsers", "numericFilter": {"operation": "GREATER_THAN", "value": {"int64Value": "100"}}}}`.
	 */
	metricFilter?: Record<string, JSONValue>;
	/**
	 * Aggregations of the metrics to compute. The requested aggregates are returned in `totals`, `minimums`, and `maximums`, in rows whose dimension values are set to `RESERVED_(MetricAggregation)`. Requests with both comparisons and multiple date ranges are aggregated by date range.
	 */
	metricAggregations?: '' | 'TOTAL' | 'MINIMUM' | 'MAXIMUM';
	/**
	 * A currency code in ISO 4217 format, such as `AED`, `USD`, or `JPY`. If empty, the report uses the property's default currency.
	 */
	currencyCode?: string;
	/**
	 * Cohort group of the request. When set, the `cohort` dimension must be in `dimensions` and `dateRanges` must be empty.
	 */
	cohortSpec?: {
		/**
		 * Selection criteria that group users into cohorts. Most cohort reports define a single cohort. Required when `cohortSpec` is set.
		 *
		 * Items: A cohort selection criterion.
		 */
		cohorts?: {
			/**
			 * A name for this cohort. The `cohort` dimension is valued to this name in the response. Cannot begin with `cohort_` or `RESERVED_`. If not set, cohorts are named `cohort_0`, `cohort_1`, and so on.
			 */
			name?: string;
			/**
			 * Dimension used by the cohort. Required; only `firstSessionDate` is supported.
			 */
			dimension?: '' | 'firstSessionDate';
			/**
			 * Selects users whose first touch date is in this range. Required. Align it with the cohort granularity: a single day for `DAILY`, Sunday to Saturday for `WEEKLY`, the first to the last day of a month for `MONTHLY`.
			 */
			dateRange?: {
				/**
				 * The inclusive start date in `YYYY-MM-DD` format. Relative values such as `today`, `yesterday`, or `NdaysAgo` are not accepted in a cohort date range. Cannot be after `endDate`.
				 */
				startDate: string;
				/**
				 * The inclusive end date in `YYYY-MM-DD` format. Relative values such as `today`, `yesterday`, or `NdaysAgo` are not accepted in a cohort date range. Cannot be before `startDate`.
				 */
				endDate: string;
				/**
				 * A name for this date range. The `dateRange` dimension is valued to this name in the response. Cannot begin with `date_range_` or `RESERVED_`. If not set, date ranges are named by their zero-based index: `date_range_0`, `date_range_1`, and so on.
				 */
				name?: string;
			};
		}[];
		/**
		 * The extended reporting date range the cohorts are followed over. Required when `cohortSpec` is set.
		 */
		cohortsRange?: {
			/**
			 * Required. How `startOffset` and `endOffset` are interpreted: days (`DAILY`), weeks (`WEEKLY`), or 30-day months (`MONTHLY`).
			 */
			granularity?: '' | 'DAILY' | 'WEEKLY' | 'MONTHLY';
			/**
			 * The start of the extended reporting date range, in `granularity` units after the cohort start date. Commonly `0`.
			 */
			startOffset?: number;
			/**
			 * Required. The end of the extended reporting date range, in `granularity` units after the cohort end date. Commonly 5 to 10.
			 */
			endOffset?: number;
		};
	};
	/**
	 * If true, rows where all metrics equal 0 are returned, unless a filter removes them. If false or empty, those rows are not returned. Only data the property recorded can appear: an event the property never logged has no row.
	 */
	keepEmptyRows?: boolean;
	/**
	 * If true, the response includes `propertyQuota`, the current quota state of the property.
	 */
	returnPropertyQuota?: boolean;
	/**
	 * Comparisons to request and display. Each comparison produces separate rows, identified by the `comparison` dimension. Set either `comparison` or `dimensionFilter` in each item.
	 *
	 * Items: A comparison.
	 */
	comparisons?: {
		/**
		 * Identifies this comparison in the response. If empty, the display name of the saved comparison is used.
		 */
		name?: string;
		/**
		 * The resource name of a saved comparison, for example `comparisons/1234`. The getMetadata endpoint lists them in `comparisons`.
		 */
		comparison?: string;
		/**
		 * A basic comparison as a FilterExpression JSON object, with the same structure as the request's `dimensionFilter`.
		 */
		dimensionFilter?: Record<string, JSONValue>;
	}[];
	/**
	 * How the rows are ordered in the response. In requests with both comparisons and multiple date ranges, ordering is applied on the comparisons.
	 *
	 * Items: One sort rule. Set exactly one of `metric`, `dimension`, or `pivot`.
	 */
	orderBys?: {
		/**
		 * Sorts results by a metric's values.
		 */
		metric?: {
			/**
			 * A metric name in the request to order by.
			 */
			metricName?: string;
		};
		/**
		 * Sorts results by a dimension's values.
		 */
		dimension?: {
			/**
			 * A dimension name in the request to order by.
			 */
			dimensionName?: string;
			/**
			 * Controls the rule for dimension value ordering. `ALPHANUMERIC` sorts by Unicode code point ("2" < "A" < "X" < "b" < "z"). `CASE_INSENSITIVE_ALPHANUMERIC` sorts by lower-case Unicode code point ("2" < "A" < "b" < "X" < "z"). `NUMERIC` converts values to numbers before sorting ("25" < "100"); non-numeric values sort below all numeric values.
			 */
			orderType?: '' | 'ALPHANUMERIC' | 'CASE_INSENSITIVE_ALPHANUMERIC' | 'NUMERIC';
		};
		/**
		 * Sorts results by a metric's values within a pivot column group.
		 */
		pivot?: {
			/**
			 * Orders rows by this metric column. Must be a metric name from the request.
			 */
			metricName?: string;
			/**
			 * Dimension name and value pairs that select the pivot column. If multiple pivot selections are given, the sort uses the rows where all pairs match.
			 *
			 * Items: A dimension name and value pair.
			 */
			pivotSelections?: {
				/**
				 * Must be a dimension name from the request.
				 */
				dimensionName?: string;
				/**
				 * Order by only when the named dimension has this value.
				 */
				dimensionValue?: string;
			}[];
		};
		/**
		 * If true, sorts in descending order.
		 */
		desc?: boolean;
	}[];
	/**
	 * The zero-based row index of the first row to return. To get the next page, set `offset` to the previous `offset` plus `limit`, while it is lower than `rowCount` in the response.
	 */
	offset?: number;
	/**
	 * The number of rows to return. If empty, 10,000 rows are returned. The API returns at most 250,000 rows per request, and fewer rows when there are not as many dimension value combinations.
	 */
	limit?: number;
};

export type RunReportOutput = {
	/**
	 * Describes dimension columns. The number of DimensionHeaders and ordering of DimensionHeaders matches the dimensions present in rows.
	 *
	 * Items: Describes a dimension column in the report.
	 */
	dimensionHeaders?: {
		/**
		 * The dimension's name.
		 */
		name?: string;
	}[];
	/**
	 * Describes metric columns. The number of MetricHeaders and ordering of MetricHeaders matches the metrics present in rows.
	 *
	 * Items: Describes a metric column in the report.
	 */
	metricHeaders?: {
		/**
		 * The metric's name.
		 */
		name?: string;
		/**
		 * The metric's data type. Possible values: `TYPE_INTEGER`, `TYPE_FLOAT`, `TYPE_SECONDS`, `TYPE_MILLISECONDS`, `TYPE_MINUTES`, `TYPE_HOURS`, `TYPE_STANDARD`, `TYPE_CURRENCY`, `TYPE_FEET`, `TYPE_MILES`, `TYPE_METERS`, `TYPE_KILOMETERS`.
		 */
		type?: string;
	}[];
	/**
	 * Rows of dimension value combinations and metric values in the report.
	 *
	 * Items: Report data for each row.
	 */
	rows?: {
		/**
		 * List of requested dimension values. In a PivotReport, `dimensionValues` are only listed for dimensions included in a pivot.
		 *
		 * Items: The value of a dimension.
		 */
		dimensionValues?: {
			/**
			 * Value as a string if the dimension type is a string.
			 */
			value?: string;
		}[];
		/**
		 * List of requested visible metric values.
		 *
		 * Items: The value of a metric.
		 */
		metricValues?: {
			/**
			 * Measurement value. See MetricHeader for type.
			 */
			value?: string;
		}[];
	}[];
	/**
	 * If requested, the totaled values of metrics.
	 *
	 * Items: Report data for each row.
	 */
	totals?: {
		/**
		 * List of requested dimension values. In a PivotReport, `dimensionValues` are only listed for dimensions included in a pivot.
		 *
		 * Items: The value of a dimension.
		 */
		dimensionValues?: {
			/**
			 * Value as a string if the dimension type is a string.
			 */
			value?: string;
		}[];
		/**
		 * List of requested visible metric values.
		 *
		 * Items: The value of a metric.
		 */
		metricValues?: {
			/**
			 * Measurement value. See MetricHeader for type.
			 */
			value?: string;
		}[];
	}[];
	/**
	 * If requested, the maximum values of metrics.
	 *
	 * Items: Report data for each row.
	 */
	maximums?: {
		/**
		 * List of requested dimension values. In a PivotReport, `dimensionValues` are only listed for dimensions included in a pivot.
		 *
		 * Items: The value of a dimension.
		 */
		dimensionValues?: {
			/**
			 * Value as a string if the dimension type is a string.
			 */
			value?: string;
		}[];
		/**
		 * List of requested visible metric values.
		 *
		 * Items: The value of a metric.
		 */
		metricValues?: {
			/**
			 * Measurement value. See MetricHeader for type.
			 */
			value?: string;
		}[];
	}[];
	/**
	 * If requested, the minimum values of metrics.
	 *
	 * Items: Report data for each row.
	 */
	minimums?: {
		/**
		 * List of requested dimension values. In a PivotReport, `dimensionValues` are only listed for dimensions included in a pivot.
		 *
		 * Items: The value of a dimension.
		 */
		dimensionValues?: {
			/**
			 * Value as a string if the dimension type is a string.
			 */
			value?: string;
		}[];
		/**
		 * List of requested visible metric values.
		 *
		 * Items: The value of a metric.
		 */
		metricValues?: {
			/**
			 * Measurement value. See MetricHeader for type.
			 */
			value?: string;
		}[];
	}[];
	/**
	 * The total number of rows in the query result. `rowCount` is independent of the number of rows returned in the response, the `limit` request parameter, and the `offset` request parameter. For example if a query returns 175 rows and includes `limit` of 50 in the API request, the response will contain `rowCount` of 175 but only 50 rows.
	 */
	rowCount?: number;
	/**
	 * Metadata for the report.
	 */
	metadata?: {
		/**
		 * Describes the schema restrictions actively enforced in creating this report. To learn more, see [Access and data-restriction management](https://support.google.com/analytics/answer/10851388).
		 */
		schemaRestrictionResponse?: {
			/**
			 * All restrictions actively enforced in creating the report. For example, `purchaseRevenue` always has the restriction type `REVENUE_DATA`. However, this active response restriction is only populated if the user's custom role disallows access to `REVENUE_DATA`.
			 *
			 * Items: A metric actively restricted in creating the report.
			 */
			activeMetricRestrictions?: {
				/**
				 * The reason for this metric's restriction. Possible values: `COST_DATA`, `REVENUE_DATA`.
				 *
				 * Items: One entry of `restrictedMetricTypes`.
				 */
				restrictedMetricTypes?: string[];
				/**
				 * The name of the restricted metric.
				 */
				metricName?: string;
			}[];
		};
		/**
		 * If empty reason is specified, the report is empty for this reason.
		 */
		emptyReason?: string;
		/**
		 * The currency code used in this report. Intended to be used in formatting currency metrics like `purchaseRevenue` for visualization. If `currencyCode` was specified in the request, this response parameter will echo the request parameter; otherwise, this response parameter is the property's current `currencyCode`.
		 */
		currencyCode?: string;
		/**
		 * If this report results is [sampled](https://support.google.com/analytics/answer/13331292), this describes the percentage of events used in this report. One `samplingMetadatas` is populated for each date range. Each `samplingMetadatas` corresponds to a date range in order that date ranges were specified in the request. However if the results are not sampled, this field will not be defined.
		 *
		 * Items: If this report results is [sampled](https://support.google.com/analytics/answer/13331292), this describes the percentage of events used in this report.
		 */
		samplingMetadatas?: {
			/**
			 * The total number of events present in this property's data that could have been analyzed in this report for a date range. Sampling uncovers the meaningful information about the larger data set, and this is the size of the larger data set. To calculate the percentage of available data that was used in this report, compute `samplesReadCount/samplingSpaceSize`. Returned as a string.
			 */
			samplingSpaceSize?: string;
			/**
			 * The total number of events read in this sampled report for a date range. This is the size of the subset this property's data that was analyzed in this report. Returned as a string.
			 */
			samplesReadCount?: string;
		}[];
		/**
		 * If true, indicates some buckets of dimension combinations are rolled into "(other)" row. This can happen for high cardinality reports. The metadata parameter dataLossFromOtherRow is populated based on the aggregated data table used in the report. The parameter will be accurately populated regardless of the filters and limits in the report.
		 */
		dataLossFromOtherRow?: boolean;
		/**
		 * If `subjectToThresholding` is true, this report is subject to thresholding and only returns data that meets the minimum aggregation thresholds. It is possible for a request to be subject to thresholding thresholding and no data is absent from the report, and this happens when all data is above the thresholds. To learn more, see [Data thresholds](https://support.google.com/analytics/answer/9383630).
		 */
		subjectToThresholding?: boolean;
		/**
		 * If set, indicate there is data truncation in the report.
		 *
		 * Items: Describes a reason for data truncation in the report.
		 */
		dataTruncationReasons?: {
			/**
			 * The data truncation date in the format YYYY-MM-DD. Indicates data before this date is truncated.
			 */
			dataTruncationDate?: string;
			/**
			 * The type of data truncation. Possible values: `DATA_TRUNCATION_TYPE_RULES_BASED_MODELS`, `DATA_TRUNCATION_TYPE_DATA_DRIVEN_ATTRIBUTION`, `DATA_TRUNCATION_TYPE_DV360`, `DATA_TRUNCATION_TYPE_CM360`, `DATA_TRUNCATION_TYPE_ITEM_SCOPED_ECOMMERCE_METRICS`, `DATA_TRUNCATION_TYPE_EVENT_SCOPED_ECOMMERCE_METRICS`, `DATA_TRUNCATION_TYPE_DATE_RANGE`, `DATA_TRUNCATION_TYPE_PROPERTY`, `DATA_TRUNCATION_TYPE_CONVERSIONS`, `DATA_TRUNCATION_TYPE_GOOGLE_ADS`.
			 */
			dataTruncationType?: string;
			/**
			 * A descriptive message explaining the data truncation.
			 */
			dataTruncationMessage?: string;
			/**
			 * The truncated date ranges.
			 *
			 * Items: Define the truncated date range from `startDate` to `endDate`.
			 */
			dataTruncationDateRanges?: {
				/**
				 * The start date in the format YYYY-MM-DD (inclusive).
				 */
				startDate?: string;
				/**
				 * The end date in the format YYYY-MM-DD (inclusive).
				 */
				endDate?: string;
			}[];
		}[];
		/**
		 * The property's current timezone. Intended to be used to interpret time-based dimensions like `hour` and `minute`. Formatted as strings from the IANA Time Zone database (https://www.iana.org/time-zones); for example "America/New_York" or "Asia/Tokyo".
		 */
		timeZone?: string;
	};
	/**
	 * This Google Analytics property's quota state including this request.
	 */
	propertyQuota?: {
		/**
		 * Analytics Properties can use up to 35% of their tokens per project per hour. This amounts to standard Analytics Properties can use up to 14,000 tokens per project per hour, and Analytics 360 Properties can use 140,000 tokens per project per hour. An API request consumes a single number of tokens, and that number is deducted from all of the hourly, daily, and per project hourly quotas.
		 */
		tokensPerProjectPerHour?: {
			/**
			 * Quota remaining after this request.
			 */
			remaining?: number;
			/**
			 * Quota consumed by this request.
			 */
			consumed?: number;
		};
		/**
		 * Standard Analytics Properties can use up to 200,000 tokens per day; Analytics 360 Properties can use 2,000,000 tokens per day. Most requests consume fewer than 10 tokens.
		 */
		tokensPerDay?: {
			/**
			 * Quota remaining after this request.
			 */
			remaining?: number;
			/**
			 * Quota consumed by this request.
			 */
			consumed?: number;
		};
		/**
		 * Standard Analytics Properties can use up to 40,000 tokens per hour; Analytics 360 Properties can use 400,000 tokens per hour. An API request consumes a single number of tokens, and that number is deducted from all of the hourly, daily, and per project hourly quotas.
		 */
		tokensPerHour?: {
			/**
			 * Quota remaining after this request.
			 */
			remaining?: number;
			/**
			 * Quota consumed by this request.
			 */
			consumed?: number;
		};
		/**
		 * Standard Analytics Properties and cloud project pairs can have up to 10 server errors per hour; Analytics 360 Properties and cloud project pairs can have up to 50 server errors per hour.
		 */
		serverErrorsPerProjectPerHour?: {
			/**
			 * Quota remaining after this request.
			 */
			remaining?: number;
			/**
			 * Quota consumed by this request.
			 */
			consumed?: number;
		};
		/**
		 * Analytics Properties can send up to 120 requests with potentially thresholded dimensions per hour. In a batch request, each report request is individually counted for this quota if the request contains potentially thresholded dimensions.
		 */
		potentiallyThresholdedRequestsPerHour?: {
			/**
			 * Quota remaining after this request.
			 */
			remaining?: number;
			/**
			 * Quota consumed by this request.
			 */
			consumed?: number;
		};
		/**
		 * Standard Analytics Properties can send up to 10 concurrent requests; Analytics 360 Properties can use up to 50 concurrent requests.
		 */
		concurrentRequests?: {
			/**
			 * Quota remaining after this request.
			 */
			remaining?: number;
			/**
			 * Quota consumed by this request.
			 */
			consumed?: number;
		};
	};
	/**
	 * Identifies what kind of resource this message is. This `kind` is always the fixed string "analyticsData#runReport". Useful to distinguish between response types in JSON.
	 */
	kind?: string;
};

/**
 * Run a report
 * Returns a customized report of Google Analytics 4 event data.
 */
export async function runReport(
	this: EndpointFunctionThis,
	payload: {
		input: RunReportInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<RunReportOutput>> {
	const response = await this.endpointCaller<RunReportOutput>(
		{
			appName: 'google-analytics-4',
			appVersion: 1,
			endpointName: 'runReport',
		},
		payload,
	);
	return response;
}
