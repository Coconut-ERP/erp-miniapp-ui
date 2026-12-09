import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{B as t,S as n,V as r,n as i,r as a}from"./iframe-kAvd67qV.js";import{Lt as o,V as s,p as c,t as l}from"./lucide-react-CL9LHT-7.js";import{a as u,c as d,d as f,f as p,h as m,i as h,l as g,m as _,n as v,o as y,p as b,r as x,s as S,t as C,u as w}from"./context-menu-BvfjrdUy.js";var T,E,D,O,k,A,j,M,N,P,F,I,L,R,z;function B(){return(B=e((()=>{t(),i(),l(),m(),T=n(),r(),{expect:E,fn:D,screen:O,waitFor:k}=__STORYBOOK_MODULE_TEST__,A=a.meta({title:`UI/Context Menu`,component:C,subcomponents:{ContextMenuTrigger:_,ContextMenuContent:x,ContextMenuGroup:h,ContextMenuLabel:y,ContextMenuItem:u,ContextMenuCheckboxItem:v,ContextMenuRadioGroup:S,ContextMenuRadioItem:d,ContextMenuSeparator:g,ContextMenuShortcut:w,ContextMenuSub:f,ContextMenuSubTrigger:b,ContextMenuSubContent:p},parameters:{docs:{description:{component:`Context Menu opens a menu of actions at the pointer when the user right-clicks (or long-presses) an
area, such as a file, a canvas object or a table row. It is a shortcut for power users: every action
in it must also be reachable another way, for example through a
[Dropdown Menu](?path=/docs/ui-dropdown-menu--docs) on a "more" button, because touch and keyboard
users may never find it. For an app-level File/Edit bar use [Menubar](?path=/docs/ui-menubar--docs).

@summary a menu of actions opened by right-clicking an area`}}}}),j=A.story({name:`Default`,args:{onOpenChange:D()},render:e=>(0,T.jsxs)(C,{...e,children:[(0,T.jsx)(_,{className:`flex h-36 w-72 items-center justify-center rounded-lg border border-dashed text-sm`,children:`Right-click report.pdf`}),(0,T.jsxs)(x,{className:`w-48`,children:[(0,T.jsxs)(u,{children:[(0,T.jsx)(s,{}),`Rename`]}),(0,T.jsxs)(u,{children:[(0,T.jsx)(o,{}),`Duplicate`]})]})]}),play:async({canvas:e,userEvent:t,args:n})=>{await t.pointer({keys:`[MouseRight]`,target:e.getByText(`Right-click report.pdf`)});let r=await O.findByRole(`menuitem`,{name:`Rename`});await k(()=>E(r).toBeVisible()),await t.click(r),await k(()=>E(O.queryByRole(`menu`)).not.toBeInTheDocument()),await E(n.onOpenChange).toHaveBeenLastCalledWith(!1,E.anything())}}),M=A.story({name:`With Shortcuts`,render:e=>(0,T.jsxs)(C,{...e,children:[(0,T.jsx)(_,{className:`flex h-36 w-72 items-center justify-center rounded-lg border border-dashed text-sm`,children:`Right-click the page`}),(0,T.jsxs)(x,{className:`w-48`,children:[(0,T.jsxs)(u,{children:[`Back`,(0,T.jsx)(w,{children:`⌘[`})]}),(0,T.jsxs)(u,{children:[`Forward`,(0,T.jsx)(w,{children:`⌘]`})]}),(0,T.jsxs)(u,{children:[`Reload`,(0,T.jsx)(w,{children:`⌘R`})]})]})]})}),N=A.story({name:`Checkbox Items`,render:e=>(0,T.jsxs)(C,{...e,children:[(0,T.jsx)(_,{className:`flex h-36 w-72 items-center justify-center rounded-lg border border-dashed text-sm`,children:`Right-click the canvas`}),(0,T.jsx)(x,{className:`w-48`,children:(0,T.jsxs)(h,{children:[(0,T.jsx)(y,{children:`Show`}),(0,T.jsx)(v,{defaultChecked:!0,children:`Rulers`}),(0,T.jsx)(v,{children:`Grid`})]})})]}),play:async({canvas:e,userEvent:t})=>{await t.pointer({keys:`[MouseRight]`,target:e.getByText(`Right-click the canvas`)});let n=await O.findByRole(`menuitemcheckbox`,{name:`Grid`});await k(()=>E(n).toBeVisible()),await E(n).toHaveAttribute(`aria-checked`,`false`),await t.click(n),await k(()=>E(n).toHaveAttribute(`aria-checked`,`true`))}}),P=A.story({name:`Radio Items`,render:e=>(0,T.jsxs)(C,{...e,children:[(0,T.jsx)(_,{className:`flex h-36 w-72 items-center justify-center rounded-lg border border-dashed text-sm`,children:`Right-click the image`}),(0,T.jsx)(x,{className:`w-48`,children:(0,T.jsxs)(h,{children:[(0,T.jsx)(y,{children:`Zoom`}),(0,T.jsxs)(S,{defaultValue:`fit`,children:[(0,T.jsx)(d,{value:`fit`,children:`Fit to screen`}),(0,T.jsx)(d,{value:`100`,children:`100%`}),(0,T.jsx)(d,{value:`200`,children:`200%`})]})]})})]}),play:async({canvas:e,userEvent:t})=>{await t.pointer({keys:`[MouseRight]`,target:e.getByText(`Right-click the image`)});let n=await O.findByRole(`menuitemradio`,{name:`100%`});await k(()=>E(n).toBeVisible()),await t.click(n),await k(()=>E(n).toHaveAttribute(`aria-checked`,`true`)),await E(O.getByRole(`menuitemradio`,{name:`Fit to screen`})).toHaveAttribute(`aria-checked`,`false`)}}),F=A.story({name:`Submenu`,render:e=>(0,T.jsxs)(C,{...e,children:[(0,T.jsx)(_,{className:`flex h-36 w-72 items-center justify-center rounded-lg border border-dashed text-sm`,children:`Right-click the message`}),(0,T.jsxs)(x,{className:`w-48`,children:[(0,T.jsx)(u,{children:`Reply`}),(0,T.jsxs)(f,{children:[(0,T.jsx)(b,{children:`Move to`}),(0,T.jsxs)(p,{children:[(0,T.jsx)(u,{children:`Archive`}),(0,T.jsx)(u,{children:`Spam`})]})]})]})]}),play:async({canvas:e,userEvent:t})=>{await t.pointer({keys:`[MouseRight]`,target:e.getByText(`Right-click the message`)});let n=await O.findByRole(`menuitem`,{name:`Move to`});await k(()=>E(n).toBeVisible()),await t.click(n);let r=await O.findByRole(`menuitem`,{name:`Archive`});await k(()=>E(r).toBeVisible())}}),I=A.story({name:`Destructive`,render:e=>(0,T.jsxs)(C,{...e,children:[(0,T.jsx)(_,{className:`flex h-36 w-72 items-center justify-center rounded-lg border border-dashed text-sm`,children:`Right-click the row`}),(0,T.jsxs)(x,{className:`w-48`,children:[(0,T.jsx)(u,{children:`Edit`}),(0,T.jsx)(g,{}),(0,T.jsxs)(u,{variant:`destructive`,children:[(0,T.jsx)(c,{}),`Delete row`]})]})]})}),L=A.story({name:`Disabled`,render:e=>(0,T.jsxs)(C,{...e,children:[(0,T.jsx)(_,{className:`flex h-36 w-72 items-center justify-center rounded-lg border border-dashed text-sm`,children:`Right-click the cell`}),(0,T.jsxs)(x,{className:`w-48`,children:[(0,T.jsx)(u,{children:`Copy`}),(0,T.jsx)(u,{disabled:!0,children:`Paste`})]})]}),play:async({canvas:e,userEvent:t})=>{await t.pointer({keys:`[MouseRight]`,target:e.getByText(`Right-click the cell`)});let n=await O.findByRole(`menuitem`,{name:`Paste`});await k(()=>E(n).toBeVisible()),await E(n).toHaveAttribute(`aria-disabled`,`true`)}}),R=A.story({name:`Inset`,render:e=>(0,T.jsxs)(C,{...e,children:[(0,T.jsx)(_,{className:`flex h-36 w-72 items-center justify-center rounded-lg border border-dashed text-sm`,children:`Right-click the layer`}),(0,T.jsx)(x,{className:`w-48`,children:(0,T.jsxs)(h,{children:[(0,T.jsx)(y,{inset:!0,children:`Layer`}),(0,T.jsxs)(u,{children:[(0,T.jsx)(o,{}),`Duplicate`]}),(0,T.jsx)(u,{inset:!0,children:`Bring to front`})]})})]})}),z=[`Default`,`WithShortcuts`,`CheckboxItems`,`RadioItems`,`Submenu`,`Destructive`,`Disabled`,`Inset`],j.input.parameters={...j.input.parameters,docs:{...j.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Default",
  args: { onOpenChange: fn() },
  render: (args) => (
    <ContextMenu {...args}>
      <ContextMenuTrigger className="flex h-36 w-72 items-center justify-center rounded-lg border border-dashed text-sm">
        Right-click report.pdf
      </ContextMenuTrigger>
      <ContextMenuContent className="w-48">
        <ContextMenuItem>
          <PencilIcon />
          Rename
        </ContextMenuItem>
        <ContextMenuItem>
          <CopyIcon />
          Duplicate
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  ),
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.pointer({
      keys: "[MouseRight]",
      target: canvas.getByText("Right-click report.pdf"),
    })
    const item = await screen.findByRole("menuitem", { name: "Rename" })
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
})`,...j.input.parameters?.docs?.source},description:{story:`Quick actions on a file or row. Picking an item runs it and closes the menu.

@summary for quick right-click actions on a file or row`,...j.input.parameters?.docs?.description}}},M.input.parameters={...M.input.parameters,docs:{...M.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "With Shortcuts",
  render: (args) => (
    <ContextMenu {...args}>
      <ContextMenuTrigger className="flex h-36 w-72 items-center justify-center rounded-lg border border-dashed text-sm">
        Right-click the page
      </ContextMenuTrigger>
      <ContextMenuContent className="w-48">
        <ContextMenuItem>
          Back
          <ContextMenuShortcut>⌘[</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuItem>
          Forward
          <ContextMenuShortcut>⌘]</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuItem>
          Reload
          <ContextMenuShortcut>⌘R</ContextMenuShortcut>
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  ),
})`,...M.input.parameters?.docs?.source},description:{story:`Show the keyboard shortcut of each action so power users learn it. The shortcut is a hint only; bind
the keys yourself.

@summary to teach power users the keyboard shortcut of each action`,...M.input.parameters?.docs?.description}}},N.input.parameters={...N.input.parameters,docs:{...N.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Checkbox Items",
  render: (args) => (
    <ContextMenu {...args}>
      <ContextMenuTrigger className="flex h-36 w-72 items-center justify-center rounded-lg border border-dashed text-sm">
        Right-click the canvas
      </ContextMenuTrigger>
      <ContextMenuContent className="w-48">
        <ContextMenuGroup>
          <ContextMenuLabel>Show</ContextMenuLabel>
          <ContextMenuCheckboxItem defaultChecked>
            Rulers
          </ContextMenuCheckboxItem>
          <ContextMenuCheckboxItem>Grid</ContextMenuCheckboxItem>
        </ContextMenuGroup>
      </ContextMenuContent>
    </ContextMenu>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.pointer({
      keys: "[MouseRight]",
      target: canvas.getByText("Right-click the canvas"),
    })
    const item = await screen.findByRole("menuitemcheckbox", { name: "Grid" })
    await waitFor(() => expect(item).toBeVisible())
    await expect(item).toHaveAttribute("aria-checked", "false")
    await userEvent.click(item)
    await waitFor(() => expect(item).toHaveAttribute("aria-checked", "true"))
  },
})`,...N.input.parameters?.docs?.source},description:{story:`Independent on/off options for the clicked area, such as which guides a canvas shows. The menu stays
open so several can be toggled.

@summary for independent on/off options of the clicked area`,...N.input.parameters?.docs?.description}}},P.input.parameters={...P.input.parameters,docs:{...P.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Radio Items",
  render: (args) => (
    <ContextMenu {...args}>
      <ContextMenuTrigger className="flex h-36 w-72 items-center justify-center rounded-lg border border-dashed text-sm">
        Right-click the image
      </ContextMenuTrigger>
      <ContextMenuContent className="w-48">
        <ContextMenuGroup>
          <ContextMenuLabel>Zoom</ContextMenuLabel>
          <ContextMenuRadioGroup defaultValue="fit">
            <ContextMenuRadioItem value="fit">
              Fit to screen
            </ContextMenuRadioItem>
            <ContextMenuRadioItem value="100">100%</ContextMenuRadioItem>
            <ContextMenuRadioItem value="200">200%</ContextMenuRadioItem>
          </ContextMenuRadioGroup>
        </ContextMenuGroup>
      </ContextMenuContent>
    </ContextMenu>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.pointer({
      keys: "[MouseRight]",
      target: canvas.getByText("Right-click the image"),
    })
    const item = await screen.findByRole("menuitemradio", { name: "100%" })
    await waitFor(() => expect(item).toBeVisible())
    await userEvent.click(item)
    await waitFor(() => expect(item).toHaveAttribute("aria-checked", "true"))
    await expect(
      screen.getByRole("menuitemradio", { name: "Fit to screen" })
    ).toHaveAttribute("aria-checked", "false")
  },
})`,...P.input.parameters?.docs?.source},description:{story:`One choice out of a few for the clicked area, such as the zoom level.

@summary for one choice out of a few, such as the zoom level`,...P.input.parameters?.docs?.description}}},F.input.parameters={...F.input.parameters,docs:{...F.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Submenu",
  render: (args) => (
    <ContextMenu {...args}>
      <ContextMenuTrigger className="flex h-36 w-72 items-center justify-center rounded-lg border border-dashed text-sm">
        Right-click the message
      </ContextMenuTrigger>
      <ContextMenuContent className="w-48">
        <ContextMenuItem>Reply</ContextMenuItem>
        <ContextMenuSub>
          <ContextMenuSubTrigger>Move to</ContextMenuSubTrigger>
          <ContextMenuSubContent>
            <ContextMenuItem>Archive</ContextMenuItem>
            <ContextMenuItem>Spam</ContextMenuItem>
          </ContextMenuSubContent>
        </ContextMenuSub>
      </ContextMenuContent>
    </ContextMenu>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.pointer({
      keys: "[MouseRight]",
      target: canvas.getByText("Right-click the message"),
    })
    const moveTo = await screen.findByRole("menuitem", { name: "Move to" })
    await waitFor(() => expect(moveTo).toBeVisible())
    await userEvent.click(moveTo)
    const archive = await screen.findByRole("menuitem", { name: "Archive" })
    await waitFor(() => expect(archive).toBeVisible())
  },
})`,...F.input.parameters?.docs?.source},description:{story:`Group related secondary actions, such as "Move to" targets, in a nested menu to keep the top level short.

@summary to keep the menu short when secondary actions belong together`,...F.input.parameters?.docs?.description}}},I.input.parameters={...I.input.parameters,docs:{...I.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Destructive",
  render: (args) => (
    <ContextMenu {...args}>
      <ContextMenuTrigger className="flex h-36 w-72 items-center justify-center rounded-lg border border-dashed text-sm">
        Right-click the row
      </ContextMenuTrigger>
      <ContextMenuContent className="w-48">
        <ContextMenuItem>Edit</ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem variant="destructive">
          <TrashIcon />
          Delete row
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  ),
})`,...I.input.parameters?.docs?.source},description:{story:`Mark delete and other irreversible actions with \`variant="destructive"\`, last and after a separator.

@summary for delete and other actions that cannot be undone`,...I.input.parameters?.docs?.description}}},L.input.parameters={...L.input.parameters,docs:{...L.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Disabled",
  render: (args) => (
    <ContextMenu {...args}>
      <ContextMenuTrigger className="flex h-36 w-72 items-center justify-center rounded-lg border border-dashed text-sm">
        Right-click the cell
      </ContextMenuTrigger>
      <ContextMenuContent className="w-48">
        <ContextMenuItem>Copy</ContextMenuItem>
        <ContextMenuItem disabled>Paste</ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.pointer({
      keys: "[MouseRight]",
      target: canvas.getByText("Right-click the cell"),
    })
    const item = await screen.findByRole("menuitem", { name: "Paste" })
    await waitFor(() => expect(item).toBeVisible())
    await expect(item).toHaveAttribute("aria-disabled", "true")
  },
})`,...L.input.parameters?.docs?.source},description:{story:`Keep an unavailable action visible but \`disabled\`, so users know it exists, for example Paste with
an empty clipboard.

@summary when an action exists but does not apply now, such as Paste`,...L.input.parameters?.docs?.description}}},R.input.parameters={...R.input.parameters,docs:{...R.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Inset",
  render: (args) => (
    <ContextMenu {...args}>
      <ContextMenuTrigger className="flex h-36 w-72 items-center justify-center rounded-lg border border-dashed text-sm">
        Right-click the layer
      </ContextMenuTrigger>
      <ContextMenuContent className="w-48">
        <ContextMenuGroup>
          <ContextMenuLabel inset>Layer</ContextMenuLabel>
          <ContextMenuItem>
            <CopyIcon />
            Duplicate
          </ContextMenuItem>
          <ContextMenuItem inset>Bring to front</ContextMenuItem>
        </ContextMenuGroup>
      </ContextMenuContent>
    </ContextMenu>
  ),
})`,...R.input.parameters?.docs?.source},description:{story:`\`inset\` indents a label or an item without an icon so it lines up with items that have a leading icon.

@summary to line up items without an icon with items that have one`,...R.input.parameters?.docs?.description}}}})))()}B();export{N as CheckboxItems,j as Default,I as Destructive,L as Disabled,R as Inset,P as RadioItems,F as Submenu,M as WithShortcuts,z as __namedExportsOrder,A as default};