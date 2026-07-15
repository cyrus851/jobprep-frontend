import { AppNotification } from "@/types";

function hoursAgo(hours: number): string {
  return new Date(Date.now() - 1000 * 60 * 60 * hours).toISOString();
}

export const mockNotifications: AppNotification[] = [
  {
    id: "notif_1",
    type: "practice-reminder",
    title: "Time to practice!",
    body: "You haven't practiced today. Keep your 5-day streak alive.",
    read: false,
    createdAt: hoursAgo(1),
  },
  {
    id: "notif_2",
    type: "session-completed",
    title: "Session complete",
    body: "You scored 82% on your Behavioral practice session.",
    read: false,
    createdAt: hoursAgo(20),
  },
  {
    id: "notif_3",
    type: "achievement",
    title: "Achievement unlocked",
    body: "You earned the \"On a Roll\" badge for a 5-day streak.",
    read: true,
    createdAt: hoursAgo(24),
  },
  {
    id: "notif_4",
    type: "premium-update",
    title: "Unlock unlimited practice",
    body: "Upgrade to Pro for unlimited sessions and CV exports.",
    read: true,
    createdAt: hoursAgo(48),
  },
  {
    id: "notif_5",
    type: "system-message",
    title: "Welcome to JobPrep",
    body: "Complete your profile to get personalized question recommendations.",
    read: true,
    createdAt: hoursAgo(96),
  },
];
