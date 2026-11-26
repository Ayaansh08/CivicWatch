/** Base URL for the CivicWatch backend API. */
/* global __VITE_API_URL__ */
const rawApiUrl =
  (typeof __VITE_API_URL__ !== "undefined" && __VITE_API_URL__) ||
  "http://localhost:8000";

export const API_URL = rawApiUrl.replace(/\/+$/, "");

/** Local storage key used for the authentication token. */
export const TOKEN_KEY = "token";
