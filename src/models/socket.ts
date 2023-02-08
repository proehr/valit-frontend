export interface SocketMessage {
  messageType: SocketMessageType;
  participant: number;
}

export const SOCKET_MESSAGE_TYPE = {
  NEW_PARTICIPANT: "NEW_PARTICIPANT",
  PARTICIPANT_LEFT: "PARTICIPANT_LEFT",
  AUDIO_NOT_OK: "AUDIO_NOT_OK",
  AUDIO_OK: "AUDIO_OK",
  SPEED_NOT_OKAY: "SPEED_NOT_OKAY",
  SPEED_OK: "SPEED_OK",
  SURVEY_A: "SURVEY_A",
  SURVEY_B: "SURVEY_B",
  SURVEY_C: "SURVEY_C",
  SURVEY_D: "SURVEY_D",
} as const;

export type SocketMessageType =
  typeof SOCKET_MESSAGE_TYPE[keyof typeof SOCKET_MESSAGE_TYPE];
