import "../src/storybook.css"
import { useEffect, useState, type ComponentProps } from "react"
import { definePreview } from "@storybook/react-vite"
import addonA11y from "@storybook/addon-a11y"
import addonDocs from "@storybook/addon-docs"
import addonThemes, { withThemeByClassName } from "@storybook/addon-themes"
import { DocsContainer, Markdown } from "@storybook/addon-docs/blocks"
import { GLOBALS_UPDATED, SET_GLOBALS } from "storybook/internal/core-events"
import { darkTheme, lightTheme } from "./theme"

// One source for manager, docs and stories: the OS preference (manager.ts reads the same query).
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches

// shortcut: Storybook 11.0.3 autodocs prints JSDoc `@summary` lines raw (only the AI manifest parses them); drop once Description strips JSDoc tags
const DocsMarkdown = ({
  children,
  ...props
}: ComponentProps<typeof Markdown>) => (
  <Markdown {...props}>
    {typeof children === "string"
      ? children.replace(/^\s*@summary\b.*$/gm, "").trim()
      : children}
  </Markdown>
)

// Docs theme follows the same `theme` global as the toolbar switch, live.
const ThemedDocsContainer = ({
  context,
  children,
}: ComponentProps<typeof DocsContainer>) => {
  const [dark, setDark] = useState(() => {
    try {
      const { theme } = context.getStoryContext(context.storyById()).globals
      return theme ? theme === "dark" : prefersDark
    } catch {
      return prefersDark // MDX page without an attached story
    }
  })

  useEffect(() => {
    const onGlobals = ({ globals }: { globals: { theme?: string } }) =>
      globals.theme && setDark(globals.theme === "dark")
    context.channel.on(GLOBALS_UPDATED, onGlobals)
    context.channel.on(SET_GLOBALS, onGlobals)
    return () => {
      context.channel.off(GLOBALS_UPDATED, onGlobals)
      context.channel.off(SET_GLOBALS, onGlobals)
    }
  }, [context.channel])

  return (
    <DocsContainer context={context} theme={dark ? darkTheme : lightTheme}>
      {children}
    </DocsContainer>
  )
}

export default definePreview({
  addons: [addonA11y(), addonDocs(), addonThemes()],
  decorators: [
    withThemeByClassName({
      themes: { light: "", dark: "dark" },
      defaultTheme: prefersDark ? "dark" : "light",
    }),
  ],
  tags: ["autodocs"],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    docs: {
      container: ThemedDocsContainer,
      // @ts-expect-error `docs.components` (MDX block overrides) works at runtime but is missing from the 11.0.3 types
      components: { Markdown: DocsMarkdown },
    },
  },
})
