import preview from "../../../.storybook/preview"
import { expect, screen, waitFor } from "storybook/test"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card"

/**
 * Hover Card previews what a link points to (a profile, a page, a ticket) when the pointer rests on it or
 * it gets keyboard focus. The trigger is a link (`href`) and stays the main action; the card only adds
 * context and must not hold anything the user needs, since touch users never see it. For a short label
 * use [Tooltip](?path=/docs/ui-tooltip--docs); for interactive content on click use
 * [Popover](?path=/docs/ui-popover--docs).
 *
 * @summary a preview card for a link, shown on hover or focus
 */
const meta = preview.meta({
  title: "UI/Hover Card",
  component: HoverCard,
  subcomponents: { HoverCardTrigger, HoverCardContent },
})

/**
 * A user mention that previews the profile. Moving the pointer away closes the card.
 *
 * @summary to preview a profile behind a user mention
 */
export const Default = meta.story({
  name: "Default",
  render: (args) => (
    <HoverCard {...args}>
      <HoverCardTrigger
        href="#"
        className="font-medium underline underline-offset-4"
      >
        @ada
      </HoverCardTrigger>
      <HoverCardContent>
        <div className="flex gap-3">
          <Avatar>
            <AvatarImage src="/favicon.svg" alt="Ada Lovelace" />
            <AvatarFallback>AL</AvatarFallback>
          </Avatar>
          <div className="grid gap-1">
            <p className="font-medium">Ada Lovelace</p>
            <p className="text-muted-foreground">
              Writes the first programs. Joined March 2024.
            </p>
          </div>
        </div>
      </HoverCardContent>
    </HoverCard>
  ),
  play: async ({ canvas, userEvent }) => {
    const link = canvas.getByRole("link", { name: "@ada" })
    await userEvent.hover(link)
    const card = await screen.findByText("Ada Lovelace", {}, { timeout: 2000 })
    await waitFor(() => expect(card).toBeVisible())
    await userEvent.unhover(link)
    await waitFor(
      () => expect(screen.queryByText("Ada Lovelace")).not.toBeInTheDocument(),
      {
        timeout: 2000,
      }
    )
  },
})

/**
 * `side` (bottom by default) keeps the card clear of nearby content, such as above a link at the
 * bottom of a list. It flips automatically when there is no room.
 *
 * @summary when the default position would cover nearby content
 */
export const Side = meta.story({
  name: "Side",
  render: (args) => (
    <HoverCard {...args}>
      <HoverCardTrigger
        href="#"
        className="font-medium underline underline-offset-4"
      >
        ENG-142
      </HoverCardTrigger>
      <HoverCardContent side="right">
        <p className="font-medium">Fix login redirect</p>
        <p className="text-muted-foreground">In progress · assigned to Ada</p>
      </HoverCardContent>
    </HoverCard>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.hover(canvas.getByRole("link", { name: "ENG-142" }))
    const card = await screen.findByText(
      "Fix login redirect",
      {},
      { timeout: 2000 }
    )
    await waitFor(() => expect(card).toBeVisible())
    await userEvent.keyboard("{Escape}")
    await waitFor(() =>
      expect(screen.queryByText("Fix login redirect")).not.toBeInTheDocument()
    )
  },
})

// shortcut: Storybook 11.0.3 reads the meta JSDoc only through a default export; drop once CSF factories pick it up
export default meta
