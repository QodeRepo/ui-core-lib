import { applicationColors } from "../../tokens/application";
import { useState, useMemo } from "react";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import { CssBaseline } from "@mui/material";
import type { ReactNode } from "react";
import {
  colorTokens as baseColors,
  spacingTokens,
  typographyTokens,
  shadowTokens,
  borderTokens,
  transitionTokens,
  breakpointTokens,
  zIndexTokens,
} from "../../tokens";
import type { ColorTokens } from "../../tokens/colors";
import { ThemeContext, type ThemeMode } from "./ThemeContext";

export type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends string ? string : T[P] extends object ? DeepPartial<T[P]> : T[P];
};

export type MyThemeProviderProps = {
  children: ReactNode;
  themeOverrides?: DeepPartial<ColorTokens>;
  defaultMode?: ThemeMode;
  applicationTheme?: boolean;
};

const MyThemeProvider = ({
  children,
  themeOverrides,
  defaultMode = "light",
  applicationTheme = false,
}: MyThemeProviderProps) => {
  const [mode, setMode] = useState<ThemeMode>(defaultMode);

  const toggleTheme = () =>
    setMode((prev) => (prev === "light" ? "dark" : "light"));

  const theme = useMemo(() => {
    const colorTokens = applicationTheme && mode === "dark" ? applicationColors : baseColors;
    const primaryColors = {
      ...colorTokens.primary,
      ...themeOverrides?.primary,
    };
    const secondaryColors = {
      ...colorTokens.secondary,
      ...themeOverrides?.secondary,
    };
    const successColors = {
      ...colorTokens.success,
      ...themeOverrides?.success,
    };
    const errorColors = { ...colorTokens.error, ...themeOverrides?.error };
    const warningColors = {
      ...colorTokens.warning,
      ...themeOverrides?.warning,
    };
    const infoColors = { ...colorTokens.info, ...themeOverrides?.info };
    const primaryButtonOverride = themeOverrides?.button?.[mode]?.primary;
    const primaryButton = { ...colorTokens.button[mode].primary, ...primaryButtonOverride };

    return createTheme({
      cssVariables: applicationTheme ? { nativeColor: true } : false,
      palette: {
        mode,
        primary: {
          main: primaryColors.main,
          light: primaryColors.light,
          dark: primaryColors.dark,
          contrastText: primaryColors.contrastText,
        },
        secondary: {
          main: secondaryColors.main,
          light: secondaryColors.light,
          dark: secondaryColors.dark,
          contrastText: secondaryColors.contrastText,
        },
        success: {
          main: successColors.main,
          light: successColors.light,
          dark: successColors.dark,
          contrastText: successColors.contrastText,
        },
        error: {
          main: errorColors.main,
          light: errorColors.light,
          dark: errorColors.dark,
          contrastText: errorColors.contrastText,
        },
        warning: {
          main: warningColors.main,
          light: warningColors.light,
          dark: warningColors.dark,
          contrastText: warningColors.contrastText,
        },
        info: {
          main: infoColors.main,
          light: infoColors.light,
          dark: infoColors.dark,
          contrastText: infoColors.contrastText,
        },
        grey: colorTokens.grey,
        indigo: colorTokens.indigo,
        text:
          mode === "light"
            ? { ...colorTokens.text.light, ...themeOverrides?.text?.light }
            : { ...colorTokens.text.dark, ...themeOverrides?.text?.dark },
        background:
          mode === "light"
            ? {
                ...colorTokens.background.light,
                ...themeOverrides?.background?.light,
              }
            : {
                ...colorTokens.background.dark,
                ...themeOverrides?.background?.dark,
              },
        divider:
          mode === "light"
            ? themeOverrides?.divider?.light || colorTokens.divider.light
            : themeOverrides?.divider?.dark || colorTokens.divider.dark,
        action:
          mode === "light" ? colorTokens.action.light : colorTokens.action.dark,
        tabs:
          mode === "light"
            ? {
                ...colorTokens.tabs?.light,
                ...themeOverrides?.tabs?.light,
              }
            : {
                ...colorTokens.tabs?.dark,
                ...themeOverrides?.tabs?.dark,
              },
        input: {
          primary: { ...colorTokens.input[mode].primary, ...themeOverrides?.input?.[mode]?.primary },
          secondary: { ...colorTokens.input[mode].secondary, ...themeOverrides?.input?.[mode]?.secondary },
        },
        button: {
          primary: primaryButton,
          secondary: { ...colorTokens.button[mode].secondary, ...themeOverrides?.button?.[mode]?.secondary },
        },
      },
      typography: {
        fontFamily: applicationTheme ? "var(--qr-font)" : typographyTokens.fontFamily.primary,
        fontSize: typographyTokens.fontSize.base,
        fontWeightLight: typographyTokens.fontWeight.light,
        fontWeightRegular: typographyTokens.fontWeight.regular,
        fontWeightMedium: typographyTokens.fontWeight.medium,
        fontWeightBold: typographyTokens.fontWeight.bold,
        h1: {
          fontSize: typographyTokens.variants.h1.fontSize,
          fontWeight: typographyTokens.variants.h1.fontWeight,
          lineHeight: typographyTokens.variants.h1.lineHeight,
          letterSpacing: typographyTokens.variants.h1.letterSpacing,
        },
        h2: {
          fontSize: typographyTokens.variants.h2.fontSize,
          fontWeight: typographyTokens.variants.h2.fontWeight,
          lineHeight: typographyTokens.variants.h2.lineHeight,
          letterSpacing: typographyTokens.variants.h2.letterSpacing,
        },
        h3: {
          fontSize: typographyTokens.variants.h3.fontSize,
          fontWeight: typographyTokens.variants.h3.fontWeight,
          lineHeight: typographyTokens.variants.h3.lineHeight,
          letterSpacing: typographyTokens.variants.h3.letterSpacing,
        },
        h4: {
          fontSize: typographyTokens.variants.h4.fontSize,
          fontWeight: typographyTokens.variants.h4.fontWeight,
          lineHeight: typographyTokens.variants.h4.lineHeight,
          letterSpacing: typographyTokens.variants.h4.letterSpacing,
        },
        h5: {
          fontSize: typographyTokens.variants.h5.fontSize,
          fontWeight: typographyTokens.variants.h5.fontWeight,
          lineHeight: typographyTokens.variants.h5.lineHeight,
          letterSpacing: typographyTokens.variants.h5.letterSpacing,
        },
        h6: {
          fontSize: typographyTokens.variants.h6.fontSize,
          fontWeight: typographyTokens.variants.h6.fontWeight,
          lineHeight: typographyTokens.variants.h6.lineHeight,
          letterSpacing: typographyTokens.variants.h6.letterSpacing,
        },
        subtitle1: typographyTokens.variants.subtitle1,
        subtitle2: typographyTokens.variants.subtitle2,
        body1: typographyTokens.variants.body1,
        body2: typographyTokens.variants.body2,
        button: typographyTokens.variants.button,
        caption: typographyTokens.variants.caption,
        overline: typographyTokens.variants.overline,
        ...(applicationTheme && {
          body1: { fontSize: "var(--qr-type-body)", lineHeight: 1.5 },
          body2: { fontSize: "var(--qr-type-sm)", lineHeight: 1.5 },
          subtitle1: { fontSize: "var(--qr-type-body)", fontWeight: 600 },
          subtitle2: { fontSize: "var(--qr-type-sm)", fontWeight: 600 },
          h5: { fontSize: "var(--qr-type-heading)", fontWeight: 600 },
          h6: { fontSize: "1.25rem", fontWeight: 600 },
          caption: { fontSize: "var(--qr-type-caption)", lineHeight: 1.5 },
        }),
      },
      spacing: applicationTheme
        ? (factor: number | string) => typeof factor === "string" ? factor : `calc(var(--qr-unit) * ${factor})`
        : spacingTokens.baseUnit,
      shape: {
        borderRadius: borderTokens.radius.md,
      },
      shadows: [
        shadowTokens.elevation[0] as "none",
        shadowTokens.elevation[1],
        shadowTokens.elevation[2],
        shadowTokens.elevation[3],
        shadowTokens.elevation[4],
        shadowTokens.elevation[5],
        shadowTokens.elevation[6],
        shadowTokens.elevation[7],
        shadowTokens.elevation[8],
        shadowTokens.elevation[9],
        shadowTokens.elevation[10],
        shadowTokens.elevation[11],
        shadowTokens.elevation[12],
        shadowTokens.elevation[13],
        shadowTokens.elevation[14],
        shadowTokens.elevation[15],
        shadowTokens.elevation[16],
        shadowTokens.elevation[17],
        shadowTokens.elevation[18],
        shadowTokens.elevation[19],
        shadowTokens.elevation[20],
        shadowTokens.elevation[21],
        shadowTokens.elevation[22],
        shadowTokens.elevation[23],
        shadowTokens.elevation[24],
      ],
      transitions: {
        duration: {
          shortest: transitionTokens.duration.shortest,
          short: transitionTokens.duration.short,
          standard: transitionTokens.duration.standard,
          complex: transitionTokens.duration.high,
          enteringScreen: transitionTokens.duration.short,
          leavingScreen: transitionTokens.duration.short,
        },
        easing: {
          easeInOut: transitionTokens.easing.easeInOut,
          easeOut: transitionTokens.easing.easeOut,
          easeIn: transitionTokens.easing.easeIn,
          sharp: transitionTokens.easing.sharp,
        },
      },
      breakpoints: {
        values: breakpointTokens.values,
      },
      zIndex: zIndexTokens,
      components: {
        ...(applicationTheme && {
          MuiInputBase: { styleOverrides: { root: { ".qr-filter-bar &": { minHeight: "var(--qr-control-height)" } } } },
        }),
        MuiButton: {
          styleOverrides: {
            root: {
              borderRadius: applicationTheme ? "var(--qr-radius)" : borderTokens.component.button.radius,
              textTransform: "none",
              variants: applicationTheme && mode === "dark" ? [{
                props: { variant: "contained", color: "primary" },
                style: {
                  color: primaryButton.text,
                  backgroundColor: primaryButton.background,
                  "@media (hover: hover)": {
                    "&:hover": primaryButtonOverride
                      ? { backgroundColor: primaryButton.background, textDecoration: "underline" }
                      : { backgroundColor: "var(--qr-primary-hover)" },
                  },
                  "&.Mui-focusVisible": { outline: "2px solid var(--qr-focus)", outlineOffset: 2 },
                  "&.Mui-disabled": { backgroundColor: "var(--qr-disabled-bg)", color: "var(--qr-disabled-text)" },
                },
              }] : [],
            },
          },
        },
        MuiCard: {
          styleOverrides: {
            root: {
              borderRadius: applicationTheme ? "var(--qr-radius)" : borderTokens.component.card.radius,
            },
          },
        },
        MuiDialog: {
          styleOverrides: {
            paper: {
              borderRadius: applicationTheme ? "var(--qr-radius)" : borderTokens.component.dialog.radius,
            },
          },
        },
        MuiTextField: {
          styleOverrides: {
            root: {
              "& .MuiOutlinedInput-root": {
                borderRadius: applicationTheme ? "var(--qr-radius)" : borderTokens.component.input.radius,
              },
            },
          },
        },
      },
    });
  }, [mode, themeOverrides, applicationTheme]);

  return (
    <ThemeContext.Provider value={{ mode, toggleTheme, applicationTheme: applicationTheme && mode === "dark" }}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </ThemeContext.Provider>
  );
};

export default MyThemeProvider;
