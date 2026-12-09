import preview from "../../../.storybook/preview"
import { CheckIcon } from "lucide-react"
import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
} from "@/components/ui/avatar"

/**
 * Avatar shows a user or team as an image, with initials as `AvatarFallback` while the image
 * loads or when it fails. Always give `AvatarImage` an `alt`. Stack several with `AvatarGroup`
 * and `AvatarGroupCount`; show presence with `AvatarBadge`.
 *
 * @summary a user or team picture with an initials fallback
 */
const meta = preview.meta({
  title: "UI/Avatar",
  component: Avatar,
  subcomponents: {
    AvatarImage,
    AvatarFallback,
    AvatarBadge,
    AvatarGroup,
    AvatarGroupCount,
  },
})

/**
 * A user's picture, with initials shown until it loads.
 *
 * @summary to show who a user is, with initials while the picture loads
 */
export const Default = meta.story({
  name: "Default",
  render: (args) => (
    <Avatar {...args}>
      <AvatarImage src="/favicon.svg" alt="Ada Lovelace" />
      <AvatarFallback>AL</AvatarFallback>
    </Avatar>
  ),
})

/**
 * Users without a picture, or a picture that failed to load, show their initials.
 *
 * @summary for users without a picture or when the picture fails to load
 */
export const Fallback = meta.story({
  name: "Fallback",
  render: (args) => (
    <Avatar {...args}>
      <AvatarFallback>GH</AvatarFallback>
    </Avatar>
  ),
})

/**
 * The members of a project or thread, with a count for the rest.
 *
 * @summary to show the members of a project or thread in little space
 */
export const Group = meta.story({
  name: "Group",
  render: () => (
    <AvatarGroup>
      <Avatar>
        <AvatarFallback>AL</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarFallback>GH</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarFallback>AT</AvatarFallback>
      </Avatar>
      <AvatarGroupCount>+4</AvatarGroupCount>
    </AvatarGroup>
  ),
})

/**
 * `sm` for dense lists and comments, `lg` for profile headers.
 *
 * @summary to fit the context: sm in lists and comments, lg in profile headers
 */
export const Sizes = meta.story({
  name: "Sizes",
  render: () => (
    <div className="flex items-center gap-3">
      <Avatar size="sm">
        <AvatarFallback>AL</AvatarFallback>
      </Avatar>
      <Avatar size="default">
        <AvatarFallback>AL</AvatarFallback>
      </Avatar>
      <Avatar size="lg">
        <AvatarFallback>AL</AvatarFallback>
      </Avatar>
    </div>
  ),
})

/**
 * Presence or verification on the avatar corner. The badge is visual only, so state it in text too.
 *
 * @summary to show presence or verification on a user's picture
 */
export const WithBadge = meta.story({
  name: "With Badge",
  render: () => (
    <Avatar size="lg">
      <AvatarFallback>AL</AvatarFallback>
      <AvatarBadge>
        <CheckIcon />
      </AvatarBadge>
    </Avatar>
  ),
})

// shortcut: Storybook 11.0.3 reads the meta JSDoc only through a default export; drop once CSF factories pick it up
export default meta
