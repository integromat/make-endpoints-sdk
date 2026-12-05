// Generated file. Do not edit by hand.
import type { EndpointsSdkOptions } from '../../../base-endpoints-sdk.ts';
import { BaseEndpointsSdk } from '../../../base-endpoints-sdk.ts';
import type { EndpointCaller } from '../../../shared.ts';

import { addDependency } from './add-dependency.ts';
import { addTagToTask } from './add-tag-to-task.ts';
import { addTrackedTime } from './add-tracked-time.ts';
import { arbitraryCall } from './arbitrary-call.ts';
import { createChecklist } from './create-checklist.ts';
import { createChecklistItem } from './create-checklist-item.ts';
import { createDirectMessageChannel } from './create-direct-message-channel.ts';
import { createFolder } from './create-folder.ts';
import { createFolderList } from './create-folder-list.ts';
import { createFolderlessList } from './create-folderless-list.ts';
import { createGoal } from './create-goal.ts';
import { createSpace } from './create-space.ts';
import { createSpaceTag } from './create-space-tag.ts';
import { createTarget } from './create-target.ts';
import { createTask } from './create-task.ts';
import { createTaskFromTemplate } from './create-task-from-template.ts';
import { createTimeEntry } from './create-time-entry.ts';
import { deleteChecklist } from './delete-checklist.ts';
import { deleteChecklistItem } from './delete-checklist-item.ts';
import { deleteComment } from './delete-comment.ts';
import { deleteDependency } from './delete-dependency.ts';
import { deleteFolder } from './delete-folder.ts';
import { deleteGoal } from './delete-goal.ts';
import { deleteList } from './delete-list.ts';
import { deleteMessage } from './delete-message.ts';
import { deleteSpace } from './delete-space.ts';
import { deleteSpaceTag } from './delete-space-tag.ts';
import { deleteTarget } from './delete-target.ts';
import { deleteTask } from './delete-task.ts';
import { deleteTimeEntry } from './delete-time-entry.ts';
import { deleteTrackedTime } from './delete-tracked-time.ts';
import { editChecklist } from './edit-checklist.ts';
import { editChecklistItem } from './edit-checklist-item.ts';
import { editFolder } from './edit-folder.ts';
import { editGoal } from './edit-goal.ts';
import { editList } from './edit-list.ts';
import { editSpaceTag } from './edit-space-tag.ts';
import { editTarget } from './edit-target.ts';
import { editTrackedTime } from './edit-tracked-time.ts';
import { getFolder } from './get-folder.ts';
import { getGoal } from './get-goal.ts';
import { getList } from './get-list.ts';
import { getSpace } from './get-space.ts';
import { getTask } from './get-task.ts';
import { getTaskTimeInStatus } from './get-task-time-in-status.ts';
import { getTimeEntry } from './get-time-entry.ts';
import { getView } from './get-view.ts';
import { getWorkspace } from './get-workspace.ts';
import { inviteUserToWorkspace } from './invite-user-to-workspace.ts';
import { listAccessibleCustomFields } from './list-accessible-custom-fields.ts';
import { listChannelFollowers } from './list-channel-followers.ts';
import { listChannelMembers } from './list-channel-members.ts';
import { listChannelMessages } from './list-channel-messages.ts';
import { listFilteredTasks } from './list-filtered-tasks.ts';
import { listFolderLists } from './list-folder-lists.ts';
import { listFolderViews } from './list-folder-views.ts';
import { listFolderlessLists } from './list-folderless-lists.ts';
import { listFolders } from './list-folders.ts';
import { listGoals } from './list-goals.ts';
import { listListComments } from './list-list-comments.ts';
import { listListMembers } from './list-list-members.ts';
import { listListViews } from './list-list-views.ts';
import { listMessageReactions } from './list-message-reactions.ts';
import { listSpaceTags } from './list-space-tags.ts';
import { listSpaceViews } from './list-space-views.ts';
import { listSpaces } from './list-spaces.ts';
import { listTaskComments } from './list-task-comments.ts';
import { listTaskMembers } from './list-task-members.ts';
import { listTaskTemplates } from './list-task-templates.ts';
import { listTasks } from './list-tasks.ts';
import { listTeamViews } from './list-team-views.ts';
import { listTimeEntries } from './list-time-entries.ts';
import { listTimeEntryHistory } from './list-time-entry-history.ts';
import { listTrackedTime } from './list-tracked-time.ts';
import { listViewComments } from './list-view-comments.ts';
import { listViewTasks } from './list-view-tasks.ts';
import { listWorkspaces } from './list-workspaces.ts';
import { postListComment } from './post-list-comment.ts';
import { postTaskComment } from './post-task-comment.ts';
import { postViewComment } from './post-view-comment.ts';
import { removeCustomFieldValue } from './remove-custom-field-value.ts';
import { removeTagFromTask } from './remove-tag-from-task.ts';
import { sendChatMessage } from './send-chat-message.ts';
import { setCustomFieldValue } from './set-custom-field-value.ts';
import { startTimeEntry } from './start-time-entry.ts';
import { stopTimeEntry } from './stop-time-entry.ts';
import { updateComment } from './update-comment.ts';
import { updateMessage } from './update-message.ts';
import { updateSpace } from './update-space.ts';
import { updateTask } from './update-task.ts';
import { updateTimeEntry } from './update-time-entry.ts';

export type { EndpointsSdkOptions } from '../../../base-endpoints-sdk.ts';
export type { AddDependencyInput, AddDependencyOutput } from './add-dependency.ts';
export type { AddTagToTaskInput, AddTagToTaskOutput } from './add-tag-to-task.ts';
export type { AddTrackedTimeInput, AddTrackedTimeOutput } from './add-tracked-time.ts';
export type { ArbitraryCallInput, ArbitraryCallOutput } from './arbitrary-call.ts';
export type { CreateChecklistInput, CreateChecklistOutput } from './create-checklist.ts';
export type {
	CreateChecklistItemInput,
	CreateChecklistItemOutput,
} from './create-checklist-item.ts';
export type {
	CreateDirectMessageChannelInput,
	CreateDirectMessageChannelOutput,
} from './create-direct-message-channel.ts';
export type { CreateFolderInput, CreateFolderOutput } from './create-folder.ts';
export type { CreateFolderListInput, CreateFolderListOutput } from './create-folder-list.ts';
export type {
	CreateFolderlessListInput,
	CreateFolderlessListOutput,
} from './create-folderless-list.ts';
export type { CreateGoalInput, CreateGoalOutput } from './create-goal.ts';
export type { CreateSpaceInput, CreateSpaceOutput } from './create-space.ts';
export type { CreateSpaceTagInput, CreateSpaceTagOutput } from './create-space-tag.ts';
export type { CreateTargetInput, CreateTargetOutput } from './create-target.ts';
export type { CreateTaskInput, CreateTaskOutput } from './create-task.ts';
export type {
	CreateTaskFromTemplateInput,
	CreateTaskFromTemplateOutput,
} from './create-task-from-template.ts';
export type { CreateTimeEntryInput, CreateTimeEntryOutput } from './create-time-entry.ts';
export type { DeleteChecklistInput, DeleteChecklistOutput } from './delete-checklist.ts';
export type {
	DeleteChecklistItemInput,
	DeleteChecklistItemOutput,
} from './delete-checklist-item.ts';
export type { DeleteCommentInput, DeleteCommentOutput } from './delete-comment.ts';
export type { DeleteDependencyInput, DeleteDependencyOutput } from './delete-dependency.ts';
export type { DeleteFolderInput, DeleteFolderOutput } from './delete-folder.ts';
export type { DeleteGoalInput, DeleteGoalOutput } from './delete-goal.ts';
export type { DeleteListInput, DeleteListOutput } from './delete-list.ts';
export type { DeleteMessageInput, DeleteMessageOutput } from './delete-message.ts';
export type { DeleteSpaceInput, DeleteSpaceOutput } from './delete-space.ts';
export type { DeleteSpaceTagInput, DeleteSpaceTagOutput } from './delete-space-tag.ts';
export type { DeleteTargetInput, DeleteTargetOutput } from './delete-target.ts';
export type { DeleteTaskInput, DeleteTaskOutput } from './delete-task.ts';
export type { DeleteTimeEntryInput, DeleteTimeEntryOutput } from './delete-time-entry.ts';
export type { DeleteTrackedTimeInput, DeleteTrackedTimeOutput } from './delete-tracked-time.ts';
export type { EditChecklistInput, EditChecklistOutput } from './edit-checklist.ts';
export type { EditChecklistItemInput, EditChecklistItemOutput } from './edit-checklist-item.ts';
export type { EditFolderInput, EditFolderOutput } from './edit-folder.ts';
export type { EditGoalInput, EditGoalOutput } from './edit-goal.ts';
export type { EditListInput, EditListOutput } from './edit-list.ts';
export type { EditSpaceTagInput, EditSpaceTagOutput } from './edit-space-tag.ts';
export type { EditTargetInput, EditTargetOutput } from './edit-target.ts';
export type { EditTrackedTimeInput, EditTrackedTimeOutput } from './edit-tracked-time.ts';
export type { GetFolderInput, GetFolderOutput } from './get-folder.ts';
export type { GetGoalInput, GetGoalOutput } from './get-goal.ts';
export type { GetListInput, GetListOutput } from './get-list.ts';
export type { GetSpaceInput, GetSpaceOutput } from './get-space.ts';
export type { GetTaskInput, GetTaskOutput } from './get-task.ts';
export type {
	GetTaskTimeInStatusInput,
	GetTaskTimeInStatusOutput,
} from './get-task-time-in-status.ts';
export type { GetTimeEntryInput, GetTimeEntryOutput } from './get-time-entry.ts';
export type { GetViewInput, GetViewOutput } from './get-view.ts';
export type { GetWorkspaceInput, GetWorkspaceOutput } from './get-workspace.ts';
export type {
	InviteUserToWorkspaceInput,
	InviteUserToWorkspaceOutput,
} from './invite-user-to-workspace.ts';
export type {
	ListAccessibleCustomFieldsInput,
	ListAccessibleCustomFieldsOutput,
} from './list-accessible-custom-fields.ts';
export type {
	ListChannelFollowersInput,
	ListChannelFollowersOutput,
} from './list-channel-followers.ts';
export type { ListChannelMembersInput, ListChannelMembersOutput } from './list-channel-members.ts';
export type {
	ListChannelMessagesInput,
	ListChannelMessagesOutput,
} from './list-channel-messages.ts';
export type { ListFilteredTasksInput, ListFilteredTasksOutput } from './list-filtered-tasks.ts';
export type { ListFolderListsInput, ListFolderListsOutput } from './list-folder-lists.ts';
export type { ListFolderViewsInput, ListFolderViewsOutput } from './list-folder-views.ts';
export type {
	ListFolderlessListsInput,
	ListFolderlessListsOutput,
} from './list-folderless-lists.ts';
export type { ListFoldersInput, ListFoldersOutput } from './list-folders.ts';
export type { ListGoalsInput, ListGoalsOutput } from './list-goals.ts';
export type { ListListCommentsInput, ListListCommentsOutput } from './list-list-comments.ts';
export type { ListListMembersInput, ListListMembersOutput } from './list-list-members.ts';
export type { ListListViewsInput, ListListViewsOutput } from './list-list-views.ts';
export type {
	ListMessageReactionsInput,
	ListMessageReactionsOutput,
} from './list-message-reactions.ts';
export type { ListSpaceTagsInput, ListSpaceTagsOutput } from './list-space-tags.ts';
export type { ListSpaceViewsInput, ListSpaceViewsOutput } from './list-space-views.ts';
export type { ListSpacesInput, ListSpacesOutput } from './list-spaces.ts';
export type { ListTaskCommentsInput, ListTaskCommentsOutput } from './list-task-comments.ts';
export type { ListTaskMembersInput, ListTaskMembersOutput } from './list-task-members.ts';
export type { ListTaskTemplatesInput, ListTaskTemplatesOutput } from './list-task-templates.ts';
export type { ListTasksInput, ListTasksOutput } from './list-tasks.ts';
export type { ListTeamViewsInput, ListTeamViewsOutput } from './list-team-views.ts';
export type { ListTimeEntriesInput, ListTimeEntriesOutput } from './list-time-entries.ts';
export type {
	ListTimeEntryHistoryInput,
	ListTimeEntryHistoryOutput,
} from './list-time-entry-history.ts';
export type { ListTrackedTimeInput, ListTrackedTimeOutput } from './list-tracked-time.ts';
export type { ListViewCommentsInput, ListViewCommentsOutput } from './list-view-comments.ts';
export type { ListViewTasksInput, ListViewTasksOutput } from './list-view-tasks.ts';
export type { ListWorkspacesInput, ListWorkspacesOutput } from './list-workspaces.ts';
export type { PostListCommentInput, PostListCommentOutput } from './post-list-comment.ts';
export type { PostTaskCommentInput, PostTaskCommentOutput } from './post-task-comment.ts';
export type { PostViewCommentInput, PostViewCommentOutput } from './post-view-comment.ts';
export type {
	RemoveCustomFieldValueInput,
	RemoveCustomFieldValueOutput,
} from './remove-custom-field-value.ts';
export type { RemoveTagFromTaskInput, RemoveTagFromTaskOutput } from './remove-tag-from-task.ts';
export type { SendChatMessageInput, SendChatMessageOutput } from './send-chat-message.ts';
export type {
	SetCustomFieldValueInput,
	SetCustomFieldValueOutput,
} from './set-custom-field-value.ts';
export type { StartTimeEntryInput, StartTimeEntryOutput } from './start-time-entry.ts';
export type { StopTimeEntryInput, StopTimeEntryOutput } from './stop-time-entry.ts';
export type { UpdateCommentInput, UpdateCommentOutput } from './update-comment.ts';
export type { UpdateMessageInput, UpdateMessageOutput } from './update-message.ts';
export type { UpdateSpaceInput, UpdateSpaceOutput } from './update-space.ts';
export type { UpdateTaskInput, UpdateTaskOutput } from './update-task.ts';
export type { UpdateTimeEntryInput, UpdateTimeEntryOutput } from './update-time-entry.ts';

export const endpoints = (endpointCaller: EndpointCaller) => {
	return {
		addDependency: addDependency.bind({ endpointCaller }),
		addTagToTask: addTagToTask.bind({ endpointCaller }),
		addTrackedTime: addTrackedTime.bind({ endpointCaller }),
		arbitraryCall: arbitraryCall.bind({ endpointCaller }),
		createChecklist: createChecklist.bind({ endpointCaller }),
		createChecklistItem: createChecklistItem.bind({ endpointCaller }),
		createDirectMessageChannel: createDirectMessageChannel.bind({ endpointCaller }),
		createFolder: createFolder.bind({ endpointCaller }),
		createFolderlessList: createFolderlessList.bind({ endpointCaller }),
		createFolderList: createFolderList.bind({ endpointCaller }),
		createGoal: createGoal.bind({ endpointCaller }),
		createSpace: createSpace.bind({ endpointCaller }),
		createSpaceTag: createSpaceTag.bind({ endpointCaller }),
		createTarget: createTarget.bind({ endpointCaller }),
		createTask: createTask.bind({ endpointCaller }),
		createTaskFromTemplate: createTaskFromTemplate.bind({ endpointCaller }),
		createTimeEntry: createTimeEntry.bind({ endpointCaller }),
		deleteChecklist: deleteChecklist.bind({ endpointCaller }),
		deleteChecklistItem: deleteChecklistItem.bind({ endpointCaller }),
		deleteComment: deleteComment.bind({ endpointCaller }),
		deleteDependency: deleteDependency.bind({ endpointCaller }),
		deleteFolder: deleteFolder.bind({ endpointCaller }),
		deleteGoal: deleteGoal.bind({ endpointCaller }),
		deleteList: deleteList.bind({ endpointCaller }),
		deleteMessage: deleteMessage.bind({ endpointCaller }),
		deleteSpace: deleteSpace.bind({ endpointCaller }),
		deleteSpaceTag: deleteSpaceTag.bind({ endpointCaller }),
		deleteTarget: deleteTarget.bind({ endpointCaller }),
		deleteTask: deleteTask.bind({ endpointCaller }),
		deleteTimeEntry: deleteTimeEntry.bind({ endpointCaller }),
		deleteTrackedTime: deleteTrackedTime.bind({ endpointCaller }),
		editChecklist: editChecklist.bind({ endpointCaller }),
		editChecklistItem: editChecklistItem.bind({ endpointCaller }),
		editFolder: editFolder.bind({ endpointCaller }),
		editGoal: editGoal.bind({ endpointCaller }),
		editList: editList.bind({ endpointCaller }),
		editSpaceTag: editSpaceTag.bind({ endpointCaller }),
		editTarget: editTarget.bind({ endpointCaller }),
		editTrackedTime: editTrackedTime.bind({ endpointCaller }),
		getFolder: getFolder.bind({ endpointCaller }),
		getGoal: getGoal.bind({ endpointCaller }),
		getList: getList.bind({ endpointCaller }),
		getSpace: getSpace.bind({ endpointCaller }),
		getTask: getTask.bind({ endpointCaller }),
		getTaskTimeInStatus: getTaskTimeInStatus.bind({ endpointCaller }),
		getTimeEntry: getTimeEntry.bind({ endpointCaller }),
		getView: getView.bind({ endpointCaller }),
		getWorkspace: getWorkspace.bind({ endpointCaller }),
		inviteUserToWorkspace: inviteUserToWorkspace.bind({ endpointCaller }),
		listAccessibleCustomFields: listAccessibleCustomFields.bind({ endpointCaller }),
		listChannelFollowers: listChannelFollowers.bind({ endpointCaller }),
		listChannelMembers: listChannelMembers.bind({ endpointCaller }),
		listChannelMessages: listChannelMessages.bind({ endpointCaller }),
		listFilteredTasks: listFilteredTasks.bind({ endpointCaller }),
		listFolderlessLists: listFolderlessLists.bind({ endpointCaller }),
		listFolderLists: listFolderLists.bind({ endpointCaller }),
		listFolders: listFolders.bind({ endpointCaller }),
		listFolderViews: listFolderViews.bind({ endpointCaller }),
		listGoals: listGoals.bind({ endpointCaller }),
		listListComments: listListComments.bind({ endpointCaller }),
		listListMembers: listListMembers.bind({ endpointCaller }),
		listListViews: listListViews.bind({ endpointCaller }),
		listMessageReactions: listMessageReactions.bind({ endpointCaller }),
		listSpaces: listSpaces.bind({ endpointCaller }),
		listSpaceTags: listSpaceTags.bind({ endpointCaller }),
		listSpaceViews: listSpaceViews.bind({ endpointCaller }),
		listTaskComments: listTaskComments.bind({ endpointCaller }),
		listTaskMembers: listTaskMembers.bind({ endpointCaller }),
		listTasks: listTasks.bind({ endpointCaller }),
		listTaskTemplates: listTaskTemplates.bind({ endpointCaller }),
		listTeamViews: listTeamViews.bind({ endpointCaller }),
		listTimeEntries: listTimeEntries.bind({ endpointCaller }),
		listTimeEntryHistory: listTimeEntryHistory.bind({ endpointCaller }),
		listTrackedTime: listTrackedTime.bind({ endpointCaller }),
		listViewComments: listViewComments.bind({ endpointCaller }),
		listViewTasks: listViewTasks.bind({ endpointCaller }),
		listWorkspaces: listWorkspaces.bind({ endpointCaller }),
		postListComment: postListComment.bind({ endpointCaller }),
		postTaskComment: postTaskComment.bind({ endpointCaller }),
		postViewComment: postViewComment.bind({ endpointCaller }),
		removeCustomFieldValue: removeCustomFieldValue.bind({ endpointCaller }),
		removeTagFromTask: removeTagFromTask.bind({ endpointCaller }),
		sendChatMessage: sendChatMessage.bind({ endpointCaller }),
		setCustomFieldValue: setCustomFieldValue.bind({ endpointCaller }),
		startTimeEntry: startTimeEntry.bind({ endpointCaller }),
		stopTimeEntry: stopTimeEntry.bind({ endpointCaller }),
		updateComment: updateComment.bind({ endpointCaller }),
		updateMessage: updateMessage.bind({ endpointCaller }),
		updateSpace: updateSpace.bind({ endpointCaller }),
		updateTask: updateTask.bind({ endpointCaller }),
		updateTimeEntry: updateTimeEntry.bind({ endpointCaller }),
	};
};

export class ClickupV2Sdk extends BaseEndpointsSdk<ReturnType<typeof endpoints>> {
	constructor(options: EndpointsSdkOptions) {
		super(options, endpoints);
	}
}
