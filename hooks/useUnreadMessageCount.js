import { useEffect, useState, useCallback } from "react";
import { apiGet } from "../api/client";
import { onMessage } from "../api/socket";

export function useUnreadMessageCount() {
  const [count, setCount] = useState(0);

  const refresh = useCallback(() => {
    apiGet("/messages/unread-count")
      .then(({ count }) => setCount(count))
      .catch(() => {});
  }, []);

  useEffect(() => {
    refresh();
    return onMessage(refresh);
  }, [refresh]);

  return count;
}
