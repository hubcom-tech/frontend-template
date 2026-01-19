'use client'

import { SessionKeyValueStore } from "@/stores/SessionKeyValueStore";

export const useSessionKeyValueStore = () => {
  const store = new SessionKeyValueStore();
  return store;
}