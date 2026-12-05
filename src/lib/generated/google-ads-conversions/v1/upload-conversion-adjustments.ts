// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult, JSONValue } from '../../../shared.ts';

export type UploadConversionAdjustmentsInput = {
	/**
	 * Required. The ID of the customer performing the upload, 10 digits without hyphens (for example `1234567890`). Only the account that manages the conversion actions can upload adjustments; another account gets `NO_CONVERSION_ACTION_FOUND`.
	 */
	customerId: string;
	/**
	 * Required. The conversion adjustments that are being uploaded, up to 2,000 per request.
	 *
	 * @maxItems 2000
	 *
	 * Items: One adjustment of a conversion that was already reported to Google Ads.
	 */
	conversionAdjustments: {
		/**
		 * The adjustment type. `RETRACTION` negates the conversion so that its value and count are both zero, `RESTATEMENT` changes its value (requires restatementValue), `ENHANCEMENT` supplements it with user identifiers and user agent (requires orderId and userIdentifiers). Required by Google.
		 */
		adjustmentType?: '' | 'RETRACTION' | 'RESTATEMENT' | 'ENHANCEMENT';
		/**
		 * Resource name of the conversion action associated with this adjustment, in the form `customers/{customerId}/conversionActions/{conversionActionId}`. Only `ENABLED` actions of type `SALESFORCE`, `UPLOAD_CLICKS` or `WEBPAGE` can be adjusted. Validation uses only the conversion action ID part. Required by Google.
		 */
		conversionAction?: string;
		/**
		 * The order ID (transaction ID) of the conversion to be adjusted. Required when the conversion action type is `WEBPAGE`, when the original conversion was reported with an order ID, and for every `ENHANCEMENT`. Otherwise identify the conversion with gclidDateTimePair.
		 */
		orderId?: string;
		/**
		 * Identifies a conversion that was reported without an order ID. For an `ENHANCEMENT` it is optional and may be set in addition to orderId. Adjustments do not work for conversions identified only by `wbraid`.
		 */
		gclidDateTimePair?: {
			/**
			 * Google click ID (gclid) associated with the original conversion for this adjustment.
			 */
			gclid?: string;
			/**
			 * The date and time at which the original conversion for this adjustment occurred. The time zone must be specified. Format `yyyy-mm-dd hh:mm:ss+|-hh:mm`, for example `2019-01-01 12:32:45-08:00`.
			 */
			conversionDateTime?: string;
		};
		/**
		 * The date and time at which the adjustment occurred. Must be after the conversion date time and not in the future. The time zone must be specified. Format `yyyy-mm-dd hh:mm:ss+|-hh:mm`, for example `2019-01-01 12:32:45-08:00`. Required by Google for retractions and restatements.
		 */
		adjustmentDateTime?: string;
		/**
		 * Information needed to restate the conversion's value. Required for `RESTATEMENT`; must not be supplied for `RETRACTION` (Google returns an error) and is ignored for `ENHANCEMENT`. A second restatement with a different value needs a newer adjustmentDateTime, otherwise it is treated as a duplicate and ignored.
		 */
		restatementValue?: {
			/**
			 * The restated conversion value, that is the value of the conversion after restatement. To change a conversion's value from 100 to 70, report 70.
			 */
			adjustedValue?: number;
			/**
			 * The currency of the restated value as an ISO 4217 3-character code (for example `USD`, `EUR`). If not provided, the conversion action's default currency is used, and if that is not set, the account currency.
			 */
			currencyCode?: string;
		};
		/**
		 * The user identifiers to enhance the original conversion. Accepted only for `ENHANCEMENT`, one to five per adjustment. Each entry sets exactly one of hashedEmail, hashedPhoneNumber or addressInfo; use several entries to pass several identifiers for the same user. Values must be normalized and SHA-256 hashed (lowercase hexadecimal) before the call.
		 *
		 * @maxItems 5
		 *
		 * Items: One hashed user identifier.
		 */
		userIdentifiers?:
			| []
			| [
					{
						/**
						 * Source of the user identifier.
						 */
						userIdentifierSource?: '' | 'FIRST_PARTY' | 'THIRD_PARTY';
						/**
						 * SHA-256 hash of the email address after normalization: trim whitespace and lowercase; for `gmail.com` and `googlemail.com` addresses also remove periods and any `+suffix` from the username before hashing.
						 */
						hashedEmail?: string;
						/**
						 * SHA-256 hash of the phone number after normalization to E.164 format (for example `+16502531234`) with whitespace removed.
						 */
						hashedPhoneNumber?: string;
						/**
						 * Address information of the user. Google requires hashedFirstName, hashedLastName, countryCode and postalCode together; omit the whole addressInfo when any of the four is unavailable.
						 */
						addressInfo?: {
							/**
							 * SHA-256 hash of the first name after normalization: lowercase, with leading, trailing and intermediate spaces removed.
							 */
							hashedFirstName?: string;
							/**
							 * SHA-256 hash of the last name after normalization: lowercase, no punctuation, with leading, trailing and intermediate spaces removed.
							 */
							hashedLastName?: string;
							/**
							 * SHA-256 hash of the street address after normalization to lowercase with trimmed whitespace.
							 */
							hashedStreetAddress?: string;
							/**
							 * City of the address, not hashed.
							 */
							city?: string;
							/**
							 * State code of the address, not hashed.
							 */
							state?: string;
							/**
							 * 2-letter country code of the address in ISO 3166-1 alpha-2 (for example `US`, `CZ`), not hashed.
							 */
							countryCode?: string;
							/**
							 * Postal code of the address, not hashed.
							 */
							postalCode?: string;
						};
					},
			  ]
			| [
					{
						/**
						 * Source of the user identifier.
						 */
						userIdentifierSource?: '' | 'FIRST_PARTY' | 'THIRD_PARTY';
						/**
						 * SHA-256 hash of the email address after normalization: trim whitespace and lowercase; for `gmail.com` and `googlemail.com` addresses also remove periods and any `+suffix` from the username before hashing.
						 */
						hashedEmail?: string;
						/**
						 * SHA-256 hash of the phone number after normalization to E.164 format (for example `+16502531234`) with whitespace removed.
						 */
						hashedPhoneNumber?: string;
						/**
						 * Address information of the user. Google requires hashedFirstName, hashedLastName, countryCode and postalCode together; omit the whole addressInfo when any of the four is unavailable.
						 */
						addressInfo?: {
							/**
							 * SHA-256 hash of the first name after normalization: lowercase, with leading, trailing and intermediate spaces removed.
							 */
							hashedFirstName?: string;
							/**
							 * SHA-256 hash of the last name after normalization: lowercase, no punctuation, with leading, trailing and intermediate spaces removed.
							 */
							hashedLastName?: string;
							/**
							 * SHA-256 hash of the street address after normalization to lowercase with trimmed whitespace.
							 */
							hashedStreetAddress?: string;
							/**
							 * City of the address, not hashed.
							 */
							city?: string;
							/**
							 * State code of the address, not hashed.
							 */
							state?: string;
							/**
							 * 2-letter country code of the address in ISO 3166-1 alpha-2 (for example `US`, `CZ`), not hashed.
							 */
							countryCode?: string;
							/**
							 * Postal code of the address, not hashed.
							 */
							postalCode?: string;
						};
					},
					{
						/**
						 * Source of the user identifier.
						 */
						userIdentifierSource?: '' | 'FIRST_PARTY' | 'THIRD_PARTY';
						/**
						 * SHA-256 hash of the email address after normalization: trim whitespace and lowercase; for `gmail.com` and `googlemail.com` addresses also remove periods and any `+suffix` from the username before hashing.
						 */
						hashedEmail?: string;
						/**
						 * SHA-256 hash of the phone number after normalization to E.164 format (for example `+16502531234`) with whitespace removed.
						 */
						hashedPhoneNumber?: string;
						/**
						 * Address information of the user. Google requires hashedFirstName, hashedLastName, countryCode and postalCode together; omit the whole addressInfo when any of the four is unavailable.
						 */
						addressInfo?: {
							/**
							 * SHA-256 hash of the first name after normalization: lowercase, with leading, trailing and intermediate spaces removed.
							 */
							hashedFirstName?: string;
							/**
							 * SHA-256 hash of the last name after normalization: lowercase, no punctuation, with leading, trailing and intermediate spaces removed.
							 */
							hashedLastName?: string;
							/**
							 * SHA-256 hash of the street address after normalization to lowercase with trimmed whitespace.
							 */
							hashedStreetAddress?: string;
							/**
							 * City of the address, not hashed.
							 */
							city?: string;
							/**
							 * State code of the address, not hashed.
							 */
							state?: string;
							/**
							 * 2-letter country code of the address in ISO 3166-1 alpha-2 (for example `US`, `CZ`), not hashed.
							 */
							countryCode?: string;
							/**
							 * Postal code of the address, not hashed.
							 */
							postalCode?: string;
						};
					},
			  ]
			| [
					{
						/**
						 * Source of the user identifier.
						 */
						userIdentifierSource?: '' | 'FIRST_PARTY' | 'THIRD_PARTY';
						/**
						 * SHA-256 hash of the email address after normalization: trim whitespace and lowercase; for `gmail.com` and `googlemail.com` addresses also remove periods and any `+suffix` from the username before hashing.
						 */
						hashedEmail?: string;
						/**
						 * SHA-256 hash of the phone number after normalization to E.164 format (for example `+16502531234`) with whitespace removed.
						 */
						hashedPhoneNumber?: string;
						/**
						 * Address information of the user. Google requires hashedFirstName, hashedLastName, countryCode and postalCode together; omit the whole addressInfo when any of the four is unavailable.
						 */
						addressInfo?: {
							/**
							 * SHA-256 hash of the first name after normalization: lowercase, with leading, trailing and intermediate spaces removed.
							 */
							hashedFirstName?: string;
							/**
							 * SHA-256 hash of the last name after normalization: lowercase, no punctuation, with leading, trailing and intermediate spaces removed.
							 */
							hashedLastName?: string;
							/**
							 * SHA-256 hash of the street address after normalization to lowercase with trimmed whitespace.
							 */
							hashedStreetAddress?: string;
							/**
							 * City of the address, not hashed.
							 */
							city?: string;
							/**
							 * State code of the address, not hashed.
							 */
							state?: string;
							/**
							 * 2-letter country code of the address in ISO 3166-1 alpha-2 (for example `US`, `CZ`), not hashed.
							 */
							countryCode?: string;
							/**
							 * Postal code of the address, not hashed.
							 */
							postalCode?: string;
						};
					},
					{
						/**
						 * Source of the user identifier.
						 */
						userIdentifierSource?: '' | 'FIRST_PARTY' | 'THIRD_PARTY';
						/**
						 * SHA-256 hash of the email address after normalization: trim whitespace and lowercase; for `gmail.com` and `googlemail.com` addresses also remove periods and any `+suffix` from the username before hashing.
						 */
						hashedEmail?: string;
						/**
						 * SHA-256 hash of the phone number after normalization to E.164 format (for example `+16502531234`) with whitespace removed.
						 */
						hashedPhoneNumber?: string;
						/**
						 * Address information of the user. Google requires hashedFirstName, hashedLastName, countryCode and postalCode together; omit the whole addressInfo when any of the four is unavailable.
						 */
						addressInfo?: {
							/**
							 * SHA-256 hash of the first name after normalization: lowercase, with leading, trailing and intermediate spaces removed.
							 */
							hashedFirstName?: string;
							/**
							 * SHA-256 hash of the last name after normalization: lowercase, no punctuation, with leading, trailing and intermediate spaces removed.
							 */
							hashedLastName?: string;
							/**
							 * SHA-256 hash of the street address after normalization to lowercase with trimmed whitespace.
							 */
							hashedStreetAddress?: string;
							/**
							 * City of the address, not hashed.
							 */
							city?: string;
							/**
							 * State code of the address, not hashed.
							 */
							state?: string;
							/**
							 * 2-letter country code of the address in ISO 3166-1 alpha-2 (for example `US`, `CZ`), not hashed.
							 */
							countryCode?: string;
							/**
							 * Postal code of the address, not hashed.
							 */
							postalCode?: string;
						};
					},
					{
						/**
						 * Source of the user identifier.
						 */
						userIdentifierSource?: '' | 'FIRST_PARTY' | 'THIRD_PARTY';
						/**
						 * SHA-256 hash of the email address after normalization: trim whitespace and lowercase; for `gmail.com` and `googlemail.com` addresses also remove periods and any `+suffix` from the username before hashing.
						 */
						hashedEmail?: string;
						/**
						 * SHA-256 hash of the phone number after normalization to E.164 format (for example `+16502531234`) with whitespace removed.
						 */
						hashedPhoneNumber?: string;
						/**
						 * Address information of the user. Google requires hashedFirstName, hashedLastName, countryCode and postalCode together; omit the whole addressInfo when any of the four is unavailable.
						 */
						addressInfo?: {
							/**
							 * SHA-256 hash of the first name after normalization: lowercase, with leading, trailing and intermediate spaces removed.
							 */
							hashedFirstName?: string;
							/**
							 * SHA-256 hash of the last name after normalization: lowercase, no punctuation, with leading, trailing and intermediate spaces removed.
							 */
							hashedLastName?: string;
							/**
							 * SHA-256 hash of the street address after normalization to lowercase with trimmed whitespace.
							 */
							hashedStreetAddress?: string;
							/**
							 * City of the address, not hashed.
							 */
							city?: string;
							/**
							 * State code of the address, not hashed.
							 */
							state?: string;
							/**
							 * 2-letter country code of the address in ISO 3166-1 alpha-2 (for example `US`, `CZ`), not hashed.
							 */
							countryCode?: string;
							/**
							 * Postal code of the address, not hashed.
							 */
							postalCode?: string;
						};
					},
			  ]
			| [
					{
						/**
						 * Source of the user identifier.
						 */
						userIdentifierSource?: '' | 'FIRST_PARTY' | 'THIRD_PARTY';
						/**
						 * SHA-256 hash of the email address after normalization: trim whitespace and lowercase; for `gmail.com` and `googlemail.com` addresses also remove periods and any `+suffix` from the username before hashing.
						 */
						hashedEmail?: string;
						/**
						 * SHA-256 hash of the phone number after normalization to E.164 format (for example `+16502531234`) with whitespace removed.
						 */
						hashedPhoneNumber?: string;
						/**
						 * Address information of the user. Google requires hashedFirstName, hashedLastName, countryCode and postalCode together; omit the whole addressInfo when any of the four is unavailable.
						 */
						addressInfo?: {
							/**
							 * SHA-256 hash of the first name after normalization: lowercase, with leading, trailing and intermediate spaces removed.
							 */
							hashedFirstName?: string;
							/**
							 * SHA-256 hash of the last name after normalization: lowercase, no punctuation, with leading, trailing and intermediate spaces removed.
							 */
							hashedLastName?: string;
							/**
							 * SHA-256 hash of the street address after normalization to lowercase with trimmed whitespace.
							 */
							hashedStreetAddress?: string;
							/**
							 * City of the address, not hashed.
							 */
							city?: string;
							/**
							 * State code of the address, not hashed.
							 */
							state?: string;
							/**
							 * 2-letter country code of the address in ISO 3166-1 alpha-2 (for example `US`, `CZ`), not hashed.
							 */
							countryCode?: string;
							/**
							 * Postal code of the address, not hashed.
							 */
							postalCode?: string;
						};
					},
					{
						/**
						 * Source of the user identifier.
						 */
						userIdentifierSource?: '' | 'FIRST_PARTY' | 'THIRD_PARTY';
						/**
						 * SHA-256 hash of the email address after normalization: trim whitespace and lowercase; for `gmail.com` and `googlemail.com` addresses also remove periods and any `+suffix` from the username before hashing.
						 */
						hashedEmail?: string;
						/**
						 * SHA-256 hash of the phone number after normalization to E.164 format (for example `+16502531234`) with whitespace removed.
						 */
						hashedPhoneNumber?: string;
						/**
						 * Address information of the user. Google requires hashedFirstName, hashedLastName, countryCode and postalCode together; omit the whole addressInfo when any of the four is unavailable.
						 */
						addressInfo?: {
							/**
							 * SHA-256 hash of the first name after normalization: lowercase, with leading, trailing and intermediate spaces removed.
							 */
							hashedFirstName?: string;
							/**
							 * SHA-256 hash of the last name after normalization: lowercase, no punctuation, with leading, trailing and intermediate spaces removed.
							 */
							hashedLastName?: string;
							/**
							 * SHA-256 hash of the street address after normalization to lowercase with trimmed whitespace.
							 */
							hashedStreetAddress?: string;
							/**
							 * City of the address, not hashed.
							 */
							city?: string;
							/**
							 * State code of the address, not hashed.
							 */
							state?: string;
							/**
							 * 2-letter country code of the address in ISO 3166-1 alpha-2 (for example `US`, `CZ`), not hashed.
							 */
							countryCode?: string;
							/**
							 * Postal code of the address, not hashed.
							 */
							postalCode?: string;
						};
					},
					{
						/**
						 * Source of the user identifier.
						 */
						userIdentifierSource?: '' | 'FIRST_PARTY' | 'THIRD_PARTY';
						/**
						 * SHA-256 hash of the email address after normalization: trim whitespace and lowercase; for `gmail.com` and `googlemail.com` addresses also remove periods and any `+suffix` from the username before hashing.
						 */
						hashedEmail?: string;
						/**
						 * SHA-256 hash of the phone number after normalization to E.164 format (for example `+16502531234`) with whitespace removed.
						 */
						hashedPhoneNumber?: string;
						/**
						 * Address information of the user. Google requires hashedFirstName, hashedLastName, countryCode and postalCode together; omit the whole addressInfo when any of the four is unavailable.
						 */
						addressInfo?: {
							/**
							 * SHA-256 hash of the first name after normalization: lowercase, with leading, trailing and intermediate spaces removed.
							 */
							hashedFirstName?: string;
							/**
							 * SHA-256 hash of the last name after normalization: lowercase, no punctuation, with leading, trailing and intermediate spaces removed.
							 */
							hashedLastName?: string;
							/**
							 * SHA-256 hash of the street address after normalization to lowercase with trimmed whitespace.
							 */
							hashedStreetAddress?: string;
							/**
							 * City of the address, not hashed.
							 */
							city?: string;
							/**
							 * State code of the address, not hashed.
							 */
							state?: string;
							/**
							 * 2-letter country code of the address in ISO 3166-1 alpha-2 (for example `US`, `CZ`), not hashed.
							 */
							countryCode?: string;
							/**
							 * Postal code of the address, not hashed.
							 */
							postalCode?: string;
						};
					},
					{
						/**
						 * Source of the user identifier.
						 */
						userIdentifierSource?: '' | 'FIRST_PARTY' | 'THIRD_PARTY';
						/**
						 * SHA-256 hash of the email address after normalization: trim whitespace and lowercase; for `gmail.com` and `googlemail.com` addresses also remove periods and any `+suffix` from the username before hashing.
						 */
						hashedEmail?: string;
						/**
						 * SHA-256 hash of the phone number after normalization to E.164 format (for example `+16502531234`) with whitespace removed.
						 */
						hashedPhoneNumber?: string;
						/**
						 * Address information of the user. Google requires hashedFirstName, hashedLastName, countryCode and postalCode together; omit the whole addressInfo when any of the four is unavailable.
						 */
						addressInfo?: {
							/**
							 * SHA-256 hash of the first name after normalization: lowercase, with leading, trailing and intermediate spaces removed.
							 */
							hashedFirstName?: string;
							/**
							 * SHA-256 hash of the last name after normalization: lowercase, no punctuation, with leading, trailing and intermediate spaces removed.
							 */
							hashedLastName?: string;
							/**
							 * SHA-256 hash of the street address after normalization to lowercase with trimmed whitespace.
							 */
							hashedStreetAddress?: string;
							/**
							 * City of the address, not hashed.
							 */
							city?: string;
							/**
							 * State code of the address, not hashed.
							 */
							state?: string;
							/**
							 * 2-letter country code of the address in ISO 3166-1 alpha-2 (for example `US`, `CZ`), not hashed.
							 */
							countryCode?: string;
							/**
							 * Postal code of the address, not hashed.
							 */
							postalCode?: string;
						};
					},
			  ]
			| [
					{
						/**
						 * Source of the user identifier.
						 */
						userIdentifierSource?: '' | 'FIRST_PARTY' | 'THIRD_PARTY';
						/**
						 * SHA-256 hash of the email address after normalization: trim whitespace and lowercase; for `gmail.com` and `googlemail.com` addresses also remove periods and any `+suffix` from the username before hashing.
						 */
						hashedEmail?: string;
						/**
						 * SHA-256 hash of the phone number after normalization to E.164 format (for example `+16502531234`) with whitespace removed.
						 */
						hashedPhoneNumber?: string;
						/**
						 * Address information of the user. Google requires hashedFirstName, hashedLastName, countryCode and postalCode together; omit the whole addressInfo when any of the four is unavailable.
						 */
						addressInfo?: {
							/**
							 * SHA-256 hash of the first name after normalization: lowercase, with leading, trailing and intermediate spaces removed.
							 */
							hashedFirstName?: string;
							/**
							 * SHA-256 hash of the last name after normalization: lowercase, no punctuation, with leading, trailing and intermediate spaces removed.
							 */
							hashedLastName?: string;
							/**
							 * SHA-256 hash of the street address after normalization to lowercase with trimmed whitespace.
							 */
							hashedStreetAddress?: string;
							/**
							 * City of the address, not hashed.
							 */
							city?: string;
							/**
							 * State code of the address, not hashed.
							 */
							state?: string;
							/**
							 * 2-letter country code of the address in ISO 3166-1 alpha-2 (for example `US`, `CZ`), not hashed.
							 */
							countryCode?: string;
							/**
							 * Postal code of the address, not hashed.
							 */
							postalCode?: string;
						};
					},
					{
						/**
						 * Source of the user identifier.
						 */
						userIdentifierSource?: '' | 'FIRST_PARTY' | 'THIRD_PARTY';
						/**
						 * SHA-256 hash of the email address after normalization: trim whitespace and lowercase; for `gmail.com` and `googlemail.com` addresses also remove periods and any `+suffix` from the username before hashing.
						 */
						hashedEmail?: string;
						/**
						 * SHA-256 hash of the phone number after normalization to E.164 format (for example `+16502531234`) with whitespace removed.
						 */
						hashedPhoneNumber?: string;
						/**
						 * Address information of the user. Google requires hashedFirstName, hashedLastName, countryCode and postalCode together; omit the whole addressInfo when any of the four is unavailable.
						 */
						addressInfo?: {
							/**
							 * SHA-256 hash of the first name after normalization: lowercase, with leading, trailing and intermediate spaces removed.
							 */
							hashedFirstName?: string;
							/**
							 * SHA-256 hash of the last name after normalization: lowercase, no punctuation, with leading, trailing and intermediate spaces removed.
							 */
							hashedLastName?: string;
							/**
							 * SHA-256 hash of the street address after normalization to lowercase with trimmed whitespace.
							 */
							hashedStreetAddress?: string;
							/**
							 * City of the address, not hashed.
							 */
							city?: string;
							/**
							 * State code of the address, not hashed.
							 */
							state?: string;
							/**
							 * 2-letter country code of the address in ISO 3166-1 alpha-2 (for example `US`, `CZ`), not hashed.
							 */
							countryCode?: string;
							/**
							 * Postal code of the address, not hashed.
							 */
							postalCode?: string;
						};
					},
					{
						/**
						 * Source of the user identifier.
						 */
						userIdentifierSource?: '' | 'FIRST_PARTY' | 'THIRD_PARTY';
						/**
						 * SHA-256 hash of the email address after normalization: trim whitespace and lowercase; for `gmail.com` and `googlemail.com` addresses also remove periods and any `+suffix` from the username before hashing.
						 */
						hashedEmail?: string;
						/**
						 * SHA-256 hash of the phone number after normalization to E.164 format (for example `+16502531234`) with whitespace removed.
						 */
						hashedPhoneNumber?: string;
						/**
						 * Address information of the user. Google requires hashedFirstName, hashedLastName, countryCode and postalCode together; omit the whole addressInfo when any of the four is unavailable.
						 */
						addressInfo?: {
							/**
							 * SHA-256 hash of the first name after normalization: lowercase, with leading, trailing and intermediate spaces removed.
							 */
							hashedFirstName?: string;
							/**
							 * SHA-256 hash of the last name after normalization: lowercase, no punctuation, with leading, trailing and intermediate spaces removed.
							 */
							hashedLastName?: string;
							/**
							 * SHA-256 hash of the street address after normalization to lowercase with trimmed whitespace.
							 */
							hashedStreetAddress?: string;
							/**
							 * City of the address, not hashed.
							 */
							city?: string;
							/**
							 * State code of the address, not hashed.
							 */
							state?: string;
							/**
							 * 2-letter country code of the address in ISO 3166-1 alpha-2 (for example `US`, `CZ`), not hashed.
							 */
							countryCode?: string;
							/**
							 * Postal code of the address, not hashed.
							 */
							postalCode?: string;
						};
					},
					{
						/**
						 * Source of the user identifier.
						 */
						userIdentifierSource?: '' | 'FIRST_PARTY' | 'THIRD_PARTY';
						/**
						 * SHA-256 hash of the email address after normalization: trim whitespace and lowercase; for `gmail.com` and `googlemail.com` addresses also remove periods and any `+suffix` from the username before hashing.
						 */
						hashedEmail?: string;
						/**
						 * SHA-256 hash of the phone number after normalization to E.164 format (for example `+16502531234`) with whitespace removed.
						 */
						hashedPhoneNumber?: string;
						/**
						 * Address information of the user. Google requires hashedFirstName, hashedLastName, countryCode and postalCode together; omit the whole addressInfo when any of the four is unavailable.
						 */
						addressInfo?: {
							/**
							 * SHA-256 hash of the first name after normalization: lowercase, with leading, trailing and intermediate spaces removed.
							 */
							hashedFirstName?: string;
							/**
							 * SHA-256 hash of the last name after normalization: lowercase, no punctuation, with leading, trailing and intermediate spaces removed.
							 */
							hashedLastName?: string;
							/**
							 * SHA-256 hash of the street address after normalization to lowercase with trimmed whitespace.
							 */
							hashedStreetAddress?: string;
							/**
							 * City of the address, not hashed.
							 */
							city?: string;
							/**
							 * State code of the address, not hashed.
							 */
							state?: string;
							/**
							 * 2-letter country code of the address in ISO 3166-1 alpha-2 (for example `US`, `CZ`), not hashed.
							 */
							countryCode?: string;
							/**
							 * Postal code of the address, not hashed.
							 */
							postalCode?: string;
						};
					},
					{
						/**
						 * Source of the user identifier.
						 */
						userIdentifierSource?: '' | 'FIRST_PARTY' | 'THIRD_PARTY';
						/**
						 * SHA-256 hash of the email address after normalization: trim whitespace and lowercase; for `gmail.com` and `googlemail.com` addresses also remove periods and any `+suffix` from the username before hashing.
						 */
						hashedEmail?: string;
						/**
						 * SHA-256 hash of the phone number after normalization to E.164 format (for example `+16502531234`) with whitespace removed.
						 */
						hashedPhoneNumber?: string;
						/**
						 * Address information of the user. Google requires hashedFirstName, hashedLastName, countryCode and postalCode together; omit the whole addressInfo when any of the four is unavailable.
						 */
						addressInfo?: {
							/**
							 * SHA-256 hash of the first name after normalization: lowercase, with leading, trailing and intermediate spaces removed.
							 */
							hashedFirstName?: string;
							/**
							 * SHA-256 hash of the last name after normalization: lowercase, no punctuation, with leading, trailing and intermediate spaces removed.
							 */
							hashedLastName?: string;
							/**
							 * SHA-256 hash of the street address after normalization to lowercase with trimmed whitespace.
							 */
							hashedStreetAddress?: string;
							/**
							 * City of the address, not hashed.
							 */
							city?: string;
							/**
							 * State code of the address, not hashed.
							 */
							state?: string;
							/**
							 * 2-letter country code of the address in ISO 3166-1 alpha-2 (for example `US`, `CZ`), not hashed.
							 */
							countryCode?: string;
							/**
							 * Postal code of the address, not hashed.
							 */
							postalCode?: string;
						};
					},
			  ];
		/**
		 * The user agent to enhance the original conversion, as found in the user's HTTP request header when they converted (for example `Mozilla/5.0 (iPhone; CPU iPhone OS 12_2 like Mac OS X)`). Accepted only for `ENHANCEMENT` together with userIdentifiers. It should match the user agent of the original conversion so both are attributed as same-device or both as cross-device.
		 */
		userAgent?: string;
	}[];
	/**
	 * If true, the request is validated but not executed. Only errors are returned, not results.
	 */
	validateOnly?: boolean;
	/**
	 * Optional job ID to group several requests under one logical job, a whole number from 1 to 2147483647 (`0` returns `INVALID_JOB_ID`). If omitted, Google generates a job ID in the range 2^31 to 2^63-1 and returns it in the response.
	 */
	jobId?: number;
};

export type UploadConversionAdjustmentsOutput = {
	/**
	 * Errors that pertain to conversion adjustment failures in the partial failure mode. Returned when all errors occur inside the adjustments. If any errors occur outside the adjustments (for example, auth errors), Google returns an RPC level error instead. Absent when every adjustment was accepted.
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
		 * A list of messages that carry the error details. For Google Ads, each item is a `GoogleAdsFailure` with `errors[]` (error code, message, trigger, location with the index of the failed adjustment) and `requestId`.
		 *
		 * Items: One error detail message.
		 */
		details?: Record<string, JSONValue>[];
	};
	/**
	 * Returned for successfully processed conversion adjustments, one entry per adjustment in request order. The entry is empty for rows that received an error. Results are not returned when validateOnly is true.
	 *
	 * Items: Information identifying a successfully processed conversion adjustment.
	 */
	results?: {
		/**
		 * The gclid and conversion date time of the adjusted conversion.
		 */
		gclidDateTimePair?: {
			/**
			 * Google click ID (gclid) associated with the original conversion.
			 */
			gclid?: string;
			/**
			 * The date and time at which the original conversion occurred, in the format `yyyy-mm-dd hh:mm:ss+|-hh:mm`.
			 */
			conversionDateTime?: string;
		};
		/**
		 * The order ID of the adjusted conversion.
		 */
		orderId?: string;
		/**
		 * Resource name of the conversion action associated with this conversion adjustment.
		 */
		conversionAction?: string;
		/**
		 * The date and time at which the adjustment occurred, in the format `yyyy-mm-dd hh:mm:ss+|-hh:mm`, for example `2019-01-01 12:32:45-08:00`.
		 */
		adjustmentDateTime?: string;
		/**
		 * The adjustment type. One of `RETRACTION`, `RESTATEMENT`, `ENHANCEMENT`, or `UNKNOWN` for a value not defined in this API version.
		 */
		adjustmentType?: string;
	}[];
	/**
	 * Job ID for the upload batch, as a 64-bit integer encoded as a string. Equal to the jobId input when one was provided, otherwise generated by Google.
	 */
	jobId?: string;
};

/**
 * Upload conversion adjustments
 * Retracts, restates or enhances conversions already reported to Google Ads.
 */
export async function uploadConversionAdjustments(
	this: EndpointFunctionThis,
	payload: {
		input: UploadConversionAdjustmentsInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<UploadConversionAdjustmentsOutput>> {
	const response = await this.endpointCaller<UploadConversionAdjustmentsOutput>(
		{
			appName: 'google-ads-conversions',
			appVersion: 1,
			endpointName: 'uploadConversionAdjustments',
		},
		payload,
	);
	return response;
}
