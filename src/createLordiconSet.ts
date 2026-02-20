import { h } from 'vue'
import type { IconSet, IconProps } from 'vuetify'
import { useTheme } from 'vuetify'
import { ensureLordIconElement } from './plugin'
import {
  DEFAULT_BASE_PATH,
  DEFAULT_TRIGGER,
  LI_PREFIX,
  type LordiconOptions,
} from './types'

type LordiconIconProps = IconProps & { trigger?: string; size?: number | string; color?: string }

function resolveThemeColor(color: string | undefined, theme: ReturnType<typeof useTheme>): string | undefined {
  if (!color) return undefined
  const colors = theme.current.value?.colors as Record<string, string> | undefined
  if (colors && typeof colors[color] === 'string') return colors[color]
  return color
}

function getSize(props: LordiconIconProps): number {
  const s = props.size
  if (s != null) return Number(s)
  const style = (props as { style?: Record<string, string | number> }).style
  if (style) {
    const w = style.width ?? style.fontSize
    if (w != null) return typeof w === 'number' ? w : parseInt(String(w), 10) || 24
  }
  return 24
}

export function createLordiconSet(options: LordiconOptions = {}): IconSet {
  const basePath = options.basePath ?? DEFAULT_BASE_PATH
  const getIconSrc = options.getIconSrc
  const defaultTrigger = options.defaultTrigger ?? DEFAULT_TRIGGER

  return {
    component: (props: IconProps) => {
      const p = props as LordiconIconProps
      const icon = p.icon as string
      if (!icon || !icon.startsWith(LI_PREFIX)) return null

      ensureLordIconElement()

      const name = icon.slice(LI_PREFIX.length)
      const src = getIconSrc
        ? getIconSrc(name)
        : `${basePath.replace(/\/$/, '')}/${name}.json`
      const trigger = p.trigger ?? defaultTrigger
      const size = getSize(p)
      const theme = useTheme()
      const styleColor = (p as { style?: { color?: string } }).style?.color
      const resolvedColor = resolveThemeColor(p.color ?? styleColor, theme)
      const colorsAttr = resolvedColor ? `primary:${resolvedColor}` : undefined

      return h('lord-icon', {
        src,
        trigger,
        colors: colorsAttr,
        style: {
          width: `${size}px`,
          height: `${size}px`,
        },
      })
    },
  }
}
