// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult, JSONValue } from '../../../shared.ts';

export type UploadCallConversionsInput = {
	/**
	 * Required. The ID of the Google Ads conversion customer performing the upload, 10 digits without hyphens (for example `1234567890`). It must be the account that manages conversion tracking for the call's Google Ads account, otherwise Google returns `INVALID_CUSTOMER_FOR_CALL`.
	 */
	customerId: string;
	/**
	 * Required. The call conversions that are being uploaded, up to 2,000 per request. Two entries for the same call in one request return `DUPLICATE_CALL_CONVERSION_IN_REQUEST`.
	 *
	 * @maxItems 2000
	 *
	 * Items: One call conversion to upload.
	 */
	conversions: {
		/**
		 * The caller ID from which this call was placed, in E.164 format with the leading `+` sign (for example `+16502531234`). Required by Google for every call conversion.
		 */
		callerId?: string;
		/**
		 * The date and time at which the call occurred. The time zone must be specified. Format `yyyy-mm-dd hh:mm:ss+|-hh:mm`, for example `2019-01-01 12:32:45-08:00`. Required by Google for every call conversion.
		 */
		callStartDateTime?: string;
		/**
		 * Resource name of the conversion action associated with this conversion, in the form `customers/{customerId}/conversionActions/{conversionActionId}`. The action must be `ENABLED` and of type `UPLOAD_CALLS`. Validation uses only the conversion action ID part. Required by Google for every call conversion.
		 */
		conversionAction?: string;
		/**
		 * The date and time at which the conversion occurred. Must be after the call time. The time zone must be specified. Format `yyyy-mm-dd hh:mm:ss+|-hh:mm`, for example `2019-01-01 12:32:45-08:00`. Required by Google for every call conversion.
		 */
		conversionDateTime?: string;
		/**
		 * The value of the conversion for the advertiser. Must be greater than or equal to zero.
		 */
		conversionValue?: number;
		/**
		 * Currency associated with the conversion value, as an ISO 4217 3-character currency code (for example `USD`, `EUR`).
		 */
		currencyCode?: string;
		/**
		 * The conversion custom variables associated with this conversion.
		 *
		 * Items: One conversion custom variable and its value.
		 */
		customVariables?: {
			/**
			 * Resource name of the custom variable associated with this conversion, in the form `customers/{customerId}/conversionCustomVariables/{conversionCustomVariableId}`. Validation uses only the conversion custom variable ID part.
			 */
			conversionCustomVariable?: string;
			/**
			 * The value string of this custom variable. It should not contain private customer data such as email addresses or phone numbers.
			 */
			value?: string;
		}[];
		/**
		 * The consent setting for the event. Google requires the consent field to be populated on every call conversion.
		 */
		consent?: {
			/**
			 * Consent for ad user data: `GRANTED` or `DENIED`. Ad personalization consent cannot be set through call conversion uploads.
			 */
			adUserData?: '' | 'GRANTED' | 'DENIED';
		};
	}[];
	/**
	 * If true, the request is validated but not executed. Only errors are returned, not results.
	 */
	validateOnly?: boolean;
};

export type UploadCallConversionsOutput = {
	/**
	 * Errors that pertain to conversion failures in the partial failure mode. Returned when all errors occur inside the conversions. If any errors occur outside the conversions (for example, auth errors), Google returns an RPC level error instead. Absent when every conversion was accepted.
	 */
	partialFailureError?: {
		/**
		 * The status code (google.rpc.Code).
		 */
		code?: number;
		/**
		 * A developer-facing error message in English.
		 */
		message?: string;
		/**
		 * A list of messages that carry the error details. For Google Ads, each item is a `GoogleAdsFailure` with `errors[]` (error code, message, trigger, location with the index of the failed conversion) and `requestId`.
		 *
		 * Items: One error detail message.
		 */
		details?: Record<string, JSONValue>[];
	};
	/**
	 * Returned for successfully processed conversions, one entry per uploaded conversion in request order. The entry is empty for rows that received an error. Results are not returned when validateOnly is true.
	 *
	 * Items: Identifying information for a successfully processed call conversion.
	 */
	results?: {
		/**
		 * The caller ID from which this call was placed, in E.164 format with the leading `+` sign.
		 */
		callerId?: string;
		/**
		 * The date and time at which the call occurred, in the format `yyyy-mm-dd hh:mm:ss+|-hh:mm`, for example `2019-01-01 12:32:45-08:00`.
		 */
		callStartDateTime?: string;
		/**
		 * Resource name of the conversion action associated with this conversion.
		 */
		conversionAction?: string;
		/**
		 * The date and time at which the conversion occurred, in the format `yyyy-mm-dd hh:mm:ss+|-hh:mm`, for example `2019-01-01 12:32:45-08:00`.
		 */
		conversionDateTime?: string;
	}[];
};

/**
 * Upload call conversions
 * Uploads offline call conversions to Google Ads.
 */
export async function uploadCallConversions(
	this: EndpointFunctionThis,
	payload: {
		input: UploadCallConversionsInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<UploadCallConversionsOutput>> {
	const response = await this.endpointCaller<UploadCallConversionsOutput>(
		{
			appName: 'google-ads-conversions',
			appVersion: 1,
			endpointName: 'uploadCallConversions',
		},
		payload,
	);
	return response;
}
