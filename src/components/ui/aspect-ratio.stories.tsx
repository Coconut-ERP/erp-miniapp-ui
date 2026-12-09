import preview from "../../../.storybook/preview"
import { AspectRatio } from "@/components/ui/aspect-ratio"

/**
 * AspectRatio keeps its content at a fixed width-to-height ratio (`ratio={16 / 9}`) as the width
 * changes, so images, videos and maps do not shift the layout while loading. Place the media
 * inside with `size-full object-cover`.
 *
 * @summary keeps media at a fixed width-to-height ratio
 */
const meta = preview.meta({
  title: "UI/Aspect Ratio",
  component: AspectRatio,
})

/**
 * Video thumbnails and hero images, the most common widescreen ratio.
 *
 * @summary for video thumbnails and hero images in widescreen
 */
export const Default = meta.story({
  name: "Default",
  render: () => (
    <div className="w-80">
      <AspectRatio ratio={16 / 9} className="rounded-lg bg-muted">
        <img
          src="/favicon.svg"
          alt="Product preview"
          className="size-full rounded-lg object-contain"
        />
      </AspectRatio>
    </div>
  ),
})

/**
 * Avatars, product tiles and grid thumbnails that must line up.
 *
 * @summary for tiles and thumbnails that must line up in a grid
 */
export const Square = meta.story({
  name: "Square",
  render: () => (
    <div className="w-40">
      <AspectRatio
        ratio={1}
        className="flex items-center justify-center rounded-lg bg-muted text-sm text-muted-foreground"
      >
        1:1
      </AspectRatio>
    </div>
  ),
})

/**
 * Portrait media such as phone screenshots or story cards.
 *
 * @summary for phone screenshots and story cards
 */
export const Portrait = meta.story({
  name: "Portrait",
  render: () => (
    <div className="w-40">
      <AspectRatio
        ratio={9 / 16}
        className="flex items-center justify-center rounded-lg bg-muted text-sm text-muted-foreground"
      >
        9:16
      </AspectRatio>
    </div>
  ),
})

// shortcut: Storybook 11.0.3 reads the meta JSDoc only through a default export; drop once CSF factories pick it up
export default meta
