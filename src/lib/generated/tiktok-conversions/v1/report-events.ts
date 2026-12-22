// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult, JSONValue } from '../../../shared.ts';

export type ReportEventsInput = {
	/**
	 * The type of the events in `data`. `web`: events on your website, measured by a pixel. `app`: events in your app, measured by a TikTok App ID (an allowlist-only feature). `offline`: conversions in a physical store, measured by an offline event set. `crm`: lead events in a CRM system, measured by a CRM event set.
	 */
	event_source: 'web' | 'app' | 'offline' | 'crm';
	/**
	 * The ID that measures the events: the pixel code (`pixel_code` from the listPixels endpoint) for `web`, the TikTok App ID (`tiktok_app_id` from the listApps endpoint) for `app`, the offline event set ID (from the listOfflineEventSets endpoint) for `offline`, or the CRM event set ID (from the listCrmEventSets endpoint) for `crm`.
	 */
	event_source_id: string;
	/**
	 * For web and offline events only. The test code from the **Test Events** tab of the pixel or offline event set in Events Manager. Events sent with it appear there so you can check the setup. Leave it out in production. See [Verify Events API setup](https://business-api.tiktok.com/portal/docs?id=1771100984456193) for web events and [Verify Offline Events API setup](https://business-api.tiktok.com/portal/docs?id=1771101049613313) for offline events.
	 */
	test_event_code?: string;
	/**
	 * The events to report, 1 to 1,000 per request; TikTok rejects the whole request with more than 1,000 events. TikTok recommends sending each event in real time as soon as it happens, without batching.
	 *
	 * @minItems 1
	 * @maxItems 1000
	 *
	 * Items: An event to report.
	 */
	data: [
		{
			/**
			 * The event name, case-sensitive. Standard events for `web`, `offline`, and `crm`: `AddPaymentInfo`, `AddToCart`, `AddToWishlist`, `ApplicationApproval`, `CompleteRegistration`, `Contact`, `CustomizeProduct`, `Download`, `FindLocation`, `InitiateCheckout`, `Lead`, `Purchase`, `Schedule`, `Search`, `StartTrial`, `SubmitApplication`, `Subscribe`, `ViewContent`. Standard events for `app`: `AchieveLevel`, `AddPaymentInfo`, `AddToCart`, `AddToWishlist`, `Checkout`, `CompleteTutorial`, `CreateGroup`, `CreateRole`, `GenerateLead`, `InAppADClick`, `InAppADImpr`, `InstallApp`, `JoinGroup`, `LaunchAPP`, `LoanApplication`, `LoanApproval`, `LoanDisbursal`, `Login`, `Purchase`, `Rate`, `Registration`, `Search`, `SpendCredits`, `StartTrial`, `Subscribe`, `UnlockAchievement`, `ViewContent`. Web, app, and CRM events also accept a custom event name; offline events accept only standard events. Do not use sensitive words in custom event names. See [Supported events](https://business-api.tiktok.com/portal/docs?id=1771101186666498).
			 */
			event: string;
			/**
			 * The time when the event happened, as a Unix timestamp in seconds (UTC), such as `1687758765`.
			 */
			event_time: number;
			/**
			 * For web, offline, and CRM events. The ID of a unique event, hashed or unhashed. TikTok deduplicates events by `event_source_id`, `event_id`, and `event`. Required when you send web events from both the TikTok pixel and the Events API, or CRM events from both the Events API and CSV uploads in Events Manager. See [Event Deduplication](https://business-api.tiktok.com/portal/docs?id=1771100965992450).
			 */
			event_id?: string;
			/**
			 * For web, app, offline, and CRM events. Information about the customer. TikTok uses it to match the event with TikTok users; sending several kinds of matching data improves the match.
			 */
			user?: {
				/**
				 * For web events only. The TikTok Click ID (`ttclid`) that TikTok appends to the landing page URL when a user clicks a TikTok ad. It is valid for the CTA window set in Attribution Manager. See [Send TikTok Click ID](https://business-api.tiktok.com/portal/docs?id=1771100879787009).
				 */
				ttclid?: string;
				/**
				 * For web, app, offline, and CRM events. Email addresses of the customer, as plain text. The endpoint trims, lowercases, and SHA-256 hashes each value, as TikTok requires, so do not send hashed values.
				 *
				 * Items: An email address of the customer, as plain text.
				 */
				email?: string[];
				/**
				 * For web, app, offline, and CRM events. Phone numbers of the customer in E.164 format, such as `+12133734253`: the country code with `+`, and no spaces, letters, or other symbols. The endpoint trims and SHA-256 hashes each value, as TikTok requires, so do not send hashed values.
				 *
				 * Items: A phone number of the customer in E.164 format, as plain text.
				 */
				phone?: string[];
				/**
				 * For web and CRM events only. Unique identifiers of the customer on your side, such as loyalty membership IDs, user IDs, or external cookie IDs. The endpoint trims and SHA-256 hashes each value, as TikTok requires, so do not send hashed values. IDs are case-sensitive, so always send an ID in the same form, such as the one your TikTok pixel sends. See [Set up External ID](https://business-api.tiktok.com/portal/docs?id=1771100952291330).
				 *
				 * Items: An external ID of the customer, as plain text.
				 */
				external_id?: string[];
				/**
				 * For web events only. The value of the `_ttp` cookie that the TikTok pixel saves when cookies are enabled. See [Send TikTok Cookie](https://business-api.tiktok.com/portal/docs?id=1771100936446977).
				 */
				ttp?: string;
				/**
				 * For web and app events only. The non-hashed public IP address of the user's device, IPv4 or IPv6 (full or compressed format). Send it together with `user_agent` to improve matching.
				 */
				ip?: string;
				/**
				 * For web and app events only. The non-hashed user agent of the user's device. Send it together with `ip` to improve matching.
				 */
				user_agent?: string;
				/**
				 * For app events only. The iOS IDFA, raw or SHA-256 hashed. A raw IDFA must be uppercase. For a hashed IDFA, lowercase and trim the value before hashing. For iOS 14 and above, follow [Apple's policies](https://developer.apple.com/app-store/user-privacy-and-data-use/).
				 */
				idfa?: string;
				/**
				 * For app events only. The iOS IDFV.
				 */
				idfv?: string;
				/**
				 * For app events only. The Google Advertising ID (GAID), raw or SHA-256 hashed. All characters must be lowercase, and leading and trailing spaces must be trimmed before hashing.
				 */
				gaid?: string;
				/**
				 * For web and app events only. The [BCP 47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt) language identifier, such as `en-US`.
				 */
				locale?: string;
				/**
				 * For app events only (iOS). Whether the user has authorized your app to access app-related data for measuring the user or the device. With `DENIED`, TikTok does not use the personal data of the event (such as email or phone) for user-level matching. `NOT_APPLICABLE`: the iOS version is below 14 or the device runs Android.
				 */
				att_status?:
					| ''
					| 'AUTHORIZED'
					| 'DENIED'
					| 'NOT_DETERMINED'
					| 'RESTRICTED'
					| 'NOT_APPLICABLE';
			};
			/**
			 * For web, app, offline, and CRM events. Information about the product, the order, and other details of the event. It helps TikTok optimize ad performance.
			 */
			properties?: {
				/**
				 * Unique IDs of the products or content, such as `["987", "654"]`. If you have a catalog, use the `sku_id` or `item_group_id` set up there. Required for Video Shopping Ads (VSA).
				 *
				 * Items: A product or content ID.
				 */
				content_ids?: string[];
				/**
				 * The products in the event. Required for Video Shopping Ads (VSA).
				 *
				 * Items: A product in the event.
				 */
				contents?: {
					/**
					 * The price of one item, such as `10` or `10.5`. `value` in `properties` is the total price of the order: two items for 10.00 each have `price` `10.00` and `value` `20.00`.
					 */
					price?: number;
					/**
					 * The number of items.
					 */
					quantity?: number;
					/**
					 * Unique ID of the product or content. If you have a catalog, use the `sku_id` or `item_group_id` set up there. Required for Video Shopping Ads (VSA).
					 */
					content_id?: string;
					/**
					 * Category of the page or product.
					 */
					content_category?: string;
					/**
					 * Name of the page or product.
					 */
					content_name?: string;
					/**
					 * Brand name of the product.
					 */
					brand?: string;
				}[];
				/**
				 * The type of content in the event: `product` when `content_id` in `contents` is a `sku_id`, `product_group` when it is an `item_group_id`. Required for Video Shopping Ads (VSA).
				 */
				content_type?: '' | 'product' | 'product_group';
				/**
				 * The ISO 4217 currency code. Recommended for revenue-related events. Required for reporting Return on Ad Spend (ROAS) and for Value-based Optimization (VBO).
				 */
				currency?:
					| ''
					| 'AED'
					| 'ARS'
					| 'AUD'
					| 'BDT'
					| 'BHD'
					| 'BIF'
					| 'BOB'
					| 'BRL'
					| 'CAD'
					| 'CHF'
					| 'CLP'
					| 'CNY'
					| 'COP'
					| 'CRC'
					| 'CZK'
					| 'DKK'
					| 'DZD'
					| 'EGP'
					| 'EUR'
					| 'GBP'
					| 'GTQ'
					| 'HKD'
					| 'HNL'
					| 'HUF'
					| 'IDR'
					| 'ILS'
					| 'INR'
					| 'ISK'
					| 'JPY'
					| 'KES'
					| 'KHR'
					| 'KRW'
					| 'KWD'
					| 'KZT'
					| 'MAD'
					| 'MOP'
					| 'MXN'
					| 'MYR'
					| 'NGN'
					| 'NIO'
					| 'NOK'
					| 'NZD'
					| 'OMR'
					| 'PEN'
					| 'PHP'
					| 'PKR'
					| 'PLN'
					| 'PYG'
					| 'QAR'
					| 'RON'
					| 'RUB'
					| 'SAR'
					| 'SEK'
					| 'SGD'
					| 'THB'
					| 'TRY'
					| 'TWD'
					| 'UAH'
					| 'USD'
					| 'VES'
					| 'VND'
					| 'ZAR';
				/**
				 * The value of the order or the items sold, such as `20.00`, without currency symbols, letters, or commas. Two items for 10.00 each have `value` `20.00`. Recommended for revenue-related events. Required for reporting Return on Ad Spend (ROAS) and for Value-based Optimization (VBO).
				 */
				value?: number;
				/**
				 * The quantity of items.
				 */
				num_items?: number;
				/**
				 * The search string the user entered.
				 */
				search_string?: string;
				/**
				 * Description of the item or page.
				 */
				description?: string;
				/**
				 * Order ID.
				 */
				order_id?: string;
				/**
				 * Shop ID.
				 */
				shop_id?: string;
				/**
				 * For app and web events only. The customer segment of the conversion event.
				 */
				customer_type?: '' | 'new' | 'returning';
			};
			/**
			 * Information about the web page. Required for web events.
			 */
			page?: {
				/**
				 * The browser URL where the event happened, such as the value of `location.href` in client-side JavaScript. Use the full URL, including all URL parameters. Required when `page` is sent.
				 */
				url?: string;
				/**
				 * The referrer URL, such as `document.referrer` in client-side JavaScript or the server-side `Referer` header. Use the full URL, including all URL parameters.
				 */
				referrer?: string;
			};
			/**
			 * For app events only, and required for them. Information about your app. Reporting app events with the Events API 2.0 is an allowlist-only feature.
			 */
			app?: {
				/**
				 * The mobile app ID: the ID in the App Store URL for iOS apps (`343200656`), the ID in the Google Play store URL for Android apps (`com.rovio.angrybirds`), or the package name for Android apps outside Google Play. Required when `app` is sent.
				 */
				app_id?: string;
				/**
				 * The app name.
				 */
				app_name?: string;
				/**
				 * The app version number, such as `3.0.2`.
				 */
				app_version?: string;
			};
			/**
			 * For app and web events only. Information about the ad and the attribution of the event.
			 */
			ad?: {
				/**
				 * For app events only. Callback information to help attribute events.
				 */
				callback?: string;
				/**
				 * For app and web events only. The TikTok campaign ID of the touchpoint, usually parsed from the landing URL or deep link.
				 */
				campaign_id?: string;
				/**
				 * For app and web events only. The TikTok ad group ID of the touchpoint, usually parsed from the landing URL or deep link.
				 */
				ad_id?: string;
				/**
				 * For app and web events only. The TikTok ad ID of the touchpoint, usually parsed from the landing URL or deep link.
				 */
				creative_id?: string;
				/**
				 * For app events only. Whether the user is a retargeting user.
				 */
				is_retargeting?: boolean;
				/**
				 * For app events only. Whether the event is attributed.
				 */
				attributed?: boolean;
				/**
				 * For app events only. The attribution type, such as `click_through`.
				 */
				attribution_type?: string;
				/**
				 * For app and web events only. The attribution provider.
				 */
				attribution_provider?: string;
				/**
				 * For app and web events only. The share of credit for the conversion that TikTok should receive, such as `0.0` (no credit), `0.5` (partial credit), or `1.0` (full credit).
				 */
				attribution_share?: number;
				/**
				 * For app and web events only. The part of the conversion's ROAS that your attribution system assigns to this TikTok touchpoint, usually the conversion value multiplied by `attribution_share`. For example, an order worth 120 credited 25% gives `30.0`.
				 */
				attribution_value?: number;
				/**
				 * For app and web events only. The attribution model used to attribute the event, such as `even_weight`, `first_click`, `first_touch`, `last_click`, `last_touch`, or `linear`.
				 */
				attribution_model?: string;
				/**
				 * For app and web events only. The type of TikTok touchpoint that received credit, such as `click`, `view`, `engaged_view`, `engaged_click`, `click_to_store`, `hybrid`, or `other`.
				 */
				touchpoint_type?: string;
				/**
				 * For app and web events only. The time of the TikTok touchpoint, as a Unix timestamp in seconds (UTC).
				 */
				touchpoint_ts?: number;
				/**
				 * For app and web events only. The URL where the touchpoint was captured, such as the landing page URL a user reached after clicking a TikTok ad.
				 */
				touchpoint_url?: string;
				/**
				 * For app and web events only. The click-through attribution window in hours: the longest time between a TikTok click and the conversion for which the click can still get credit. For example, `1`, `24`, `168`, or `720`.
				 */
				attribution_window_hr_click?: number;
				/**
				 * For app and web events only. The view-through attribution window in hours: the longest time between a TikTok ad impression and the conversion for which the view can still get credit. For example, `1`, `24`, or `168`.
				 */
				attribution_window_hr_view?: number;
				/**
				 * For app and web events only. The method used to match the touchpoint with the conversion, such as `pixel`, `PPS`, `deeplink`, `modeled`, `SKAN`, or `shop`.
				 */
				attribution_method?: string;
				/**
				 * For app and web events only. Why your system did not credit TikTok for this event, such as `attributed_to_other_source`, `organic`, `outside_attribution_window`, `invalid_event`, `fraud_detected`, `duplicate_event`, `low_confidence_match`, `missing_touchpoint`, `missing_click_id`, `privacy_threshold_filtered`, `unsupported_signal`, or `other`.
				 */
				decline_reason?: string;
				/**
				 * For app and web events only. The `utm_id` parameter of the landing URL: your identifier of the campaign or UTM parameter set, such as `summer2026_launch`.
				 */
				utm_id?: string;
				/**
				 * For app and web events only. The `utm_source` parameter of the landing URL, such as `tiktok`.
				 */
				utm_source?: string;
				/**
				 * For app and web events only. The `utm_medium` parameter of the landing URL, such as `cpc`, `paid_social`, or `display`.
				 */
				utm_medium?: string;
				/**
				 * For app and web events only. The `utm_campaign` parameter of the landing URL, such as `summer2026_launch_us`.
				 */
				utm_campaign?: string;
			};
			/**
			 * For web and app events only. Whether TikTok processes the event under Limited Data Use. See [Limited Data Use](https://business-api.tiktok.com/portal/docs?id=1771101204435970).
			 */
			limited_data_use?: boolean;
			/**
			 * For CRM events only, and required for them. Information about the lead.
			 */
			lead?: {
				/**
				 * The ID of the TikTok lead, as in the lead export from TikTok (lead download or TikTok Leads Center). Required when `lead` is sent.
				 */
				lead_id?: string;
				/**
				 * The lead event source, such as the name of your CRM system (`HubSpot`, `Salesforce`).
				 */
				lead_event_source?: string;
			};
		},
		...{
			/**
			 * The event name, case-sensitive. Standard events for `web`, `offline`, and `crm`: `AddPaymentInfo`, `AddToCart`, `AddToWishlist`, `ApplicationApproval`, `CompleteRegistration`, `Contact`, `CustomizeProduct`, `Download`, `FindLocation`, `InitiateCheckout`, `Lead`, `Purchase`, `Schedule`, `Search`, `StartTrial`, `SubmitApplication`, `Subscribe`, `ViewContent`. Standard events for `app`: `AchieveLevel`, `AddPaymentInfo`, `AddToCart`, `AddToWishlist`, `Checkout`, `CompleteTutorial`, `CreateGroup`, `CreateRole`, `GenerateLead`, `InAppADClick`, `InAppADImpr`, `InstallApp`, `JoinGroup`, `LaunchAPP`, `LoanApplication`, `LoanApproval`, `LoanDisbursal`, `Login`, `Purchase`, `Rate`, `Registration`, `Search`, `SpendCredits`, `StartTrial`, `Subscribe`, `UnlockAchievement`, `ViewContent`. Web, app, and CRM events also accept a custom event name; offline events accept only standard events. Do not use sensitive words in custom event names. See [Supported events](https://business-api.tiktok.com/portal/docs?id=1771101186666498).
			 */
			event: string;
			/**
			 * The time when the event happened, as a Unix timestamp in seconds (UTC), such as `1687758765`.
			 */
			event_time: number;
			/**
			 * For web, offline, and CRM events. The ID of a unique event, hashed or unhashed. TikTok deduplicates events by `event_source_id`, `event_id`, and `event`. Required when you send web events from both the TikTok pixel and the Events API, or CRM events from both the Events API and CSV uploads in Events Manager. See [Event Deduplication](https://business-api.tiktok.com/portal/docs?id=1771100965992450).
			 */
			event_id?: string;
			/**
			 * For web, app, offline, and CRM events. Information about the customer. TikTok uses it to match the event with TikTok users; sending several kinds of matching data improves the match.
			 */
			user?: {
				/**
				 * For web events only. The TikTok Click ID (`ttclid`) that TikTok appends to the landing page URL when a user clicks a TikTok ad. It is valid for the CTA window set in Attribution Manager. See [Send TikTok Click ID](https://business-api.tiktok.com/portal/docs?id=1771100879787009).
				 */
				ttclid?: string;
				/**
				 * For web, app, offline, and CRM events. Email addresses of the customer, as plain text. The endpoint trims, lowercases, and SHA-256 hashes each value, as TikTok requires, so do not send hashed values.
				 *
				 * Items: An email address of the customer, as plain text.
				 */
				email?: string[];
				/**
				 * For web, app, offline, and CRM events. Phone numbers of the customer in E.164 format, such as `+12133734253`: the country code with `+`, and no spaces, letters, or other symbols. The endpoint trims and SHA-256 hashes each value, as TikTok requires, so do not send hashed values.
				 *
				 * Items: A phone number of the customer in E.164 format, as plain text.
				 */
				phone?: string[];
				/**
				 * For web and CRM events only. Unique identifiers of the customer on your side, such as loyalty membership IDs, user IDs, or external cookie IDs. The endpoint trims and SHA-256 hashes each value, as TikTok requires, so do not send hashed values. IDs are case-sensitive, so always send an ID in the same form, such as the one your TikTok pixel sends. See [Set up External ID](https://business-api.tiktok.com/portal/docs?id=1771100952291330).
				 *
				 * Items: An external ID of the customer, as plain text.
				 */
				external_id?: string[];
				/**
				 * For web events only. The value of the `_ttp` cookie that the TikTok pixel saves when cookies are enabled. See [Send TikTok Cookie](https://business-api.tiktok.com/portal/docs?id=1771100936446977).
				 */
				ttp?: string;
				/**
				 * For web and app events only. The non-hashed public IP address of the user's device, IPv4 or IPv6 (full or compressed format). Send it together with `user_agent` to improve matching.
				 */
				ip?: string;
				/**
				 * For web and app events only. The non-hashed user agent of the user's device. Send it together with `ip` to improve matching.
				 */
				user_agent?: string;
				/**
				 * For app events only. The iOS IDFA, raw or SHA-256 hashed. A raw IDFA must be uppercase. For a hashed IDFA, lowercase and trim the value before hashing. For iOS 14 and above, follow [Apple's policies](https://developer.apple.com/app-store/user-privacy-and-data-use/).
				 */
				idfa?: string;
				/**
				 * For app events only. The iOS IDFV.
				 */
				idfv?: string;
				/**
				 * For app events only. The Google Advertising ID (GAID), raw or SHA-256 hashed. All characters must be lowercase, and leading and trailing spaces must be trimmed before hashing.
				 */
				gaid?: string;
				/**
				 * For web and app events only. The [BCP 47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt) language identifier, such as `en-US`.
				 */
				locale?: string;
				/**
				 * For app events only (iOS). Whether the user has authorized your app to access app-related data for measuring the user or the device. With `DENIED`, TikTok does not use the personal data of the event (such as email or phone) for user-level matching. `NOT_APPLICABLE`: the iOS version is below 14 or the device runs Android.
				 */
				att_status?:
					| ''
					| 'AUTHORIZED'
					| 'DENIED'
					| 'NOT_DETERMINED'
					| 'RESTRICTED'
					| 'NOT_APPLICABLE';
			};
			/**
			 * For web, app, offline, and CRM events. Information about the product, the order, and other details of the event. It helps TikTok optimize ad performance.
			 */
			properties?: {
				/**
				 * Unique IDs of the products or content, such as `["987", "654"]`. If you have a catalog, use the `sku_id` or `item_group_id` set up there. Required for Video Shopping Ads (VSA).
				 *
				 * Items: A product or content ID.
				 */
				content_ids?: string[];
				/**
				 * The products in the event. Required for Video Shopping Ads (VSA).
				 *
				 * Items: A product in the event.
				 */
				contents?: {
					/**
					 * The price of one item, such as `10` or `10.5`. `value` in `properties` is the total price of the order: two items for 10.00 each have `price` `10.00` and `value` `20.00`.
					 */
					price?: number;
					/**
					 * The number of items.
					 */
					quantity?: number;
					/**
					 * Unique ID of the product or content. If you have a catalog, use the `sku_id` or `item_group_id` set up there. Required for Video Shopping Ads (VSA).
					 */
					content_id?: string;
					/**
					 * Category of the page or product.
					 */
					content_category?: string;
					/**
					 * Name of the page or product.
					 */
					content_name?: string;
					/**
					 * Brand name of the product.
					 */
					brand?: string;
				}[];
				/**
				 * The type of content in the event: `product` when `content_id` in `contents` is a `sku_id`, `product_group` when it is an `item_group_id`. Required for Video Shopping Ads (VSA).
				 */
				content_type?: '' | 'product' | 'product_group';
				/**
				 * The ISO 4217 currency code. Recommended for revenue-related events. Required for reporting Return on Ad Spend (ROAS) and for Value-based Optimization (VBO).
				 */
				currency?:
					| ''
					| 'AED'
					| 'ARS'
					| 'AUD'
					| 'BDT'
					| 'BHD'
					| 'BIF'
					| 'BOB'
					| 'BRL'
					| 'CAD'
					| 'CHF'
					| 'CLP'
					| 'CNY'
					| 'COP'
					| 'CRC'
					| 'CZK'
					| 'DKK'
					| 'DZD'
					| 'EGP'
					| 'EUR'
					| 'GBP'
					| 'GTQ'
					| 'HKD'
					| 'HNL'
					| 'HUF'
					| 'IDR'
					| 'ILS'
					| 'INR'
					| 'ISK'
					| 'JPY'
					| 'KES'
					| 'KHR'
					| 'KRW'
					| 'KWD'
					| 'KZT'
					| 'MAD'
					| 'MOP'
					| 'MXN'
					| 'MYR'
					| 'NGN'
					| 'NIO'
					| 'NOK'
					| 'NZD'
					| 'OMR'
					| 'PEN'
					| 'PHP'
					| 'PKR'
					| 'PLN'
					| 'PYG'
					| 'QAR'
					| 'RON'
					| 'RUB'
					| 'SAR'
					| 'SEK'
					| 'SGD'
					| 'THB'
					| 'TRY'
					| 'TWD'
					| 'UAH'
					| 'USD'
					| 'VES'
					| 'VND'
					| 'ZAR';
				/**
				 * The value of the order or the items sold, such as `20.00`, without currency symbols, letters, or commas. Two items for 10.00 each have `value` `20.00`. Recommended for revenue-related events. Required for reporting Return on Ad Spend (ROAS) and for Value-based Optimization (VBO).
				 */
				value?: number;
				/**
				 * The quantity of items.
				 */
				num_items?: number;
				/**
				 * The search string the user entered.
				 */
				search_string?: string;
				/**
				 * Description of the item or page.
				 */
				description?: string;
				/**
				 * Order ID.
				 */
				order_id?: string;
				/**
				 * Shop ID.
				 */
				shop_id?: string;
				/**
				 * For app and web events only. The customer segment of the conversion event.
				 */
				customer_type?: '' | 'new' | 'returning';
			};
			/**
			 * Information about the web page. Required for web events.
			 */
			page?: {
				/**
				 * The browser URL where the event happened, such as the value of `location.href` in client-side JavaScript. Use the full URL, including all URL parameters. Required when `page` is sent.
				 */
				url?: string;
				/**
				 * The referrer URL, such as `document.referrer` in client-side JavaScript or the server-side `Referer` header. Use the full URL, including all URL parameters.
				 */
				referrer?: string;
			};
			/**
			 * For app events only, and required for them. Information about your app. Reporting app events with the Events API 2.0 is an allowlist-only feature.
			 */
			app?: {
				/**
				 * The mobile app ID: the ID in the App Store URL for iOS apps (`343200656`), the ID in the Google Play store URL for Android apps (`com.rovio.angrybirds`), or the package name for Android apps outside Google Play. Required when `app` is sent.
				 */
				app_id?: string;
				/**
				 * The app name.
				 */
				app_name?: string;
				/**
				 * The app version number, such as `3.0.2`.
				 */
				app_version?: string;
			};
			/**
			 * For app and web events only. Information about the ad and the attribution of the event.
			 */
			ad?: {
				/**
				 * For app events only. Callback information to help attribute events.
				 */
				callback?: string;
				/**
				 * For app and web events only. The TikTok campaign ID of the touchpoint, usually parsed from the landing URL or deep link.
				 */
				campaign_id?: string;
				/**
				 * For app and web events only. The TikTok ad group ID of the touchpoint, usually parsed from the landing URL or deep link.
				 */
				ad_id?: string;
				/**
				 * For app and web events only. The TikTok ad ID of the touchpoint, usually parsed from the landing URL or deep link.
				 */
				creative_id?: string;
				/**
				 * For app events only. Whether the user is a retargeting user.
				 */
				is_retargeting?: boolean;
				/**
				 * For app events only. Whether the event is attributed.
				 */
				attributed?: boolean;
				/**
				 * For app events only. The attribution type, such as `click_through`.
				 */
				attribution_type?: string;
				/**
				 * For app and web events only. The attribution provider.
				 */
				attribution_provider?: string;
				/**
				 * For app and web events only. The share of credit for the conversion that TikTok should receive, such as `0.0` (no credit), `0.5` (partial credit), or `1.0` (full credit).
				 */
				attribution_share?: number;
				/**
				 * For app and web events only. The part of the conversion's ROAS that your attribution system assigns to this TikTok touchpoint, usually the conversion value multiplied by `attribution_share`. For example, an order worth 120 credited 25% gives `30.0`.
				 */
				attribution_value?: number;
				/**
				 * For app and web events only. The attribution model used to attribute the event, such as `even_weight`, `first_click`, `first_touch`, `last_click`, `last_touch`, or `linear`.
				 */
				attribution_model?: string;
				/**
				 * For app and web events only. The type of TikTok touchpoint that received credit, such as `click`, `view`, `engaged_view`, `engaged_click`, `click_to_store`, `hybrid`, or `other`.
				 */
				touchpoint_type?: string;
				/**
				 * For app and web events only. The time of the TikTok touchpoint, as a Unix timestamp in seconds (UTC).
				 */
				touchpoint_ts?: number;
				/**
				 * For app and web events only. The URL where the touchpoint was captured, such as the landing page URL a user reached after clicking a TikTok ad.
				 */
				touchpoint_url?: string;
				/**
				 * For app and web events only. The click-through attribution window in hours: the longest time between a TikTok click and the conversion for which the click can still get credit. For example, `1`, `24`, `168`, or `720`.
				 */
				attribution_window_hr_click?: number;
				/**
				 * For app and web events only. The view-through attribution window in hours: the longest time between a TikTok ad impression and the conversion for which the view can still get credit. For example, `1`, `24`, or `168`.
				 */
				attribution_window_hr_view?: number;
				/**
				 * For app and web events only. The method used to match the touchpoint with the conversion, such as `pixel`, `PPS`, `deeplink`, `modeled`, `SKAN`, or `shop`.
				 */
				attribution_method?: string;
				/**
				 * For app and web events only. Why your system did not credit TikTok for this event, such as `attributed_to_other_source`, `organic`, `outside_attribution_window`, `invalid_event`, `fraud_detected`, `duplicate_event`, `low_confidence_match`, `missing_touchpoint`, `missing_click_id`, `privacy_threshold_filtered`, `unsupported_signal`, or `other`.
				 */
				decline_reason?: string;
				/**
				 * For app and web events only. The `utm_id` parameter of the landing URL: your identifier of the campaign or UTM parameter set, such as `summer2026_launch`.
				 */
				utm_id?: string;
				/**
				 * For app and web events only. The `utm_source` parameter of the landing URL, such as `tiktok`.
				 */
				utm_source?: string;
				/**
				 * For app and web events only. The `utm_medium` parameter of the landing URL, such as `cpc`, `paid_social`, or `display`.
				 */
				utm_medium?: string;
				/**
				 * For app and web events only. The `utm_campaign` parameter of the landing URL, such as `summer2026_launch_us`.
				 */
				utm_campaign?: string;
			};
			/**
			 * For web and app events only. Whether TikTok processes the event under Limited Data Use. See [Limited Data Use](https://business-api.tiktok.com/portal/docs?id=1771101204435970).
			 */
			limited_data_use?: boolean;
			/**
			 * For CRM events only, and required for them. Information about the lead.
			 */
			lead?: {
				/**
				 * The ID of the TikTok lead, as in the lead export from TikTok (lead download or TikTok Leads Center). Required when `lead` is sent.
				 */
				lead_id?: string;
				/**
				 * The lead event source, such as the name of your CRM system (`HubSpot`, `Salesforce`).
				 */
				lead_event_source?: string;
			};
		}[],
	];
};

export type ReportEventsOutput = {
	/**
	 * The response code. `0` means success. See [Return codes](https://business-api.tiktok.com/portal/docs?id=1737172488964097).
	 */
	code?: number;
	/**
	 * The response message.
	 */
	message?: string;
	/**
	 * The log ID of the request, which uniquely identifies it.
	 */
	request_id?: string;
	/**
	 * The returned data. TikTok returns an empty object for this call.
	 */
	data?: Record<string, JSONValue>;
};

/**
 * Report events
 * Reports one or more web, app, offline, or CRM events to TikTok with the Events API 2.0.
 */
export async function reportEvents(
	this: EndpointFunctionThis,
	payload: {
		input: ReportEventsInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<ReportEventsOutput>> {
	const response = await this.endpointCaller<ReportEventsOutput>(
		{
			appName: 'tiktok-conversions',
			appVersion: 1,
			endpointName: 'reportEvents',
		},
		payload,
	);
	return response;
}
