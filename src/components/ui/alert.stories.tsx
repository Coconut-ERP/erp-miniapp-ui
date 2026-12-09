import preview from "../../../.storybook/preview"
import { AlertCircleIcon, InfoIcon } from "lucide-react"
import {
  Alert,
  AlertAction,
  AlertDescription,
  AlertTitle,
} from "@/components/ui/alert"
import { Button } from "@/components/ui/button"

/**
 * Alert is an inline, persistent message in the page flow, such as a notice above a form or a failed
 * payment. It has `role="alert"`, so screen readers announce it. For a brief message after an action
 * use [Toast](?path=/docs/ui-toast--docs); for a blocking confirmation use
 * [Alert Dialog](?path=/docs/ui-alert-dialog--docs).
 *
 * @summary an inline message that stays in the page until resolved
 */
const meta = preview.meta({
  title: "UI/Alert",
  component: Alert,
  subcomponents: { AlertTitle, AlertDescription, AlertAction },
})

/**
 * Neutral information the user should notice, such as a pending change. An icon sets the tone.
 *
 * @summary for neutral information users should notice, such as a pending change
 */
export const Default = meta.story({
  name: "Default",
  render: (args) => (
    <Alert {...args} className="w-96">
      <InfoIcon />
      <AlertTitle>Scheduled maintenance</AlertTitle>
      <AlertDescription>
        The dashboard will be read-only on Sunday from 02:00 to 04:00 UTC.
      </AlertDescription>
    </Alert>
  ),
})

/**
 * Errors the user must fix, such as a declined card. Say what went wrong and what to do next.
 *
 * @summary when users must fix an error, such as a declined card
 */
export const Destructive = meta.story({
  name: "Destructive",
  render: (args) => (
    <Alert {...args} variant="destructive" className="w-96">
      <AlertCircleIcon />
      <AlertTitle>Payment failed</AlertTitle>
      <AlertDescription>
        Your card was declined. Update your billing details to keep your plan.
      </AlertDescription>
    </Alert>
  ),
})

/**
 * `AlertAction` places a button in the top-right corner for the one thing that resolves the alert.
 *
 * @summary when one action resolves the alert, such as retry or upgrade
 */
export const WithAction = meta.story({
  name: "With Action",
  render: (args) => (
    <Alert {...args} className="w-96">
      <InfoIcon />
      <AlertTitle>New version available</AlertTitle>
      <AlertDescription>Reload to get the latest features.</AlertDescription>
      <AlertAction>
        <Button size="xs" variant="outline">
          Reload
        </Button>
      </AlertAction>
    </Alert>
  ),
})

/**
 * A one-line notice where a title alone says enough.
 *
 * @summary when a one-line notice says enough
 */
export const TitleOnly = meta.story({
  name: "Title Only",
  render: (args) => (
    <Alert {...args} className="w-96">
      <InfoIcon />
      <AlertTitle>Your changes were saved as a draft.</AlertTitle>
    </Alert>
  ),
})

// shortcut: Storybook 11.0.3 reads the meta JSDoc only through a default export; drop once CSF factories pick it up
export default meta
