import preview from "../../../.storybook/preview"
import { useEffect, useState } from "react"
import { expect, waitFor } from "storybook/test"
import { Card, CardContent } from "@/components/ui/card"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel"

/**
 * Carousel shows one or a few slides at a time from a longer set, with previous/next buttons, swipe
 * and arrow keys (Embla under the hood). Use it for galleries or featured items where only a few fit.
 * Give the carousel an `aria-label`, and leave room at the sides for the buttons. Pass Embla options
 * in `opts` (such as `loop`), and read the API with `setApi`. For content the user must compare side
 * by side, show a grid or [Table](?path=/docs/ui-table--docs) instead.
 *
 * @summary slides shown one or a few at a time with previous/next controls
 */
const meta = preview.meta({
  title: "UI/Carousel",
  component: Carousel,
  subcomponents: {
    CarouselContent,
    CarouselItem,
    CarouselPrevious,
    CarouselNext,
  },
})

/**
 * One slide at a time with buttons on both sides; Previous is disabled on the first slide.
 *
 * @summary to browse a few items one at a time, such as product photos
 */
export const Default = meta.story({
  name: "Default",
  render: (args) => (
    <Carousel {...args} aria-label="Featured products" className="mx-12 w-64">
      <CarouselContent>
        <CarouselItem aria-label="Slide 1 of 3">
          <Card>
            <CardContent className="flex aspect-square items-center justify-center text-4xl font-semibold">
              1
            </CardContent>
          </Card>
        </CarouselItem>
        <CarouselItem aria-label="Slide 2 of 3">
          <Card>
            <CardContent className="flex aspect-square items-center justify-center text-4xl font-semibold">
              2
            </CardContent>
          </Card>
        </CarouselItem>
        <CarouselItem aria-label="Slide 3 of 3">
          <Card>
            <CardContent className="flex aspect-square items-center justify-center text-4xl font-semibold">
              3
            </CardContent>
          </Card>
        </CarouselItem>
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  ),
  play: async ({ canvas, userEvent }) => {
    const region = canvas.getByRole("region", { name: "Featured products" })
    const second = canvas.getByRole("group", { name: "Slide 2 of 3" })
    const previous = canvas.getByRole("button", { name: "Previous slide" })
    await waitFor(() =>
      expect(canvas.getByRole("button", { name: "Next slide" })).toBeEnabled()
    )
    await expect(previous).toBeDisabled()
    await userEvent.click(canvas.getByRole("button", { name: "Next slide" }))
    await waitFor(() => expect(previous).toBeEnabled())
    // Slide 2 has scrolled into the visible area of the carousel.
    await waitFor(() =>
      expect(
        Math.abs(
          second.getBoundingClientRect().right -
            region.getBoundingClientRect().right
        )
      ).toBeLessThan(2)
    )
  },
})

/**
 * Set a `basis-*` class on each item to show several slides per view, such as a product row.
 *
 * @summary to browse a row of items, such as related products
 */
export const MultiplePerView = meta.story({
  name: "Multiple per View",
  render: (args) => (
    <Carousel
      {...args}
      aria-label="Team members"
      opts={{ align: "start" }}
      className="mx-12 w-96"
    >
      <CarouselContent>
        <CarouselItem className="basis-1/3" aria-label="Ada">
          <Card>
            <CardContent className="flex aspect-square items-center justify-center font-semibold">
              Ada
            </CardContent>
          </Card>
        </CarouselItem>
        <CarouselItem className="basis-1/3" aria-label="Grace">
          <Card>
            <CardContent className="flex aspect-square items-center justify-center font-semibold">
              Grace
            </CardContent>
          </Card>
        </CarouselItem>
        <CarouselItem className="basis-1/3" aria-label="Linus">
          <Card>
            <CardContent className="flex aspect-square items-center justify-center font-semibold">
              Linus
            </CardContent>
          </Card>
        </CarouselItem>
        <CarouselItem className="basis-1/3" aria-label="Margaret">
          <Card>
            <CardContent className="flex aspect-square items-center justify-center font-semibold">
              Margaret
            </CardContent>
          </Card>
        </CarouselItem>
        <CarouselItem className="basis-1/3" aria-label="Alan">
          <Card>
            <CardContent className="flex aspect-square items-center justify-center font-semibold">
              Alan
            </CardContent>
          </Card>
        </CarouselItem>
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  ),
})

/**
 * `orientation="vertical"` scrolls up and down; give the content a fixed height.
 *
 * @summary when items scroll up and down in a fixed-height area
 */
export const Vertical = meta.story({
  name: "Vertical",
  render: (args) => (
    <Carousel
      {...args}
      aria-label="Announcements"
      orientation="vertical"
      className="my-12 w-64"
    >
      <CarouselContent className="h-40">
        <CarouselItem aria-label="Announcement 1 of 3">
          <Card>
            <CardContent className="flex h-28 items-center justify-center">
              New dashboard is live
            </CardContent>
          </Card>
        </CarouselItem>
        <CarouselItem aria-label="Announcement 2 of 3">
          <Card>
            <CardContent className="flex h-28 items-center justify-center">
              Dark mode is here
            </CardContent>
          </Card>
        </CarouselItem>
        <CarouselItem aria-label="Announcement 3 of 3">
          <Card>
            <CardContent className="flex h-28 items-center justify-center">
              API v2 released
            </CardContent>
          </Card>
        </CarouselItem>
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  ),
})

/**
 * `opts={{ loop: true }}` wraps from the last slide to the first, so both buttons stay enabled.
 *
 * @summary when the items have no natural start or end
 */
export const Loop = meta.story({
  name: "Loop",
  render: (args) => (
    <Carousel
      {...args}
      aria-label="Testimonials"
      opts={{ loop: true }}
      className="mx-12 w-64"
    >
      <CarouselContent>
        <CarouselItem aria-label="Testimonial 1 of 3">
          <Card>
            <CardContent className="flex aspect-video items-center justify-center">
              “Shipped in a day.”
            </CardContent>
          </Card>
        </CarouselItem>
        <CarouselItem aria-label="Testimonial 2 of 3">
          <Card>
            <CardContent className="flex aspect-video items-center justify-center">
              “Our team loves it.”
            </CardContent>
          </Card>
        </CarouselItem>
        <CarouselItem aria-label="Testimonial 3 of 3">
          <Card>
            <CardContent className="flex aspect-video items-center justify-center">
              “Best support ever.”
            </CardContent>
          </Card>
        </CarouselItem>
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  ),
  play: async ({ canvas }) => {
    await waitFor(() =>
      expect(
        canvas.getByRole("button", { name: "Previous slide" })
      ).toBeEnabled()
    )
  },
})

/**
 * `setApi` hands you the Embla API, for example to show "Slide 2 of 5" or sync thumbnails.
 *
 * @summary to show the current position, such as "Slide 2 of 5"
 */
export const WithSlideCounter = meta.story({
  name: "With Slide Counter",
  render: function WithSlideCounterRender(args) {
    const [api, setApi] = useState<CarouselApi>()
    const [current, setCurrent] = useState(1)
    const [count, setCount] = useState(0)

    useEffect(() => {
      if (!api) return
      setCount(api.scrollSnapList().length)
      setCurrent(api.selectedScrollSnap() + 1)
      api.on("select", () => setCurrent(api.selectedScrollSnap() + 1))
    }, [api])

    return (
      <div className="mx-12 w-64">
        <Carousel {...args} aria-label="Photos" setApi={setApi}>
          <CarouselContent>
            <CarouselItem aria-label="Photo 1">
              <Card>
                <CardContent className="flex aspect-square items-center justify-center text-4xl font-semibold">
                  1
                </CardContent>
              </Card>
            </CarouselItem>
            <CarouselItem aria-label="Photo 2">
              <Card>
                <CardContent className="flex aspect-square items-center justify-center text-4xl font-semibold">
                  2
                </CardContent>
              </Card>
            </CarouselItem>
            <CarouselItem aria-label="Photo 3">
              <Card>
                <CardContent className="flex aspect-square items-center justify-center text-4xl font-semibold">
                  3
                </CardContent>
              </Card>
            </CarouselItem>
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
        <p
          className="py-2 text-center text-sm text-muted-foreground"
          aria-live="polite"
        >
          Slide {current} of {count}
        </p>
      </div>
    )
  },
  play: async ({ canvas, userEvent }) => {
    await waitFor(() =>
      expect(canvas.getByText("Slide 1 of 3")).toBeInTheDocument()
    )
    await userEvent.click(canvas.getByRole("button", { name: "Next slide" }))
    await waitFor(() =>
      expect(canvas.getByText("Slide 2 of 3")).toBeInTheDocument()
    )
  },
})

// shortcut: Storybook 11.0.3 reads the meta JSDoc only through a default export; drop once CSF factories pick it up
export default meta
