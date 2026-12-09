import preview from "../../../.storybook/preview"
import {
  Progress,
  ProgressLabel,
  ProgressValue,
} from "@/components/ui/progress"

/**
 * Progress shows how far a task with a known end has come (upload, setup steps, quota).
 * Put `ProgressLabel` and `ProgressValue` inside as children; the track is built in.
 * For unknown duration use [Spinner](?path=/docs/ui-spinner--docs).
 *
 * @summary a bar for the progress of a task with a known end
 */
const meta = preview.meta({
  title: "UI/Progress",
  component: Progress,
  subcomponents: { ProgressLabel, ProgressValue },
})

/**
 * A bar with a visible label and percentage, such as a file upload.
 *
 * @summary to show how far a task has come, such as a file upload
 */
export const Default = meta.story({
  name: "Default",
  render: () => (
    <Progress value={60} className="w-72">
      <ProgressLabel>Uploading report.pdf</ProgressLabel>
      <ProgressValue />
    </Progress>
  ),
})

/**
 * A compact bar where the context already says what it measures. Give it an `aria-label`.
 *
 * @summary when the context already says what the bar measures
 */
export const BarOnly = meta.story({
  name: "Bar Only",
  args: { value: 33, "aria-label": "Profile completion", className: "w-72" },
})

/**
 * When the end is known but the current amount is not yet, pass `value={null}`.
 *
 * @summary while the amount done is not known yet
 */
export const Indeterminate = meta.story({
  name: "Indeterminate",
  render: () => (
    <Progress value={null} className="w-72">
      <ProgressLabel>Preparing export</ProgressLabel>
    </Progress>
  ),
})

/**
 * A finished task. Keep the bar briefly so the user sees it completed.
 *
 * @summary to confirm briefly that a task has finished
 */
export const Complete = meta.story({
  name: "Complete",
  render: () => (
    <Progress value={100} className="w-72">
      <ProgressLabel>Upload complete</ProgressLabel>
      <ProgressValue />
    </Progress>
  ),
})

// shortcut: Storybook 11.0.3 reads the meta JSDoc only through a default export; drop once CSF factories pick it up
export default meta
