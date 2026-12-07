/**
 * Design tokens for the app.
 *
 * Rule: no component may contain a hardcoded colour, spacing, radius, font size
 * or shadow. Everything comes from this file, so a re-skin is a one-file change.
 */
import { Platform, type TextStyle, type ViewStyle } from "react-native";

export const colors = {
  // Surfaces (darkest → lightest)
  background: "#0B1410",
  surface: "#141A17",
  surfaceRaised: "#1F3329",
  surfaceMuted: "#2B332F",

  // Content
  textPrimary: "#FFFFFF",
  textSecondary: "#B9C2BC",
  textMuted: "#7C867F",

  // Brand / state
  accent: "#7FB992",
  accentSoft: "rgba(127, 185, 146, 0.18)",
  negative: "#E57F7F",
  negativeSoft: "rgba(229, 127, 127, 0.18)",

  // Overlays
  glass: "rgba(90, 90, 90, 0.55)",
  overlay: "rgba(11, 20, 16, 0.55)",
  transparent: "transparent",
} as const;

/** 4-pt based spacing scale. */
export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 40,
} as const;

export const radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  pill: 999,
} as const;

export const fontSize = {
  xs: 10,
  sm: 12,
  md: 14,
  lg: 16,
  xl: 20,
  display: 34,
} as const;

/** Ready-made text styles. Spread one, then add a colour. */
export const typography = {
  caption: { fontSize: fontSize.xs, fontWeight: "500" },
  label: { fontSize: fontSize.sm, fontWeight: "500" },
  body: { fontSize: fontSize.md, fontWeight: "400" },
  title: { fontSize: fontSize.lg, fontWeight: "600" },
  amount: { fontSize: fontSize.xl, fontWeight: "700" },
  headline: { fontSize: fontSize.display, fontWeight: "700", lineHeight: 42 },
} satisfies Record<string, TextStyle>;

/** Fixed component dimensions that are shared between components. */
export const layout = {
  cardWidth: 176,
  cardImageHeight: 112,
  iconSize: 22,
  touchTarget: 40,
} as const;

/**
 * Platform-specific depth.
 *  - iOS draws shadows from the shadow* props (offset / opacity / radius).
 *  - Android draws them from `elevation` only; shadowColor is honoured on
 *    API 28+, and offset / opacity / radius are ignored.
 * The glow is tinted with the accent colour because a black shadow is
 * invisible on this dark background.
 */
export const elevation = {
  card: Platform.select<ViewStyle>({
    ios: {
      shadowColor: colors.accent,
      shadowOffset: { width: 0, height: 6 },
      shadowOpacity: 0.35,
      shadowRadius: 12,
    },
    android: {
      elevation: 10,
      shadowColor: colors.accent,
    },
    default: {},
  }),
} as const;

export const theme = { colors, spacing, radius, fontSize, typography, layout, elevation } as const;
export type Theme = typeof theme;
export default theme;
