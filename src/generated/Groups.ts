/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/*
 * ---------------------------------------------------------------
 * ## THIS FILE WAS GENERATED VIA SWAGGER-TYPESCRIPT-API        ##
 * ##                                                           ##
 * ## AUTHOR: acacode                                           ##
 * ## SOURCE: https://github.com/acacode/swagger-typescript-api ##
 * ---------------------------------------------------------------
 */

import type { AxiosRequestConfig, AxiosResponse } from 'axios'
import { HttpClient, RequestParams, ContentType, HttpResponse } from './http-client'
import {
  WAHAPresenceStatus,
  WebhookEvent,
  Base64File,
  QRCodeValue,
  RequestCodeRequest,
  PasskeyAllowedCredential,
  PasskeyChallenge,
  PasskeyAssertionResponseData,
  PasskeyAssertionRequest,
  PasskeyConfirmationResponse,
  SessionActionsDTO,
  ApiKeyRequest,
  ApiKeyDTO,
  ScopedApiKeyRequest,
  PhoneNumbersCacheConfig,
  ArgentinePhoneNumbersAppConfig,
  BrazilianPhoneNumbersAppConfig,
  PhoneNumbersRuleConfig,
  PhoneNumbersAppConfig,
  CallsAppChannelConfig,
  CallsAppConfig,
  ChatWootCommandsConfig,
  ChatWootConversationsConfig,
  ChatWootAppConfig,
  McpAppConfig,
  MexicanPhoneNumbersAppConfig,
  App,
  ReachoutTimelockData,
  MessageCappingData,
  MeInfo,
  ProxyConfig,
  IgnoreConfig,
  ClientSessionConfig,
  NowebStoreConfig,
  NowebConfig,
  GowsStorageConfig,
  GowsConfig,
  WebjsConfig,
  HmacConfiguration,
  RetriesConfiguration,
  CustomHeader,
  WebhookConfig,
  SessionConfig,
  SessionInfo,
  SessionEngineInfo,
  SessionDetailedInfo,
  SessionCreateRequest,
  SessionDTO,
  SessionUpdateRequest,
  SessionLogoutAppsOptions,
  SessionLogoutRequest,
  SessionStartDeprecatedRequest,
  SessionStopDeprecatedRequest,
  SessionLogoutDeprecatedRequest,
  ProxyInfo,
  SessionProxyConnectRequest,
  ProxyProbeError,
  ProxyConnectResult,
  SessionProxyHttpRequest,
  ProxyHttpResult,
  SessionProxyExitIpRequest,
  ProxyExitIpResult,
  SessionProxyWebSocketRequest,
  ProxyWebSocketResult,
  ProxyRequest,
  ProxyConnectRequest,
  ProxyHttpRequest,
  ProxyExitIpRequest,
  ProxyWebSocketRequest,
  MyProfile,
  ProfileNameRequest,
  Result,
  ProfileStatusRequest,
  RemoteFile,
  BinaryFile,
  ProfilePictureRequest,
  MessageTextRequest,
  S3MediaData,
  WAMedia,
  WALocation,
  ReplyToMessage,
  WAMessage,
  MessageImageRequest,
  MessageFileRequest,
  VoiceBinaryFile,
  VoiceRemoteFile,
  MessageVoiceRequest,
  VideoRemoteFile,
  VideoBinaryFile,
  MessageVideoRequest,
  MessageStickerRequest,
  FileURL,
  FileContent,
  LinkPreviewData,
  MessageLinkCustomPreviewRequest,
  Button,
  SendButtonsRequest,
  Row,
  Section,
  SendListMessage,
  SendListRequest,
  PixKeyRequest,
  PixChargeItem,
  PixChargeRequest,
  MessageForwardRequest,
  SendSeenRequest,
  ChatRequest,
  MessageReactionRequest,
  MessageStarRequest,
  MessagePoll,
  MessagePollRequest,
  MessagePollVoteRequest,
  MessageLocationRequest,
  Contact,
  VCardContact,
  MessageContactVcardRequest,
  MessageButtonReply,
  WANumberExistResult,
  MessageReplyRequest,
  MessageLinkPreviewRequest,
  NewMessageIDResponse,
  ChatSummary,
  GetChatsOverviewParams,
  OverviewFilter,
  OverviewBodyRequest,
  ChatPictureResponse,
  ReadChatMessagesResponse,
  PinMessageRequest,
  EditMessageRequest,
  RejectCallRequest,
  Channel,
  CreateChannelRequest,
  ChannelMessage,
  ChannelSearchByView,
  ChannelPagination,
  ChannelPublicInfo,
  ChannelListResult,
  ChannelSearchByText,
  ChannelView,
  ChannelCountry,
  ChannelCategory,
  StatusPrivacy,
  TextStatus,
  ImageStatus,
  VoiceStatus,
  VideoStatus,
  DeleteStatusRequest,
  Label,
  LabelBody,
  LabelID,
  SetLabelsRequest,
  ContactRequest,
  ContactUpdateBody,
  LidToPhoneNumber,
  CountResponse,
  Participant,
  CreateGroupRequest,
  JoinGroupRequest,
  JoinGroupResponse,
  DescriptionRequest,
  SubjectRequest,
  SettingsSecurityChangeInfo,
  SettingsMemberAddMode,
  SettingsMemberShareHistoryMode,
  SettingsMembershipApproval,
  GroupJoinRequest,
  ParticipantsRequest,
  GroupJoinRequestResult,
  GroupParticipant,
  GroupParticipantTag,
  GroupMemberTagRequest,
  WAHASessionPresence,
  WAHAPresenceData,
  WAHAChatPresences,
  EventLocation,
  EventMessage,
  EventMessageRequest,
  PingResponse,
  WAHAEnvironment,
  WorkerInfo,
  ServerStatusResponse,
  StopRequest,
  StopResponse,
  VoiceFileDTO,
  VideoFileDTO,
  SessionStatusPoint,
  WASessionStatusBody,
  WAHAWebhookSessionStatus,
  WAHAWebhookMessage,
  WAReaction,
  WAMessageReaction,
  WAHAWebhookMessageReaction,
  WAHAWebhookMessageAny,
  WAMessageAckBody,
  WAHAWebhookMessageAck,
  WAHAWebhookMessageAckGroup,
  WAMessageRevokedBody,
  WAHAWebhookMessageRevoked,
  WAMessageEditedBody,
  WAHAWebhookMessageEdited,
  GroupInfo,
  GroupV2JoinEvent,
  WebhookGroupV2Join,
  GroupId,
  GroupV2LeaveEvent,
  WebhookGroupV2Leave,
  GroupV2UpdateEvent,
  WebhookGroupV2Update,
  GroupV2ParticipantsEvent,
  WebhookGroupV2Participants,
  GroupV2ParticipantsJoinRequestEvent,
  WebhookGroupV2ParticipantsJoinRequest,
  GroupParticipantId,
  GroupV2ParticipantsTagEvent,
  WebhookGroupV2ParticipantsTag,
  WAHAWebhookPresenceUpdate,
  PollVote,
  MessageDestination,
  PollVotePayload,
  WAHAWebhookPollVote,
  WAHAWebhookPollVoteFailed,
  ChatArchiveEvent,
  WAHAWebhookChatArchive,
  CallData,
  WAHAWebhookCallReceived,
  WAHAWebhookCallAccepted,
  WAHAWebhookCallRejected,
  WAHAWebhookLabelUpsert,
  WAHAWebhookLabelDeleted,
  LabelChatAssociation,
  WAHAWebhookLabelChatAdded,
  WAHAWebhookLabelChatDeleted,
  EventResponse,
  EventResponsePayload,
  WAHAWebhookEventResponse,
  WAHAWebhookEventResponseFailed,
  EnginePayload,
  WAHAWebhookEngineEvent,
  WAHAWebhookGroupJoin,
  WAHAWebhookGroupLeave,
  WAHAWebhookStateChange,
} from './data-contracts'

export class Groups<SecurityDataType = unknown> extends HttpClient<SecurityDataType> {
  /**
   * No description
   *
   * @tags 👥 Groups
   * @name GroupsControllerCreateGroup
   * @summary Create a new group.
   * @request POST:/api/{session}/groups
   * @secure
   */
  groupsControllerCreateGroup = (
    session: any,
    data: CreateGroupRequest,
    params: RequestParams = {},
  ) =>
    this.request<void, any>({
      path: `/api/${session}/groups`,
      method: 'POST',
      body: data,
      secure: true,
      type: ContentType.Json,
      ...params,
    })
  /**
   * No description
   *
   * @tags 👥 Groups
   * @name GroupsControllerGetGroups
   * @summary Get all groups.
   * @request GET:/api/{session}/groups
   * @secure
   */
  groupsControllerGetGroups = (
    session: any,
    query?: {
      /** Sort by field */
      sortBy?: 'id' | 'subject'
      /** Sort order - <b>desc</b>ending (Z => A, New first) or <b>asc</b>ending (A => Z, Old first) */
      sortOrder?: 'desc' | 'asc'
      limit?: number
      offset?: number
      /** Exclude fields */
      exclude?: ('' | 'participants')[]
    },
    params: RequestParams = {},
  ) =>
    this.request<object, any>({
      path: `/api/${session}/groups`,
      method: 'GET',
      query: query,
      secure: true,
      format: 'json',
      ...params,
    })
  /**
   * No description
   *
   * @tags 👥 Groups
   * @name GroupsControllerJoinInfoGroup
   * @summary Get info about the group before joining.
   * @request GET:/api/{session}/groups/join-info
   * @secure
   */
  groupsControllerJoinInfoGroup = (
    session: any,
    query: {
      /**
       * Group code (123) or url (https://chat.whatsapp.com/123)
       * @example "https://chat.whatsapp.com/1234567890abcdef"
       */
      code: string
    },
    params: RequestParams = {},
  ) =>
    this.request<object, any>({
      path: `/api/${session}/groups/join-info`,
      method: 'GET',
      query: query,
      secure: true,
      format: 'json',
      ...params,
    })
  /**
   * No description
   *
   * @tags 👥 Groups
   * @name GroupsControllerJoinGroup
   * @summary Join group via code
   * @request POST:/api/{session}/groups/join
   * @secure
   */
  groupsControllerJoinGroup = (session: any, data: JoinGroupRequest, params: RequestParams = {}) =>
    this.request<JoinGroupResponse, any>({
      path: `/api/${session}/groups/join`,
      method: 'POST',
      body: data,
      secure: true,
      type: ContentType.Json,
      format: 'json',
      ...params,
    })
  /**
   * No description
   *
   * @tags 👥 Groups
   * @name GroupsControllerGetGroupsCount
   * @summary Get the number of groups.
   * @request GET:/api/{session}/groups/count
   * @secure
   */
  groupsControllerGetGroupsCount = (session: any, params: RequestParams = {}) =>
    this.request<CountResponse, any>({
      path: `/api/${session}/groups/count`,
      method: 'GET',
      secure: true,
      format: 'json',
      ...params,
    })
  /**
   * No description
   *
   * @tags 👥 Groups
   * @name GroupsControllerRefreshGroups
   * @summary Refresh groups from the server.
   * @request POST:/api/{session}/groups/refresh
   * @secure
   */
  groupsControllerRefreshGroups = (session: any, params: RequestParams = {}) =>
    this.request<void, any>({
      path: `/api/${session}/groups/refresh`,
      method: 'POST',
      secure: true,
      ...params,
    })
  /**
   * No description
   *
   * @tags 👥 Groups
   * @name GroupsControllerGetGroup
   * @summary Get the group.
   * @request GET:/api/{session}/groups/{id}
   * @secure
   */
  groupsControllerGetGroup = (session: any, id: string, params: RequestParams = {}) =>
    this.request<void, any>({
      path: `/api/${session}/groups/${id}`,
      method: 'GET',
      secure: true,
      ...params,
    })
  /**
   * No description
   *
   * @tags 👥 Groups
   * @name GroupsControllerDeleteGroup
   * @summary Delete the group.
   * @request DELETE:/api/{session}/groups/{id}
   * @secure
   */
  groupsControllerDeleteGroup = (session: any, id: string, params: RequestParams = {}) =>
    this.request<void, any>({
      path: `/api/${session}/groups/${id}`,
      method: 'DELETE',
      secure: true,
      ...params,
    })
  /**
   * No description
   *
   * @tags 👥 Groups
   * @name GroupsControllerLeaveGroup
   * @summary Leave the group.
   * @request POST:/api/{session}/groups/{id}/leave
   * @secure
   */
  groupsControllerLeaveGroup = (session: any, id: string, params: RequestParams = {}) =>
    this.request<void, any>({
      path: `/api/${session}/groups/${id}/leave`,
      method: 'POST',
      secure: true,
      ...params,
    })
  /**
   * No description
   *
   * @tags 👥 Groups
   * @name GroupsControllerGetChatPicture
   * @summary Get group picture
   * @request GET:/api/{session}/groups/{id}/picture
   * @secure
   */
  groupsControllerGetChatPicture = (
    session: any,
    id: string,
    query?: {
      /**
       * Refresh the picture from the server (24h cache by default). Do not refresh if not needed, you can get rate limit error
       * @default false
       * @example false
       */
      refresh?: boolean
    },
    params: RequestParams = {},
  ) =>
    this.request<ChatPictureResponse, any>({
      path: `/api/${session}/groups/${id}/picture`,
      method: 'GET',
      query: query,
      secure: true,
      format: 'json',
      ...params,
    })
  /**
   * No description
   *
   * @tags 👥 Groups
   * @name GroupsControllerSetPicture
   * @summary Set group picture
   * @request PUT:/api/{session}/groups/{id}/picture
   * @secure
   */
  groupsControllerSetPicture = (
    id: string,
    session: any,
    data: ProfilePictureRequest,
    params: RequestParams = {},
  ) =>
    this.request<Result, any>({
      path: `/api/${session}/groups/${id}/picture`,
      method: 'PUT',
      body: data,
      secure: true,
      type: ContentType.Json,
      format: 'json',
      ...params,
    })
  /**
   * No description
   *
   * @tags 👥 Groups
   * @name GroupsControllerDeletePicture
   * @summary Delete group picture
   * @request DELETE:/api/{session}/groups/{id}/picture
   * @secure
   */
  groupsControllerDeletePicture = (id: string, session: any, params: RequestParams = {}) =>
    this.request<Result, any>({
      path: `/api/${session}/groups/${id}/picture`,
      method: 'DELETE',
      secure: true,
      format: 'json',
      ...params,
    })
  /**
   * @description Returns "true" if the subject was properly updated. This can return "false" if the user does not have the necessary permissions.
   *
   * @tags 👥 Groups
   * @name GroupsControllerSetDescription
   * @summary Updates the group description.
   * @request PUT:/api/{session}/groups/{id}/description
   * @secure
   */
  groupsControllerSetDescription = (
    session: any,
    id: string,
    data: DescriptionRequest,
    params: RequestParams = {},
  ) =>
    this.request<void, any>({
      path: `/api/${session}/groups/${id}/description`,
      method: 'PUT',
      body: data,
      secure: true,
      type: ContentType.Json,
      ...params,
    })
  /**
   * @description Returns "true" if the subject was properly updated. This can return "false" if the user does not have the necessary permissions.
   *
   * @tags 👥 Groups
   * @name GroupsControllerSetSubject
   * @summary Updates the group subject
   * @request PUT:/api/{session}/groups/{id}/subject
   * @secure
   */
  groupsControllerSetSubject = (
    session: any,
    id: string,
    data: SubjectRequest,
    params: RequestParams = {},
  ) =>
    this.request<void, any>({
      path: `/api/${session}/groups/${id}/subject`,
      method: 'PUT',
      body: data,
      secure: true,
      type: ContentType.Json,
      ...params,
    })
  /**
   * @description You can allow only admins to edit group info (title, description, photo).
   *
   * @tags 👥 Groups
   * @name GroupsControllerSetInfoAdminOnly
   * @summary Updates the group "info admin only" settings.
   * @request PUT:/api/{session}/groups/{id}/settings/security/info-admin-only
   * @secure
   */
  groupsControllerSetInfoAdminOnly = (
    session: any,
    id: string,
    data: SettingsSecurityChangeInfo,
    params: RequestParams = {},
  ) =>
    this.request<void, any>({
      path: `/api/${session}/groups/${id}/settings/security/info-admin-only`,
      method: 'PUT',
      body: data,
      secure: true,
      type: ContentType.Json,
      ...params,
    })
  /**
   * @description You can allow only admins to edit group info (title, description, photo).
   *
   * @tags 👥 Groups
   * @name GroupsControllerGetInfoAdminOnly
   * @summary Get the group's 'info admin only' settings.
   * @request GET:/api/{session}/groups/{id}/settings/security/info-admin-only
   * @secure
   */
  groupsControllerGetInfoAdminOnly = (session: any, id: string, params: RequestParams = {}) =>
    this.request<SettingsSecurityChangeInfo, any>({
      path: `/api/${session}/groups/${id}/settings/security/info-admin-only`,
      method: 'GET',
      secure: true,
      format: 'json',
      ...params,
    })
  /**
   * @description Updates the group settings to only allow admins to send messages.
   *
   * @tags 👥 Groups
   * @name GroupsControllerSetMessagesAdminOnly
   * @summary Update settings - who can send messages
   * @request PUT:/api/{session}/groups/{id}/settings/security/messages-admin-only
   * @secure
   */
  groupsControllerSetMessagesAdminOnly = (
    session: any,
    id: string,
    data: SettingsSecurityChangeInfo,
    params: RequestParams = {},
  ) =>
    this.request<void, any>({
      path: `/api/${session}/groups/${id}/settings/security/messages-admin-only`,
      method: 'PUT',
      body: data,
      secure: true,
      type: ContentType.Json,
      ...params,
    })
  /**
   * @description The group settings to only allow admins to send messages.
   *
   * @tags 👥 Groups
   * @name GroupsControllerGetMessagesAdminOnly
   * @summary Get settings - who can send messages
   * @request GET:/api/{session}/groups/{id}/settings/security/messages-admin-only
   * @secure
   */
  groupsControllerGetMessagesAdminOnly = (session: any, id: string, params: RequestParams = {}) =>
    this.request<SettingsSecurityChangeInfo, any>({
      path: `/api/${session}/groups/${id}/settings/security/messages-admin-only`,
      method: 'GET',
      secure: true,
      format: 'json',
      ...params,
    })
  /**
   * @description Updates the group settings for who can add new members to the group - all members or admins only.
   *
   * @tags 👥 Groups
   * @name GroupsControllerSetMemberAddMode
   * @summary Update settings - who can add new members
   * @request PUT:/api/{session}/groups/{id}/settings/security/member-add-mode
   * @secure
   */
  groupsControllerSetMemberAddMode = (
    session: any,
    id: string,
    data: SettingsMemberAddMode,
    params: RequestParams = {},
  ) =>
    this.request<void, any>({
      path: `/api/${session}/groups/${id}/settings/security/member-add-mode`,
      method: 'PUT',
      body: data,
      secure: true,
      type: ContentType.Json,
      ...params,
    })
  /**
   * @description The group settings for who can add new members to the group - all members or admins only.
   *
   * @tags 👥 Groups
   * @name GroupsControllerGetMemberAddMode
   * @summary Get settings - who can add new members
   * @request GET:/api/{session}/groups/{id}/settings/security/member-add-mode
   * @secure
   */
  groupsControllerGetMemberAddMode = (session: any, id: string, params: RequestParams = {}) =>
    this.request<SettingsMemberAddMode, any>({
      path: `/api/${session}/groups/${id}/settings/security/member-add-mode`,
      method: 'GET',
      secure: true,
      format: 'json',
      ...params,
    })
  /**
   * @description Updates the group settings for whether members can share message history with new members, or only admins can.
   *
   * @tags 👥 Groups
   * @name GroupsControllerSetMemberShareHistoryMode
   * @summary Update settings - members can send message history to new members
   * @request PUT:/api/{session}/groups/{id}/settings/security/member-share-history-mode
   * @secure
   */
  groupsControllerSetMemberShareHistoryMode = (
    session: any,
    id: string,
    data: SettingsMemberShareHistoryMode,
    params: RequestParams = {},
  ) =>
    this.request<boolean, any>({
      path: `/api/${session}/groups/${id}/settings/security/member-share-history-mode`,
      method: 'PUT',
      body: data,
      secure: true,
      type: ContentType.Json,
      format: 'json',
      ...params,
    })
  /**
   * @description The group settings for whether members can share message history with new members, or only admins can.
   *
   * @tags 👥 Groups
   * @name GroupsControllerGetMemberShareHistoryMode
   * @summary Get settings - members can send message history to new members
   * @request GET:/api/{session}/groups/{id}/settings/security/member-share-history-mode
   * @secure
   */
  groupsControllerGetMemberShareHistoryMode = (
    session: any,
    id: string,
    params: RequestParams = {},
  ) =>
    this.request<SettingsMemberShareHistoryMode, any>({
      path: `/api/${session}/groups/${id}/settings/security/member-share-history-mode`,
      method: 'GET',
      secure: true,
      format: 'json',
      ...params,
    })
  /**
   * @description Enables or disables admin approval for users requesting to join the group.
   *
   * @tags 👥 Groups
   * @name GroupsControllerSetMembershipApprovalMode
   * @summary Update settings - approve new members
   * @request PUT:/api/{session}/groups/{id}/settings/security/membership-approval
   * @secure
   */
  groupsControllerSetMembershipApprovalMode = (
    session: any,
    id: string,
    data: SettingsMembershipApproval,
    params: RequestParams = {},
  ) =>
    this.request<boolean, any>({
      path: `/api/${session}/groups/${id}/settings/security/membership-approval`,
      method: 'PUT',
      body: data,
      secure: true,
      type: ContentType.Json,
      format: 'json',
      ...params,
    })
  /**
   * @description Returns whether admin approval is required for users requesting to join the group.
   *
   * @tags 👥 Groups
   * @name GroupsControllerGetMembershipApprovalMode
   * @summary Get settings - approve new members
   * @request GET:/api/{session}/groups/{id}/settings/security/membership-approval
   * @secure
   */
  groupsControllerGetMembershipApprovalMode = (
    session: any,
    id: string,
    params: RequestParams = {},
  ) =>
    this.request<SettingsMembershipApproval, any>({
      path: `/api/${session}/groups/${id}/settings/security/membership-approval`,
      method: 'GET',
      secure: true,
      format: 'json',
      ...params,
    })
  /**
   * No description
   *
   * @tags 👥 Groups
   * @name GroupsControllerGetGroupJoinRequests
   * @summary Get pending requests to join the group
   * @request GET:/api/{session}/groups/{id}/participants/join-requests
   * @secure
   */
  groupsControllerGetGroupJoinRequests = (session: any, id: string, params: RequestParams = {}) =>
    this.request<GroupJoinRequest[], any>({
      path: `/api/${session}/groups/${id}/participants/join-requests`,
      method: 'GET',
      secure: true,
      format: 'json',
      ...params,
    })
  /**
   * No description
   *
   * @tags 👥 Groups
   * @name GroupsControllerApproveGroupJoinRequests
   * @summary Approve pending requests to join the group
   * @request POST:/api/{session}/groups/{id}/participants/join-requests/approve
   * @secure
   */
  groupsControllerApproveGroupJoinRequests = (
    session: any,
    id: string,
    data: ParticipantsRequest,
    params: RequestParams = {},
  ) =>
    this.request<GroupJoinRequestResult[], any>({
      path: `/api/${session}/groups/${id}/participants/join-requests/approve`,
      method: 'POST',
      body: data,
      secure: true,
      type: ContentType.Json,
      format: 'json',
      ...params,
    })
  /**
   * No description
   *
   * @tags 👥 Groups
   * @name GroupsControllerRejectGroupJoinRequests
   * @summary Reject pending requests to join the group
   * @request POST:/api/{session}/groups/{id}/participants/join-requests/reject
   * @secure
   */
  groupsControllerRejectGroupJoinRequests = (
    session: any,
    id: string,
    data: ParticipantsRequest,
    params: RequestParams = {},
  ) =>
    this.request<GroupJoinRequestResult[], any>({
      path: `/api/${session}/groups/${id}/participants/join-requests/reject`,
      method: 'POST',
      body: data,
      secure: true,
      type: ContentType.Json,
      format: 'json',
      ...params,
    })
  /**
   * No description
   *
   * @tags 👥 Groups
   * @name GroupsControllerGetInviteCode
   * @summary Gets the invite code for the group.
   * @request GET:/api/{session}/groups/{id}/invite-code
   * @secure
   */
  groupsControllerGetInviteCode = (session: any, id: string, params: RequestParams = {}) =>
    this.request<string, any>({
      path: `/api/${session}/groups/${id}/invite-code`,
      method: 'GET',
      secure: true,
      format: 'json',
      ...params,
    })
  /**
   * No description
   *
   * @tags 👥 Groups
   * @name GroupsControllerRevokeInviteCode
   * @summary Invalidates the current group invite code and generates a new one.
   * @request POST:/api/{session}/groups/{id}/invite-code/revoke
   * @secure
   */
  groupsControllerRevokeInviteCode = (session: any, id: string, params: RequestParams = {}) =>
    this.request<string, any>({
      path: `/api/${session}/groups/${id}/invite-code/revoke`,
      method: 'POST',
      secure: true,
      format: 'json',
      ...params,
    })
  /**
   * No description
   *
   * @tags 👥 Groups
   * @name GroupsControllerGetParticipants
   * @summary Get participants
   * @request GET:/api/{session}/groups/{id}/participants
   * @secure
   */
  groupsControllerGetParticipants = (session: any, id: string, params: RequestParams = {}) =>
    this.request<void, any>({
      path: `/api/${session}/groups/${id}/participants`,
      method: 'GET',
      secure: true,
      ...params,
    })
  /**
   * No description
   *
   * @tags 👥 Groups
   * @name GroupsControllerGetGroupParticipants
   * @summary Get group participants.
   * @request GET:/api/{session}/groups/{id}/participants/v2
   * @secure
   */
  groupsControllerGetGroupParticipants = (session: any, id: string, params: RequestParams = {}) =>
    this.request<GroupParticipant[], any>({
      path: `/api/${session}/groups/${id}/participants/v2`,
      method: 'GET',
      secure: true,
      format: 'json',
      ...params,
    })
  /**
   * @description Tags the participants set for themselves in the group. Only members with a tag are listed.
   *
   * @tags 👥 Groups
   * @name GroupsControllerGetGroupParticipantTags
   * @summary Get member tags
   * @request GET:/api/{session}/groups/{id}/participants/v2/tags
   * @secure
   */
  groupsControllerGetGroupParticipantTags = (
    session: any,
    id: string,
    params: RequestParams = {},
  ) =>
    this.request<GroupParticipantTag[], any>({
      path: `/api/${session}/groups/${id}/participants/v2/tags`,
      method: 'GET',
      secure: true,
      format: 'json',
      ...params,
    })
  /**
   * @description Returns tag: null when you have no tag in the group.
   *
   * @tags 👥 Groups
   * @name GroupsControllerGetMyGroupParticipantTag
   * @summary Get my member tag in the group
   * @request GET:/api/{session}/groups/{id}/participants/v2/tags/my
   * @secure
   */
  groupsControllerGetMyGroupParticipantTag = (
    session: any,
    id: string,
    params: RequestParams = {},
  ) =>
    this.request<GroupParticipantTag, any>({
      path: `/api/${session}/groups/${id}/participants/v2/tags/my`,
      method: 'GET',
      secure: true,
      format: 'json',
      ...params,
    })
  /**
   * @description Sets the tag shown next to your name in the group participants list. Members can only tag themselves. Send an empty or null tag to remove it.
   *
   * @tags 👥 Groups
   * @name GroupsControllerSetGroupMemberTag
   * @summary Set my member tag in the group
   * @request PUT:/api/{session}/groups/{id}/participants/v2/tags/my
   * @secure
   */
  groupsControllerSetGroupMemberTag = (
    session: any,
    id: string,
    data: GroupMemberTagRequest,
    params: RequestParams = {},
  ) =>
    this.request<boolean, any>({
      path: `/api/${session}/groups/${id}/participants/v2/tags/my`,
      method: 'PUT',
      body: data,
      secure: true,
      type: ContentType.Json,
      format: 'json',
      ...params,
    })
  /**
   * @description Returns tag: null when the participant has no tag. Use the participant id as reported in messages and participants (@lid in most groups).
   *
   * @tags 👥 Groups
   * @name GroupsControllerGetGroupParticipantTag
   * @summary Get member tag of one participant
   * @request GET:/api/{session}/groups/{id}/participants/v2/tags/{participantId}
   * @secure
   */
  groupsControllerGetGroupParticipantTag = (
    session: any,
    id: string,
    participantId: string,
    params: RequestParams = {},
  ) =>
    this.request<GroupParticipantTag, any>({
      path: `/api/${session}/groups/${id}/participants/v2/tags/${participantId}`,
      method: 'GET',
      secure: true,
      format: 'json',
      ...params,
    })
  /**
   * No description
   *
   * @tags 👥 Groups
   * @name GroupsControllerAddParticipants
   * @summary Add participants
   * @request POST:/api/{session}/groups/{id}/participants/add
   * @secure
   */
  groupsControllerAddParticipants = (
    session: any,
    id: string,
    data: ParticipantsRequest,
    params: RequestParams = {},
  ) =>
    this.request<void, any>({
      path: `/api/${session}/groups/${id}/participants/add`,
      method: 'POST',
      body: data,
      secure: true,
      type: ContentType.Json,
      ...params,
    })
  /**
   * No description
   *
   * @tags 👥 Groups
   * @name GroupsControllerRemoveParticipants
   * @summary Remove participants
   * @request POST:/api/{session}/groups/{id}/participants/remove
   * @secure
   */
  groupsControllerRemoveParticipants = (
    session: any,
    id: string,
    data: ParticipantsRequest,
    params: RequestParams = {},
  ) =>
    this.request<void, any>({
      path: `/api/${session}/groups/${id}/participants/remove`,
      method: 'POST',
      body: data,
      secure: true,
      type: ContentType.Json,
      ...params,
    })
  /**
   * No description
   *
   * @tags 👥 Groups
   * @name GroupsControllerPromoteToAdmin
   * @summary Promote participants to admin users.
   * @request POST:/api/{session}/groups/{id}/admin/promote
   * @secure
   */
  groupsControllerPromoteToAdmin = (
    session: any,
    id: string,
    data: ParticipantsRequest,
    params: RequestParams = {},
  ) =>
    this.request<void, any>({
      path: `/api/${session}/groups/${id}/admin/promote`,
      method: 'POST',
      body: data,
      secure: true,
      type: ContentType.Json,
      ...params,
    })
  /**
   * No description
   *
   * @tags 👥 Groups
   * @name GroupsControllerDemoteToAdmin
   * @summary Demotes participants to regular users.
   * @request POST:/api/{session}/groups/{id}/admin/demote
   * @secure
   */
  groupsControllerDemoteToAdmin = (
    session: any,
    id: string,
    data: ParticipantsRequest,
    params: RequestParams = {},
  ) =>
    this.request<void, any>({
      path: `/api/${session}/groups/${id}/admin/demote`,
      method: 'POST',
      body: data,
      secure: true,
      type: ContentType.Json,
      ...params,
    })
}
