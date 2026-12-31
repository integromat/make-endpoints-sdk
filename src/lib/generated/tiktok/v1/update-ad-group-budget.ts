// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult, JSONValue } from '../../../shared.ts';

export type UpdateAdGroupBudgetInput = {
	/**
	 * Advertiser ID (ad account ID). Use the listAdvertisers endpoint to get the ad accounts that the connection is authorized to access.
	 */
	advertiser_id: string;
	/**
	 * New lifetime budgets for up to 20 ad groups. The change takes effect immediately. Set `budget`, `scheduled_budget`, or both.
	 *
	 * @maxItems 20
	 *
	 * Items: An ad group and its new lifetime budget.
	 */
	budget?:
		| []
		| [
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
		  ]
		| [
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
		  ]
		| [
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
		  ]
		| [
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
		  ]
		| [
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
		  ]
		| [
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
		  ]
		| [
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
		  ]
		| [
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
		  ]
		| [
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
		  ]
		| [
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
		  ]
		| [
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
		  ]
		| [
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
		  ]
		| [
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
		  ]
		| [
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
		  ]
		| [
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
		  ]
		| [
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
		  ]
		| [
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
		  ]
		| [
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
		  ]
		| [
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
		  ]
		| [
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new lifetime budget of the ad group.
					 */
					budget: number;
				},
		  ];
	/**
	 * New daily budgets or dynamic daily budgets for up to 20 ad groups. The change takes effect at 00:00 the next day in the ad account time zone. Set `budget`, `scheduled_budget`, or both.
	 *
	 * @maxItems 20
	 *
	 * Items: An ad group and its new daily budget.
	 */
	scheduled_budget?:
		| []
		| [
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
		  ]
		| [
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
		  ]
		| [
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
		  ]
		| [
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
		  ]
		| [
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
		  ]
		| [
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
		  ]
		| [
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
		  ]
		| [
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
		  ]
		| [
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
		  ]
		| [
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
		  ]
		| [
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
		  ]
		| [
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
		  ]
		| [
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
		  ]
		| [
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
		  ]
		| [
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
		  ]
		| [
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
		  ]
		| [
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
		  ]
		| [
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
		  ]
		| [
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
		  ]
		| [
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
				{
					/**
					 * Ad group ID.
					 */
					adgroup_id: string;
					/**
					 * The new daily budget or dynamic daily budget of the ad group.
					 */
					scheduled_budget: number;
				},
		  ];
};

export type UpdateAdGroupBudgetOutput = {
	/**
	 * Return code. `0` means success. See [Return codes](https://business-api.tiktok.com/portal/docs?id=1737172488964097).
	 */
	code?: number;
	/**
	 * Return message, `OK` on success.
	 */
	message?: string;
	/**
	 * Log ID of the request. Give it to TikTok support when troubleshooting.
	 */
	request_id?: string;
	/**
	 * Response data. TikTok returns an empty object on success.
	 */
	data?: Record<string, JSONValue>;
};

/**
 * Update ad group budget
 * Updates the lifetime, daily, or dynamic daily budgets of up to 20 TikTok ad groups.
 */
export async function updateAdGroupBudget(
	this: EndpointFunctionThis,
	payload: {
		input: UpdateAdGroupBudgetInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<UpdateAdGroupBudgetOutput>> {
	const response = await this.endpointCaller<UpdateAdGroupBudgetOutput>(
		{
			appName: 'tiktok',
			appVersion: 1,
			endpointName: 'updateAdGroupBudget',
		},
		payload,
	);
	return response;
}
