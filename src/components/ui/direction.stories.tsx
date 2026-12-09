import preview from "../../../.storybook/preview"
import { expect } from "storybook/test"
import { DirectionProvider } from "@/components/ui/direction"
import { Slider } from "@/components/ui/slider"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

/**
 * DirectionProvider tells Base UI components the reading direction, so keyboard navigation, sliders
 * and popup placement follow right-to-left languages such as Arabic or Hebrew. It only sets behavior:
 * also set `dir="rtl"` on an element (usually `<html>`) so the browser lays out text and CSS
 * logical properties right to left. Wrap the app once, near the root. It renders no element.
 *
 * @summary sets right-to-left behavior for the components inside it
 */
const meta = preview.meta({
  title: "UI/Direction",
  component: DirectionProvider,
})

/**
 * The typical use: wrap an Arabic or Hebrew page. An RTL page: `direction="rtl"` on the provider and `dir="rtl"` on the layout. Arrow keys follow the
 * reading direction, so ArrowLeft moves to the next tab.
 *
 * @summary for apps in right-to-left languages such as Arabic or Hebrew
 */
export const Default = meta.story({
  name: "Default",
  args: { direction: "rtl" },
  render: (args) => (
    <DirectionProvider {...args}>
      <div dir="rtl" lang="ar" className="w-80">
        <Tabs defaultValue="account">
          <TabsList>
            <TabsTrigger value="account">الحساب</TabsTrigger>
            <TabsTrigger value="password">كلمة المرور</TabsTrigger>
          </TabsList>
          <TabsContent value="account">غيّر اسمك وبريدك الإلكتروني.</TabsContent>
          <TabsContent value="password">غيّر كلمة المرور.</TabsContent>
        </Tabs>
      </div>
    </DirectionProvider>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("tab", { name: "الحساب" }))
    await userEvent.keyboard("{ArrowLeft}")
    await expect(canvas.getByRole("tab", { name: "كلمة المرور" })).toHaveFocus()
  },
})

/**
 * A slider in RTL fills from the right, matching how the user reads the scale.
 *
 * @summary for sliders in a right-to-left layout, which fill from the right
 */
export const RightToLeftSlider = meta.story({
  name: "Right to Left Slider",
  args: { direction: "rtl" },
  render: (args) => (
    <DirectionProvider {...args}>
      <div dir="rtl" lang="he" className="flex w-64 flex-col gap-2">
        <span id="direction-slider-label">עוצמת קול</span>
        <Slider defaultValue={[30]} aria-labelledby="direction-slider-label" />
      </div>
    </DirectionProvider>
  ),
})

/**
 * The default left-to-right direction, for comparison: ArrowRight moves to the next tab.
 *
 * @summary for left-to-right languages, the default when no provider is set
 */
export const LeftToRight = meta.story({
  name: "Left to Right",
  args: { direction: "ltr" },
  render: (args) => (
    <DirectionProvider {...args}>
      <div dir="ltr" className="w-80">
        <Tabs defaultValue="account">
          <TabsList>
            <TabsTrigger value="account">Account</TabsTrigger>
            <TabsTrigger value="password">Password</TabsTrigger>
          </TabsList>
          <TabsContent value="account">Change your name and email.</TabsContent>
          <TabsContent value="password">Change your password.</TabsContent>
        </Tabs>
      </div>
    </DirectionProvider>
  ),
})

// shortcut: Storybook 11.0.3 reads the meta JSDoc only through a default export; drop once CSF factories pick it up
export default meta
