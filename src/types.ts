export interface LordiconOptions {
  /**
   * Base path or full URL for Lordicon JSON files (no trailing slash).
   * Can be a relative path (e.g. "/lordicons") or a CDN URL (e.g. "https://cdn.example.com/lordicons").
   * Ignored when getIconSrc is set. Default: "/lordicons"
   */
  basePath?: string
  /**
   * Optional: resolve icon URL per icon (e.g. from CDN). Receives icon name without "li-" prefix.
   * When set, basePath is ignored for building the src.
   */
  getIconSrc?: (iconName: string) => string
  /** Default trigger: "hover" | "click" | "loop" | "loop-on-hover" | "boomerang" | "morph" | "sequence" | "in". Default: "hover" */
  defaultTrigger?: string
}

export const LI_PREFIX = 'li-'
export const DEFAULT_BASE_PATH = '/lordicons'
export const DEFAULT_TRIGGER = 'hover'
