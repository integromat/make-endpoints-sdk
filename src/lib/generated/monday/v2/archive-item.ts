// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type ArchiveItemInput = {
	/**
	 * The unique identifier of the item or subitem to archive.
	 */
	item_id: string;
};

export type ArchiveItemOutput = {
	/**
	 * The archived item's unique identifier.
	 */
	id?: string;
	/**
	 * The archived item's name.
	 */
	name?: string;
	/**
	 * The item's state after the operation (`archived`).
	 */
	state?: string;
};

/**
 * Archive an item
 * Archives an item or subitem and its nested subitems.
 */
export async function archiveItem(
	this: EndpointFunctionThis,
	payload: {
		input: ArchiveItemInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<ArchiveItemOutput>> {
	const response = await this.endpointCaller<ArchiveItemOutput>(
		{
			appName: 'monday',
			appVersion: 2,
			endpointName: 'archiveItem',
		},
		payload,
	);
	return response;
}
