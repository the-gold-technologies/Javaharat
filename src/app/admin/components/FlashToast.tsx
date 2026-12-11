"use client";

import { useEffect, useRef } from "react";
import { useToast } from "./Toast";

export default function FlashToast({
  message,
  clearUrl,
}: {
  message: string | null;
  clearUrl: string;
}) {
  const toast = useToast();
  const fired = useRef(false);

  useEffect(() => {
    if (!message || fired.current) return;
    fired.current = true;
    toast.success(message);
    window.history.replaceState(null, "", clearUrl);
  }, [message, clearUrl, toast]);

  return null;
}
