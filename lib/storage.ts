"use client";

import type { AppUser, CardDraft } from "@/lib/types";

const userKey = "invitecard:user";
const draftKey = "invitecard:draft";

export function getStoredUser(): AppUser | null {
  if (typeof window === "undefined") return null;
  const raw = window.localStorage.getItem(userKey);
  return raw ? (JSON.parse(raw) as AppUser) : null;
}

export function storeUser(user: AppUser) {
  window.localStorage.setItem(userKey, JSON.stringify(user));
}

export function clearUser() {
  window.localStorage.removeItem(userKey);
}

export function getStoredDraft(): CardDraft | null {
  if (typeof window === "undefined") return null;
  const raw = window.localStorage.getItem(draftKey);
  return raw ? (JSON.parse(raw) as CardDraft) : null;
}

export function storeDraft(draft: CardDraft) {
  window.localStorage.setItem(draftKey, JSON.stringify(draft));
}
