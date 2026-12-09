import preview from "../../../.storybook/preview"
import { expect, waitFor } from "storybook/test"
import {
  CheckIcon,
  CircleIcon,
  FileSearchIcon,
  GlobeIcon,
  TerminalIcon,
  XIcon,
} from "lucide-react"
import { Spinner } from "@/components/ui/spinner"
import {
  Trace,
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceDescription,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "@/components/ui/trace"

/**
 * Trace lists the steps an AI agent took to answer: tool calls, searches, file reads. Each `TraceLine`
 * holds a `TraceIcon`, a `TraceTitle` and an optional `TraceDescription` (count or duration), and its
 * `status` marks a step as `running`, `pending` or `error`. `TraceCollapsible` folds a step's details
 * under it. Show it above the answer inside a [Message](?path=/docs/ui-message--docs); put command
 * output in a [Code Block](?path=/docs/ui-code-block--docs).
 *
 * Props: every native `<div>` attribute (plus `className`, merged with the default classes); there are no custom props.
 *
 * @summary the steps an AI agent took, with status and expandable details
 */
const meta = preview.meta({
  title: "UI/Trace",
  component: Trace,
  subcomponents: {
    TraceLine,
    TraceIcon,
    TraceTitle,
    TraceDescription,
    TraceCollapsible,
    TraceCollapsibleTrigger,
    TraceCollapsibleContent,
  },
})

/**
 * Steps the agent finished before answering, so the user can see what the answer is based on.
 *
 * @summary to show the steps an answer is based on
 */
export const Default = meta.story({
  name: "Default",
  render: (args) => (
    <Trace {...args} className="w-96">
      <TraceLine>
        <TraceIcon>
          <GlobeIcon />
        </TraceIcon>
        <TraceTitle>Searched the web for "Lisbon weather"</TraceTitle>
        <TraceDescription>6 results</TraceDescription>
      </TraceLine>
      <TraceLine>
        <TraceIcon>
          <FileSearchIcon />
        </TraceIcon>
        <TraceTitle>Read forecast.json</TraceTitle>
        <TraceDescription>0.4s</TraceDescription>
      </TraceLine>
      <TraceLine>
        <TraceIcon>
          <CheckIcon />
        </TraceIcon>
        <TraceTitle>Done</TraceTitle>
      </TraceLine>
    </Trace>
  ),
})

/**
 * A step with details the user may want to check, such as the command and its output. It starts folded
 * so the trace stays short.
 *
 * @summary when users may want to check a step's details, such as its output
 */
export const Collapsible = meta.story({
  name: "Collapsible",
  render: (args) => (
    <Trace {...args} className="w-96">
      <TraceCollapsible>
        <TraceCollapsibleTrigger>
          <TraceLine>
            <TraceIcon>
              <TerminalIcon />
            </TraceIcon>
            <TraceTitle>Ran npm test</TraceTitle>
            <TraceDescription>12s</TraceDescription>
          </TraceLine>
        </TraceCollapsibleTrigger>
        <TraceCollapsibleContent>
          48 tests passed, 0 failed.
        </TraceCollapsibleContent>
      </TraceCollapsible>
    </Trace>
  ),
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: /Ran npm test/ })
    await expect(trigger).toHaveAttribute("aria-expanded", "false")
    await userEvent.click(trigger)
    await expect(trigger).toHaveAttribute("aria-expanded", "true")
    await waitFor(() =>
      expect(canvas.getByText("48 tests passed, 0 failed.")).toBeVisible()
    )
  },
})

/**
 * The step in progress. The title shimmers and a spinner replaces the icon until it finishes.
 *
 * @summary while the agent works on a step
 */
export const Running = meta.story({
  name: "Running",
  render: (args) => (
    <Trace {...args} className="w-96">
      <TraceLine>
        <TraceIcon>
          <CheckIcon />
        </TraceIcon>
        <TraceTitle>Read package.json</TraceTitle>
      </TraceLine>
      <TraceLine status="running">
        <TraceIcon>
          <Spinner />
        </TraceIcon>
        <TraceTitle>Installing dependencies</TraceTitle>
      </TraceLine>
    </Trace>
  ),
})

/**
 * Steps the agent plans to take but has not started. They are dimmed so the current step stands out.
 *
 * @summary to show what the agent plans to do next
 */
export const Pending = meta.story({
  name: "Pending",
  render: (args) => (
    <Trace {...args} className="w-96">
      <TraceLine status="pending">
        <TraceIcon>
          <CircleIcon />
        </TraceIcon>
        <TraceTitle>Run the test suite</TraceTitle>
      </TraceLine>
      <TraceLine status="pending">
        <TraceIcon>
          <CircleIcon />
        </TraceIcon>
        <TraceTitle>Open a pull request</TraceTitle>
      </TraceLine>
    </Trace>
  ),
})

/**
 * A step that failed. Say what failed in the title; put the error output in a collapsible below it.
 *
 * @summary when a step failed and users need to know why
 */
export const ErrorState = meta.story({
  name: "Error",
  render: (args) => (
    <Trace {...args} className="w-96">
      <TraceLine status="error">
        <TraceIcon>
          <XIcon />
        </TraceIcon>
        <TraceTitle>Could not reach api.example.com</TraceTitle>
        <TraceDescription>timeout</TraceDescription>
      </TraceLine>
    </Trace>
  ),
})

/**
 * A step that links to its result, such as opening the file the agent read. Wrap the line in a button
 * or link; it gets a hover color and a focus ring.
 *
 * @summary when a step leads to its result, such as the file the agent read
 */
export const Clickable = meta.story({
  name: "Clickable",
  render: (args) => (
    <Trace {...args} className="w-96">
      <button type="button">
        <TraceLine>
          <TraceIcon>
            <FileSearchIcon />
          </TraceIcon>
          <TraceTitle>Read src/app.tsx</TraceTitle>
          <TraceDescription>214 lines</TraceDescription>
        </TraceLine>
      </button>
    </Trace>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab()
    await expect(
      canvas.getByRole("button", { name: /Read src\/app\.tsx/ })
    ).toHaveFocus()
  },
})

// shortcut: Storybook 11.0.3 reads the meta JSDoc only through a default export; drop once CSF factories pick it up
export default meta
