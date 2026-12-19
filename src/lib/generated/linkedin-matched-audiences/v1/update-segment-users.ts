// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type UpdateSegmentUsersInput = {
	/**
	 * The ID of a DMP segment of type `USER`, for example `11204`. List upload segments do not accept users.
	 */
	dmpSegmentId: number;
	/**
	 * The users to add or remove, up to 5,000 per request. Each user needs at least one entry in **User IDs**, or both **First name** and **Last name**. Send every available field to increase the match rate.
	 *
	 * @minItems 1
	 * @maxItems 5000
	 *
	 * Items: A user to add to or remove from the DMP segment.
	 */
	elements: [
		{
			/**
			 * Whether the user is added to or removed from the DMP segment.
			 */
			action: 'ADD' | 'REMOVE';
			/**
			 * The IDs to match the user with.
			 *
			 * Items: An ID of the user and its type.
			 */
			userIds?: {
				/**
				 * The type of the ID. All IDs of a type must use the same format.
				 */
				idType: 'SHA256_EMAIL' | 'SHA512_EMAIL' | 'GOOGLE_AID';
				/**
				 * The ID. For the email types enter a plain email address, for example `user@example.com`, which is lowercased, trimmed and hashed before it is sent, or an already hashed hex string (64 characters for SHA256, 128 for SHA512), which is sent as is. A Google AID (Android advertising ID, up to 32 characters) is lowercased.
				 */
				idValue: string;
			}[];
			/**
			 * The first name of the user, for example `Mike`. Up to 35 characters.
			 */
			firstName?: string;
			/**
			 * The last name of the user, for example `Smith`. Up to 35 characters.
			 */
			lastName?: string;
			/**
			 * The company name of the user, for example `Microsoft Corporation`. Up to 50 characters.
			 */
			company?: string;
			/**
			 * The ISO two-letter country code of the user, for example `US`.
			 */
			country?: string;
		},
		...{
			/**
			 * Whether the user is added to or removed from the DMP segment.
			 */
			action: 'ADD' | 'REMOVE';
			/**
			 * The IDs to match the user with.
			 *
			 * Items: An ID of the user and its type.
			 */
			userIds?: {
				/**
				 * The type of the ID. All IDs of a type must use the same format.
				 */
				idType: 'SHA256_EMAIL' | 'SHA512_EMAIL' | 'GOOGLE_AID';
				/**
				 * The ID. For the email types enter a plain email address, for example `user@example.com`, which is lowercased, trimmed and hashed before it is sent, or an already hashed hex string (64 characters for SHA256, 128 for SHA512), which is sent as is. A Google AID (Android advertising ID, up to 32 characters) is lowercased.
				 */
				idValue: string;
			}[];
			/**
			 * The first name of the user, for example `Mike`. Up to 35 characters.
			 */
			firstName?: string;
			/**
			 * The last name of the user, for example `Smith`. Up to 35 characters.
			 */
			lastName?: string;
			/**
			 * The company name of the user, for example `Microsoft Corporation`. Up to 50 characters.
			 */
			company?: string;
			/**
			 * The ISO two-letter country code of the user, for example `US`.
			 */
			country?: string;
		}[],
	];
};

export type UpdateSegmentUsersOutput = {
	/**
	 * The result of each user, in the order of the request elements.
	 *
	 * Items: The result of one user of the request.
	 */
	elements?: {
		/**
		 * The HTTP status of this user: `201` when it was accepted, `400` when it failed validation.
		 */
		status?: number;
		/**
		 * The error of this user. Returned only when the user failed.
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
 * Update DMP segment users
 * Adds users to or removes users from a DMP segment in one batch request.
 */
export async function updateSegmentUsers(
	this: EndpointFunctionThis,
	payload: {
		input: UpdateSegmentUsersInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<UpdateSegmentUsersOutput>> {
	const response = await this.endpointCaller<UpdateSegmentUsersOutput>(
		{
			appName: 'linkedin-matched-audiences',
			appVersion: 1,
			endpointName: 'updateSegmentUsers',
		},
		payload,
	);
	return response;
}
