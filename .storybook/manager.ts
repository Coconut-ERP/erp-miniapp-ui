import "@fontsource-variable/inter"
import { addons } from "storybook/manager-api"
import { GLOBALS_UPDATED, SET_GLOBALS } from "storybook/internal/core-events"
import { darkTheme, lightTheme } from "./theme"

const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches

addons.setConfig({ theme: prefersDark ? darkTheme : lightTheme })

// Follow the addon-themes toolbar global (`theme`); setOptions merges the theme live.
addons.register("mcp-ui/theme-sync", (api) => {
  const apply = ({ globals }: { globals: Record<string, unknown> }) => {
    if (globals.theme)
      api.setOptions({
        theme: globals.theme === "dark" ? darkTheme : lightTheme,
      })
  }
  api.on(SET_GLOBALS, apply)
  api.on(GLOBALS_UPDATED, apply)
})
