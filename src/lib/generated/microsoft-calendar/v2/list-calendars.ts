// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type ListCalendarsInput = {
	/**
	 * The unique identifier of a calendar group to list calendars from. If left empty, all of the user's calendars are returned.
	 */
	calendarGroup?: string;
	/**
	 * The calendar properties to include in the response. If left empty, all properties are returned.
	 *
	 * Items: The name of a calendar property, for example `name` or `color`.
	 */
	select?: string[];
	/**
	 * An [OData `$filter` expression](https://learn.microsoft.com/en-us/graph/filter-query-parameter) to restrict the calendars returned, for example `isDefaultCalendar eq true`.
	 */
	filter?: string;
	/**
	 * An [OData `$orderby` expression](https://learn.microsoft.com/en-us/graph/query-parameters) used to sort the returned calendars, for example `name asc`.
	 */
	orderby?: string;
	/**
	 * The maximum number of calendars to return in this call (OData `$top`). If empty, Microsoft Graph applies its own page size. The call returns one page; if more calendars exist, the response contains `@odata.nextLink`.
	 */
	top?: number;
	/**
	 * The number of calendars to skip before returning results (OData `$skip`). To page this way, set `top` and increase `skip` by `top` on each call; otherwise follow `@odata.nextLink` with the arbitraryCall endpoint.
	 */
	skip?: number;
};

export type ListCalendarsOutput = {
	/**
	 * The OData metadata URL that describes the response.
	 */
	'@odata.context'?: string;
	/**
	 * The calendars on this page of results.
	 *
	 * Items: A calendar.
	 */
	value?: {
		/**
		 * The calendar's unique identifier. Read-only.
		 */
		id?: string;
		/**
		 * The calendar name.
		 */
		name?: string;
		/**
		 * Specifies the color theme used to distinguish the calendar from other calendars in a UI. Possible values: `auto`, `lightBlue`, `lightGreen`, `lightOrange`, `lightGray`, `lightYellow`, `lightTeal`, `lightPink`, `lightBrown`, `lightRed`, `maxColor`.
		 */
		color?: string;
		/**
		 * The calendar color expressed as a hex color code. Empty if the user has never explicitly set a color. Read-only.
		 */
		hexColor?: string;
		/**
		 * Identifies the version of the calendar object. Changes every time the calendar is changed. Read-only.
		 */
		changeKey?: string;
		/**
		 * True if this is the default calendar where new events are created by default, false otherwise.
		 */
		isDefaultCalendar?: boolean;
		/**
		 * Indicates whether this user calendar can be deleted from the user mailbox.
		 */
		isRemovable?: boolean;
		/**
		 * Indicates whether this user calendar supports tracking of meeting responses. Only meeting invites sent from a user's primary calendar support tracking.
		 */
		isTallyingResponses?: boolean;
		/**
		 * True if the user has permission to share the calendar, false otherwise. Only the creator of the calendar can share it.
		 */
		canShare?: boolean;
		/**
		 * True if the user can read calendar items marked private, false otherwise.
		 */
		canViewPrivateItems?: boolean;
		/**
		 * True if the user can write to the calendar, false otherwise.
		 */
		canEdit?: boolean;
		/**
		 * The online meeting service providers that can be used to create online meetings in this calendar. Possible values: `unknown`, `skypeForBusiness`, `skypeForConsumer`, `teamsForBusiness`.
		 *
		 * Items: An online meeting provider.
		 */
		allowedOnlineMeetingProviders?: string[];
		/**
		 * The default online meeting provider for meetings sent from this calendar. Possible values: `unknown`, `skypeForBusiness`, `skypeForConsumer`, `teamsForBusiness`.
		 */
		defaultOnlineMeetingProvider?: string;
		/**
		 * The user who created or added the calendar, or the person who shared the calendar with the current user.
		 */
		owner?: {
			/**
			 * The display name of the calendar owner.
			 */
			name?: string;
			/**
			 * The email address of the calendar owner.
			 */
			address?: string;
		};
	}[];
	/**
	 * The URL of the next page of results. Absent on the last page. To get the next page, pass everything after `https://graph.microsoft.com/` in this URL, unchanged, as `url` to the arbitraryCall endpoint with method `GET`; the link already carries the filter, ordering, selection and paging of this request.
	 */
	'@odata.nextLink'?: string;
};

/**
 * List calendars
 * Returns the signed-in user's calendars.
 */
export async function listCalendars(
	this: EndpointFunctionThis,
	payload: {
		input: ListCalendarsInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<ListCalendarsOutput>> {
	const response = await this.endpointCaller<ListCalendarsOutput>(
		{
			appName: 'microsoft-calendar',
			appVersion: 2,
			endpointName: 'listCalendars',
		},
		payload,
	);
	return response;
}
