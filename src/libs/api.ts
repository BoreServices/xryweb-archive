/**
 * Centralized URLs for Vercel + self-hosted API deploys.
 *
 * - Dashboard (frontend):  https://borebot.vercel.app
 * - Bot API (Python bot):  https://bore.spcfy.eu
 *
 * Override with env vars on Vercel — no code changes needed:
 *   API_URL / NEXT_PUBLIC_API_URL           e.g. https://bore.spcfy.eu
 *   API_WS_URL / NEXT_PUBLIC_API_WS_URL     e.g. wss://bore.spcfy.eu
 *   NEXT_PUBLIC_URL / AUTH_URL              e.g. https://borebot.vercel.app
 */

function stripTrailingSlash(url: string): string {
    return url.replace(/\/+$/, "")
}

export const API_BASE_URL = stripTrailingSlash(
    process.env.NEXT_PUBLIC_API_URL ||
    process.env.API_URL ||
    "https://bore.spcfy.eu"
)

export const API_WS_BASE_URL = stripTrailingSlash(
    process.env.NEXT_PUBLIC_API_WS_URL ||
    process.env.API_WS_URL ||
    process.env.API_WS_RAW ||
    "wss://bore.spcfy.eu"
)

export const SITE_URL = stripTrailingSlash(
    process.env.NEXT_PUBLIC_URL ||
    process.env.AUTH_URL ||
    process.env.NEXTAUTH_URL ||
    "https://borebot.vercel.app"
)

/** Build an https API url, e.g. apiUrl("/login") */
export function apiUrl(path: string): string {
    const suffix = path.startsWith("/") ? path : `/${path}`
    return `${API_BASE_URL}${suffix}`
}

/** Build a websocket url, e.g. wsUrl("/ws/music/123?auth=...") */
export function wsUrl(path: string): string {
    const suffix = path.startsWith("/") ? path : `/${path}`
    return `${API_WS_BASE_URL}${suffix}`
}
