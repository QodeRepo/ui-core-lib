import { borderTokens } from "./borders";
import { shadowTokens } from "./shadows";
import { typographyTokens } from "./typography";
import { colorTokens } from "./colors";

// Consumers that render inside the application preset use these semantic roles.
// The original palette remains available to other consumers and non-CSS renderers.
const canvas = "var(--qr-canvas)";
const panel = "var(--qr-panel)";
const raised = "var(--qr-raised)";
const field = "var(--qr-input)";
const text = "var(--qr-text)";
const muted = "var(--qr-muted)";
const accent = "var(--qr-accent)";
const onAccent = "var(--qr-on-accent)";
const border = "var(--qr-border)";
const tint = "var(--qr-tint)";
const hover = "var(--qr-hover)";
const primary = { main: accent, light: accent, dark: onAccent, contrastText: onAccent };
const darkSurface = {
  ...colorTokens.background.dark,
  default: canvas, paper: panel, paperElevated: raised, section: panel, surface: raised,
  muted: canvas, gapCard: panel, hero: canvas, heroDarker: canvas, heroDeep: canvas,
  heroMidnight: panel, heroAlt: panel, deep100: panel, deep120: raised, deep130: panel,
  deep140: raised, deepest: canvas, attackCard: panel, attackPrompt: raised,
};
const darkText = {
  ...colorTokens.text.dark, primary: text, secondary: muted, disabled: muted,
  neutral: muted, lightMuted: muted, url: muted, mutedSoft: muted,
};

export const applicationColors = {
  ...colorTokens,
  primary,
  secondary: { ...colorTokens.secondary, main: muted, light: text },
  indigo: { 100: accent, 200: accent, 300: accent, 400: accent, 500: accent, main: accent },
  brand: { cta: accent, expertIcon: accent },
  background: { ...colorTokens.background, dark: darkSurface },
  text: { ...colorTokens.text, dark: darkText },
  outline: { default: muted, variant: border },
  divider: { ...colorTokens.divider, dark: border },
  action: { ...colorTokens.action, dark: { ...colorTokens.action.dark, hover, selected: tint } },
  tabs: { ...colorTokens.tabs, dark: { activeText: text, indicator: accent } },
  input: {
    ...colorTokens.input,
    dark: {
      primary: { background: field, text, placeholder: muted },
      secondary: { background: "var(--qr-input-secondary)", text, placeholder: muted },
    },
  },
  badge: {
    ...colorTokens.badge,
    subtleText: muted,
    critical: { background: "var(--qr-danger-soft)", border: "var(--qr-danger)", text: "var(--qr-danger)" },
  },
  button: { ...colorTokens.button, dark: { primary: { background: accent, text: onAccent }, secondary: { background: raised, text } } },
  success: { ...colorTokens.success, main: "var(--qr-good)", light: "var(--qr-good)" },
  warning: { ...colorTokens.warning, main: "var(--qr-warn)", light: "var(--qr-warn)" },
  error: {
    ...colorTokens.error,
    main: "var(--qr-danger)",
    light: "var(--qr-danger)",
    dark: "var(--qr-danger-hover)",
    contrastText: "var(--qr-on-status)",
  },
  info: { ...colorTokens.info, main: "var(--qr-info)", light: "var(--qr-info)" },
  header: { apiTargets: panel, apiTargetsSubtitle: muted },
};

export const applicationTypography = {
  ...typographyTokens,
  fontFamily: { ...typographyTokens.fontFamily, primary: "var(--qr-font)", secondary: "var(--qr-font)", mono: "var(--qr-mono)" },
  fontSize: {
    ...typographyTokens.fontSize,
    xs: "var(--qr-type-caption)", sm: "var(--qr-type-sm)", base: "var(--qr-type-body)",
    lg: "calc(var(--qr-type-body) * 1.25)", xl: "calc(var(--qr-type-body) * 1.5)",
  },
};

// CSS lengths avoid the numeric multiplication performed by MUI sx.borderRadius.
export const applicationBorders = {
  ...borderTokens,
  radius: {
    ...borderTokens.radius, xs: "var(--qr-radius-xs)", sm: "var(--qr-radius-sm)",
    md: "var(--qr-radius)", lg: "var(--qr-radius-lg)", xl: "var(--qr-radius-xl)",
    "2xl": "var(--qr-radius-2xl)", "3xl": "var(--qr-radius-3xl)", full: "9999px",
  },
};

export const applicationShadows = {
  ...shadowTokens,
  named: {
    ...shadowTokens.named, sm: "var(--qr-shadow-card)", base: "var(--qr-shadow-card)", md: "var(--qr-shadow-card)",
    lg: "var(--qr-shadow-popover)", xl: "var(--qr-shadow-popover)", "2xl": "var(--qr-shadow-popover)",
  },
};
