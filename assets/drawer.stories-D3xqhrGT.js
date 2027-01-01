import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{B as t,S as n,V as r,n as i,r as a}from"./iframe-O7Wkrg95.js";import{r as o,t as s}from"./button-pc7gaolx.js";import{a as c,c as l,i as u,n as d,o as f,r as p,s as m,t as h,u as g}from"./drawer-DRIusuFK.js";var _,v,y,b,x,S,C,w,T,E,D;function O(){return(O=e((()=>{t(),i(),o(),g(),_=n(),r(),{expect:v,screen:y,waitFor:b}=__STORYBOOK_MODULE_TEST__,x=a.meta({title:`UI/Drawer`,component:h,subcomponents:{DrawerTrigger:l,DrawerContent:p,DrawerHeader:f,DrawerTitle:m,DrawerDescription:u,DrawerFooter:c,DrawerClose:d},parameters:{docs:{description:{component:"Drawer is a panel that slides in from a screen edge and can be swiped away, built for touch screens:\nmobile menus, action sheets, a record's details on a phone. `swipeDirection` (down by default) sets\nthe edge, `showSwipeHandle` adds a grab bar, `snapPoints` lets it rest at several heights.\nOn desktop prefer [Sheet](?path=/docs/ui-sheet--docs) for side panels or [Dialog](?path=/docs/ui-dialog--docs)\nfor a centered modal. Always give it a `DrawerTitle`.\n\n@summary a swipeable panel from a screen edge for touch screens"}}}}),S=x.story({name:`Default`,render:e=>(0,_.jsxs)(h,{...e,children:[(0,_.jsx)(l,{render:(0,_.jsx)(s,{variant:`outline`}),children:`Move to folder`}),(0,_.jsxs)(p,{children:[(0,_.jsxs)(f,{children:[(0,_.jsx)(m,{children:`Move 3 files`}),(0,_.jsx)(u,{children:`The files keep their sharing settings.`})]}),(0,_.jsxs)(c,{className:`pt-4`,children:[(0,_.jsx)(s,{children:`Move here`}),(0,_.jsx)(d,{render:(0,_.jsx)(s,{variant:`outline`}),children:`Cancel`})]})]})]}),play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`Move to folder`}));let n=await y.findByRole(`dialog`,{name:`Move 3 files`});await b(()=>v(n).toBeVisible()),await t.click(y.getByRole(`button`,{name:`Cancel`})),await b(()=>v(y.queryByRole(`dialog`)).not.toBeInTheDocument())}}),C=x.story({name:`With Swipe Handle`,args:{showSwipeHandle:!0},render:e=>(0,_.jsxs)(h,{...e,children:[(0,_.jsx)(l,{render:(0,_.jsx)(s,{variant:`outline`}),children:`Share`}),(0,_.jsxs)(p,{children:[(0,_.jsxs)(f,{children:[(0,_.jsx)(m,{children:`Share photo`}),(0,_.jsx)(u,{children:`Send a link or copy it.`})]}),(0,_.jsx)(c,{className:`pt-4`,children:(0,_.jsx)(s,{children:`Copy link`})})]})]}),play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`Share`}));let n=await y.findByRole(`dialog`,{name:`Share photo`});await b(()=>v(n).toBeVisible()),await t.keyboard(`{Escape}`),await b(()=>v(y.queryByRole(`dialog`)).not.toBeInTheDocument())}}),w=x.story({name:`Swipe Directions`,render:e=>(0,_.jsxs)(`div`,{className:`flex gap-2`,children:[(0,_.jsxs)(h,{...e,swipeDirection:`up`,children:[(0,_.jsx)(l,{render:(0,_.jsx)(s,{variant:`outline`}),children:`Up`}),(0,_.jsxs)(p,{children:[(0,_.jsxs)(f,{children:[(0,_.jsx)(m,{children:`Top drawer`}),(0,_.jsx)(u,{children:`Swipe up to close.`})]}),(0,_.jsx)(c,{className:`pt-4`,children:(0,_.jsx)(d,{render:(0,_.jsx)(s,{variant:`outline`}),children:`Close`})})]})]}),(0,_.jsxs)(h,{...e,swipeDirection:`right`,children:[(0,_.jsx)(l,{render:(0,_.jsx)(s,{variant:`outline`}),children:`Right`}),(0,_.jsxs)(p,{children:[(0,_.jsxs)(f,{children:[(0,_.jsx)(m,{children:`Right drawer`}),(0,_.jsx)(u,{children:`Swipe right to close.`})]}),(0,_.jsx)(c,{className:`pt-4`,children:(0,_.jsx)(d,{render:(0,_.jsx)(s,{variant:`outline`}),children:`Close`})})]})]}),(0,_.jsxs)(h,{...e,swipeDirection:`down`,children:[(0,_.jsx)(l,{render:(0,_.jsx)(s,{variant:`outline`}),children:`Down`}),(0,_.jsxs)(p,{children:[(0,_.jsxs)(f,{children:[(0,_.jsx)(m,{children:`Bottom drawer`}),(0,_.jsx)(u,{children:`Swipe down to close.`})]}),(0,_.jsx)(c,{className:`pt-4`,children:(0,_.jsx)(d,{render:(0,_.jsx)(s,{variant:`outline`}),children:`Close`})})]})]}),(0,_.jsxs)(h,{...e,swipeDirection:`left`,children:[(0,_.jsx)(l,{render:(0,_.jsx)(s,{variant:`outline`}),children:`Left`}),(0,_.jsxs)(p,{children:[(0,_.jsxs)(f,{children:[(0,_.jsx)(m,{children:`Left drawer`}),(0,_.jsx)(u,{children:`Swipe left to close.`})]}),(0,_.jsx)(c,{className:`pt-4`,children:(0,_.jsx)(d,{render:(0,_.jsx)(s,{variant:`outline`}),children:`Close`})})]})]})]}),play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`Left`}));let n=await y.findByRole(`dialog`,{name:`Left drawer`});await b(()=>v(n).toBeVisible()),await t.click(y.getByRole(`button`,{name:`Close`})),await b(()=>v(y.queryByRole(`dialog`)).not.toBeInTheDocument())}}),T=x.story({name:`Snap Points`,args:{snapPoints:[.5,1],showSwipeHandle:!0},render:e=>(0,_.jsxs)(h,{...e,children:[(0,_.jsx)(l,{render:(0,_.jsx)(s,{variant:`outline`}),children:`Show results`}),(0,_.jsxs)(p,{children:[(0,_.jsxs)(f,{children:[(0,_.jsx)(m,{children:`12 places nearby`}),(0,_.jsx)(u,{children:`Drag up to see the full list.`})]}),(0,_.jsxs)(`ul`,{className:`grid gap-2 p-4 text-sm`,children:[(0,_.jsx)(`li`,{children:`Blue Bottle Coffee · 0.2 km`}),(0,_.jsx)(`li`,{children:`Tartine Bakery · 0.4 km`}),(0,_.jsx)(`li`,{children:`Mission Dolores Park · 0.6 km`})]})]})]}),play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`Show results`}));let n=await y.findByRole(`dialog`,{name:`12 places nearby`});await b(()=>v(n).toBeVisible()),await t.keyboard(`{Escape}`),await b(()=>v(y.queryByRole(`dialog`)).not.toBeInTheDocument())}}),E=x.story({name:`Dialog On Desktop`,render:()=>(0,_.jsxs)(h,{showSwipeHandle:!0,children:[(0,_.jsx)(l,{render:(0,_.jsx)(s,{variant:`outline`}),children:`Move to folder`}),(0,_.jsxs)(p,{desktop:`dialog`,children:[(0,_.jsxs)(f,{children:[(0,_.jsx)(m,{children:`Move 3 files`}),(0,_.jsx)(u,{children:`The files keep their sharing settings.`})]}),(0,_.jsx)(c,{className:`pt-4`,children:(0,_.jsx)(d,{render:(0,_.jsx)(s,{}),children:`Move here`})})]})]}),play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`Move to folder`}));let n=await y.findByRole(`dialog`,{name:`Move 3 files`});await b(()=>{let e=n.getBoundingClientRect();v(e.width).toBeLessThanOrEqual(448),v(Math.abs(e.top+e.height/2-window.innerHeight/2)).toBeLessThan(2)}),await v(y.getByText(`Move 3 files`)).toHaveStyle({textAlign:`left`})}}),D=[`Default`,`WithSwipeHandle`,`SwipeDirections`,`SnapPoints`,`DialogOnDesktop`],S.input.parameters={...S.input.parameters,docs:{...S.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Default",
  render: (args) => (
    <Drawer {...args}>
      <DrawerTrigger render={<Button variant="outline" />}>
        Move to folder
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Move 3 files</DrawerTitle>
          <DrawerDescription>
            The files keep their sharing settings.
          </DrawerDescription>
        </DrawerHeader>
        <DrawerFooter className="pt-4">
          <Button>Move here</Button>
          <DrawerClose render={<Button variant="outline" />}>
            Cancel
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: "Move to folder" })
    )
    const drawer = await screen.findByRole("dialog", { name: "Move 3 files" })
    await waitFor(() => expect(drawer).toBeVisible())
    await userEvent.click(screen.getByRole("button", { name: "Cancel" }))
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )
  },
})`,...S.input.parameters?.docs?.source},description:{story:`A bottom sheet of choices on mobile. Swipe down, Escape or a \`DrawerClose\` dismisses it.

@summary for a set of choices on mobile that users can swipe away`,...S.input.parameters?.docs?.description}}},C.input.parameters={...C.input.parameters,docs:{...C.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "With Swipe Handle",
  args: { showSwipeHandle: true },
  render: (args) => (
    <Drawer {...args}>
      <DrawerTrigger render={<Button variant="outline" />}>Share</DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Share photo</DrawerTitle>
          <DrawerDescription>Send a link or copy it.</DrawerDescription>
        </DrawerHeader>
        <DrawerFooter className="pt-4">
          <Button>Copy link</Button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Share" }))
    const drawer = await screen.findByRole("dialog", { name: "Share photo" })
    await waitFor(() => expect(drawer).toBeVisible())
    await userEvent.keyboard("{Escape}")
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )
  },
})`,...C.input.parameters?.docs?.source},description:{story:`\`showSwipeHandle\` draws a grab bar so touch users see that the panel can be swiped away.

@summary to show touch users that the panel can be swiped away`,...C.input.parameters?.docs?.description}}},w.input.parameters={...w.input.parameters,docs:{...w.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Swipe Directions",
  render: (args) => (
    <div className="flex gap-2">
      <Drawer {...args} swipeDirection="up">
        <DrawerTrigger render={<Button variant="outline" />}>Up</DrawerTrigger>
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>Top drawer</DrawerTitle>
            <DrawerDescription>Swipe up to close.</DrawerDescription>
          </DrawerHeader>
          <DrawerFooter className="pt-4">
            <DrawerClose render={<Button variant="outline" />}>
              Close
            </DrawerClose>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
      <Drawer {...args} swipeDirection="right">
        <DrawerTrigger render={<Button variant="outline" />}>
          Right
        </DrawerTrigger>
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>Right drawer</DrawerTitle>
            <DrawerDescription>Swipe right to close.</DrawerDescription>
          </DrawerHeader>
          <DrawerFooter className="pt-4">
            <DrawerClose render={<Button variant="outline" />}>
              Close
            </DrawerClose>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
      <Drawer {...args} swipeDirection="down">
        <DrawerTrigger render={<Button variant="outline" />}>
          Down
        </DrawerTrigger>
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>Bottom drawer</DrawerTitle>
            <DrawerDescription>Swipe down to close.</DrawerDescription>
          </DrawerHeader>
          <DrawerFooter className="pt-4">
            <DrawerClose render={<Button variant="outline" />}>
              Close
            </DrawerClose>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
      <Drawer {...args} swipeDirection="left">
        <DrawerTrigger render={<Button variant="outline" />}>
          Left
        </DrawerTrigger>
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>Left drawer</DrawerTitle>
            <DrawerDescription>Swipe left to close.</DrawerDescription>
          </DrawerHeader>
          <DrawerFooter className="pt-4">
            <DrawerClose render={<Button variant="outline" />}>
              Close
            </DrawerClose>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Left" }))
    const drawer = await screen.findByRole("dialog", { name: "Left drawer" })
    await waitFor(() => expect(drawer).toBeVisible())
    await userEvent.click(screen.getByRole("button", { name: "Close" }))
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )
  },
})`,...w.input.parameters?.docs?.source},description:{story:"`swipeDirection` picks the edge: `left` or `right` for side menus, `up` for a top panel. The\ndrawer opens from the edge it is swiped back to.\n\n@summary for side menus or top panels on touch devices",...w.input.parameters?.docs?.description}}},T.input.parameters={...T.input.parameters,docs:{...T.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Snap Points",
  args: { snapPoints: [0.5, 1], showSwipeHandle: true },
  render: (args) => (
    <Drawer {...args}>
      <DrawerTrigger render={<Button variant="outline" />}>
        Show results
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>12 places nearby</DrawerTitle>
          <DrawerDescription>Drag up to see the full list.</DrawerDescription>
        </DrawerHeader>
        <ul className="grid gap-2 p-4 text-sm">
          <li>Blue Bottle Coffee · 0.2 km</li>
          <li>Tartine Bakery · 0.4 km</li>
          <li>Mission Dolores Park · 0.6 km</li>
        </ul>
      </DrawerContent>
    </Drawer>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Show results" }))
    const drawer = await screen.findByRole("dialog", {
      name: "12 places nearby",
    })
    await waitFor(() => expect(drawer).toBeVisible())
    await userEvent.keyboard("{Escape}")
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )
  },
})`,...T.input.parameters?.docs?.source},description:{story:`\`snapPoints\` lets a long drawer rest half open and be dragged to full height, like a map's
results list. Values are fractions of the viewport (0–1) or CSS lengths.

@summary for long content that rests half open, like a map's results list`,...T.input.parameters?.docs?.description}}},E.input.parameters={...E.input.parameters,docs:{...E.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Dialog On Desktop",
  render: () => (
    <Drawer showSwipeHandle>
      <DrawerTrigger render={<Button variant="outline" />}>
        Move to folder
      </DrawerTrigger>
      <DrawerContent desktop="dialog">
        <DrawerHeader>
          <DrawerTitle>Move 3 files</DrawerTitle>
          <DrawerDescription>
            The files keep their sharing settings.
          </DrawerDescription>
        </DrawerHeader>
        <DrawerFooter className="pt-4">
          <DrawerClose render={<Button />}>Move here</DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: "Move to folder" })
    )
    const dialog = await screen.findByRole("dialog", { name: "Move 3 files" })
    await waitFor(() => {
      const box = dialog.getBoundingClientRect()
      expect(box.width).toBeLessThanOrEqual(448)
      expect(
        Math.abs(box.top + box.height / 2 - window.innerHeight / 2)
      ).toBeLessThan(2)
    })
    await expect(screen.getByText("Move 3 files")).toHaveStyle({
      textAlign: "left",
    })
  },
})`,...E.input.parameters?.docs?.source},description:{story:`\`desktop="dialog"\` shows the same drawer as a centered dialog from 768px up, so its content stays
mounted when the screen size changes.
[ResponsiveDialog](?path=/docs/composed-responsivedialog--docs) adds the usual title, body and footer.

@summary to show the drawer as a centered dialog on desktop`,...E.input.parameters?.docs?.description}}}})))()}O();export{S as Default,E as DialogOnDesktop,T as SnapPoints,w as SwipeDirections,C as WithSwipeHandle,D as __namedExportsOrder,x as default};