import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{B as t,S as n,V as r,n as i,r as a}from"./iframe-O7Wkrg95.js";import{h as o,j as s,l as c,lt as l,t as u}from"./lucide-react-BtHclhv1.js";import{r as d,t as f}from"./button-pc7gaolx.js";import{a as p,c as m,d as h,f as g,h as _,i as v,l as y,m as b,n as x,o as S,p as C,r as w,s as T,t as E,u as D}from"./dropdown-menu-C3S0UB20.js";var O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U;function W(){return(W=e((()=>{t(),i(),u(),d(),_(),O=n(),r(),{expect:k,fn:A,screen:j,waitFor:M}=__STORYBOOK_MODULE_TEST__,N=a.meta({title:`UI/Dropdown Menu`,component:E,subcomponents:{DropdownMenuTrigger:b,DropdownMenuContent:w,DropdownMenuGroup:v,DropdownMenuLabel:S,DropdownMenuItem:p,DropdownMenuCheckboxItem:x,DropdownMenuRadioGroup:T,DropdownMenuRadioItem:m,DropdownMenuSeparator:y,DropdownMenuShortcut:D,DropdownMenuSub:h,DropdownMenuSubTrigger:C,DropdownMenuSubContent:g},parameters:{docs:{description:{component:`Dropdown Menu opens a list of actions or options from a button: an account menu, a "more actions"
button on a row, view options. Items run an action and close the menu; checkbox and radio items toggle
a setting. Open it with \`render={<Button />}\` on the trigger. For the same menu on right-click use
[Context Menu](?path=/docs/ui-context-menu--docs); for an app-level File/Edit bar use
[Menubar](?path=/docs/ui-menubar--docs); to pick a form value use [Select](?path=/docs/ui-select--docs);
to show content that is not a list of actions use [Popover](?path=/docs/ui-popover--docs).

@summary a list of actions or options opened from a button`}}}}),P=N.story({name:`Default`,args:{onOpenChange:A()},render:e=>(0,O.jsxs)(E,{...e,children:[(0,O.jsx)(b,{render:(0,O.jsx)(f,{variant:`outline`}),children:`My account`}),(0,O.jsxs)(w,{className:`w-48`,children:[(0,O.jsxs)(v,{children:[(0,O.jsx)(S,{children:`Signed in as Ada`}),(0,O.jsxs)(p,{children:[(0,O.jsx)(c,{}),`Profile`]}),(0,O.jsxs)(p,{children:[(0,O.jsx)(s,{}),`Settings`]})]}),(0,O.jsx)(y,{}),(0,O.jsxs)(p,{children:[(0,O.jsx)(l,{}),`Log out`]})]})]}),play:async({canvas:e,userEvent:t,args:n})=>{await t.click(e.getByRole(`button`,{name:`My account`}));let r=await j.findByRole(`menuitem`,{name:`Profile`});await M(()=>k(r).toBeVisible()),await t.click(r),await M(()=>k(j.queryByRole(`menu`)).not.toBeInTheDocument()),await k(n.onOpenChange).toHaveBeenLastCalledWith(!1,k.anything())}}),F=N.story({name:`With Shortcuts`,render:e=>(0,O.jsxs)(E,{...e,children:[(0,O.jsx)(b,{render:(0,O.jsx)(f,{variant:`outline`}),children:`Edit`}),(0,O.jsxs)(w,{className:`w-48`,children:[(0,O.jsxs)(p,{children:[`Undo`,(0,O.jsx)(D,{children:`⌘Z`})]}),(0,O.jsxs)(p,{children:[`Redo`,(0,O.jsx)(D,{children:`⇧⌘Z`})]}),(0,O.jsx)(y,{}),(0,O.jsxs)(p,{children:[`Copy`,(0,O.jsx)(D,{children:`⌘C`})]}),(0,O.jsxs)(p,{children:[`Paste`,(0,O.jsx)(D,{children:`⌘V`})]})]})]})}),I=N.story({name:`Checkbox Items`,render:e=>(0,O.jsxs)(E,{...e,children:[(0,O.jsx)(b,{render:(0,O.jsx)(f,{variant:`outline`}),children:`View`}),(0,O.jsx)(w,{className:`w-48`,children:(0,O.jsxs)(v,{children:[(0,O.jsx)(S,{children:`Panels`}),(0,O.jsx)(x,{defaultChecked:!0,children:`Status bar`}),(0,O.jsx)(x,{children:`Activity bar`}),(0,O.jsx)(x,{children:`Minimap`})]})})]}),play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`View`}));let n=await j.findByRole(`menuitemcheckbox`,{name:`Activity bar`});await M(()=>k(n).toBeVisible()),await k(n).toHaveAttribute(`aria-checked`,`false`),await t.click(n),await M(()=>k(n).toHaveAttribute(`aria-checked`,`true`))}}),L=N.story({name:`Radio Items`,render:e=>(0,O.jsxs)(E,{...e,children:[(0,O.jsx)(b,{render:(0,O.jsx)(f,{variant:`outline`}),children:`Sort`}),(0,O.jsx)(w,{className:`w-48`,children:(0,O.jsxs)(v,{children:[(0,O.jsx)(S,{children:`Sort by`}),(0,O.jsxs)(T,{defaultValue:`updated`,children:[(0,O.jsx)(m,{value:`name`,children:`Name`}),(0,O.jsx)(m,{value:`created`,children:`Date created`}),(0,O.jsx)(m,{value:`updated`,children:`Last updated`})]})]})})]}),play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`Sort`}));let n=await j.findByRole(`menuitemradio`,{name:`Name`});await M(()=>k(n).toBeVisible()),await t.click(n),await M(()=>k(n).toHaveAttribute(`aria-checked`,`true`)),await k(j.getByRole(`menuitemradio`,{name:`Last updated`})).toHaveAttribute(`aria-checked`,`false`)}}),R=N.story({name:`Submenu`,render:e=>(0,O.jsxs)(E,{...e,children:[(0,O.jsx)(b,{render:(0,O.jsx)(f,{variant:`outline`}),children:`Actions`}),(0,O.jsxs)(w,{className:`w-48`,children:[(0,O.jsx)(p,{children:`Rename`}),(0,O.jsx)(p,{children:`Duplicate`}),(0,O.jsxs)(h,{children:[(0,O.jsx)(C,{children:`Share`}),(0,O.jsxs)(g,{children:[(0,O.jsx)(p,{children:`Email link`}),(0,O.jsx)(p,{children:`Copy link`})]})]})]})]}),play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`Actions`}));let n=await j.findByRole(`menuitem`,{name:`Share`});await M(()=>k(n).toBeVisible()),await t.click(n);let r=await j.findByRole(`menuitem`,{name:`Copy link`});await M(()=>k(r).toBeVisible())}}),z=N.story({name:`Destructive`,render:e=>(0,O.jsxs)(E,{...e,children:[(0,O.jsx)(b,{render:(0,O.jsx)(f,{variant:`outline`}),children:`Project`}),(0,O.jsxs)(w,{className:`w-48`,children:[(0,O.jsx)(p,{children:`Edit`}),(0,O.jsx)(p,{children:`Archive`}),(0,O.jsx)(y,{}),(0,O.jsxs)(p,{variant:`destructive`,children:[(0,O.jsx)(o,{}),`Delete project`]})]})]})}),B=N.story({name:`Disabled`,render:e=>(0,O.jsxs)(E,{...e,children:[(0,O.jsx)(b,{render:(0,O.jsx)(f,{variant:`outline`}),children:`Clipboard`}),(0,O.jsxs)(w,{className:`w-48`,children:[(0,O.jsx)(p,{children:`Copy`}),(0,O.jsx)(p,{disabled:!0,children:`Paste`})]})]}),play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`Clipboard`}));let n=await j.findByRole(`menuitem`,{name:`Paste`});await M(()=>k(n).toBeVisible()),await k(n).toHaveAttribute(`aria-disabled`,`true`)}}),V=N.story({name:`Inset`,render:e=>(0,O.jsxs)(E,{...e,children:[(0,O.jsx)(b,{render:(0,O.jsx)(f,{variant:`outline`}),children:`Layout`}),(0,O.jsx)(w,{className:`w-48`,children:(0,O.jsxs)(v,{children:[(0,O.jsx)(S,{inset:!0,children:`Layout`}),(0,O.jsxs)(p,{children:[(0,O.jsx)(s,{}),`Preferences`]}),(0,O.jsx)(p,{inset:!0,children:`Reset layout`})]})})]})}),H=N.story({name:`Mobile Sheet`,globals:{viewport:{value:`mobile2`,isRotated:!1}},render:()=>(0,O.jsxs)(E,{children:[(0,O.jsx)(b,{render:(0,O.jsx)(f,{variant:`outline`}),children:`Export`}),(0,O.jsxs)(w,{mobile:`sheet`,sheetTitle:`Export as`,children:[(0,O.jsx)(p,{children:`Excel`}),(0,O.jsx)(p,{children:`PDF`})]})]}),play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`Export`}));let n=await j.findByRole(`menu`);await M(()=>{let e=n.getBoundingClientRect();k(e.width).toBe(window.innerWidth),k(Math.abs(e.bottom-window.innerHeight)).toBeLessThan(1)}),await k(j.getByText(`Export as`)).toBeVisible()}}),U=[`Default`,`WithShortcuts`,`CheckboxItems`,`RadioItems`,`Submenu`,`Destructive`,`Disabled`,`Inset`,`MobileSheet`],P.input.parameters={...P.input.parameters,docs:{...P.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Default",
  args: { onOpenChange: fn() },
  render: (args) => (
    <DropdownMenu {...args}>
      <DropdownMenuTrigger render={<Button variant="outline" />}>
        My account
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-48">
        <DropdownMenuGroup>
          <DropdownMenuLabel>Signed in as Ada</DropdownMenuLabel>
          <DropdownMenuItem>
            <UserIcon />
            Profile
          </DropdownMenuItem>
          <DropdownMenuItem>
            <SettingsIcon />
            Settings
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <LogOutIcon />
          Log out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("button", { name: "My account" }))
    const item = await screen.findByRole("menuitem", { name: "Profile" })
    await waitFor(() => expect(item).toBeVisible())
    await userEvent.click(item)
    await waitFor(() =>
      expect(screen.queryByRole("menu")).not.toBeInTheDocument()
    )
    await expect(args.onOpenChange).toHaveBeenLastCalledWith(
      false,
      expect.anything()
    )
  },
})`,...P.input.parameters?.docs?.source},description:{story:`An account menu: a labelled group of actions. Picking an item runs it and closes the menu.

@summary for a set of actions behind one button, such as an account menu`,...P.input.parameters?.docs?.description}}},F.input.parameters={...F.input.parameters,docs:{...F.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "With Shortcuts",
  render: (args) => (
    <DropdownMenu {...args}>
      <DropdownMenuTrigger render={<Button variant="outline" />}>
        Edit
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-48">
        <DropdownMenuItem>
          Undo
          <DropdownMenuShortcut>⌘Z</DropdownMenuShortcut>
        </DropdownMenuItem>
        <DropdownMenuItem>
          Redo
          <DropdownMenuShortcut>⇧⌘Z</DropdownMenuShortcut>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          Copy
          <DropdownMenuShortcut>⌘C</DropdownMenuShortcut>
        </DropdownMenuItem>
        <DropdownMenuItem>
          Paste
          <DropdownMenuShortcut>⌘V</DropdownMenuShortcut>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
})`,...F.input.parameters?.docs?.source},description:{story:`Show the keyboard shortcut of each action so users learn it. The shortcut is a hint only; bind the
keys yourself.

@summary to teach users the keyboard shortcut of each action`,...F.input.parameters?.docs?.description}}},I.input.parameters={...I.input.parameters,docs:{...I.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Checkbox Items",
  render: (args) => (
    <DropdownMenu {...args}>
      <DropdownMenuTrigger render={<Button variant="outline" />}>
        View
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-48">
        <DropdownMenuGroup>
          <DropdownMenuLabel>Panels</DropdownMenuLabel>
          <DropdownMenuCheckboxItem defaultChecked>
            Status bar
          </DropdownMenuCheckboxItem>
          <DropdownMenuCheckboxItem>Activity bar</DropdownMenuCheckboxItem>
          <DropdownMenuCheckboxItem>Minimap</DropdownMenuCheckboxItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "View" }))
    const item = await screen.findByRole("menuitemcheckbox", {
      name: "Activity bar",
    })
    await waitFor(() => expect(item).toBeVisible())
    await expect(item).toHaveAttribute("aria-checked", "false")
    await userEvent.click(item)
    await waitFor(() => expect(item).toHaveAttribute("aria-checked", "true"))
  },
})`,...I.input.parameters?.docs?.source},description:{story:`Independent on/off view options, such as which panels to show. The menu stays open so several can
be toggled.

@summary for independent on/off view options, such as visible panels`,...I.input.parameters?.docs?.description}}},L.input.parameters={...L.input.parameters,docs:{...L.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Radio Items",
  render: (args) => (
    <DropdownMenu {...args}>
      <DropdownMenuTrigger render={<Button variant="outline" />}>
        Sort
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-48">
        <DropdownMenuGroup>
          <DropdownMenuLabel>Sort by</DropdownMenuLabel>
          <DropdownMenuRadioGroup defaultValue="updated">
            <DropdownMenuRadioItem value="name">Name</DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="created">
              Date created
            </DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="updated">
              Last updated
            </DropdownMenuRadioItem>
          </DropdownMenuRadioGroup>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Sort" }))
    const item = await screen.findByRole("menuitemradio", { name: "Name" })
    await waitFor(() => expect(item).toBeVisible())
    await userEvent.click(item)
    await waitFor(() => expect(item).toHaveAttribute("aria-checked", "true"))
    await expect(
      screen.getByRole("menuitemradio", { name: "Last updated" })
    ).toHaveAttribute("aria-checked", "false")
  },
})`,...L.input.parameters?.docs?.source},description:{story:"One choice out of a few, such as sort order. Control it with `value` and `onValueChange` on the\nradio group.\n\n@summary for one choice out of a few, such as sort order",...L.input.parameters?.docs?.description}}},R.input.parameters={...R.input.parameters,docs:{...R.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Submenu",
  render: (args) => (
    <DropdownMenu {...args}>
      <DropdownMenuTrigger render={<Button variant="outline" />}>
        Actions
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-48">
        <DropdownMenuItem>Rename</DropdownMenuItem>
        <DropdownMenuItem>Duplicate</DropdownMenuItem>
        <DropdownMenuSub>
          <DropdownMenuSubTrigger>Share</DropdownMenuSubTrigger>
          <DropdownMenuSubContent>
            <DropdownMenuItem>Email link</DropdownMenuItem>
            <DropdownMenuItem>Copy link</DropdownMenuItem>
          </DropdownMenuSubContent>
        </DropdownMenuSub>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Actions" }))
    const share = await screen.findByRole("menuitem", { name: "Share" })
    await waitFor(() => expect(share).toBeVisible())
    await userEvent.click(share)
    const copy = await screen.findByRole("menuitem", { name: "Copy link" })
    await waitFor(() => expect(copy).toBeVisible())
  },
})`,...R.input.parameters?.docs?.source},description:{story:`Group related secondary actions, such as share targets, in a nested menu to keep the top level short.

@summary to keep the menu short when secondary actions belong together`,...R.input.parameters?.docs?.description}}},z.input.parameters={...z.input.parameters,docs:{...z.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Destructive",
  render: (args) => (
    <DropdownMenu {...args}>
      <DropdownMenuTrigger render={<Button variant="outline" />}>
        Project
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-48">
        <DropdownMenuItem>Edit</DropdownMenuItem>
        <DropdownMenuItem>Archive</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive">
          <TrashIcon />
          Delete project
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
})`,...z.input.parameters?.docs?.source},description:{story:`Mark delete and other irreversible actions with \`variant="destructive"\`, last and after a separator.

@summary for delete and other actions that cannot be undone`,...z.input.parameters?.docs?.description}}},B.input.parameters={...B.input.parameters,docs:{...B.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Disabled",
  render: (args) => (
    <DropdownMenu {...args}>
      <DropdownMenuTrigger render={<Button variant="outline" />}>
        Clipboard
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-48">
        <DropdownMenuItem>Copy</DropdownMenuItem>
        <DropdownMenuItem disabled>Paste</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Clipboard" }))
    const item = await screen.findByRole("menuitem", { name: "Paste" })
    await waitFor(() => expect(item).toBeVisible())
    await expect(item).toHaveAttribute("aria-disabled", "true")
  },
})`,...B.input.parameters?.docs?.source},description:{story:`Keep an unavailable action visible but \`disabled\`, so users know it exists, for example Paste with
an empty clipboard.

@summary when an action exists but does not apply now, such as Paste`,...B.input.parameters?.docs?.description}}},V.input.parameters={...V.input.parameters,docs:{...V.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Inset",
  render: (args) => (
    <DropdownMenu {...args}>
      <DropdownMenuTrigger render={<Button variant="outline" />}>
        Layout
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-48">
        <DropdownMenuGroup>
          <DropdownMenuLabel inset>Layout</DropdownMenuLabel>
          <DropdownMenuItem>
            <SettingsIcon />
            Preferences
          </DropdownMenuItem>
          <DropdownMenuItem inset>Reset layout</DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
})`,...V.input.parameters?.docs?.source},description:{story:`\`inset\` indents a label or an item without an icon so it lines up with items that have a leading icon.

@summary to line up items without an icon with items that have one`,...V.input.parameters?.docs?.description}}},H.input.parameters={...H.input.parameters,docs:{...H.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Mobile Sheet",
  globals: { viewport: { value: "mobile2", isRotated: false } },
  render: () => (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="outline" />}>
        Export
      </DropdownMenuTrigger>
      <DropdownMenuContent mobile="sheet" sheetTitle="Export as">
        <DropdownMenuItem>Excel</DropdownMenuItem>
        <DropdownMenuItem>PDF</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Export" }))
    const menu = await screen.findByRole("menu")
    await waitFor(() => {
      const box = menu.getBoundingClientRect()
      expect(box.width).toBe(window.innerWidth)
      expect(Math.abs(box.bottom - window.innerHeight)).toBeLessThan(1)
    })
    await expect(screen.getByText("Export as")).toBeVisible()
  },
})`,...H.input.parameters?.docs?.source},description:{story:`\`mobile="sheet"\` opens the menu as a sheet on the bottom edge of screens below 768px, with taller
rows and \`sheetTitle\` as its heading. From 768px up it is the usual dropdown.
[ActionMenu](?path=/docs/composed-actionmenu--docs) does this by default.

@summary to open the menu as a bottom sheet on small screens`,...H.input.parameters?.docs?.description}}}})))()}W();export{I as CheckboxItems,P as Default,z as Destructive,B as Disabled,V as Inset,H as MobileSheet,L as RadioItems,R as Submenu,F as WithShortcuts,U as __namedExportsOrder,N as default};