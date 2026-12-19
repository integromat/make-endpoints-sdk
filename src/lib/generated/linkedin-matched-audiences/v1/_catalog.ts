// Generated file. Do not edit by hand.
import type { EndpointsSdkOptions } from '../../../base-endpoints-sdk.ts';
import { BaseEndpointsSdk } from '../../../base-endpoints-sdk.ts';
import type { EndpointCaller } from '../../../shared.ts';

import { arbitraryCall } from './arbitrary-call.ts';
import { createListUpload } from './create-list-upload.ts';
import { createSegment } from './create-segment.ts';
import { deleteSegment } from './delete-segment.ts';
import { getSegment } from './get-segment.ts';
import { listSegments } from './list-segments.ts';
import { updateSegmentCompanies } from './update-segment-companies.ts';
import { updateSegmentUsers } from './update-segment-users.ts';

export type { EndpointsSdkOptions } from '../../../base-endpoints-sdk.ts';
export type { ArbitraryCallInput, ArbitraryCallOutput } from './arbitrary-call.ts';
export type { CreateListUploadInput, CreateListUploadOutput } from './create-list-upload.ts';
export type { CreateSegmentInput, CreateSegmentOutput } from './create-segment.ts';
export type { DeleteSegmentInput, DeleteSegmentOutput } from './delete-segment.ts';
export type { GetSegmentInput, GetSegmentOutput } from './get-segment.ts';
export type { ListSegmentsInput, ListSegmentsOutput } from './list-segments.ts';
export type {
	UpdateSegmentCompaniesInput,
	UpdateSegmentCompaniesOutput,
} from './update-segment-companies.ts';
export type { UpdateSegmentUsersInput, UpdateSegmentUsersOutput } from './update-segment-users.ts';

export const endpoints = (endpointCaller: EndpointCaller) => {
	return {
		arbitraryCall: arbitraryCall.bind({ endpointCaller }),
		createListUpload: createListUpload.bind({ endpointCaller }),
		createSegment: createSegment.bind({ endpointCaller }),
		deleteSegment: deleteSegment.bind({ endpointCaller }),
		getSegment: getSegment.bind({ endpointCaller }),
		listSegments: listSegments.bind({ endpointCaller }),
		updateSegmentCompanies: updateSegmentCompanies.bind({ endpointCaller }),
		updateSegmentUsers: updateSegmentUsers.bind({ endpointCaller }),
	};
};

export class LinkedinMatchedAudiencesV1Sdk extends BaseEndpointsSdk<ReturnType<typeof endpoints>> {
	constructor(options: EndpointsSdkOptions) {
		super(options, endpoints);
	}
}
