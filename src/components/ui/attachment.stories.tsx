import preview from "../../../.storybook/preview"
import { useState } from "react"
import { expect } from "storybook/test"
import {
  AlertCircleIcon,
  FileTextIcon,
  PaperclipIcon,
  XIcon,
} from "lucide-react"
import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentGroup,
  AttachmentMedia,
  AttachmentTitle,
  AttachmentTrigger,
} from "@/components/ui/attachment"
import { Spinner } from "@/components/ui/spinner"

/**
 * Attachment shows a file added to a chat message or a composer: an icon or thumbnail in
 * `AttachmentMedia`, name and details in `AttachmentContent`, and actions such as remove in
 * `AttachmentActions`. `state` tracks the upload (`idle`, `uploading`, `processing`, `error`, `done`),
 * `size` and `orientation` fit it to the space. `AttachmentTrigger` makes the whole card open a preview.
 * Place it inside a [Message](?path=/docs/ui-message--docs) next to a [Bubble](?path=/docs/ui-bubble--docs);
 * line several up in `AttachmentGroup`. For a generic list row use [Item](?path=/docs/ui-item--docs).
 *
 * @summary a file in a chat message or composer, with upload state and actions
 */
const meta = preview.meta({
  title: "UI/Attachment",
  component: Attachment,
  subcomponents: {
    AttachmentMedia,
    AttachmentContent,
    AttachmentTitle,
    AttachmentDescription,
    AttachmentActions,
    AttachmentAction,
    AttachmentTrigger,
    AttachmentGroup,
  },
})

/**
 * A file that finished uploading in the composer, with a button to remove it before sending.
 *
 * @summary for a file added to the composer that users may remove before sending
 */
export const Default = meta.story({
  name: "Default",
  render: function DefaultRender(args) {
    const [attached, setAttached] = useState(true)
    if (!attached)
      return <p className="text-sm text-muted-foreground">No files attached</p>
    return (
      <Attachment {...args}>
        <AttachmentMedia>
          <FileTextIcon />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>q3-report.pdf</AttachmentTitle>
          <AttachmentDescription>PDF · 2.4 MB</AttachmentDescription>
        </AttachmentContent>
        <AttachmentActions>
          <AttachmentAction
            aria-label="Remove q3-report.pdf"
            onClick={() => setAttached(false)}
          >
            <XIcon />
          </AttachmentAction>
        </AttachmentActions>
      </Attachment>
    )
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: "Remove q3-report.pdf" })
    )
    await expect(canvas.queryByText("q3-report.pdf")).not.toBeInTheDocument()
    await expect(canvas.getByText("No files attached")).toBeInTheDocument()
  },
})

/**
 * An image shown as a thumbnail. Vertical orientation gives the picture more room.
 *
 * @summary when the file is an image users recognise by its picture
 */
export const ImageAttachment = meta.story({
  name: "Image",
  render: (args) => (
    <Attachment {...args} orientation="vertical">
      <AttachmentMedia variant="image">
        <img src="/favicon.svg" alt="" />
      </AttachmentMedia>
      <AttachmentContent>
        <AttachmentTitle>logo.svg</AttachmentTitle>
        <AttachmentDescription>SVG · 4 KB</AttachmentDescription>
      </AttachmentContent>
    </Attachment>
  ),
})

/**
 * While the file uploads: a spinner replaces the icon and the title shimmers. Show progress in the
 * description and let the user cancel.
 *
 * @summary while a file uploads, so users can follow progress or cancel
 */
export const Uploading = meta.story({
  name: "Uploading",
  render: (args) => (
    <Attachment {...args} state="uploading">
      <AttachmentMedia>
        <Spinner />
      </AttachmentMedia>
      <AttachmentContent>
        <AttachmentTitle>meeting-notes.docx</AttachmentTitle>
        <AttachmentDescription>Uploading · 45%</AttachmentDescription>
      </AttachmentContent>
      <AttachmentActions>
        <AttachmentAction aria-label="Cancel upload">
          <XIcon />
        </AttachmentAction>
      </AttachmentActions>
    </Attachment>
  ),
})

/**
 * The upload is done but the server is still reading the file, for example extracting text before the
 * assistant can use it.
 *
 * @summary when the server still reads the file before the assistant can use it
 */
export const Processing = meta.story({
  name: "Processing",
  render: (args) => (
    <Attachment {...args} state="processing">
      <AttachmentMedia>
        <Spinner />
      </AttachmentMedia>
      <AttachmentContent>
        <AttachmentTitle>contract-v2.pdf</AttachmentTitle>
        <AttachmentDescription>Reading document…</AttachmentDescription>
      </AttachmentContent>
    </Attachment>
  ),
})

/**
 * The upload failed. Say why in the description and offer to remove the file.
 *
 * @summary when an upload failed, to say why and let users remove the file
 */
export const ErrorState = meta.story({
  name: "Error",
  render: (args) => (
    <Attachment {...args} state="error">
      <AttachmentMedia>
        <AlertCircleIcon />
      </AttachmentMedia>
      <AttachmentContent>
        <AttachmentTitle>recording.mov</AttachmentTitle>
        <AttachmentDescription>File is larger than 25 MB</AttachmentDescription>
      </AttachmentContent>
      <AttachmentActions>
        <AttachmentAction aria-label="Remove recording.mov">
          <XIcon />
        </AttachmentAction>
      </AttachmentActions>
    </Attachment>
  ),
})

/**
 * A dashed placeholder before a file is chosen, such as a slot the assistant asked the user to fill.
 *
 * @summary for an empty slot the assistant asked the user to fill with a file
 */
export const Idle = meta.story({
  name: "Idle",
  render: (args) => (
    <Attachment {...args} state="idle">
      <AttachmentMedia>
        <PaperclipIcon />
      </AttachmentMedia>
      <AttachmentContent>
        <AttachmentTitle>No file selected</AttachmentTitle>
        <AttachmentDescription>PDF or DOCX, up to 25 MB</AttachmentDescription>
      </AttachmentContent>
    </Attachment>
  ),
})

/**
 * Smaller sizes for dense places: `sm` in the composer, `xs` inline in a sent message.
 *
 * @summary to fit dense places: sm in the composer, xs inline in a sent message
 */
export const Sizes = meta.story({
  name: "Sizes",
  render: (args) => (
    <div className="flex flex-col items-start gap-3">
      <Attachment {...args} size="default">
        <AttachmentMedia>
          <FileTextIcon />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>brief.pdf</AttachmentTitle>
          <AttachmentDescription>Default</AttachmentDescription>
        </AttachmentContent>
      </Attachment>
      <Attachment {...args} size="sm">
        <AttachmentMedia>
          <FileTextIcon />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>brief.pdf</AttachmentTitle>
          <AttachmentDescription>Small</AttachmentDescription>
        </AttachmentContent>
      </Attachment>
      <Attachment {...args} size="xs">
        <AttachmentMedia>
          <FileTextIcon />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>brief.pdf</AttachmentTitle>
        </AttachmentContent>
      </Attachment>
    </div>
  ),
})

/**
 * Several files in one message. `AttachmentGroup` lays them out in a row that scrolls sideways when it
 * overflows.
 *
 * @summary when one message carries several files
 */
export const Group = meta.story({
  name: "Group",
  render: (args) => (
    <AttachmentGroup className="w-96">
      <Attachment {...args} orientation="vertical">
        <AttachmentMedia>
          <FileTextIcon />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>invoice-001.pdf</AttachmentTitle>
          <AttachmentDescription>120 KB</AttachmentDescription>
        </AttachmentContent>
      </Attachment>
      <Attachment {...args} orientation="vertical">
        <AttachmentMedia>
          <FileTextIcon />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>invoice-002.pdf</AttachmentTitle>
          <AttachmentDescription>98 KB</AttachmentDescription>
        </AttachmentContent>
      </Attachment>
      <Attachment {...args} orientation="vertical">
        <AttachmentMedia variant="image">
          <img src="/favicon.svg" alt="" />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>receipt.png</AttachmentTitle>
          <AttachmentDescription>310 KB</AttachmentDescription>
        </AttachmentContent>
      </Attachment>
    </AttachmentGroup>
  ),
})

/**
 * The whole card opens a preview. `AttachmentTrigger` covers the card with one button; actions stay
 * clickable above it. Give the trigger an `aria-label` that names the file.
 *
 * @summary when users should open a preview of the file
 */
export const Clickable = meta.story({
  name: "Clickable",
  render: (args) => (
    <Attachment {...args}>
      <AttachmentTrigger aria-label="Open q3-report.pdf" />
      <AttachmentMedia>
        <FileTextIcon />
      </AttachmentMedia>
      <AttachmentContent>
        <AttachmentTitle>q3-report.pdf</AttachmentTitle>
        <AttachmentDescription>PDF · 2.4 MB</AttachmentDescription>
      </AttachmentContent>
    </Attachment>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab()
    await expect(
      canvas.getByRole("button", { name: "Open q3-report.pdf" })
    ).toHaveFocus()
  },
})

// shortcut: Storybook 11.0.3 reads the meta JSDoc only through a default export; drop once CSF factories pick it up
export default meta
