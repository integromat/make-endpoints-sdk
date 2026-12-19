// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type CreateSegmentInput = {
	/**
	 * The URN of the sponsored ad account that the DMP segment belongs to, for example `urn:li:sponsoredAccount:516848833`.
	 */
	account: string;
	/**
	 * The name of the DMP segment.
	 */
	name: string;
	/**
	 * The content type of the profiles imported into the DMP segment. Use `USER` or `COMPANY` for segments that receive users or companies through the API. Use `USER_LIST_UPLOAD` or `COMPANY_LIST_UPLOAD` together with the `LIST_UPLOAD` source platform for segments that receive a CSV list file.
	 */
	type: 'USER' | 'COMPANY' | 'USER_LIST_UPLOAD' | 'COMPANY_LIST_UPLOAD';
	/**
	 * The platform from which profiles are imported. `INTEGROMAT` is the source platform of segments created from Make. `LIST_UPLOAD` is required for the list upload types. `DIRECT_API` is for an advertiser managing its own ad accounts, `AGENCY_API` for an agency managing audiences of its clients, and `PARTNER_API` for a platform that syncs audiences for many advertisers.
	 */
	sourcePlatform: 'INTEGROMAT' | 'LIST_UPLOAD' | 'DIRECT_API' | 'AGENCY_API' | 'PARTNER_API';
	/**
	 * A description of the DMP segment.
	 */
	description?: string;
	/**
	 * The ID of the segment on the source platform. LinkedIn indexes it, so it can be used to find the segment with the listSegments endpoint.
	 */
	sourceSegmentId?: string;
};

export type CreateSegmentOutput = {
	/**
	 * The ID of the created DMP segment, for example `11204`. LinkedIn returns it in the `x-restli-id` response header.
	 */
	id?: string;
};

/**
 * Create a DMP segment
 * Creates an empty DMP segment (matched audience) in a LinkedIn ad account.
 */
export async function createSegment(
	this: EndpointFunctionThis,
	payload: {
		input: CreateSegmentInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<CreateSegmentOutput>> {
	const response = await this.endpointCaller<CreateSegmentOutput>(
		{
			appName: 'linkedin-matched-audiences',
			appVersion: 1,
			endpointName: 'createSegment',
		},
		payload,
	);
	return response;
}
