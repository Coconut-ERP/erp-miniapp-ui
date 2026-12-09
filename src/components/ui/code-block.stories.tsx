import preview from "../../../.storybook/preview"
import { useEffect, useState, type ReactNode } from "react"
import { expect, spyOn, waitFor } from "storybook/test"
import { FileCodeIcon, TerminalIcon } from "lucide-react"
import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockFooter,
  CodeBlockHeader,
  CodeBlockLine,
  CodeBlockTitle,
} from "@/components/ui/code-block"
import { highlightCode } from "@/lib/highlighter"

/**
 * Code Block shows code or command output in a chat answer or a docs page. `CodeBlockContent` renders
 * the `pre` (`lineNumbers`, `startLine`, `wrap`); `CodeBlockLine` marks single lines as `added`,
 * `removed` or `highlighted`. Add a `CodeBlockHeader` with a `CodeBlockTitle` (file name) and
 * `CodeBlockActions` with a `CodeBlockCopyButton`, and a `CodeBlockFooter` for notes such as the exit
 * code. For syntax colors pass the lines from `highlightCode` in `@/lib/highlighter` (shiki). For a
 * short inline snippet use `<code>`; for a key use [Kbd](?path=/docs/ui-kbd--docs).
 *
 * @summary code or command output with file name, copy button and line numbers
 */
const meta = preview.meta({
  title: "UI/Code Block",
  component: CodeBlock,
  subcomponents: {
    CodeBlockHeader,
    CodeBlockTitle,
    CodeBlockActions,
    CodeBlockCopyButton,
    CodeBlockContent,
    CodeBlockLine,
    CodeBlockFooter,
  },
})

/**
 * A snippet in an answer, with its file name and a button to copy it.
 *
 * @summary for a snippet in an answer that users will copy
 */
export const Default = meta.story({
  name: "Default",
  render: (args) => (
    <CodeBlock {...args} className="w-96">
      <CodeBlockHeader>
        <CodeBlockTitle>
          <FileCodeIcon />
          greet.ts
        </CodeBlockTitle>
        <CodeBlockActions>
          <CodeBlockCopyButton
            value={
              "export function greet(name: string) {\n  return `Hello, ${name}!`\n}"
            }
          />
        </CodeBlockActions>
      </CodeBlockHeader>
      <CodeBlockContent>
        {"export function greet(name: string) {\n  return `Hello, ${name}!`\n}"}
      </CodeBlockContent>
    </CodeBlock>
  ),
  beforeEach() {
    spyOn(navigator.clipboard, "writeText").mockResolvedValue()
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Copy" }))
    await expect(navigator.clipboard.writeText).toHaveBeenCalledWith(
      "export function greet(name: string) {\n  return `Hello, ${name}!`\n}"
    )
    await expect(
      await canvas.findByRole("button", { name: "Copied" })
    ).toBeInTheDocument()
  },
})

/**
 * Syntax colors from shiki. `highlightCode(code, language)` resolves to one node per line; render the
 * plain code until it resolves, then each line in a `CodeBlockLine`.
 *
 * @summary when syntax colors make longer code easier to read
 */
export const Highlighted = meta.story({
  name: "Highlighted",
  render: function HighlightedRender(args) {
    const code =
      'import { useState } from "react"\n\nexport function Counter() {\n  const [count, setCount] = useState(0)\n  return <button onClick={() => setCount(count + 1)}>{count}</button>\n}'
    const [lines, setLines] = useState<ReactNode[] | null>(null)

    useEffect(() => {
      highlightCode(code, "tsx").then(setLines)
    }, [code])

    return (
      <CodeBlock {...args} className="w-[32rem]">
        <CodeBlockHeader>
          <CodeBlockTitle>
            <FileCodeIcon />
            counter.tsx
          </CodeBlockTitle>
          <CodeBlockActions>
            <CodeBlockCopyButton value={code} />
          </CodeBlockActions>
        </CodeBlockHeader>
        <CodeBlockContent lineNumbers>
          {lines
            ? lines.map((line, index) => (
                <CodeBlockLine key={index}>{line}</CodeBlockLine>
              ))
            : code}
        </CodeBlockContent>
      </CodeBlock>
    )
  },
  play: async ({ canvasElement }) => {
    await waitFor(
      () =>
        expect(
          canvasElement.querySelector('[style*="--shiki-light"]')
        ).not.toBeNull(),
      {
        timeout: 5000,
      }
    )
  },
})

/**
 * Line numbers help when the answer refers to a line. `startLine` continues the count for an excerpt
 * from the middle of a file.
 *
 * @summary when the text refers to lines, or the code is an excerpt of a file
 */
export const LineNumbers = meta.story({
  name: "Line Numbers",
  render: (args) => (
    <CodeBlock {...args} className="w-96">
      <CodeBlockContent lineNumbers startLine={41}>
        {'if (!user) {\n  throw new Error("Not signed in")\n}\nreturn user.id'}
      </CodeBlockContent>
    </CodeBlock>
  ),
})

/**
 * A proposed change. `added` and `removed` lines get a `+`/`−` marker and color, so the user sees what
 * the edit does before accepting it.
 *
 * @summary to show a proposed change before users accept it
 */
export const Diff = meta.story({
  name: "Diff",
  render: (args) => (
    <CodeBlock {...args} className="w-96">
      <CodeBlockHeader>
        <CodeBlockTitle>config.ts</CodeBlockTitle>
      </CodeBlockHeader>
      <CodeBlockContent>
        <CodeBlockLine>export const config = {"{"}</CodeBlockLine>
        <CodeBlockLine variant="removed"> retries: 1,</CodeBlockLine>
        <CodeBlockLine variant="added"> retries: 3,</CodeBlockLine>
        <CodeBlockLine> timeout: 5000,</CodeBlockLine>
        <CodeBlockLine>{"}"}</CodeBlockLine>
      </CodeBlockContent>
    </CodeBlock>
  ),
})

/**
 * Draw attention to the lines an explanation talks about.
 *
 * @summary to point at the lines an explanation talks about
 */
export const HighlightedLines = meta.story({
  name: "Highlighted Lines",
  render: (args) => (
    <CodeBlock {...args} className="w-96">
      <CodeBlockContent lineNumbers>
        <CodeBlockLine>const total = items.reduce(</CodeBlockLine>
        <CodeBlockLine variant="highlighted">
          {" "}
          (sum, item) =&gt; sum + item.price * item.qty,
        </CodeBlockLine>
        <CodeBlockLine> 0</CodeBlockLine>
        <CodeBlockLine>)</CodeBlockLine>
      </CodeBlockContent>
    </CodeBlock>
  ),
})

/**
 * Command output from a tool call, with the exit status in the footer.
 *
 * @summary for command output from a tool call, with its exit status
 */
export const WithFooter = meta.story({
  name: "With Footer",
  render: (args) => (
    <CodeBlock {...args} className="w-96">
      <CodeBlockHeader>
        <CodeBlockTitle>
          <TerminalIcon />
          npm run build
        </CodeBlockTitle>
      </CodeBlockHeader>
      <CodeBlockContent>
        {
          "vite v7.1.0 building for production...\n✓ 412 modules transformed.\n✓ built in 3.21s"
        }
      </CodeBlockContent>
      <CodeBlockFooter>Exited with code 0</CodeBlockFooter>
    </CodeBlock>
  ),
})

/**
 * Output of a command that failed, such as a stack trace. The destructive variant colors the frame
 * and text.
 *
 * @summary for the output of a command that failed, such as a stack trace
 */
export const Destructive = meta.story({
  name: "Destructive",
  render: (args) => (
    <CodeBlock {...args} variant="destructive" className="w-96">
      <CodeBlockHeader>
        <CodeBlockTitle>
          <TerminalIcon />
          npm test
        </CodeBlockTitle>
      </CodeBlockHeader>
      <CodeBlockContent>
        {
          "TypeError: Cannot read properties of undefined (reading 'id')\n    at getUser (src/user.ts:12:18)"
        }
      </CodeBlockContent>
      <CodeBlockFooter>Exited with code 1</CodeBlockFooter>
    </CodeBlock>
  ),
})

/**
 * A denser block for side panels and nested tool output.
 *
 * @summary for side panels and nested tool output
 */
export const Small = meta.story({
  name: "Small",
  render: (args) => (
    <CodeBlock {...args} size="sm" className="w-80">
      <CodeBlockHeader>
        <CodeBlockTitle>.env.example</CodeBlockTitle>
      </CodeBlockHeader>
      <CodeBlockContent>
        {"DATABASE_URL=postgres://localhost:5432/app\nPORT=3000"}
      </CodeBlockContent>
    </CodeBlock>
  ),
})

/**
 * Wrap long lines instead of scrolling sideways, for prose-like content such as logs or Markdown.
 *
 * @summary for logs or prose-like content that should not scroll sideways
 */
export const Wrap = meta.story({
  name: "Wrap",
  render: (args) => (
    <CodeBlock {...args} className="w-80">
      <CodeBlockContent wrap>
        {
          "2025-03-04T10:21:07Z WARN request to https://api.example.com/v1/orders took 2412ms, above the 2000ms budget"
        }
      </CodeBlockContent>
    </CodeBlock>
  ),
})

/**
 * Without a header, put `CodeBlockActions` directly in the block: the copy button floats in the corner
 * and shows on hover or focus. After a click it reads "Copied" for two seconds.
 *
 * @summary for a short command users copy, without a header
 */
export const FloatingCopy = meta.story({
  name: "Floating Copy",
  beforeEach() {
    spyOn(navigator.clipboard, "writeText").mockResolvedValue()
  },
  render: (args) => (
    <CodeBlock {...args} className="w-96">
      <CodeBlockActions>
        <CodeBlockCopyButton value="npx shadcn@latest add code-block" />
      </CodeBlockActions>
      <CodeBlockContent>npx shadcn@latest add code-block</CodeBlockContent>
    </CodeBlock>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Copy" }))
    await expect(navigator.clipboard.writeText).toHaveBeenCalledWith(
      "npx shadcn@latest add code-block"
    )
    await expect(
      await canvas.findByRole("button", { name: "Copied" })
    ).toBeInTheDocument()
  },
})

// shortcut: Storybook 11.0.3 reads the meta JSDoc only through a default export; drop once CSF factories pick it up
export default meta
