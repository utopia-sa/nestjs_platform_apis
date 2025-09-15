export type MessageResponse = {
  message: string;
};

export function createMessageResponse(message: string): MessageResponse {
  return { message };
}
