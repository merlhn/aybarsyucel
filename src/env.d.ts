/// <reference types="astro/client" />
declare global {
  interface Window { track?: (name: string, params?: Record<string, unknown>) => void }
}
export {};
