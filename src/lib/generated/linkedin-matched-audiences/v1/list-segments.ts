// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type ListSegmentsInput = {
	/**
	 * The URN of the sponsored ad account whose DMP segments are listed, for example `urn:li:sponsoredAccount:516848833`.
	 */
	account: string;
	/**
	 * Returns only the DMP segments of this source platform. `INTEGROMAT` returns the segments created from Make.
	 */
	sourcePlatform?:
		| ''
		| 'INTEGROMAT'
		| 'LIST_UPLOAD'
		| 'DIRECT_API'
		| 'AGENCY_API'
		| 'PARTNER_API';
	/**
	 * Returns only the DMP segments with this ID on the source platform.
	 */
	sourceSegmentId?: string;
	/**
	 * The index of the first DMP segment of the page. The default is 0.
	 */
	start?: number;
	/**
	 * The number of DMP segments per page. The default is 10. LinkedIn does not document a maximum.
	 */
	count?: number;
};

export type ListSegmentsOutput = {
	/**
	 * The DMP segments of this page.
	 *
	 * Items: A DMP segment of the ad account.
	 */
	elements?: {
		/**
		 * The ID of the DMP segment.
		 */
		id?: number;
		/**
		 * The name of the DMP segment.
		 */
		name?: string;
		/**
		 * The description of the DMP segment.
		 */
		description?: string;
		/**
		 * The URN of the sponsored ad account that the DMP segment belongs to, for example `urn:li:sponsoredAccount:516848833`.
		 */
		account?: string;
		/**
		 * The content type of the profiles imported into the DMP segment: `USER`, `COMPANY`, `USER_LIST_UPLOAD` or `COMPANY_LIST_UPLOAD`.
		 */
		type?: string;
		/**
		 * The platform from which profiles are imported, for example `INTEGROMAT` (Make), `LIST_UPLOAD`, `DIRECT_API`, `AGENCY_API` or `PARTNER_API`.
		 */
		sourcePlatform?: string;
		/**
		 * The source type of the DMP segment, for example `CONVERSION` for offline conversion segments. LinkedIn returns it only for some segments and does not describe it in the DMP Segments documentation.
		 */
		sourceType?: string;
		/**
		 * The ID of the segment on the source platform.
		 */
		sourceSegmentId?: string;
		/**
		 * The number of input entities (users or companies) that the source platform has pushed to the DMP segment.
		 */
		inputCount?: number;
		/**
		 * The destinations the content of the DMP segment is onboarded to, with their status and metrics.
		 *
		 * Items: A destination of the DMP segment.
		 */
		destinations?: {
			/**
			 * The ad exchange or platform the segment is onboarded to. Currently always `LINKEDIN`.
			 */
			destination?: string;
			/**
			 * The URN of the ad segment created for this destination, for example `urn:li:adSegment:848336`. Use it in campaign targeting once the status is `READY`.
			 */
			destinationSegmentId?: string;
			/**
			 * The status of the destination segment: `BUILDING`, `UPDATING`, `READY`, `FAILED`, `ARCHIVED` or `EXPIRED`.
			 */
			status?: string;
			/**
			 * The approximate number of output entities sent to this destination. Returned when the status is `READY`.
			 */
			audienceSize?: number;
			/**
			 * The approximate number of input entities matched to this destination in the last seven days. Returned when the status is `READY`.
			 */
			matchedCount?: number;
			/**
			 * The creation time of the destination, in milliseconds since the Unix epoch.
			 */
			created?: number;
			/**
			 * The last update time of the destination, in milliseconds since the Unix epoch.
			 */
			lastModified?: number;
		}[];
	}[];
	/**
	 * Pagination information of the response.
	 */
	paging?: {
		/**
		 * The index of the first DMP segment of this page.
		 */
		start?: number;
		/**
		 * The number of DMP segments requested per page.
		 */
		count?: number;
		/**
		 * The total number of DMP segments that match the request, when LinkedIn returns it.
		 */
		total?: number;
		/**
		 * Links to adjacent pages, when LinkedIn returns them.
		 *
		 * Items: A link to an adjacent page.
		 */
		links?: {
			/**
			 * The media type of the linked resource.
			 */
			type?: string;
			/**
			 * The relation of the link to the current page, for example `next` or `prev`.
			 */
			rel?: string;
			/**
			 * The relative URL of the linked page.
			 */
			href?: string;
		}[];
	};
};

/**
 * List DMP segments
 * Returns one page of the DMP segments of a LinkedIn ad account.
 */
export async function listSegments(
	this: EndpointFunctionThis,
	payload: {
		input: ListSegmentsInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<ListSegmentsOutput>> {
	const response = await this.endpointCaller<ListSegmentsOutput>(
		{
			appName: 'linkedin-matched-audiences',
			appVersion: 1,
			endpointName: 'listSegments',
		},
		payload,
	);
	return response;
}
