// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type GetMetadataInput = {
	/**
	 * The numeric ID of the Google Analytics 4 property, for example `123456789`, without the `properties/` prefix. Set it to `0` for the dimensions and metrics common to all properties; custom dimensions and metrics are then not returned. When empty, the Property ID from the connection is used.
	 */
	property?: string;
};

export type GetMetadataOutput = {
	/**
	 * Resource name of this metadata.
	 */
	name?: string;
	/**
	 * The dimension descriptions.
	 *
	 * Items: Explains a dimension.
	 */
	dimensions?: {
		/**
		 * The display name of the category that this dimension belongs to. Similar dimensions and metrics are categorized together.
		 */
		category?: string;
		/**
		 * Still usable but deprecated names for this dimension. If populated, this dimension is available by either `apiName` or one of `deprecatedApiNames` for a period of time. After the deprecation period, the dimension will be available only by `apiName`.
		 *
		 * Items: One entry of `deprecatedApiNames`.
		 */
		deprecatedApiNames?: string[];
		/**
		 * This dimension's name within the Google Analytics user interface. For example, `Event name`.
		 */
		uiName?: string;
		/**
		 * This dimension's name. Useable in Dimension's `name`. For example, `eventName`.
		 */
		apiName?: string;
		/**
		 * True if the dimension is custom to this property. This includes user, event, & item scoped custom dimensions; to learn more about custom dimensions, see https://support.google.com/analytics/answer/14240153. This also include custom channel groups; to learn more about custom channel groups, see https://support.google.com/analytics/answer/13051316.
		 */
		customDefinition?: boolean;
		/**
		 * Description of how this dimension is used and calculated.
		 */
		description?: string;
	}[];
	/**
	 * The metric descriptions.
	 *
	 * Items: Explains a metric.
	 */
	metrics?: {
		/**
		 * True if the metric is a custom metric for this property.
		 */
		customDefinition?: boolean;
		/**
		 * The type of this metric. Possible values: `TYPE_INTEGER`, `TYPE_FLOAT`, `TYPE_SECONDS`, `TYPE_MILLISECONDS`, `TYPE_MINUTES`, `TYPE_HOURS`, `TYPE_STANDARD`, `TYPE_CURRENCY`, `TYPE_FEET`, `TYPE_MILES`, `TYPE_METERS`, `TYPE_KILOMETERS`.
		 */
		type?: string;
		/**
		 * Description of how this metric is used and calculated.
		 */
		description?: string;
		/**
		 * If reasons are specified, your access is blocked to this metric for this property. API requests from you to this property for this metric will succeed; however, the report will contain only zeros for this metric. API requests with metric filters on blocked metrics will fail. If reasons are empty, you have access to this metric. Possible values: `NO_REVENUE_METRICS`, `NO_COST_METRICS`.
		 *
		 * Items: One entry of `blockedReasons`.
		 */
		blockedReasons?: string[];
		/**
		 * The display name of the category that this metrics belongs to. Similar dimensions and metrics are categorized together.
		 */
		category?: string;
		/**
		 * The mathematical expression for this derived metric. Can be used in Metric's `expression` field for equivalent reports. Most metrics are not expressions, and for non-expressions, this field is empty.
		 */
		expression?: string;
		/**
		 * This metric's name within the Google Analytics user interface. For example, `Event count`.
		 */
		uiName?: string;
		/**
		 * A metric name. Useable in Metric's `name`. For example, `eventCount`.
		 */
		apiName?: string;
		/**
		 * Still usable but deprecated names for this metric. If populated, this metric is available by either `apiName` or one of `deprecatedApiNames` for a period of time. After the deprecation period, the metric will be available only by `apiName`.
		 *
		 * Items: One entry of `deprecatedApiNames`.
		 */
		deprecatedApiNames?: string[];
	}[];
	/**
	 * The comparison descriptions.
	 *
	 * Items: The metadata for a single comparison.
	 */
	comparisons?: {
		/**
		 * This comparison's name within the Google Analytics user interface.
		 */
		uiName?: string;
		/**
		 * This comparison's resource name. Useable in Comparison's `comparison` field. For example, 'comparisons/1234'.
		 */
		apiName?: string;
		/**
		 * This comparison's description.
		 */
		description?: string;
	}[];
};

/**
 * Get metadata
 * Returns the dimensions, metrics, and comparisons available for reports on a property.
 */
export async function getMetadata(
	this: EndpointFunctionThis,
	payload: {
		input: GetMetadataInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<GetMetadataOutput>> {
	const response = await this.endpointCaller<GetMetadataOutput>(
		{
			appName: 'google-analytics-4',
			appVersion: 1,
			endpointName: 'getMetadata',
		},
		payload,
	);
	return response;
}
