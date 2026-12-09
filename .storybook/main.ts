import { defineMain } from "@storybook/react-vite/node"

export default defineMain({
  stories: [
    "../src/components/**/*.mdx",
    "../src/components/**/*.stories.@(js|jsx|mjs|ts|tsx)",
  ],
  storySorts: [{ order: ["Overview", "*"] }],
  addons: [
    "@chromatic-com/storybook",
    "@storybook/addon-vitest",
    "@storybook/addon-a11y",
    "@storybook/addon-docs",
    "@storybook/addon-themes",
  ],
  staticDirs: ["../public"],
  framework: "@storybook/react-vite",
})
