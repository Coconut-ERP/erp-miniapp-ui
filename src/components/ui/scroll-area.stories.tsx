import preview from "../../../.storybook/preview"
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"

/**
 * Scroll Area gives a fixed-size region a thin, themed scrollbar that looks the same on every OS.
 * Set a height (or width) on it; the content scrolls inside. The vertical bar is built in; add
 * `<ScrollBar orientation="horizontal" />` for horizontal scrolling. For a whole page, let the browser
 * scroll instead.
 *
 * @summary a fixed-size region with a themed scrollbar
 */
const meta = preview.meta({
  title: "UI/Scroll Area",
  component: ScrollArea,
  subcomponents: { ScrollBar },
})

/**
 * A long list in a panel of fixed height, such as tags or a log.
 *
 * @summary for a long list in a panel of fixed height
 */
export const Default = meta.story({
  name: "Default",
  render: (args) => (
    <ScrollArea {...args} className="h-72 w-48 rounded-md border">
      <div className="p-4">
        <h4 className="mb-4 text-sm leading-none font-medium">Tags</h4>
        <div className="text-sm">v1.2.0-beta.50</div>
        <Separator className="my-2" />
        <div className="text-sm">v1.2.0-beta.49</div>
        <Separator className="my-2" />
        <div className="text-sm">v1.2.0-beta.48</div>
        <Separator className="my-2" />
        <div className="text-sm">v1.2.0-beta.47</div>
        <Separator className="my-2" />
        <div className="text-sm">v1.2.0-beta.46</div>
        <Separator className="my-2" />
        <div className="text-sm">v1.2.0-beta.45</div>
        <Separator className="my-2" />
        <div className="text-sm">v1.2.0-beta.44</div>
        <Separator className="my-2" />
        <div className="text-sm">v1.2.0-beta.43</div>
        <Separator className="my-2" />
        <div className="text-sm">v1.2.0-beta.42</div>
        <Separator className="my-2" />
        <div className="text-sm">v1.2.0-beta.41</div>
        <Separator className="my-2" />
        <div className="text-sm">v1.2.0-beta.40</div>
        <Separator className="my-2" />
        <div className="text-sm">v1.2.0-beta.39</div>
      </div>
    </ScrollArea>
  ),
})

/**
 * A row wider than its container, such as a gallery. Add the horizontal `ScrollBar`.
 *
 * @summary for a row wider than its container, such as a gallery
 */
export const Horizontal = meta.story({
  name: "Horizontal",
  render: (args) => (
    <ScrollArea {...args} className="w-96 rounded-md border whitespace-nowrap">
      <div className="flex w-max gap-4 p-4">
        <div className="flex h-32 w-40 items-center justify-center rounded-md bg-muted">
          Ornella
        </div>
        <div className="flex h-32 w-40 items-center justify-center rounded-md bg-muted">
          Tom
        </div>
        <div className="flex h-32 w-40 items-center justify-center rounded-md bg-muted">
          Vladimir
        </div>
        <div className="flex h-32 w-40 items-center justify-center rounded-md bg-muted">
          Lukas
        </div>
      </div>
      <ScrollBar orientation="horizontal" />
    </ScrollArea>
  ),
})

// shortcut: Storybook 11.0.3 reads the meta JSDoc only through a default export; drop once CSF factories pick it up
export default meta
