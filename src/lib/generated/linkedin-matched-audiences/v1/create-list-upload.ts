// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type CreateListUploadInput = {
	/**
	 * The ID of a DMP segment with the `LIST_UPLOAD` source platform (type `USER_LIST_UPLOAD` or `COMPANY_LIST_UPLOAD`), for example `22685`.
	 */
	dmpSegmentId: number;
	/**
	 * The media URN of the uploaded CSV list file, for example `urn:li:media:/AAYAAwEvAAQAAQAAAAAAAAv-R5Tyj8t6SZGT6Wjwlp-3Qg.csv`. It is the `location` header of the file upload response prefixed with `urn:li:media:`.
	 */
	inputFile: string;
};

export type CreateListUploadOutput = {
	/**
	 * The ID of the created list upload, for example `52105`. LinkedIn returns it in the `x-restli-id` response header.
	 */
	id?: string;
};

/**
 * Create a DMP segment list upload
 * Attaches an uploaded CSV list file to a list upload DMP segment.
 */
export async function createListUpload(
	this: EndpointFunctionThis,
	payload: {
		input: CreateListUploadInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<CreateListUploadOutput>> {
	const response = await this.endpointCaller<CreateListUploadOutput>(
		{
			appName: 'linkedin-matched-audiences',
			appVersion: 1,
			endpointName: 'createListUpload',
		},
		payload,
	);
	return response;
}
