import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{B as t,S as n,V as r,n as i,r as a}from"./iframe-kAvd67qV.js";import{p as o,t as s,yt as c}from"./lucide-react-CL9LHT-7.js";import{a as l,c as u,d,f,g as p,h as m,i as h,l as g,m as _,n as v,o as y,p as b,r as x,s as S,t as C,u as w}from"./menubar-DpnY9wNi.js";var T,E,D,O,k,A,j,M,N,P,F,I,L,R;function z(){return(z=e((()=>{t(),i(),s(),p(),T=n(),r(),{expect:E,screen:D,waitFor:O}=__STORYBOOK_MODULE_TEST__,k=a.meta({title:`UI/Menubar`,component:C,subcomponents:{MenubarMenu:S,MenubarTrigger:m,MenubarContent:x,MenubarGroup:h,MenubarLabel:y,MenubarItem:l,MenubarCheckboxItem:v,MenubarRadioGroup:u,MenubarRadioItem:g,MenubarSeparator:w,MenubarShortcut:d,MenubarSub:f,MenubarSubTrigger:_,MenubarSubContent:b},parameters:{docs:{description:{component:`Menubar is a horizontal bar of menus (File, Edit, View) at the top of a desktop-style app, such as an
editor. Once one menu is open, the arrow keys and hover move between menus. Each \`MenubarMenu\` holds a
\`MenubarTrigger\` and a \`MenubarContent\` with the same items as a
[Dropdown Menu](?path=/docs/ui-dropdown-menu--docs). For one menu on a button use Dropdown Menu; for
site navigation between pages use [Navigation Menu](?path=/docs/ui-navigation-menu--docs).

@summary a bar of File/Edit/View menus for desktop-style apps`}}}}),A=k.story({name:`Default`,render:e=>(0,T.jsxs)(C,{...e,children:[(0,T.jsxs)(S,{children:[(0,T.jsx)(m,{children:`File`}),(0,T.jsxs)(x,{children:[(0,T.jsx)(l,{children:`New file`}),(0,T.jsx)(l,{children:`Open…`}),(0,T.jsx)(w,{}),(0,T.jsx)(l,{children:`Save`})]})]}),(0,T.jsxs)(S,{children:[(0,T.jsx)(m,{children:`Edit`}),(0,T.jsxs)(x,{children:[(0,T.jsx)(l,{children:`Undo`}),(0,T.jsx)(l,{children:`Redo`})]})]})]}),play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`menuitem`,{name:`File`}));let n=await D.findByRole(`menuitem`,{name:`New file`});await O(()=>E(n).toBeVisible()),await t.click(n),await O(()=>E(D.queryByRole(`menu`)).not.toBeInTheDocument())}}),j=k.story({name:`With Shortcuts`,render:e=>(0,T.jsx)(C,{...e,children:(0,T.jsxs)(S,{children:[(0,T.jsx)(m,{children:`Edit`}),(0,T.jsxs)(x,{children:[(0,T.jsxs)(l,{children:[`Undo`,(0,T.jsx)(d,{children:`⌘Z`})]}),(0,T.jsxs)(l,{children:[`Redo`,(0,T.jsx)(d,{children:`⇧⌘Z`})]}),(0,T.jsx)(w,{}),(0,T.jsxs)(l,{children:[`Find`,(0,T.jsx)(d,{children:`⌘F`})]})]})]})})}),M=k.story({name:`Checkbox Items`,render:e=>(0,T.jsx)(C,{...e,children:(0,T.jsxs)(S,{children:[(0,T.jsx)(m,{children:`View`}),(0,T.jsxs)(x,{children:[(0,T.jsx)(v,{defaultChecked:!0,children:`Toolbar`}),(0,T.jsx)(v,{children:`Status bar`}),(0,T.jsx)(v,{children:`Word count`})]})]})}),play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`menuitem`,{name:`View`}));let n=await D.findByRole(`menuitemcheckbox`,{name:`Status bar`});await O(()=>E(n).toBeVisible()),await E(n).toHaveAttribute(`aria-checked`,`false`),await t.click(n),await O(()=>E(n).toHaveAttribute(`aria-checked`,`true`))}}),N=k.story({name:`Radio Items`,render:e=>(0,T.jsx)(C,{...e,children:(0,T.jsxs)(S,{children:[(0,T.jsx)(m,{children:`Profiles`}),(0,T.jsx)(x,{children:(0,T.jsxs)(h,{children:[(0,T.jsx)(y,{children:`Active profile`}),(0,T.jsxs)(u,{defaultValue:`work`,children:[(0,T.jsx)(g,{value:`personal`,children:`Personal`}),(0,T.jsx)(g,{value:`work`,children:`Work`})]})]})})]})}),play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`menuitem`,{name:`Profiles`}));let n=await D.findByRole(`menuitemradio`,{name:`Personal`});await O(()=>E(n).toBeVisible()),await t.click(n),await O(()=>E(n).toHaveAttribute(`aria-checked`,`true`)),await E(D.getByRole(`menuitemradio`,{name:`Work`})).toHaveAttribute(`aria-checked`,`false`)}}),P=k.story({name:`Submenu`,render:e=>(0,T.jsx)(C,{...e,children:(0,T.jsxs)(S,{children:[(0,T.jsx)(m,{children:`File`}),(0,T.jsxs)(x,{children:[(0,T.jsx)(l,{children:`Save`}),(0,T.jsxs)(f,{children:[(0,T.jsx)(_,{children:`Export as`}),(0,T.jsxs)(b,{children:[(0,T.jsx)(l,{children:`PDF`}),(0,T.jsx)(l,{children:`Markdown`})]})]})]})]})}),play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`menuitem`,{name:`File`}));let n=await D.findByRole(`menuitem`,{name:`Export as`});await O(()=>E(n).toBeVisible()),await t.click(n);let r=await D.findByRole(`menuitem`,{name:`PDF`});await O(()=>E(r).toBeVisible())}}),F=k.story({name:`Destructive`,render:e=>(0,T.jsx)(C,{...e,children:(0,T.jsxs)(S,{children:[(0,T.jsx)(m,{children:`File`}),(0,T.jsxs)(x,{children:[(0,T.jsx)(l,{children:`Rename`}),(0,T.jsx)(w,{}),(0,T.jsxs)(l,{variant:`destructive`,children:[(0,T.jsx)(o,{}),`Move to trash`]})]})]})})}),I=k.story({name:`Disabled`,render:e=>(0,T.jsx)(C,{...e,children:(0,T.jsxs)(S,{children:[(0,T.jsx)(m,{children:`Edit`}),(0,T.jsxs)(x,{children:[(0,T.jsx)(l,{children:`Undo`}),(0,T.jsx)(l,{disabled:!0,children:`Redo`})]})]})}),play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`menuitem`,{name:`Edit`}));let n=await D.findByRole(`menuitem`,{name:`Redo`});await O(()=>E(n).toBeVisible()),await E(n).toHaveAttribute(`aria-disabled`,`true`)}}),L=k.story({name:`Inset`,render:e=>(0,T.jsx)(C,{...e,children:(0,T.jsxs)(S,{children:[(0,T.jsx)(m,{children:`File`}),(0,T.jsx)(x,{children:(0,T.jsxs)(h,{children:[(0,T.jsx)(y,{inset:!0,children:`Recent`}),(0,T.jsxs)(l,{children:[(0,T.jsx)(c,{}),`notes.md`]}),(0,T.jsx)(l,{inset:!0,children:`Clear recent`})]})})]})})}),R=[`Default`,`WithShortcuts`,`CheckboxItems`,`RadioItems`,`Submenu`,`Destructive`,`Disabled`,`Inset`],A.input.parameters={...A.input.parameters,docs:{...A.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Default",
  render: (args) => (
    <Menubar {...args}>
      <MenubarMenu>
        <MenubarTrigger>File</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>New file</MenubarItem>
          <MenubarItem>Open…</MenubarItem>
          <MenubarSeparator />
          <MenubarItem>Save</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>Edit</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>Undo</MenubarItem>
          <MenubarItem>Redo</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("menuitem", { name: "File" }))
    const item = await screen.findByRole("menuitem", { name: "New file" })
    await waitFor(() => expect(item).toBeVisible())
    await userEvent.click(item)
    await waitFor(() =>
      expect(screen.queryByRole("menu")).not.toBeInTheDocument()
    )
  },
})`,...A.input.parameters?.docs?.source},description:{story:`The top bar of an editor with a menu per area. Picking an item runs it and closes the menu.

@summary for the top bar of a desktop-style editor`,...A.input.parameters?.docs?.description}}},j.input.parameters={...j.input.parameters,docs:{...j.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "With Shortcuts",
  render: (args) => (
    <Menubar {...args}>
      <MenubarMenu>
        <MenubarTrigger>Edit</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>
            Undo
            <MenubarShortcut>⌘Z</MenubarShortcut>
          </MenubarItem>
          <MenubarItem>
            Redo
            <MenubarShortcut>⇧⌘Z</MenubarShortcut>
          </MenubarItem>
          <MenubarSeparator />
          <MenubarItem>
            Find
            <MenubarShortcut>⌘F</MenubarShortcut>
          </MenubarItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  ),
})`,...j.input.parameters?.docs?.source},description:{story:`Show the keyboard shortcut of each command so users learn it. The shortcut is a hint only; bind the
keys yourself.

@summary to teach users the keyboard shortcut of each command`,...j.input.parameters?.docs?.description}}},M.input.parameters={...M.input.parameters,docs:{...M.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Checkbox Items",
  render: (args) => (
    <Menubar {...args}>
      <MenubarMenu>
        <MenubarTrigger>View</MenubarTrigger>
        <MenubarContent>
          <MenubarCheckboxItem defaultChecked>Toolbar</MenubarCheckboxItem>
          <MenubarCheckboxItem>Status bar</MenubarCheckboxItem>
          <MenubarCheckboxItem>Word count</MenubarCheckboxItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("menuitem", { name: "View" }))
    const item = await screen.findByRole("menuitemcheckbox", {
      name: "Status bar",
    })
    await waitFor(() => expect(item).toBeVisible())
    await expect(item).toHaveAttribute("aria-checked", "false")
    await userEvent.click(item)
    await waitFor(() => expect(item).toHaveAttribute("aria-checked", "true"))
  },
})`,...M.input.parameters?.docs?.source},description:{story:`Independent on/off view settings, such as which bars are shown. The menu stays open so several can be
toggled.

@summary for independent on/off view settings, such as visible bars`,...M.input.parameters?.docs?.description}}},N.input.parameters={...N.input.parameters,docs:{...N.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Radio Items",
  render: (args) => (
    <Menubar {...args}>
      <MenubarMenu>
        <MenubarTrigger>Profiles</MenubarTrigger>
        <MenubarContent>
          <MenubarGroup>
            <MenubarLabel>Active profile</MenubarLabel>
            <MenubarRadioGroup defaultValue="work">
              <MenubarRadioItem value="personal">Personal</MenubarRadioItem>
              <MenubarRadioItem value="work">Work</MenubarRadioItem>
            </MenubarRadioGroup>
          </MenubarGroup>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("menuitem", { name: "Profiles" }))
    const item = await screen.findByRole("menuitemradio", { name: "Personal" })
    await waitFor(() => expect(item).toBeVisible())
    await userEvent.click(item)
    await waitFor(() => expect(item).toHaveAttribute("aria-checked", "true"))
    await expect(
      screen.getByRole("menuitemradio", { name: "Work" })
    ).toHaveAttribute("aria-checked", "false")
  },
})`,...N.input.parameters?.docs?.source},description:{story:`One choice out of a few app-wide settings, such as the active profile or theme.

@summary for one app-wide choice out of a few, such as the theme`,...N.input.parameters?.docs?.description}}},P.input.parameters={...P.input.parameters,docs:{...P.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Submenu",
  render: (args) => (
    <Menubar {...args}>
      <MenubarMenu>
        <MenubarTrigger>File</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>Save</MenubarItem>
          <MenubarSub>
            <MenubarSubTrigger>Export as</MenubarSubTrigger>
            <MenubarSubContent>
              <MenubarItem>PDF</MenubarItem>
              <MenubarItem>Markdown</MenubarItem>
            </MenubarSubContent>
          </MenubarSub>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("menuitem", { name: "File" }))
    const exportAs = await screen.findByRole("menuitem", { name: "Export as" })
    await waitFor(() => expect(exportAs).toBeVisible())
    await userEvent.click(exportAs)
    const pdf = await screen.findByRole("menuitem", { name: "PDF" })
    await waitFor(() => expect(pdf).toBeVisible())
  },
})`,...P.input.parameters?.docs?.source},description:{story:`Nest related commands, such as export formats, so the top-level menu stays short.

@summary to keep a menu short when commands belong together`,...P.input.parameters?.docs?.description}}},F.input.parameters={...F.input.parameters,docs:{...F.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Destructive",
  render: (args) => (
    <Menubar {...args}>
      <MenubarMenu>
        <MenubarTrigger>File</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>Rename</MenubarItem>
          <MenubarSeparator />
          <MenubarItem variant="destructive">
            <TrashIcon />
            Move to trash
          </MenubarItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  ),
})`,...F.input.parameters?.docs?.source},description:{story:`Mark delete and other irreversible commands with \`variant="destructive"\`, last and after a separator.

@summary for delete and other commands that cannot be undone`,...F.input.parameters?.docs?.description}}},I.input.parameters={...I.input.parameters,docs:{...I.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Disabled",
  render: (args) => (
    <Menubar {...args}>
      <MenubarMenu>
        <MenubarTrigger>Edit</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>Undo</MenubarItem>
          <MenubarItem disabled>Redo</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("menuitem", { name: "Edit" }))
    const item = await screen.findByRole("menuitem", { name: "Redo" })
    await waitFor(() => expect(item).toBeVisible())
    await expect(item).toHaveAttribute("aria-disabled", "true")
  },
})`,...I.input.parameters?.docs?.source},description:{story:`Keep a command that does not apply right now visible but \`disabled\`, such as Redo with nothing to redo.

@summary when a command does not apply now, such as Redo with nothing to redo`,...I.input.parameters?.docs?.description}}},L.input.parameters={...L.input.parameters,docs:{...L.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Inset",
  render: (args) => (
    <Menubar {...args}>
      <MenubarMenu>
        <MenubarTrigger>File</MenubarTrigger>
        <MenubarContent>
          <MenubarGroup>
            <MenubarLabel inset>Recent</MenubarLabel>
            <MenubarItem>
              <FileIcon />
              notes.md
            </MenubarItem>
            <MenubarItem inset>Clear recent</MenubarItem>
          </MenubarGroup>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  ),
})`,...L.input.parameters?.docs?.source},description:{story:`\`inset\` indents a label or an item without an icon so it lines up with items that have a leading icon
or a checkbox.

@summary to line up items without an icon with items that have one`,...L.input.parameters?.docs?.description}}}})))()}z();export{M as CheckboxItems,A as Default,F as Destructive,I as Disabled,L as Inset,N as RadioItems,P as Submenu,j as WithShortcuts,R as __namedExportsOrder,k as default};