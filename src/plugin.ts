let lordIconDefined = false

/**
 * Defines the lord-icon custom element (browser only). Safe to call during SSR.
 * Uses dynamic import so lottie-web and lord-icon-element are not bundled.
 */
export function ensureLordIconElement(): void {
  if (typeof window === 'undefined') return
  if (lordIconDefined) return
  lordIconDefined = true
  import('lottie-web').then((lottie) =>
    import('lord-icon-element').then(({ defineElement }) => {
      defineElement(lottie.default.loadAnimation)
    })
  )
}
