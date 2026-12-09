import preview from "../../../.storybook/preview"
import { useState } from "react"
import { expect, waitFor } from "storybook/test"
import { Bubble, BubbleContent } from "@/components/ui/bubble"
import { Button } from "@/components/ui/button"
import { Message, MessageContent } from "@/components/ui/message"
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "@/components/ui/message-scroller"

/**
 * Message Scroller is the scrolling area of a chat. `MessageScrollerProvider` holds the scroll state
 * (`defaultScrollPosition`, `autoScroll`); inside it `MessageScroller` > `MessageScrollerViewport` (a
 * focusable region named "Messages") > `MessageScrollerContent` (a `log`) > one `MessageScrollerItem`
 * per [Message](?path=/docs/ui-message--docs). `MessageScrollerButton` appears when there is more to
 * see and jumps to the end (or start). The `useMessageScroller` hook scrolls from code. For any other
 * scrolling panel use [Scroll Area](?path=/docs/ui-scroll-area--docs).
 *
 * Props: those of `MessageScroller.Root` from `@shadcn/react`, plus `className`.
 *
 * @summary the scrolling area of a chat, opened at the latest message
 */
const meta = preview.meta({
  title: "UI/Message Scroller",
  component: MessageScroller,
  subcomponents: {
    MessageScrollerProvider,
    MessageScrollerViewport,
    MessageScrollerContent,
    MessageScrollerItem,
    MessageScrollerButton,
  },
})

/**
 * A conversation longer than its box. It opens at the latest message; scrolling up shows a button to
 * jump back to the end.
 *
 * @summary for a chat that opens at the latest message
 */
export const Default = meta.story({
  name: "Default",
  render: (args) => (
    <MessageScrollerProvider>
      <MessageScroller {...args} className="h-80 w-96 rounded-lg border">
        <MessageScrollerViewport className="p-4">
          <MessageScrollerContent>
            {[
              {
                id: "m1",
                align: "end",
                text: "Can you help me plan a weekend in Lisbon?",
              },
              {
                id: "m2",
                align: "start",
                text: "Of course. Are you more into food, history or beaches?",
              },
              {
                id: "m3",
                align: "end",
                text: "Food, mostly. And a bit of history.",
              },
              {
                id: "m4",
                align: "start",
                text: "Start Saturday at Time Out Market, then walk up to Alfama.",
              },
              {
                id: "m5",
                align: "start",
                text: "Castelo de São Jorge is at the top, with the best view.",
              },
              { id: "m6", align: "end", text: "And Sunday?" },
              {
                id: "m7",
                align: "start",
                text: "Take the 15E tram to Belém for pastéis and the monastery.",
              },
              { id: "m8", align: "end", text: "Perfect, thanks!" },
            ].map((message) => (
              <MessageScrollerItem key={message.id} messageId={message.id}>
                <Message align={message.align as "start" | "end"}>
                  <MessageContent>
                    <Bubble
                      variant={message.align === "end" ? "default" : "muted"}
                    >
                      <BubbleContent>{message.text}</BubbleContent>
                    </Bubble>
                  </MessageContent>
                </Message>
              </MessageScrollerItem>
            ))}
          </MessageScrollerContent>
        </MessageScrollerViewport>
        <MessageScrollerButton />
      </MessageScroller>
    </MessageScrollerProvider>
  ),
})

/**
 * A history the user reads from the top, such as a shared transcript. It opens at the start and the
 * button jumps to the end.
 *
 * @summary for a history users read from the start, such as a shared transcript
 */
export const StartAtTop = meta.story({
  name: "Start at Top",
  render: (args) => (
    <MessageScrollerProvider defaultScrollPosition="start">
      <MessageScroller {...args} className="h-64 w-96 rounded-lg border">
        <MessageScrollerViewport className="p-4">
          <MessageScrollerContent>
            {[
              "Kickoff: the team agreed to ship the beta on May 2.",
              "Design shared the final onboarding screens.",
              "Backend flagged a risk with the billing migration.",
              "QA asked for two extra days of regression testing.",
              "Product moved the launch to May 6.",
              "Marketing will update the announcement post.",
              "Next sync is Thursday at 10:00.",
            ].map((text, index) => (
              <MessageScrollerItem key={index}>
                <Message>
                  <MessageContent>
                    <Bubble variant="muted">
                      <BubbleContent>{text}</BubbleContent>
                    </Bubble>
                  </MessageContent>
                </Message>
              </MessageScrollerItem>
            ))}
          </MessageScrollerContent>
        </MessageScrollerViewport>
        <MessageScrollerButton />
      </MessageScroller>
    </MessageScrollerProvider>
  ),
  play: async ({ canvas, userEvent }) => {
    const viewport = canvas.getByRole("region", { name: "Messages" })
    const button = canvas.getByRole("button", {
      name: "Scroll to end",
      hidden: true,
    })
    await waitFor(() => expect(button).toHaveAttribute("data-active", "true"))
    await userEvent.click(button)
    await waitFor(() => expect(viewport.scrollTop).toBeGreaterThan(0))
  },
})

/**
 * While the assistant streams or new messages arrive, `autoScroll` keeps the view pinned to the end,
 * unless the user has scrolled up to read.
 *
 * @summary while the assistant streams or new messages arrive
 */
export const AutoScroll = meta.story({
  name: "Auto Scroll",
  render: function AutoScrollRender(args) {
    const [messages, setMessages] = useState([
      "Hi! How can I help?",
      "Ask me anything about your account.",
    ])

    return (
      <MessageScrollerProvider autoScroll>
        <div className="flex w-96 flex-col gap-2">
          <MessageScroller {...args} className="h-64 rounded-lg border">
            <MessageScrollerViewport className="p-4">
              <MessageScrollerContent>
                {messages.map((text, index) => (
                  <MessageScrollerItem key={index}>
                    <Message>
                      <MessageContent>
                        <Bubble variant="muted">
                          <BubbleContent>{text}</BubbleContent>
                        </Bubble>
                      </MessageContent>
                    </Message>
                  </MessageScrollerItem>
                ))}
              </MessageScrollerContent>
            </MessageScrollerViewport>
            <MessageScrollerButton />
          </MessageScroller>
          <Button
            variant="outline"
            onClick={() =>
              setMessages((current) => [
                ...current,
                `Update ${current.length - 1}: your order has shipped.`,
              ])
            }
          >
            Receive message
          </Button>
        </div>
      </MessageScrollerProvider>
    )
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: "Receive message" })
    )
    await expect(
      await canvas.findByText("Update 1: your order has shipped.")
    ).toBeInTheDocument()
  },
})

/**
 * Open at the user's last question instead of the very end, so a long answer is read from its start.
 * Mark the question's item with `scrollAnchor` and use `defaultScrollPosition="last-anchor"`.
 *
 * @summary so a long answer is read from its start, not its end
 */
export const LastAnchor = meta.story({
  name: "Last Anchor",
  render: (args) => (
    <MessageScrollerProvider defaultScrollPosition="last-anchor">
      <MessageScroller {...args} className="h-64 w-96 rounded-lg border">
        <MessageScrollerViewport className="p-4">
          <MessageScrollerContent>
            <MessageScrollerItem>
              <Message align="end">
                <MessageContent>
                  <Bubble>
                    <BubbleContent>
                      What does our refund policy say?
                    </BubbleContent>
                  </Bubble>
                </MessageContent>
              </Message>
            </MessageScrollerItem>
            <MessageScrollerItem>
              <Message>
                <MessageContent>
                  <Bubble variant="muted">
                    <BubbleContent>
                      Customers can ask for a full refund within 30 days of
                      purchase.
                    </BubbleContent>
                  </Bubble>
                </MessageContent>
              </Message>
            </MessageScrollerItem>
            <MessageScrollerItem scrollAnchor>
              <Message align="end">
                <MessageContent>
                  <Bubble>
                    <BubbleContent>And for annual plans?</BubbleContent>
                  </Bubble>
                </MessageContent>
              </Message>
            </MessageScrollerItem>
            <MessageScrollerItem>
              <Message>
                <MessageContent>
                  <Bubble variant="ghost">
                    <BubbleContent>
                      Annual plans are refunded pro rata for the unused months.
                      The request has to come from an account owner, and the
                      refund goes back to the original payment method within
                      5–10 business days. Discounts from the first year are not
                      refunded. If the plan was bought through a reseller, the
                      reseller handles the refund under their own terms, which
                      may differ from ours.
                    </BubbleContent>
                  </Bubble>
                </MessageContent>
              </Message>
            </MessageScrollerItem>
          </MessageScrollerContent>
        </MessageScrollerViewport>
        <MessageScrollerButton />
      </MessageScroller>
    </MessageScrollerProvider>
  ),
})

// shortcut: Storybook 11.0.3 reads the meta JSDoc only through a default export; drop once CSF factories pick it up
export default meta
