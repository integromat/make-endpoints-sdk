// Generated file. Do not edit by hand.
import type { EndpointCaller } from '../shared.ts';

import { endpoints as activeDirectoryEndpoints } from './active-directory/_catalog.ts';
import { endpoints as activecampaignEndpoints } from './activecampaign/_catalog.ts';
import { endpoints as airtableEndpoints } from './airtable/_catalog.ts';
import { endpoints as asanaEndpoints } from './asana/_catalog.ts';
import { endpoints as boxEndpoints } from './box/_catalog.ts';
import { endpoints as bufferEndpoints } from './buffer/_catalog.ts';
import { endpoints as calendlyEndpoints } from './calendly/_catalog.ts';
import { endpoints as canvaEndpoints } from './canva/_catalog.ts';
import { endpoints as clickupEndpoints } from './clickup/_catalog.ts';
import { endpoints as cloudinaryEndpoints } from './cloudinary/_catalog.ts';
import { endpoints as codaEndpoints } from './coda/_catalog.ts';
import { endpoints as confluenceEndpoints } from './confluence/_catalog.ts';
import { endpoints as discordEndpoints } from './discord/_catalog.ts';
import { endpoints as dropboxEndpoints } from './dropbox/_catalog.ts';
import { endpoints as facebookMessengerEndpoints } from './facebook-messenger/_catalog.ts';
import { endpoints as facebookPagesEndpoints } from './facebook-pages/_catalog.ts';
import { endpoints as githubEndpoints } from './github/_catalog.ts';
import { endpoints as googleAdsCampaignManagementEndpoints } from './google-ads-campaign-management/_catalog.ts';
import { endpoints as googleAdsConversionsEndpoints } from './google-ads-conversions/_catalog.ts';
import { endpoints as googleAdsCustomerMatchEndpoints } from './google-ads-customer-match/_catalog.ts';
import { endpoints as googleAdsReportsEndpoints } from './google-ads-reports/_catalog.ts';
import { endpoints as googleAnalytics4Endpoints } from './google-analytics-4/_catalog.ts';
import { endpoints as googleBigqueryEndpoints } from './google-bigquery/_catalog.ts';
import { endpoints as googleCalendarEndpoints } from './google-calendar/_catalog.ts';
import { endpoints as googleChatEndpoints } from './google-chat/_catalog.ts';
import { endpoints as googleContactsEndpoints } from './google-contacts/_catalog.ts';
import { endpoints as googleDocsEndpoints } from './google-docs/_catalog.ts';
import { endpoints as googleDriveEndpoints } from './google-drive/_catalog.ts';
import { endpoints as googleEmailEndpoints } from './google-email/_catalog.ts';
import { endpoints as googleFormsEndpoints } from './google-forms/_catalog.ts';
import { endpoints as googleGroupsEndpoints } from './google-groups/_catalog.ts';
import { endpoints as googleKeepEndpoints } from './google-keep/_catalog.ts';
import { endpoints as googleSheetsEndpoints } from './google-sheets/_catalog.ts';
import { endpoints as googleSlidesEndpoints } from './google-slides/_catalog.ts';
import { endpoints as googleTasksEndpoints } from './google-tasks/_catalog.ts';
import { endpoints as googlecloudvisionEndpoints } from './googlecloudvision/_catalog.ts';
import { endpoints as highlevelEndpoints } from './highlevel/_catalog.ts';
import { endpoints as httpEndpoints } from './http/_catalog.ts';
import { endpoints as hubspotcrmEndpoints } from './hubspotcrm/_catalog.ts';
import { endpoints as instagramBusinessEndpoints } from './instagram-business/_catalog.ts';
import { endpoints as jiraEndpoints } from './jira/_catalog.ts';
import { endpoints as jotformEndpoints } from './jotform/_catalog.ts';
import { endpoints as lineEndpoints } from './line/_catalog.ts';
import { endpoints as linearEndpoints } from './linear/_catalog.ts';
import { endpoints as linkedinEndpoints } from './linkedin/_catalog.ts';
import { endpoints as linkedinAdsCampaignMgmtEndpoints } from './linkedin-ads-campaign-mgmt/_catalog.ts';
import { endpoints as linkedinAdsReportsEndpoints } from './linkedin-ads-reports/_catalog.ts';
import { endpoints as linkedinMatchedAudiencesEndpoints } from './linkedin-matched-audiences/_catalog.ts';
import { endpoints as mailchimpEndpoints } from './mailchimp/_catalog.ts';
import { endpoints as mcpClientEndpoints } from './mcp-client/_catalog.ts';
import { endpoints as microsoftCalendarEndpoints } from './microsoft-calendar/_catalog.ts';
import { endpoints as microsoftDynamics365CrmEndpoints } from './microsoft-dynamics-365-crm/_catalog.ts';
import { endpoints as microsoftEmailEndpoints } from './microsoft-email/_catalog.ts';
import { endpoints as microsoftExcelEndpoints } from './microsoft-excel/_catalog.ts';
import { endpoints as microsoftPeopleEndpoints } from './microsoft-people/_catalog.ts';
import { endpoints as microsoftSharepointEndpoints } from './microsoft-sharepoint/_catalog.ts';
import { endpoints as microsoftTeamsEndpoints } from './microsoft-teams/_catalog.ts';
import { endpoints as miroEndpoints } from './miro/_catalog.ts';
import { endpoints as mondayEndpoints } from './monday/_catalog.ts';
import { endpoints as netsuiteEndpoints } from './netsuite/_catalog.ts';
import { endpoints as notionEndpoints } from './notion/_catalog.ts';
import { endpoints as onedriveEndpoints } from './onedrive/_catalog.ts';
import { endpoints as pinterestEndpoints } from './pinterest/_catalog.ts';
import { endpoints as pipedriveEndpoints } from './pipedrive/_catalog.ts';
import { endpoints as sageIntacctEndpoints } from './sage-intacct/_catalog.ts';
import { endpoints as salesforceEndpoints } from './salesforce/_catalog.ts';
import { endpoints as sendinblueEndpoints } from './sendinblue/_catalog.ts';
import { endpoints as shopifyEndpoints } from './shopify/_catalog.ts';
import { endpoints as slackEndpoints } from './slack/_catalog.ts';
import { endpoints as snapchatCampaignManagementEndpoints } from './snapchat-campaign-management/_catalog.ts';
import { endpoints as snapchatConversionsEndpoints } from './snapchat-conversions/_catalog.ts';
import { endpoints as storyblokEndpoints } from './storyblok/_catalog.ts';
import { endpoints as stripeEndpoints } from './stripe/_catalog.ts';
import { endpoints as tallyEndpoints } from './tally/_catalog.ts';
import { endpoints as telegramEndpoints } from './telegram/_catalog.ts';
import { endpoints as tiktokEndpoints } from './tiktok/_catalog.ts';
import { endpoints as tiktokConversionsEndpoints } from './tiktok-conversions/_catalog.ts';
import { endpoints as tiktokLeadFormsEndpoints } from './tiktok-lead-forms/_catalog.ts';
import { endpoints as tiktokReportsEndpoints } from './tiktok-reports/_catalog.ts';
import { endpoints as todoistEndpoints } from './todoist/_catalog.ts';
import { endpoints as trelloEndpoints } from './trello/_catalog.ts';
import { endpoints as twilioEndpoints } from './twilio/_catalog.ts';
import { endpoints as typeformEndpoints } from './typeform/_catalog.ts';
import { endpoints as typesafeEndpoints } from './typesafe/_catalog.ts';
import { endpoints as webflowEndpoints } from './webflow/_catalog.ts';
import { endpoints as whatsappBusinessCloudEndpoints } from './whatsapp-business-cloud/_catalog.ts';
import { endpoints as youtubeEndpoints } from './youtube/_catalog.ts';

export const endpoints = (endpointCaller: EndpointCaller) => {
	return {
		activeDirectory: activeDirectoryEndpoints(endpointCaller),
		activecampaign: activecampaignEndpoints(endpointCaller),
		airtable: airtableEndpoints(endpointCaller),
		asana: asanaEndpoints(endpointCaller),
		box: boxEndpoints(endpointCaller),
		buffer: bufferEndpoints(endpointCaller),
		calendly: calendlyEndpoints(endpointCaller),
		canva: canvaEndpoints(endpointCaller),
		clickup: clickupEndpoints(endpointCaller),
		cloudinary: cloudinaryEndpoints(endpointCaller),
		coda: codaEndpoints(endpointCaller),
		confluence: confluenceEndpoints(endpointCaller),
		discord: discordEndpoints(endpointCaller),
		dropbox: dropboxEndpoints(endpointCaller),
		facebookMessenger: facebookMessengerEndpoints(endpointCaller),
		facebookPages: facebookPagesEndpoints(endpointCaller),
		github: githubEndpoints(endpointCaller),
		googleAdsCampaignManagement: googleAdsCampaignManagementEndpoints(endpointCaller),
		googleAdsConversions: googleAdsConversionsEndpoints(endpointCaller),
		googleAdsCustomerMatch: googleAdsCustomerMatchEndpoints(endpointCaller),
		googleAdsReports: googleAdsReportsEndpoints(endpointCaller),
		googleAnalytics4: googleAnalytics4Endpoints(endpointCaller),
		googleBigquery: googleBigqueryEndpoints(endpointCaller),
		googleCalendar: googleCalendarEndpoints(endpointCaller),
		googleChat: googleChatEndpoints(endpointCaller),
		googleContacts: googleContactsEndpoints(endpointCaller),
		googleDocs: googleDocsEndpoints(endpointCaller),
		googleDrive: googleDriveEndpoints(endpointCaller),
		googleEmail: googleEmailEndpoints(endpointCaller),
		googleForms: googleFormsEndpoints(endpointCaller),
		googleGroups: googleGroupsEndpoints(endpointCaller),
		googleKeep: googleKeepEndpoints(endpointCaller),
		googleSheets: googleSheetsEndpoints(endpointCaller),
		googleSlides: googleSlidesEndpoints(endpointCaller),
		googleTasks: googleTasksEndpoints(endpointCaller),
		googlecloudvision: googlecloudvisionEndpoints(endpointCaller),
		highlevel: highlevelEndpoints(endpointCaller),
		http: httpEndpoints(endpointCaller),
		hubspotcrm: hubspotcrmEndpoints(endpointCaller),
		instagramBusiness: instagramBusinessEndpoints(endpointCaller),
		jira: jiraEndpoints(endpointCaller),
		jotform: jotformEndpoints(endpointCaller),
		line: lineEndpoints(endpointCaller),
		linear: linearEndpoints(endpointCaller),
		linkedin: linkedinEndpoints(endpointCaller),
		linkedinAdsCampaignMgmt: linkedinAdsCampaignMgmtEndpoints(endpointCaller),
		linkedinAdsReports: linkedinAdsReportsEndpoints(endpointCaller),
		linkedinMatchedAudiences: linkedinMatchedAudiencesEndpoints(endpointCaller),
		mailchimp: mailchimpEndpoints(endpointCaller),
		mcpClient: mcpClientEndpoints(endpointCaller),
		microsoftCalendar: microsoftCalendarEndpoints(endpointCaller),
		microsoftDynamics365Crm: microsoftDynamics365CrmEndpoints(endpointCaller),
		microsoftEmail: microsoftEmailEndpoints(endpointCaller),
		microsoftExcel: microsoftExcelEndpoints(endpointCaller),
		microsoftPeople: microsoftPeopleEndpoints(endpointCaller),
		microsoftSharepoint: microsoftSharepointEndpoints(endpointCaller),
		microsoftTeams: microsoftTeamsEndpoints(endpointCaller),
		miro: miroEndpoints(endpointCaller),
		monday: mondayEndpoints(endpointCaller),
		netsuite: netsuiteEndpoints(endpointCaller),
		notion: notionEndpoints(endpointCaller),
		onedrive: onedriveEndpoints(endpointCaller),
		pinterest: pinterestEndpoints(endpointCaller),
		pipedrive: pipedriveEndpoints(endpointCaller),
		sageIntacct: sageIntacctEndpoints(endpointCaller),
		salesforce: salesforceEndpoints(endpointCaller),
		sendinblue: sendinblueEndpoints(endpointCaller),
		shopify: shopifyEndpoints(endpointCaller),
		slack: slackEndpoints(endpointCaller),
		snapchatCampaignManagement: snapchatCampaignManagementEndpoints(endpointCaller),
		snapchatConversions: snapchatConversionsEndpoints(endpointCaller),
		storyblok: storyblokEndpoints(endpointCaller),
		stripe: stripeEndpoints(endpointCaller),
		tally: tallyEndpoints(endpointCaller),
		telegram: telegramEndpoints(endpointCaller),
		tiktok: tiktokEndpoints(endpointCaller),
		tiktokConversions: tiktokConversionsEndpoints(endpointCaller),
		tiktokLeadForms: tiktokLeadFormsEndpoints(endpointCaller),
		tiktokReports: tiktokReportsEndpoints(endpointCaller),
		todoist: todoistEndpoints(endpointCaller),
		trello: trelloEndpoints(endpointCaller),
		twilio: twilioEndpoints(endpointCaller),
		typeform: typeformEndpoints(endpointCaller),
		typesafe: typesafeEndpoints(endpointCaller),
		webflow: webflowEndpoints(endpointCaller),
		whatsappBusinessCloud: whatsappBusinessCloudEndpoints(endpointCaller),
		youtube: youtubeEndpoints(endpointCaller),
	};
};
