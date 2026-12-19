// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type UpdateSegmentCompaniesInput = {
	/**
	 * The ID of a DMP segment of type `COMPANY`, for example `11204`. List upload segments do not accept companies.
	 */
	dmpSegmentId: number;
	/**
	 * The companies to add or remove, up to 5,000 per request. Each company needs at least one of **Company name**, **Organization URN**, **Company website domain** or **Company email domain**, or **Company page URL**. Send every available field to increase the match rate.
	 *
	 * @minItems 1
	 * @maxItems 5000
	 *
	 * Items: A company to add to or remove from the DMP segment.
	 */
	elements: [
		{
			/**
			 * Whether the company is added to or removed from the DMP segment.
			 */
			action: 'ADD' | 'REMOVE';
			/**
			 * The name of the company, for example `Microsoft`.
			 */
			companyName?: string;
			/**
			 * The URN of the LinkedIn company page, for example `urn:li:organization:1035`.
			 */
			organizationUrn?: string;
			/**
			 * The website domain of the company, for example `www.microsoft.com`.
			 */
			companyWebsiteDomain?: string;
			/**
			 * The email domain of the company, for example `linkedin.com`. It can differ from the website domain.
			 */
			companyEmailDomain?: string;
			/**
			 * The URL of the LinkedIn company page, for example `linkedin.com/company/microsoft`. Up to 100 characters.
			 */
			companyPageUrl?: string;
			/**
			 * The stock symbol of the company, for example `MSFT`. Up to 5 characters.
			 */
			stockSymbol?: string;
			/**
			 * Up to three industry names of the company, for example `technology` and `software`.
			 *
			 * @maxItems 3
			 *
			 * Items: An industry name of the company. Up to 50 characters.
			 */
			industries?: [] | [string] | [string, string] | [string, string, string];
			/**
			 * The city of the company, for example `San Francisco`. Up to 50 characters.
			 */
			city?: string;
			/**
			 * The state or province of the company, for example `California` or `CA`. Up to 50 characters.
			 */
			state?: string;
			/**
			 * The ISO two-letter country code of the company, for example `US`.
			 */
			country?: string;
			/**
			 * The postal code of the company, for example `94103`. Up to 20 characters.
			 */
			postalCode?: string;
		},
		...{
			/**
			 * Whether the company is added to or removed from the DMP segment.
			 */
			action: 'ADD' | 'REMOVE';
			/**
			 * The name of the company, for example `Microsoft`.
			 */
			companyName?: string;
			/**
			 * The URN of the LinkedIn company page, for example `urn:li:organization:1035`.
			 */
			organizationUrn?: string;
			/**
			 * The website domain of the company, for example `www.microsoft.com`.
			 */
			companyWebsiteDomain?: string;
			/**
			 * The email domain of the company, for example `linkedin.com`. It can differ from the website domain.
			 */
			companyEmailDomain?: string;
			/**
			 * The URL of the LinkedIn company page, for example `linkedin.com/company/microsoft`. Up to 100 characters.
			 */
			companyPageUrl?: string;
			/**
			 * The stock symbol of the company, for example `MSFT`. Up to 5 characters.
			 */
			stockSymbol?: string;
			/**
			 * Up to three industry names of the company, for example `technology` and `software`.
			 *
			 * @maxItems 3
			 *
			 * Items: An industry name of the company. Up to 50 characters.
			 */
			industries?: [] | [string] | [string, string] | [string, string, string];
			/**
			 * The city of the company, for example `San Francisco`. Up to 50 characters.
			 */
			city?: string;
			/**
			 * The state or province of the company, for example `California` or `CA`. Up to 50 characters.
			 */
			state?: string;
			/**
			 * The ISO two-letter country code of the company, for example `US`.
			 */
			country?: string;
			/**
			 * The postal code of the company, for example `94103`. Up to 20 characters.
			 */
			postalCode?: string;
		}[],
	];
};

export type UpdateSegmentCompaniesOutput = {
	/**
	 * The result of each company, in the order of the request elements.
	 *
	 * Items: The result of one company of the request.
	 */
	elements?: {
		/**
		 * The HTTP status of this company: `201` when it was accepted, `400` when it failed validation.
		 */
		status?: number;
		/**
		 * The error of this company. Returned only when the company failed.
		 */
		error?: {
			/**
			 * The validation error message. It references the failed element by `batchIndex`.
			 */
			message?: string;
			/**
			 * The HTTP status of the error.
			 */
			status?: number;
			/**
			 * The LinkedIn service error code of the error. LinkedIn returns it in the error of a failed element and does not describe it in the batch documentation.
			 */
			serviceErrorCode?: number;
		};
	}[];
};

/**
 * Update DMP segment companies
 * Adds companies to or removes companies from a DMP segment in one batch request.
 */
export async function updateSegmentCompanies(
	this: EndpointFunctionThis,
	payload: {
		input: UpdateSegmentCompaniesInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<UpdateSegmentCompaniesOutput>> {
	const response = await this.endpointCaller<UpdateSegmentCompaniesOutput>(
		{
			appName: 'linkedin-matched-audiences',
			appVersion: 1,
			endpointName: 'updateSegmentCompanies',
		},
		payload,
	);
	return response;
}
