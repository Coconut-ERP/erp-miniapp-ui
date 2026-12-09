import preview from "../../../.storybook/preview"
import { expect, fn } from "storybook/test"
import {
  Bubble,
  BubbleContent,
  BubbleGroup,
  BubbleReactions,
} from "@/components/ui/bubble"

/**
 * Bubble is the colored surface of one chat message. `Bubble` sets the color (`variant`) and side
 * (`align`); `BubbleContent` holds the text and can render as a button or link through `render`.
 * Wrap it in [Message](?path=/docs/ui-message--docs) for the avatar, name and timestamp, stack
 * consecutive bubbles in `BubbleGroup`, and pin emoji reactions with `BubbleReactions`.
 * For files sent in a chat use [Attachment](?path=/docs/ui-attachment--docs); for code use
 * [Code Block](?path=/docs/ui-code-block--docs).
 *
 * @summary the colored surface of one chat message, with variants and reactions
 */
const meta = preview.meta({
  title: "UI/Bubble",
  component: Bubble,
  subcomponents: { BubbleContent, BubbleGroup, BubbleReactions },
})

/**
 * The message the current user sent. The primary color marks it as theirs; pair with `align="end"`
 * inside a conversation.
 *
 * @summary for messages the current user sent
 */
export const Default = meta.story({
  name: "Default",
  render: (args) => (
    <Bubble {...args} align="end">
      <BubbleContent>
        Can you summarize the Q3 report in three bullet points?
      </BubbleContent>
    </Bubble>
  ),
})

/**
 * A two-sided conversation: the user's bubbles on the end side, the assistant's on the start side in a
 * quieter color so the two speakers are easy to tell apart.
 *
 * @summary for a chat where users must tell the two speakers apart at a glance
 */
export const Conversation = meta.story({
  name: "Conversation",
  render: (args) => (
    <div className="flex w-96 flex-col gap-3">
      <Bubble {...args} align="end">
        <BubbleContent>What's the weather in Lisbon tomorrow?</BubbleContent>
      </Bubble>
      <Bubble {...args} variant="muted">
        <BubbleContent>
          Sunny with a high of 24°C and a light breeze from the north-west.
        </BubbleContent>
      </Bubble>
    </div>
  ),
})

/**
 * Several messages sent in a row by the same speaker. `BubbleGroup` keeps them close together so they
 * read as one turn.
 *
 * @summary when one speaker sends several messages in a row
 */
export const Group = meta.story({
  name: "Group",
  render: (args) => (
    <BubbleGroup className="w-96">
      <Bubble {...args} variant="muted">
        <BubbleContent>I found three flights that match.</BubbleContent>
      </Bubble>
      <Bubble {...args} variant="muted">
        <BubbleContent>
          The cheapest leaves at 07:15 and costs €84.
        </BubbleContent>
      </Bubble>
      <Bubble {...args} variant="muted">
        <BubbleContent>Want me to hold a seat?</BubbleContent>
      </Bubble>
    </BubbleGroup>
  ),
})

/**
 * A neutral filled bubble for the other speaker when the primary color is taken by the user.
 *
 * @summary for the other speaker when the primary color belongs to the user
 */
export const Secondary = meta.story({
  name: "Secondary",
  render: (args) => (
    <Bubble {...args} variant="secondary">
      <BubbleContent>
        Sure, I'll send the invite for Thursday at 10.
      </BubbleContent>
    </Bubble>
  ),
})

/**
 * The quietest filled bubble, the usual choice for assistant replies.
 *
 * @summary for assistant replies, the usual quiet choice
 */
export const Muted = meta.story({
  name: "Muted",
  render: (args) => (
    <Bubble {...args} variant="muted">
      <BubbleContent>
        Here's a draft reply you can edit before sending.
      </BubbleContent>
    </Bubble>
  ),
})

/**
 * A light tint of the primary color: ties the bubble to the brand without the weight of a solid fill.
 *
 * @summary to tie a bubble to the brand without the weight of a solid fill
 */
export const Tinted = meta.story({
  name: "Tinted",
  render: (args) => (
    <Bubble {...args} variant="tinted" align="end">
      <BubbleContent>Let's go with the second option.</BubbleContent>
    </Bubble>
  ),
})

/**
 * A bordered bubble for chats on a colored or busy background, where a fill would blend in.
 *
 * @summary for chats on a colored or busy background where a fill would blend in
 */
export const Outline = meta.story({
  name: "Outline",
  render: (args) => (
    <Bubble {...args} variant="outline">
      <BubbleContent>I've attached the signed contract below.</BubbleContent>
    </Bubble>
  ),
})

/**
 * No surface and full width: long assistant answers that read like a document rather than a chat
 * message.
 *
 * @summary for long assistant answers that read like a document
 */
export const Ghost = meta.story({
  name: "Ghost",
  render: (args) => (
    <Bubble {...args} variant="ghost" className="w-96">
      <BubbleContent>
        Revenue grew 12% quarter over quarter, driven mostly by the new
        enterprise plan. Churn held steady at 2.1%, and the support backlog fell
        by a third after the help-center relaunch.
      </BubbleContent>
    </Bubble>
  ),
})

/**
 * A message that failed: the assistant hit an error or the user's message could not be sent.
 *
 * @summary when a message failed to send or the assistant hit an error
 */
export const Destructive = meta.story({
  name: "Destructive",
  render: (args) => (
    <Bubble {...args} variant="destructive">
      <BubbleContent>
        Something went wrong while generating a response. Try again.
      </BubbleContent>
    </Bubble>
  ),
})

/**
 * Emoji reactions pinned to the bubble edge. `side` and `align` move them to any corner.
 *
 * @summary when users react to a message with emoji
 */
export const WithReactions = meta.story({
  name: "With Reactions",
  render: (args) => (
    <div className="flex w-96 flex-col gap-10 py-4">
      <Bubble {...args} variant="muted">
        <BubbleContent>
          The deploy finished, all checks are green.
        </BubbleContent>
        <BubbleReactions>🎉 2</BubbleReactions>
      </Bubble>
      <Bubble {...args} align="end">
        <BubbleContent>Great, merging now.</BubbleContent>
        <BubbleReactions side="top" align="start">
          👍
        </BubbleReactions>
      </Bubble>
    </div>
  ),
})

/**
 * A bubble the user can act on, such as a suggested prompt. `render={<button />}` makes the surface
 * focusable and adds a hover color.
 *
 * @summary for suggested prompts the user can send with one click
 */
export const Clickable = meta.story({
  name: "Clickable",
  args: { onClick: fn() },
  render: ({ onClick, ...args }) => (
    <Bubble {...args} variant="outline">
      <BubbleContent render={<button type="button" />} onClick={onClick}>
        Draft a follow-up email to the client
      </BubbleContent>
    </Bubble>
  ),
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(
      canvas.getByRole("button", {
        name: "Draft a follow-up email to the client",
      })
    )
    await expect(args.onClick).toHaveBeenCalledOnce()
  },
})

// shortcut: Storybook 11.0.3 reads the meta JSDoc only through a default export; drop once CSF factories pick it up
export default meta
