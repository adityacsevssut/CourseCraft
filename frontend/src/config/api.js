const DEFAULT_API_BASE = import.meta.env.DEV
  ? "http://localhost:4000"
  : "https://coursecraft-backend-gjbh.onrender.com";

/**
 * Centralized backend API base URL (overridable via VITE_API_BASE_URL).
 */
export const API_BASE = (
  import.meta.env.VITE_API_BASE_URL || DEFAULT_API_BASE
).replace(/\/+$/, "");
