// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult, JSONValue } from '../../../shared.ts';

export type SearchAdTargetingEntitiesInput = {
	/**
	 * URN of the ad targeting facet to search in, for example `urn:li:adTargetingFacet:locations` or `urn:li:adTargetingFacet:skills`.
	 */
	facet: string;
	/**
	 * Partial text to match entity names against, for example `econ`.
	 */
	query: string;
	/**
	 * Restrict the results to entities of this type.
	 */
	entityType?:
		| ''
		| 'AGE'
		| 'COMPANY'
		| 'COMPANY_SIZE'
		| 'DEGREE'
		| 'FIELD_OF_STUDY'
		| 'FUNCTION'
		| 'GENDER'
		| 'GROUP'
		| 'INDUSTRY'
		| 'INTEREST'
		| 'LOCALE'
		| 'SCHOOL'
		| 'SENIORITY'
		| 'SKILL'
		| 'TITLE'
		| 'YEARS_OF_EXPERIENCE'
		| 'MEMBER_BEHAVIOR';
	/**
	 * Set to `QUERY_USES_URNS` to receive entity URNs in the `urn` field, as the current documentation recommends.
	 */
	queryVersion?: '' | 'QUERY_USES_URNS';
	/**
	 * Filter the entities for a specific use case. API version 202503 and later.
	 */
	useCase?: '' | 'CONNECTED_TELEVISION_ONLY_CAMPAIGN';
	/**
	 * Locale of the returned names. LinkedIn defaults to English (US).
	 */
	locale?: {
		/**
		 * Lowercase two-letter ISO 639 language code, for example `en`.
		 */
		language?: string;
		/**
		 * Uppercase two-letter ISO 3166 country code, for example `US`.
		 */
		country?: string;
	};
	/**
	 * Zero-based index of the first element to return. LinkedIn defaults to 0.
	 */
	start?: number;
	/**
	 * Number of elements to return. LinkedIn defaults to 10, maximum 1000.
	 */
	count?: number;
};

export type SearchAdTargetingEntitiesOutput = {
	/**
	 * Targeting entities matching the query.
	 *
	 * Items: A targeting entity.
	 */
	elements?: {
		/**
		 * URN of the entity, for example `urn:li:geo:103537801`. Use it in `targetingCriteria`.
		 */
		urn?: string;
		/**
		 * URN of the facet the entity belongs to.
		 */
		facetUrn?: string;
		/**
		 * Localized name of the entity.
		 */
		name?: string;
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
 * Search ad targeting entities
 * Finds targeting entities of a facet by a partial name (typeahead).
 */
export async function searchAdTargetingEntities(
	this: EndpointFunctionThis,
	payload: {
		input: SearchAdTargetingEntitiesInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<SearchAdTargetingEntitiesOutput>> {
	const response = await this.endpointCaller<SearchAdTargetingEntitiesOutput>(
		{
			appName: 'linkedin-ads-campaign-mgmt',
			appVersion: 1,
			endpointName: 'searchAdTargetingEntities',
		},
		payload,
	);
	return response;
}
