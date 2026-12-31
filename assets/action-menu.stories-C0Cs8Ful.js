import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{B as t,S as n,V as r,n as i,r as a,z as o}from"./iframe-DL2-FMdO.js";import{Ut as s,Yt as c,h as l,j as u,l as d,lt as f,q as p,t as m}from"./lucide-react-DgV1D17p.js";import{r as h,t as g}from"./button-7iCSzUEG.js";import{a as _,c as v,d as y,f as b,h as x,i as S,l as C,m as w,n as T,o as ee,p as te,r as ne,s as re,t as ie,u as E}from"./dropdown-menu-DP0g9T2K.js";import{n as D,t as O}from"./menu-entries-BWanb6hG.js";function k(e){return(0,j.jsx)(b,{mobile:`sheet`,...e})}function A({trigger:e,items:t,sheetTitle:n,sheetHeight:r,closeLabel:i,align:a,open:o,defaultOpen:s,onOpenChange:c,className:l}){return(0,j.jsxs)(ie,{open:o,defaultOpen:s,onOpenChange:c?e=>c(e):void 0,children:[(0,j.jsx)(w,{render:e}),(0,j.jsx)(ne,{align:a,className:l,mobile:`sheet`,sheetTitle:n,sheetHeight:r,closeLabel:i,children:D(t,M)})]})}var j,M;function N(){return(N=e((()=>{o(),x(),O(),j=n(),M={Item:_,CheckboxItem:T,RadioGroup:re,RadioItem:v,Separator:C,Group:S,Label:ee,Shortcut:E,Sub:y,SubTrigger:te,SubContent:k,sheet:!0}})))()}var P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{t(),i(),P=o(),m(),h(),N(),F=n(),r(),{expect:I,fn:L,screen:R,waitFor:z,fireEvent:B,within:V}=__STORYBOOK_MODULE_TEST__,H=a.meta({title:`Composed/ActionMenu`,component:A,parameters:{docs:{description:{component:"ActionMenu renders a DropdownMenu from an `items` list. Every menu entry type is one object:\nactions (`item`, the default, with `icon`, `shortcut`, `destructive` and `onSelect`), `checkbox`,\n`radio-group`, `separator`, `label`, `group` and `submenu`. The same `items` work in\n[ContextActionMenu](?path=/docs/composed-contextactionmenu--docs) and\n[MenubarView](?path=/docs/composed-menubarview--docs).\nUse when the actions come from data or follow the usual layout; for custom layouts use\n[DropdownMenu](?path=/docs/ui-dropdown-menu--docs).\n\n@summary a dropdown menu of actions built from an items list"}}}}),U=H.story({name:`Default`,args:{trigger:(0,F.jsx)(g,{variant:`outline`,children:`My account`}),items:[{type:`group`,heading:`Signed in as Ada`,items:[{label:`Profile`,icon:(0,F.jsx)(d,{}),shortcut:`⇧⌘P`,onSelect:L()},{label:`Settings`,icon:(0,F.jsx)(u,{}),shortcut:`⌘,`,disabled:!0}]},{type:`separator`},{label:`Log out`,icon:(0,F.jsx)(f,{})}],className:`w-52`},play:async({canvas:e,userEvent:t,args:n})=>{await t.click(e.getByRole(`button`,{name:`My account`}));let r=await R.findByRole(`menuitem`,{name:/Profile/});await z(()=>I(r).toBeVisible()),await I(R.getByRole(`menuitem`,{name:/Settings/})).toHaveAttribute(`aria-disabled`,`true`),await t.click(r);let i=n.items[0];await I(i.items[0].onSelect).toHaveBeenCalledOnce(),await z(()=>I(R.queryByRole(`menu`)).not.toBeInTheDocument())}}),W=H.story({name:`Checkbox And Radio`,args:{trigger:(0,F.jsx)(g,{variant:`outline`,children:`View`}),items:[],className:`w-48`},render:function(e){let[t,n]=(0,P.useState)(!0),[r,i]=(0,P.useState)(`updated`);return(0,F.jsx)(A,{...e,items:[{type:`group`,heading:`Panels`,items:[{type:`checkbox`,label:`Status bar`,checked:t,onCheckedChange:n}]},{type:`separator`},{type:`group`,heading:`Sort by`,items:[{type:`radio-group`,value:r,onValueChange:i,items:[{value:`name`,label:`Name`},{value:`updated`,label:`Last updated`}]}]}]})},play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`View`}));let n=await R.findByRole(`menuitemcheckbox`,{name:`Status bar`});await z(()=>I(n).toBeVisible()),await I(n).toHaveAttribute(`aria-checked`,`true`),await t.click(n),await z(()=>I(n).toHaveAttribute(`aria-checked`,`false`)),await t.click(R.getByRole(`menuitemradio`,{name:`Name`})),await z(()=>I(R.getByRole(`menuitemradio`,{name:`Name`})).toHaveAttribute(`aria-checked`,`true`))}}),G=H.story({name:`Submenu`,args:{trigger:(0,F.jsx)(g,{variant:`outline`,children:`Share`}),items:[{label:`Copy link`,icon:(0,F.jsx)(c,{})},{type:`submenu`,label:`Send to`,items:[{label:`Email`,onSelect:L()},{label:`Slack`}]}],className:`w-44`},play:async({canvas:e,userEvent:t,args:n})=>{await t.click(e.getByRole(`button`,{name:`Share`}));let r=await R.findByRole(`menuitem`,{name:`Send to`});await z(()=>I(r).toBeVisible()),await t.click(r);let i=await R.findByRole(`menuitem`,{name:`Email`});await z(()=>I(i).toBeVisible()),await t.keyboard(`{ArrowRight}`),await z(()=>I(i).toHaveFocus()),await t.keyboard(`{Enter}`);let a=n.items[1];await I(a.items[0].onSelect).toHaveBeenCalledOnce()}}),K=H.story({name:`Destructive`,args:{trigger:(0,F.jsx)(g,{variant:`ghost`,size:`icon`,"aria-label":`More actions`,children:(0,F.jsx)(s,{})}),items:[{label:`Rename`,icon:(0,F.jsx)(p,{})},{label:`Duplicate`,icon:(0,F.jsx)(c,{})},{type:`separator`},{label:`Delete`,icon:(0,F.jsx)(l,{}),destructive:!0,onSelect:L()}],align:`end`,className:`w-40`},play:async({canvas:e,userEvent:t,args:n})=>{await t.click(e.getByRole(`button`,{name:`More actions`}));let r=await R.findByRole(`menuitem`,{name:`Delete`});await z(()=>I(r).toBeVisible()),await I(r).toHaveAttribute(`data-variant`,`destructive`),await t.click(r),await I(n.items[3].onSelect).toHaveBeenCalledOnce()}}),q=H.story({name:`Controlled`,args:{trigger:(0,F.jsx)(g,{variant:`outline`,children:`My account`}),items:[{label:`Profile`,icon:(0,F.jsx)(d,{})},{label:`Log out`,icon:(0,F.jsx)(f,{})}],onOpenChange:L()},render:function(e){let[t,n]=(0,P.useState)(!1);return(0,F.jsxs)(`div`,{className:`flex flex-col items-start gap-2`,children:[(0,F.jsx)(A,{...e,open:t,onOpenChange:t=>{n(t),e.onOpenChange?.(t)}}),(0,F.jsxs)(`p`,{className:`text-sm text-muted-foreground`,children:[`Open: `,String(t)]})]})},play:async({canvas:e,userEvent:t,args:n})=>{await t.click(e.getByRole(`button`,{name:`My account`})),await z(()=>I(e.getByText(`Open: true`)).toBeInTheDocument()),await I(n.onOpenChange).toHaveBeenCalledWith(!0),await t.keyboard(`{Escape}`),await z(()=>I(e.getByText(`Open: false`)).toBeInTheDocument())}}),J=H.story({name:`Mobile`,globals:{viewport:{value:`mobile2`,isRotated:!1}},args:{trigger:(0,F.jsx)(g,{variant:`outline`,size:`icon`,"aria-label":`Row actions`,children:(0,F.jsx)(s,{})}),sheetTitle:`PO-1042`,items:[{label:`Edit`,icon:(0,F.jsx)(p,{}),shortcut:`⌘E`,onSelect:L()},{type:`separator`},{label:`Delete`,icon:(0,F.jsx)(l,{}),destructive:!0}],className:`w-44`},play:async({canvas:e,userEvent:t,args:n})=>{await t.click(e.getByRole(`button`,{name:`Row actions`}));let r=await R.findByRole(`menu`);await z(()=>{let e=r.getBoundingClientRect();I(e.width).toBe(window.innerWidth),I(Math.abs(e.bottom-window.innerHeight)).toBeLessThan(1)}),await I(R.getByText(`PO-1042`)).toBeVisible(),await I(R.getByText(`⌘E`)).not.toBeVisible(),await t.click(R.getByRole(`menuitem`,{name:/Edit/}));let i=n.items[0];await I(i.onSelect).toHaveBeenCalledOnce()}}),Y=H.story({name:`Submenu On Mobile`,globals:{viewport:{value:`mobile2`,isRotated:!1}},args:{trigger:(0,F.jsx)(g,{variant:`outline`,children:`Share`}),closeLabel:`Dismiss`,items:[{label:`Copy link`,icon:(0,F.jsx)(c,{})},{type:`submenu`,label:`Send to`,items:[{label:`Email`,onSelect:L()},{label:`Slack`}]}]},play:async({canvas:e,userEvent:t,args:n})=>{await t.click(e.getByRole(`button`,{name:`Share`}));let r=await R.findByRole(`menuitem`,{name:`Send to`});await z(()=>I(r).toBeVisible()),await t.hover(r),await new Promise(e=>setTimeout(e,300)),await I(R.queryByRole(`menuitem`,{name:`Email`})).not.toBeInTheDocument(),r.focus(),await t.keyboard(`{Enter}`);let i=await R.findByRole(`menuitem`,{name:`Email`});await z(()=>I(i).toBeVisible());let a=i.parentElement.querySelector(`[data-slot=dropdown-menu-item]`);await I(a).toHaveTextContent(`Send to`),a.focus(),await t.keyboard(`{Enter}`),await z(()=>I(i).not.toBeInTheDocument()),await z(()=>I(r).toHaveFocus()),await t.keyboard(`{Enter}`);let o=await R.findByRole(`menuitem`,{name:`Email`}),s=o.closest(`[role=menu]`).querySelector(`[data-slot=bottom-sheet-header]`);B.mouseDown(s,{clientY:0}),B.mouseMove(s,{clientY:300}),B.mouseUp(s,{clientY:300}),await z(()=>I(o).not.toBeInTheDocument()),await I(r).toBeVisible(),r.focus(),await t.keyboard(`{Enter}`);let c=await R.findByRole(`menuitem`,{name:`Email`}),l=V(c.closest(`[role=menu]`));await t.click(l.getByRole(`menuitem`,{name:`Dismiss`})),await z(()=>I(R.queryByRole(`menu`)).not.toBeInTheDocument()),await t.click(e.getByRole(`button`,{name:`Share`}));let u=await R.findByRole(`menuitem`,{name:`Send to`});await z(()=>I(u).toBeVisible()),u.focus(),await t.keyboard(`{Enter}`),(await R.findByRole(`menuitem`,{name:`Email`})).focus(),await t.keyboard(`{Enter}`);let d=n.items[1];await I(d.items[0].onSelect).toHaveBeenCalledOnce(),await z(()=>I(R.queryByRole(`menu`)).not.toBeInTheDocument())}}),X=H.story({name:`Full Height On Mobile`,globals:{viewport:{value:`mobile2`,isRotated:!1}},args:{trigger:(0,F.jsx)(g,{variant:`outline`,children:`Actions`}),sheetTitle:`PO-1042`,sheetHeight:`full`,items:[{label:`Edit`,icon:(0,F.jsx)(p,{}),onSelect:L()},{label:`Copy link`,icon:(0,F.jsx)(c,{})},{type:`separator`},{label:`Delete`,icon:(0,F.jsx)(l,{}),destructive:!0}]},play:async({canvas:e,userEvent:t,args:n})=>{let r=e.getByRole(`button`,{name:`Actions`});await t.click(r);let i=await R.findByRole(`menu`);await z(()=>I(i.getBoundingClientRect().height).toBe(window.innerHeight)),await t.click(R.getByRole(`menuitem`,{name:`Close`})),await z(()=>I(R.queryByRole(`menu`)).not.toBeInTheDocument()),await I(r).toHaveFocus(),await I(n.items[0].onSelect).not.toHaveBeenCalled()}}),Z=H.story({name:`Close Button On Mobile`,globals:{viewport:{value:`mobile2`,isRotated:!1}},args:{trigger:(0,F.jsx)(g,{variant:`outline`,children:`Actions`}),sheetTitle:`PO-1042`,items:[{label:`Edit`,icon:(0,F.jsx)(p,{}),onSelect:L()},{label:`Copy link`,icon:(0,F.jsx)(c,{})}]},play:async({canvas:e,userEvent:t,args:n})=>{await z(()=>I(window.innerWidth).toBeLessThan(768)),e.getByRole(`button`,{name:`Actions`}).focus(),await t.keyboard(`{Enter}`);let r=await R.findByRole(`menuitem`,{name:/Edit/});await z(()=>I(r).toHaveFocus());let i=R.getAllByRole(`menuitem`),a=R.getByRole(`menuitem`,{name:`Close`});await I(i[i.length-1]).toBe(a),await I(a.getBoundingClientRect().width).toBeLessThanOrEqual(1),await t.click(a),await z(()=>I(R.queryByRole(`menu`)).not.toBeInTheDocument()),await I(n.items[0].onSelect).not.toHaveBeenCalled()}}),Q=[`Default`,`CheckboxAndRadio`,`Submenu`,`Destructive`,`Controlled`,`Mobile`,`SubmenuOnMobile`,`FullHeightOnMobile`,`CloseButtonOnMobile`],U.input.parameters={...U.input.parameters,docs:{...U.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Default",
  args: {
    trigger: <Button variant="outline">My account</Button>,
    items: [
      {
        type: "group",
        heading: "Signed in as Ada",
        items: [
          {
            label: "Profile",
            icon: <UserIcon />,
            shortcut: "⇧⌘P",
            onSelect: fn(),
          },
          {
            label: "Settings",
            icon: <SettingsIcon />,
            shortcut: "⌘,",
            disabled: true,
          },
        ],
      },
      { type: "separator" },
      { label: "Log out", icon: <LogOutIcon /> },
    ],
    className: "w-52",
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("button", { name: "My account" }))
    const item = await screen.findByRole("menuitem", { name: /Profile/ })
    await waitFor(() => expect(item).toBeVisible())
    await expect(
      screen.getByRole("menuitem", { name: /Settings/ })
    ).toHaveAttribute("aria-disabled", "true")
    await userEvent.click(item)
    const group = args.items[0] as { items: readonly MenuActionEntry[] }
    await expect(group.items[0].onSelect).toHaveBeenCalledOnce()
    await waitFor(() =>
      expect(screen.queryByRole("menu")).not.toBeInTheDocument()
    )
  },
})`,...U.input.parameters?.docs?.source},description:{story:`An account menu: a group with a heading, icons and shortcut hints, and a disabled action. Picking an
action calls its \`onSelect\` and closes the menu.

@summary for a set of actions behind one button`,...U.input.parameters?.docs?.description}}},W.input.parameters={...W.input.parameters,docs:{...W.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Checkbox And Radio",
  args: {
    trigger: <Button variant="outline">View</Button>,
    items: [],
    className: "w-48",
  },
  render: function CheckboxAndRadioRender(args) {
    const [statusBar, setStatusBar] = useState(true)
    const [sort, setSort] = useState("updated")
    return (
      <ActionMenu
        {...args}
        items={[
          {
            type: "group",
            heading: "Panels",
            items: [
              {
                type: "checkbox",
                label: "Status bar",
                checked: statusBar,
                onCheckedChange: setStatusBar,
              },
            ],
          },
          { type: "separator" },
          {
            type: "group",
            heading: "Sort by",
            items: [
              {
                type: "radio-group",
                value: sort,
                onValueChange: setSort,
                items: [
                  { value: "name", label: "Name" },
                  { value: "updated", label: "Last updated" },
                ],
              },
            ],
          },
        ]}
      />
    )
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "View" }))
    const statusBar = await screen.findByRole("menuitemcheckbox", {
      name: "Status bar",
    })
    await waitFor(() => expect(statusBar).toBeVisible())
    await expect(statusBar).toHaveAttribute("aria-checked", "true")
    await userEvent.click(statusBar)
    await waitFor(() =>
      expect(statusBar).toHaveAttribute("aria-checked", "false")
    )
    await userEvent.click(screen.getByRole("menuitemradio", { name: "Name" }))
    await waitFor(() =>
      expect(
        screen.getByRole("menuitemradio", { name: "Name" })
      ).toHaveAttribute("aria-checked", "true")
    )
  },
})`,...W.input.parameters?.docs?.source},description:{story:"`checkbox` entries toggle a setting and `radio-group` entries pick one option; both keep the menu\nopen and report through their callbacks, so the parent holds the state.\n\n@summary for view options such as visible panels and sort order",...W.input.parameters?.docs?.description}}},G.input.parameters={...G.input.parameters,docs:{...G.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Submenu",
  args: {
    trigger: <Button variant="outline">Share</Button>,
    items: [
      { label: "Copy link", icon: <CopyIcon /> },
      {
        type: "submenu",
        label: "Send to",
        items: [{ label: "Email", onSelect: fn() }, { label: "Slack" }],
      },
    ],
    className: "w-44",
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Share" }))
    const sendTo = await screen.findByRole("menuitem", { name: "Send to" })
    await waitFor(() => expect(sendTo).toBeVisible())
    await userEvent.click(sendTo)
    const email = await screen.findByRole("menuitem", { name: "Email" })
    await waitFor(() => expect(email).toBeVisible())
    // a pointer click right after opening races the submenu animation (pointer-events: none); use the keyboard
    await userEvent.keyboard("{ArrowRight}")
    await waitFor(() => expect(email).toHaveFocus())
    await userEvent.keyboard("{Enter}")
    const submenu = args.items[1] as { items: readonly MenuActionEntry[] }
    await expect(submenu.items[0].onSelect).toHaveBeenCalledOnce()
  },
})`,...G.input.parameters?.docs?.source},description:{story:`A \`submenu\` entry groups secondary actions in a nested menu to keep the top level short.

@summary to tuck secondary actions into a nested menu`,...G.input.parameters?.docs?.description}}},K.input.parameters={...K.input.parameters,docs:{...K.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Destructive",
  args: {
    trigger: (
      <Button variant="ghost" size="icon" aria-label="More actions">
        <EllipsisIcon />
      </Button>
    ),
    items: [
      { label: "Rename", icon: <PencilIcon /> },
      { label: "Duplicate", icon: <CopyIcon /> },
      { type: "separator" },
      {
        label: "Delete",
        icon: <TrashIcon />,
        destructive: true,
        onSelect: fn(),
      },
    ],
    align: "end",
    className: "w-40",
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("button", { name: "More actions" }))
    const item = await screen.findByRole("menuitem", { name: "Delete" })
    await waitFor(() => expect(item).toBeVisible())
    await expect(item).toHaveAttribute("data-variant", "destructive")
    await userEvent.click(item)
    await expect(
      (args.items[3] as MenuActionEntry).onSelect
    ).toHaveBeenCalledOnce()
  },
})`,...K.input.parameters?.docs?.source},description:{story:`A row's "more actions" menu. Mark delete and other irreversible actions \`destructive\`, last and
after a separator; confirm them with [ConfirmDialog](?path=/docs/composed-confirmdialog--docs).

@summary for a row's more-actions button with a delete action`,...K.input.parameters?.docs?.description}}},q.input.parameters={...q.input.parameters,docs:{...q.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Controlled",
  args: {
    trigger: <Button variant="outline">My account</Button>,
    items: [
      { label: "Profile", icon: <UserIcon /> },
      { label: "Log out", icon: <LogOutIcon /> },
    ],
    onOpenChange: fn(),
  },
  render: function ControlledRender(args) {
    const [open, setOpen] = useState(false)
    return (
      <div className="flex flex-col items-start gap-2">
        <ActionMenu
          {...args}
          open={open}
          onOpenChange={(next) => {
            setOpen(next)
            args.onOpenChange?.(next)
          }}
        />
        <p className="text-sm text-muted-foreground">Open: {String(open)}</p>
      </div>
    )
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("button", { name: "My account" }))
    await waitFor(() =>
      expect(canvas.getByText("Open: true")).toBeInTheDocument()
    )
    await expect(args.onOpenChange).toHaveBeenCalledWith(true)
    await userEvent.keyboard("{Escape}")
    await waitFor(() =>
      expect(canvas.getByText("Open: false")).toBeInTheDocument()
    )
  },
})`,...q.input.parameters?.docs?.source},description:{story:"The parent owns the open state through `open` and `onOpenChange`, such as to close the menu from\noutside.\n\n@summary when the parent owns the open state",...q.input.parameters?.docs?.description}}},J.input.parameters={...J.input.parameters,docs:{...J.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Mobile",
  globals: { viewport: { value: "mobile2", isRotated: false } },
  args: {
    trigger: (
      <Button variant="outline" size="icon" aria-label="Row actions">
        <EllipsisIcon />
      </Button>
    ),
    sheetTitle: "PO-1042",
    items: [
      { label: "Edit", icon: <PencilIcon />, shortcut: "⌘E", onSelect: fn() },
      { type: "separator" },
      { label: "Delete", icon: <TrashIcon />, destructive: true },
    ],
    className: "w-44",
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Row actions" }))
    const menu = await screen.findByRole("menu")
    await waitFor(() => {
      const box = menu.getBoundingClientRect()
      expect(box.width).toBe(window.innerWidth)
      expect(Math.abs(box.bottom - window.innerHeight)).toBeLessThan(1)
    })
    await expect(screen.getByText("PO-1042")).toBeVisible()
    await expect(screen.getByText("⌘E")).not.toBeVisible()
    await userEvent.click(screen.getByRole("menuitem", { name: /Edit/ }))
    const edit = args.items[0] as MenuActionEntry
    await expect(edit.onSelect).toHaveBeenCalledOnce()
  },
})`,...J.input.parameters?.docs?.source},description:{story:"On screens below 768px the menu opens as a sheet on the bottom edge, full width whatever `className`\nsays, without shortcut hints. `sheetTitle` is its heading, useful when the trigger is only an icon.\n\n@summary on small screens, where the menu opens as a bottom sheet",...J.input.parameters?.docs?.description}}},Y.input.parameters={...Y.input.parameters,docs:{...Y.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Submenu On Mobile",
  globals: { viewport: { value: "mobile2", isRotated: false } },
  args: {
    trigger: <Button variant="outline">Share</Button>,
    closeLabel: "Dismiss",
    items: [
      { label: "Copy link", icon: <CopyIcon /> },
      {
        type: "submenu",
        label: "Send to",
        items: [{ label: "Email", onSelect: fn() }, { label: "Slack" }],
      },
    ],
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Share" }))
    const sendTo = await screen.findByRole("menuitem", { name: "Send to" })
    await waitFor(() => expect(sendTo).toBeVisible())
    // iOS reports a hover where the last tap was; it must not open the submenu
    await userEvent.hover(sendTo)
    await new Promise((resolve) => setTimeout(resolve, 300))
    await expect(
      screen.queryByRole("menuitem", { name: "Email" })
    ).not.toBeInTheDocument()
    sendTo.focus()
    await userEvent.keyboard("{Enter}")
    const email = await screen.findByRole("menuitem", { name: "Email" })
    await waitFor(() => expect(email).toBeVisible())
    const back = email.parentElement!.querySelector<HTMLElement>(
      "[data-slot=dropdown-menu-item]"
    )!
    await expect(back).toHaveTextContent("Send to")
    back.focus()
    await userEvent.keyboard("{Enter}")
    await waitFor(() => expect(email).not.toBeInTheDocument())
    await waitFor(() => expect(sendTo).toHaveFocus())
    // a swipe also goes back one level
    await userEvent.keyboard("{Enter}")
    const again = await screen.findByRole("menuitem", { name: "Email" })
    const submenuPopup = again.closest("[role=menu]")!
    const handle = submenuPopup.querySelector(
      "[data-slot=bottom-sheet-header]"
    )!
    fireEvent.mouseDown(handle, { clientY: 0 })
    fireEvent.mouseMove(handle, { clientY: 300 })
    fireEvent.mouseUp(handle, { clientY: 300 })
    await waitFor(() => expect(again).not.toBeInTheDocument())
    await expect(sendTo).toBeVisible()
    // the X of a submenu has the name given to the menu and closes all of it
    sendTo.focus()
    await userEvent.keyboard("{Enter}")
    const inSubmenu = await screen.findByRole("menuitem", { name: "Email" })
    const close = within(inSubmenu.closest<HTMLElement>("[role=menu]")!)
    await userEvent.click(close.getByRole("menuitem", { name: "Dismiss" }))
    await waitFor(() =>
      expect(screen.queryByRole("menu")).not.toBeInTheDocument()
    )
    await userEvent.click(canvas.getByRole("button", { name: "Share" }))
    const parentRow = await screen.findByRole("menuitem", { name: "Send to" })
    await waitFor(() => expect(parentRow).toBeVisible())
    parentRow.focus()
    await userEvent.keyboard("{Enter}")
    const reopened = await screen.findByRole("menuitem", { name: "Email" })
    reopened.focus()
    await userEvent.keyboard("{Enter}")
    const submenu = args.items[1] as { items: readonly MenuActionEntry[] }
    await expect(submenu.items[0].onSelect).toHaveBeenCalledOnce()
    await waitFor(() =>
      expect(screen.queryByRole("menu")).not.toBeInTheDocument()
    )
  },
})`,...Y.input.parameters?.docs?.source},description:{story:`On small screens a \`submenu\` opens as a second sheet; its first row goes back to the parent menu.

@summary for a nested menu on a small screen`,...Y.input.parameters?.docs?.description}}},X.input.parameters={...X.input.parameters,docs:{...X.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Full Height On Mobile",
  globals: { viewport: { value: "mobile2", isRotated: false } },
  args: {
    trigger: <Button variant="outline">Actions</Button>,
    sheetTitle: "PO-1042",
    sheetHeight: "full",
    items: [
      { label: "Edit", icon: <PencilIcon />, onSelect: fn() },
      { label: "Copy link", icon: <CopyIcon /> },
      { type: "separator" },
      { label: "Delete", icon: <TrashIcon />, destructive: true },
    ],
  },
  play: async ({ canvas, userEvent, args }) => {
    const trigger = canvas.getByRole("button", { name: "Actions" })
    await userEvent.click(trigger)
    const menu = await screen.findByRole("menu")
    await waitFor(() =>
      expect(menu.getBoundingClientRect().height).toBe(window.innerHeight)
    )
    await userEvent.click(screen.getByRole("menuitem", { name: "Close" }))
    await waitFor(() =>
      expect(screen.queryByRole("menu")).not.toBeInTheDocument()
    )
    await expect(trigger).toHaveFocus()
    await expect(
      (args.items[0] as MenuActionEntry).onSelect
    ).not.toHaveBeenCalled()
  },
})`,...X.input.parameters?.docs?.source},description:{story:'`sheetHeight="full"` gives the menu the whole screen. That leaves no backdrop to tap, so the sheet\nshows an X button; `closeLabel` translates its name.\n\n@summary for a long menu on a small screen',...X.input.parameters?.docs?.description}}},Z.input.parameters={...Z.input.parameters,docs:{...Z.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Close Button On Mobile",
  globals: { viewport: { value: "mobile2", isRotated: false } },
  args: {
    trigger: <Button variant="outline">Actions</Button>,
    sheetTitle: "PO-1042",
    items: [
      { label: "Edit", icon: <PencilIcon />, onSelect: fn() },
      { label: "Copy link", icon: <CopyIcon /> },
    ],
  },
  play: async ({ canvas, userEvent, args }) => {
    await waitFor(() => expect(window.innerWidth).toBeLessThan(768))
    const trigger = canvas.getByRole("button", { name: "Actions" })
    trigger.focus()
    await userEvent.keyboard("{Enter}")
    const edit = await screen.findByRole("menuitem", { name: /Edit/ })
    await waitFor(() => expect(edit).toHaveFocus())
    const items = screen.getAllByRole("menuitem")
    const close = screen.getByRole("menuitem", { name: "Close" })
    await expect(items[items.length - 1]).toBe(close)
    await expect(close.getBoundingClientRect().width).toBeLessThanOrEqual(1)
    await userEvent.click(close)
    await waitFor(() =>
      expect(screen.queryByRole("menu")).not.toBeInTheDocument()
    )
    await expect(
      (args.items[0] as MenuActionEntry).onSelect
    ).not.toHaveBeenCalled()
  },
})`,...Z.input.parameters?.docs?.source},description:{story:`Below full height the X of the sheet is for screen readers and keyboards only: the last item of the
menu, shown when focus reaches it.

@summary closing without a swipe`,...Z.input.parameters?.docs?.description}}}})))()}$();export{W as CheckboxAndRadio,Z as CloseButtonOnMobile,q as Controlled,U as Default,K as Destructive,X as FullHeightOnMobile,J as Mobile,G as Submenu,Y as SubmenuOnMobile,Q as __namedExportsOrder,H as default};