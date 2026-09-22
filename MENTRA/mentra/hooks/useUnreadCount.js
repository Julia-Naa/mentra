import { useEffect, useState, useCallback } from "react";
import { apiGet } from "../api/client";
import { onNotification, onMessage } from "../api/socket";

export function useUnreadCount() {
  const [count, setCount] = useState(0);

  const refresh = useCallback(() => {
    apiGet("/notifications/unread-count")
      .then(({ count }) => setCount(count))
      .catch(() => {});
  }, []);

  useEffect(() => {
    refresh();
    const offNotification = onNotification(refresh);
    const offMessage = onMessage(refresh);
    return () => {
      offNotification();
      offMessage();
    };
  }, [refresh]);

  return count;
}
