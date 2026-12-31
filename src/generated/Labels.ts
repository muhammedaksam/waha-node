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

export class Labels<SecurityDataType = unknown> extends HttpClient<SecurityDataType> {
  /**
   * No description
   *
   * @tags 🏷️ Labels
   * @name LabelsControllerGetAll
   * @summary Get all labels
   * @request GET:/api/{session}/labels
   * @secure
   */
  labelsControllerGetAll = (session: any, params: RequestParams = {}) =>
    this.request<Label[], any>({
      path: `/api/${session}/labels`,
      method: 'GET',
      secure: true,
      format: 'json',
      ...params,
    })
  /**
   * No description
   *
   * @tags 🏷️ Labels
   * @name LabelsControllerCreate
   * @summary Create a new label
   * @request POST:/api/{session}/labels
   * @secure
   */
  labelsControllerCreate = (session: any, data: LabelBody, params: RequestParams = {}) =>
    this.request<Label, any>({
      path: `/api/${session}/labels`,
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
   * @tags 🏷️ Labels
   * @name LabelsControllerUpdate
   * @summary Update a label
   * @request PUT:/api/{session}/labels/{labelId}
   * @secure
   */
  labelsControllerUpdate = (
    session: any,
    labelId: string,
    data: LabelBody,
    params: RequestParams = {},
  ) =>
    this.request<Label, any>({
      path: `/api/${session}/labels/${labelId}`,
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
   * @tags 🏷️ Labels
   * @name LabelsControllerDelete
   * @summary Delete a label
   * @request DELETE:/api/{session}/labels/{labelId}
   * @secure
   */
  labelsControllerDelete = (session: any, labelId: string, params: RequestParams = {}) =>
    this.request<object, any>({
      path: `/api/${session}/labels/${labelId}`,
      method: 'DELETE',
      secure: true,
      format: 'json',
      ...params,
    })
  /**
   * No description
   *
   * @tags 🏷️ Labels
   * @name LabelsControllerGetChatLabels
   * @summary Get labels for the chat
   * @request GET:/api/{session}/labels/chats/{chatId}
   * @secure
   */
  labelsControllerGetChatLabels = (session: any, chatId: string, params: RequestParams = {}) =>
    this.request<Label[], any>({
      path: `/api/${session}/labels/chats/${chatId}`,
      method: 'GET',
      secure: true,
      format: 'json',
      ...params,
    })
  /**
   * No description
   *
   * @tags 🏷️ Labels
   * @name LabelsControllerPutChatLabels
   * @summary Save labels for the chat
   * @request PUT:/api/{session}/labels/chats/{chatId}
   * @secure
   */
  labelsControllerPutChatLabels = (
    session: any,
    chatId: string,
    data: SetLabelsRequest,
    params: RequestParams = {},
  ) =>
    this.request<void, any>({
      path: `/api/${session}/labels/chats/${chatId}`,
      method: 'PUT',
      body: data,
      secure: true,
      type: ContentType.Json,
      ...params,
    })
  /**
   * No description
   *
   * @tags 🏷️ Labels
   * @name LabelsControllerGetChatsByLabel
   * @summary Get chats by label
   * @request GET:/api/{session}/labels/{labelId}/chats
   * @secure
   */
  labelsControllerGetChatsByLabel = (session: any, labelId: string, params: RequestParams = {}) =>
    this.request<void, any>({
      path: `/api/${session}/labels/${labelId}/chats`,
      method: 'GET',
      secure: true,
      ...params,
    })
}
