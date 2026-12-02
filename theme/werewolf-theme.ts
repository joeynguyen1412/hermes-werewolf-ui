import type { DesktopTheme } from './types'

const WEREWOLF_SANS =
  '"Geist", -apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto", "Helvetica Neue", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji"'
const WEREWOLF_MONO =
  '"JetBrains Mono", "Geist Mono", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace'

/**
 * Werewolf UI — minimal, monochrome-first design system
 * Derived from @werewolf-ui/tokens (accent #111111, gray-tint 0, default radius).
 */
export const werewolfTheme: DesktopTheme = {
  name: 'werewolf',
  label: 'Werewolf',
  description: 'Minimal monochrome-first UI from werewolf-ui',
  colors: {
    background: '#ffffff',
    foreground: '#171717',
    card: '#fafafa',
    cardForeground: '#171717',
    muted: '#f4f4f4',
    mutedForeground: '#5d5d5d',
    popover: '#ffffff',
    popoverForeground: '#171717',
    primary: '#111111',
    primaryForeground: '#ffffff',
    secondary: '#f4f4f4',
    secondaryForeground: '#171717',
    accent: '#eeeeee',
    accentForeground: '#111111',
    border: '#e5e5e5',
    input: '#e5e5e5',
    ring: '#111111',
    midground: '#111111',
    midgroundForeground: '#ffffff',
    composerRing: '#111111',
    destructive: '#c3001f',
    destructiveForeground: '#ffffff',
    sidebarBackground: '#fafafa',
    sidebarBorder: '#e5e5e5',
    userBubble: '#f4f4f4',
    userBubbleBorder: '#e5e5e5'
  },
  darkColors: {
    background: '#0a0a0a',
    foreground: '#f5f5f5',
    card: '#111111',
    cardForeground: '#f5f5f5',
    muted: '#181818',
    mutedForeground: '#a4a4a4',
    popover: '#181818',
    popoverForeground: '#f5f5f5',
    primary: '#f5f5f5',
    primaryForeground: '#0a0a0a',
    secondary: '#181818',
    secondaryForeground: '#f5f5f5',
    accent: '#222222',
    accentForeground: '#f5f5f5',
    border: '#262626',
    input: '#262626',
    ring: '#f5f5f5',
    midground: '#f5f5f5',
    midgroundForeground: '#0a0a0a',
    composerRing: '#404040',
    destructive: '#e72c35',
    destructiveForeground: '#ffffff',
    sidebarBackground: '#0a0a0a',
    sidebarBorder: '#262626',
    userBubble: '#181818',
    userBubbleBorder: '#262626'
  },
  typography: {
    fontSans: WEREWOLF_SANS,
    fontMono: WEREWOLF_MONO,
    fontUrl:
      'https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600&family=JetBrains+Mono:wght@400;500;600&display=swap',
    baseSize: '14px',
    lineHeight: '1.5',
    letterSpacing: '-0.01em'
  },
  terminal: {
    foreground: '#171717',
    cursor: '#111111',
    selectionBackground: '#00000014',
    black: '#171717',
    red: '#c3001f',
    green: '#007132',
    yellow: '#7b5c00',
    blue: '#0060bb',
    magenta: '#7f37d0',
    cyan: '#006d69',
    white: '#5d5d5d',
    brightBlack: '#868686',
    brightRed: '#e72c35',
    brightGreen: '#06a24b',
    brightYellow: '#bc8d00',
    brightBlue: '#127eee',
    brightMagenta: '#914de6',
    brightCyan: '#009d97',
    brightWhite: '#171717'
  },
  darkTerminal: {
    foreground: '#f5f5f5',
    cursor: '#f5f5f5',
    selectionBackground: '#ffffff1a',
    black: '#181818',
    red: '#ff9992',
    green: '#4dcd73',
    yellow: '#edb417',
    blue: '#82b9ff',
    magenta: '#c6a5ff',
    cyan: '#35c9c2',
    white: '#a4a4a4',
    brightBlack: '#747474',
    brightRed: '#e72c35',
    brightGreen: '#17a750',
    brightYellow: '#edb417',
    brightBlue: '#127eee',
    brightMagenta: '#914de6',
    brightCyan: '#00a59e',
    brightWhite: '#ffffff'
  }
}
