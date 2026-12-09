import preview from "../../../.storybook/preview"
import { CopyIcon, FileTextIcon, RotateCcwIcon } from "lucide-react"
import {
  Attachment,
  AttachmentContent,
  AttachmentDescription,
  AttachmentMedia,
  AttachmentTitle,
} from "@/components/ui/attachment"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Bubble, BubbleContent } from "@/components/ui/bubble"
import { Button } from "@/components/ui/button"
import {
  Message,
  MessageAvatar,
  MessageContent,
  MessageFooter,
  MessageGroup,
  MessageHeader,
} from "@/components/ui/message"

/**
 * Message lays out one turn of a chat: `MessageAvatar` beside `MessageContent`, with an optional
 * `MessageHeader` (sender name) and `MessageFooter` (time, actions). `align="end"` mirrors the row for
 * the current user. Put the text in a [Bubble](?path=/docs/ui-bubble--docs) and files in an
 * [Attachment](?path=/docs/ui-attachment--docs); stack turns in `MessageGroup`, and scroll a long
 * conversation with [Message Scroller](?path=/docs/ui-message-scroller--docs).
 *
 * @summary the layout of one chat turn: avatar, name, bubbles and footer
 */
const meta = preview.meta({
  title: "UI/Message",
  component: Message,
  subcomponents: {
    MessageGroup,
    MessageAvatar,
    MessageContent,
    MessageHeader,
    MessageFooter,
  },
})

/**
 * A reply from another speaker: avatar on the start side, their name above the bubble.
 *
 * @summary for a reply from another speaker
 */
export const Default = meta.story({
  name: "Default",
  render: (args) => (
    <Message {...args} className="w-96">
      <MessageAvatar>
        <Avatar>
          <AvatarFallback>AI</AvatarFallback>
        </Avatar>
      </MessageAvatar>
      <MessageContent>
        <MessageHeader>Assistant</MessageHeader>
        <Bubble variant="muted">
          <BubbleContent>
            I booked the meeting room for Thursday at 10:00.
          </BubbleContent>
        </Bubble>
      </MessageContent>
    </Message>
  ),
})

/**
 * The current user's message. `align="end"` moves the avatar and the bubbles to the end side.
 *
 * @summary for the current user's own messages
 */
export const AlignEnd = meta.story({
  name: "Align End",
  render: (args) => (
    <Message {...args} align="end" className="w-96">
      <MessageAvatar>
        <Avatar>
          <AvatarFallback>JD</AvatarFallback>
        </Avatar>
      </MessageAvatar>
      <MessageContent>
        <Bubble>
          <BubbleContent>Can you move it to Friday instead?</BubbleContent>
        </Bubble>
      </MessageContent>
    </Message>
  ),
})

/**
 * A short back-and-forth. `MessageGroup` spaces the turns evenly.
 *
 * @summary for a back-and-forth of several turns
 */
export const Conversation = meta.story({
  name: "Conversation",
  render: (args) => (
    <MessageGroup className="w-96">
      <Message {...args} align="end">
        <MessageContent>
          <Bubble>
            <BubbleContent>What's on my calendar today?</BubbleContent>
          </Bubble>
        </MessageContent>
      </Message>
      <Message {...args}>
        <MessageAvatar>
          <Avatar>
            <AvatarFallback>AI</AvatarFallback>
          </Avatar>
        </MessageAvatar>
        <MessageContent>
          <Bubble variant="muted">
            <BubbleContent>
              A design review at 11:00 and a 1:1 with Sam at 15:30.
            </BubbleContent>
          </Bubble>
        </MessageContent>
      </Message>
      <Message {...args} align="end">
        <MessageContent>
          <Bubble>
            <BubbleContent>Thanks!</BubbleContent>
          </Bubble>
        </MessageContent>
      </Message>
    </MessageGroup>
  ),
})

/**
 * A footer for the send time or actions on the reply such as copy and retry. The avatar shifts up to
 * stay level with the bubble. Icon-only actions need an `aria-label`.
 *
 * @summary for the send time or actions on a reply, such as copy and retry
 */
export const WithFooter = meta.story({
  name: "With Footer",
  render: (args) => (
    <Message {...args} className="w-96">
      <MessageAvatar>
        <Avatar>
          <AvatarFallback>AI</AvatarFallback>
        </Avatar>
      </MessageAvatar>
      <MessageContent>
        <Bubble variant="muted">
          <BubbleContent>
            The build failed on the lint step. Want me to fix the warnings?
          </BubbleContent>
        </Bubble>
        <MessageFooter className="gap-1">
          <span className="me-1">10:42</span>
          <Button variant="ghost" size="icon-xs" aria-label="Copy message">
            <CopyIcon />
          </Button>
          <Button
            variant="ghost"
            size="icon-xs"
            aria-label="Regenerate response"
          >
            <RotateCcwIcon />
          </Button>
        </MessageFooter>
      </MessageContent>
    </Message>
  ),
})

/**
 * An assistant answer without a bubble surface. With a ghost bubble the header and footer drop their
 * inset to line up with the text.
 *
 * @summary for long assistant answers without a bubble
 */
export const GhostAnswer = meta.story({
  name: "Ghost Answer",
  render: (args) => (
    <Message {...args} className="w-96">
      <MessageContent>
        <MessageHeader>Assistant</MessageHeader>
        <Bubble variant="ghost">
          <BubbleContent>
            The contract renews automatically on March 1 unless either party
            gives 30 days' written notice. The price rises 4% on renewal.
          </BubbleContent>
        </Bubble>
        <MessageFooter>Answered in 2.3s</MessageFooter>
      </MessageContent>
    </Message>
  ),
})

/**
 * A message that carries a file. The attachment sits in the content column next to the text bubble.
 *
 * @summary when a message carries a file
 */
export const WithAttachment = meta.story({
  name: "With Attachment",
  render: (args) => (
    <Message {...args} align="end" className="w-96">
      <MessageContent>
        <Attachment>
          <AttachmentMedia>
            <FileTextIcon />
          </AttachmentMedia>
          <AttachmentContent>
            <AttachmentTitle>q3-report.pdf</AttachmentTitle>
            <AttachmentDescription>PDF · 2.4 MB</AttachmentDescription>
          </AttachmentContent>
        </Attachment>
        <Bubble>
          <BubbleContent>Summarize this for the board meeting.</BubbleContent>
        </Bubble>
      </MessageContent>
    </Message>
  ),
})

// shortcut: Storybook 11.0.3 reads the meta JSDoc only through a default export; drop once CSF factories pick it up
export default meta
