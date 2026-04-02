export type MessageOrigin = string
export type SystemMessageLevel = string
export type PartialCompactDirection = 'up' | 'down' | string

export type Message = {
  type?: string
  attachment?: {
    type?: string
    name?: string
    [key: string]: unknown
  }
  [key: string]: unknown
}

export type NormalizedMessage = Message
export type UserMessage = Message
export type AssistantMessage = Message
export type AttachmentMessage = Message
export type ProgressMessage = Message
export type RequestStartEvent = Message
export type StreamEvent = Message
export type StopHookInfo = Message
export type SystemMessage = Message
export type TombstoneMessage = Message
export type ToolUseSummaryMessage = Message
export type NormalizedUserMessage = Message
export type NormalizedAssistantMessage = Message
export type HookResultMessage = Message
export type GroupedToolUseMessage = Message
export type CollapsedReadSearchGroup = Message
export type SystemAPIErrorMessage = Message
export type SystemApiMetricsMessage = Message
export type SystemAwaySummaryMessage = Message
export type SystemBridgeStatusMessage = Message
export type SystemCompactBoundaryMessage = Message
export type SystemInformationalMessage = Message
export type SystemLocalCommandMessage = Message
export type SystemMemorySavedMessage = Message
export type SystemMicrocompactBoundaryMessage = Message
export type SystemPermissionRetryMessage = Message
export type SystemScheduledTaskFireMessage = Message
export type SystemStopHookSummaryMessage = Message
export type SystemTurnDurationMessage = Message
export type SystemAgentsKilledMessage = Message
