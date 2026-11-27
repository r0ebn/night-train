/**
 * Night Train — the brand, written once.
 *
 * One `defineTheme()` serves all four roots: the booking email, the
 * journey page, the printable ticket and the social card. A near-black
 * charcoal with signal red and warm cream; Fraunces for display type,
 * Inter for body, Space Mono for ticket codes and labels.
 *
 * The hex palette lives in `palette` so the drawn Svg artwork (the
 * route map, the view from the window) uses exactly the same colors as
 * the theme tokens.
 */
import { defineTheme } from "@hyper-elements/react";

export const palette = {
  charcoal: "#141414",
  charcoalSoft: "#232019",
  charcoalDeep: "#0C0B09",
  red: "#C8432B",
  redDark: "#9E3320",
  cream: "#F3EAD8",
  creamSoft: "#EADFC6",
  creamDim: "#CBBFA3",
  paper: "#FAF5EA",
  card: "#FFFFFF",
  ink: "#211D16",
  muted: "#6E675A",
  border: "#DDD2BC",
  white: "#FFFFFF",
} as const;

export const fontStacks = {
  display: "Fraunces, Georgia, 'Times New Roman', serif",
  body: "Inter, 'Helvetica Neue', Helvetica, Arial, sans-serif",
  mono: "'Space Mono', SFMono-Regular, Menlo, Consolas, monospace",
} as const;

/**
 * Web fonts for the HTML roots (email, page, print HTML). The latin
 * subsets only — the templates are English. Fraunces ships as a
 * variable font, so one file serves every weight. The PDF and the
 * social card do not fetch these; `src/fonts.ts` hands them the same
 * families as local WOFF files from the @fontsource packages.
 */
export const webFonts = [
  {
    family: "Fraunces",
    src: "https://fonts.gstatic.com/s/fraunces/v38/6NU78FyLNQOQZAnv9bYEvDiIdE9Ea92uemAk_WBq8U_9v0c2Wa0KxC9TeA.woff2",
    format: "woff2" as const,
    weight: 400,
  },
  {
    family: "Fraunces",
    src: "https://fonts.gstatic.com/s/fraunces/v38/6NU78FyLNQOQZAnv9bYEvDiIdE9Ea92uemAk_WBq8U_9v0c2Wa0KxC9TeA.woff2",
    format: "woff2" as const,
    weight: 600,
  },
  {
    family: "Fraunces",
    src: "https://fonts.gstatic.com/s/fraunces/v38/6NU78FyLNQOQZAnv9bYEvDiIdE9Ea92uemAk_WBq8U_9v0c2Wa0KxC9TeA.woff2",
    format: "woff2" as const,
    weight: 700,
  },
  {
    family: "Fraunces",
    src: "https://fonts.gstatic.com/s/fraunces/v38/6NU58FyLNQOQZAnv9ZwNjucMHVn85Ni7emAe9lKqZTnbB-gzTK0K1ChjeveQ.woff2",
    format: "woff2" as const,
    weight: 500,
    style: "italic" as const,
  },
  {
    family: "Inter",
    src: "https://fonts.gstatic.com/s/inter/v20/UcCO3FwrK3iLTeHuS_nVMrMxCp50SjIw2boKoduKmMEVuLyfAZ9hiA.woff2",
    format: "woff2" as const,
    weight: 400,
  },
  {
    family: "Inter",
    src: "https://fonts.gstatic.com/s/inter/v20/UcCO3FwrK3iLTeHuS_nVMrMxCp50SjIw2boKoduKmMEVuI6fAZ9hiA.woff2",
    format: "woff2" as const,
    weight: 500,
  },
  {
    family: "Inter",
    src: "https://fonts.gstatic.com/s/inter/v20/UcCO3FwrK3iLTeHuS_nVMrMxCp50SjIw2boKoduKmMEVuGKYAZ9hiA.woff2",
    format: "woff2" as const,
    weight: 600,
  },
  {
    family: "Inter",
    src: "https://fonts.gstatic.com/s/inter/v20/UcCO3FwrK3iLTeHuS_nVMrMxCp50SjIw2boKoduKmMEVuFuYAZ9hiA.woff2",
    format: "woff2" as const,
    weight: 700,
  },
  {
    family: "Space Mono",
    src: "https://fonts.gstatic.com/s/spacemono/v17/i7dPIFZifjKcF5UAWdDRYEF8RQ.woff2",
    format: "woff2" as const,
    weight: 400,
  },
  {
    family: "Space Mono",
    src: "https://fonts.gstatic.com/s/spacemono/v17/i7dMIFZifjKcF5UAWdDRaPpZUFWaHg.woff2",
    format: "woff2" as const,
    weight: 700,
  },
];

export const nightTrainTheme = defineTheme({
  colors: {
    background: palette.paper,
    foreground: palette.ink,
    primary: palette.red,
    primaryForeground: palette.cream,
    muted: palette.muted,
    border: palette.border,
    accent: palette.cream,
    accentForeground: palette.charcoal,
    charcoal: palette.charcoal,
    red: palette.red,
    redDark: palette.redDark,
    creamSoft: palette.creamSoft,
    cream: palette.cream,
    paper: palette.paper,
    card: palette.card,
  },
  fonts: {
    body: fontStacks.body,
    heading: fontStacks.display,
    mono: fontStacks.mono,
  },
  fontSizes: { body: 16 },
  lineHeights: { body: 1.6 },
  radii: { card: 12, pill: 999 },
  elements: {
    Heading: {
      by: {
        level: {
          1: { fontSize: 40, lineHeight: 1.08, fontWeight: 600, letterSpacing: -0.5, mobile: { fontSize: 30 } },
          2: { fontSize: 26, lineHeight: 1.2, fontWeight: 600, letterSpacing: -0.3, mobile: { fontSize: 22 } },
          3: { fontSize: 18, lineHeight: 1.3, fontWeight: 600 },
        },
      },
    },
    Button: {
      backgroundColor: "{colors.primary}",
      color: "{colors.primaryForeground}",
      fontSize: 16,
      fontWeight: 600,
      padding: [14, 28],
      borderRadius: 999,
      hover: { backgroundColor: "{colors.redDark}" },
      variants: {
        cream: {
          backgroundColor: "{colors.accent}",
          color: "{colors.accentForeground}",
          hover: { backgroundColor: "{colors.creamSoft}" },
        },
        light: {
          backgroundColor: "{colors.paper}",
          color: "{colors.red}",
          hover: { backgroundColor: "{colors.cream}" },
        },
      },
    },
    Link: {
      color: "{colors.primary}",
      fontWeight: 600,
    },
  },
  styles: {
    /** The departure board: charcoal, mono-flavoured, full-bleed rows. */
    board: {
      backgroundColor: "{colors.charcoal}",
      color: palette.cream,
      borderRadius: 8,
      padding: [10, 28],
      gap: 0,
    },
    /** The ticket stub: cream on charcoal with a perforated red edge. */
    stub: {
      backgroundColor: "{colors.charcoal}",
      color: palette.cream,
      borderRadius: 8,
      padding: [18, 24],
      gap: 8,
    },
    /** Small-caps mono eyebrow above a heading. */
    eyebrow: {
      fontFamily: "{fonts.mono}",
      fontSize: 11,
      fontWeight: 400,
      letterSpacing: 2.2,
      textTransform: "uppercase",
      lineHeight: 1.4,
    },
    /** A label over a value (date, departure, code). */
    metaLabel: {
      fontFamily: "{fonts.mono}",
      fontSize: 10,
      fontWeight: 400,
      letterSpacing: 1.6,
      textTransform: "uppercase",
      lineHeight: 1.4,
      color: "{colors.muted}",
    },
    /** A rounded pill, e.g. the ticket code on the social card. */
    pill: {
      backgroundColor: "{colors.red}",
      color: palette.cream,
      fontFamily: "{fonts.mono}",
      fontSize: 13,
      fontWeight: 700,
      letterSpacing: 1.2,
      padding: [8, 16],
      borderRadius: 999,
    },
  },
  formats: {
    email: {
      elements: {
        Heading: {
          by: {
            level: {
              1: { fontSize: 36, mobile: { fontSize: 28 } },
              2: { fontSize: 24, mobile: { fontSize: 20 } },
            },
          },
        },
      },
    },
  },
});

/** Type every token name in templates. */
declare module "@hyper-elements/react" {
  interface Register {
    theme: typeof nightTrainTheme;
  }
}
