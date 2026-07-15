export type NotificationType =
  | "practice-reminder"
  | "session-completed"
  | "achievement"
  | "premium-update"
  | "system-message";

export interface AppNotification {
  id: string;
  type: NotificationType;
  title: string;
  body: string;
  read: boolean;
  createdAt: string;
}
