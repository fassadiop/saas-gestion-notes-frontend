// src/api/notifications.ts

import api from "./axios";

export const getUnreadCount = async () => {
  const res = await api.get("/notifications/unread_count/");
  return res.data;
};