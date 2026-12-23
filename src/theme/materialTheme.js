import { createTheme } from "@mui/material/styles";

export function createAppMaterialTheme(mode = "light") {
  const isDark = mode === "dark";

  return createTheme({
    palette: {
      mode,
      primary: {
        main: isDark ? "#34c759" : "#20a53a",
        dark: isDark ? "#20a53a" : "#157a29",
        light: isDark ? "#86efac" : "#4ade80",
        contrastText: isDark ? "#052e16" : "#ffffff",
      },
      secondary: {
        main: isDark ? "#86efac" : "#14532d",
        contrastText: isDark ? "#052e16" : "#ffffff",
      },
      error: {
        main: isDark ? "#f87171" : "#dc2626",
      },
      warning: {
        main: isDark ? "#fbbf24" : "#d97706",
      },
      success: {
        main: isDark ? "#4ade80" : "#16a34a",
      },
      background: {
        default: isDark ? "#111513" : "#f4f7f4",
        paper: isDark ? "#191f1c" : "#ffffff",
      },
      text: {
        primary: isDark ? "#e7efe9" : "#18211b",
        secondary: isDark ? "#9cb0a3" : "#526357",
      },
      divider: isDark ? "rgba(180, 210, 190, 0.14)" : "rgba(20, 83, 45, 0.12)",
    },
    shape: {
      borderRadius: 16,
    },
    typography: {
      fontFamily:
        '"Roboto", "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
      button: {
        textTransform: "none",
        fontWeight: 600,
        letterSpacing: "0.01em",
      },
    },
    components: {
      MuiButton: {
        defaultProps: {
          disableElevation: true,
        },
        styleOverrides: {
          root: {
            borderRadius: 999,
            paddingLeft: 18,
            paddingRight: 18,
            minHeight: 40,
          },
        },
      },
      MuiIconButton: {
        styleOverrides: {
          root: {
            borderRadius: 14,
          },
        },
      },
      MuiFab: {
        styleOverrides: {
          root: {
            borderRadius: 16,
            boxShadow: isDark
              ? "0 8px 24px rgba(0, 0, 0, 0.48)"
              : "0 6px 20px rgba(20, 83, 45, 0.28)",
            textTransform: "none",
            fontWeight: 700,
          },
        },
      },
      MuiDialog: {
        styleOverrides: {
          paper: {
            borderRadius: 28,
            backgroundImage: "none",
            backgroundColor: isDark ? "#1a211d" : "#ffffff",
            border: isDark
              ? "1px solid rgba(134, 239, 172, 0.14)"
              : "1px solid rgba(20, 83, 45, 0.10)",
            boxShadow: isDark
              ? "0 24px 60px rgba(0, 0, 0, 0.65)"
              : "0 20px 50px rgba(15, 23, 42, 0.18)",
          },
        },
      },
      MuiAppBar: {
        defaultProps: {
          elevation: 0,
        },
        styleOverrides: {
          root: {
            backgroundImage: "none",
            backgroundColor: isDark
              ? "rgba(25, 31, 28, 0.92)"
              : "rgba(255, 255, 255, 0.92)",
            color: isDark ? "#e7efe9" : "#18211b",
            backdropFilter: "blur(14px)",
            borderBottom: isDark
              ? "1px solid rgba(180, 210, 190, 0.12)"
              : "1px solid rgba(20, 83, 45, 0.10)",
          },
        },
      },
      MuiBottomNavigation: {
        styleOverrides: {
          root: {
            height: 70,
            backgroundColor: isDark ? "#181e1b" : "#f7faf7",
            borderTop: isDark
              ? "1px solid rgba(180, 210, 190, 0.12)"
              : "1px solid rgba(20, 83, 45, 0.10)",
          },
        },
      },
      MuiBottomNavigationAction: {
        styleOverrides: {
          root: {
            minWidth: 0,
            padding: "6px 4px 8px",
            color: isDark ? "#9cb0a3" : "#526357",
            "&.Mui-selected": {
              color: isDark ? "#86efac" : "#14532d",
            },
          },
          label: {
            fontSize: "0.7rem",
            fontWeight: 600,
            marginTop: 2,
            "&.Mui-selected": {
              fontSize: "0.72rem",
              fontWeight: 700,
            },
          },
        },
      },
      MuiSnackbarContent: {
        styleOverrides: {
          root: {
            borderRadius: 14,
            fontWeight: 600,
          },
        },
      },
    },
  });
}
