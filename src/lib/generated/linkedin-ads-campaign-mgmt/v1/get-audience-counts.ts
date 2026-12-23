// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult, JSONValue } from '../../../shared.ts';

export type GetAudienceCountsInput = {
	/**
	 * Targeting criteria of the campaign in the vendor format: an object with `include` (an `and` array of `or` objects) and optionally `exclude` (an `or` object), where each `or` object maps an ad targeting facet URN (for example `urn:li:adTargetingFacet:locations`) to an array of entity URNs (for example `urn:li:geo:103644278`). Example: `{"include":{"and":[{"or":{"urn:li:adTargetingFacet:locations":["urn:li:geo:103644278"]}},{"or":{"urn:li:adTargetingFacet:interfaceLocales":["urn:li:locale:en_US"]}}]}}`. For a count any combination of facets is accepted (the LinkedIn sample uses `locations` and `skills`); `interfaceLocales` is required only when the same criteria are saved on a campaign.
	 */
	targetingCriteria: Record<string, JSONValue>;
};

export type GetAudienceCountsOutput = {
	/**
	 * Audience counts for the targeting criteria. One element.
	 *
	 * Items: Audience count result.
	 */
	elements?: {
		/**
		 * Active audience count: members more likely to visit LinkedIn.
		 */
		active?: number;
		/**
		 * Total audience count, a rounded approximation. `0` when the audience is smaller than 300 members.
		 */
		total?: number;
	}[];
	/**
	 * Index-based paging information of the response.
	 */
	paging?: {
		/**
		 * Number of elements requested for this page.
		 */
		count?: number;
		/**
		 * Zero-based index of the first element of this page.
		 */
		start?: number;
		/**
		 * Total number of matching elements, when LinkedIn returns it.
		 */
		total?: number;
		/**
		 * Paging links. Usually empty.
		 *
		 * Items: A paging link object.
		 */
		links?: Record<string, JSONValue>[];
	};
};

/**
 * Get audience counts
 * Returns the active and total audience size for targeting criteria.
 */
export async function getAudienceCounts(
	this: EndpointFunctionThis,
	payload: {
		input: GetAudienceCountsInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<GetAudienceCountsOutput>> {
	const response = await this.endpointCaller<GetAudienceCountsOutput>(
		{
			appName: 'linkedin-ads-campaign-mgmt',
			appVersion: 1,
			endpointName: 'getAudienceCounts',
		},
		payload,
	);
	return response;
}
