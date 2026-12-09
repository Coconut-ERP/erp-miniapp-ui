import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{B as t,S as n,V as r,n as i,r as a,z as o}from"./iframe-jjVPm5WF.js";import{Ut as s,Yt as c,h as l,j as u,l as d,lt as f,q as p,t as m}from"./lucide-react-DNzH74PT.js";import{r as h,t as g}from"./button-Cx_8OPrE.js";import{a as _,c as v,d as y,f as b,h as x,i as S,l as C,m as w,n as T,o as E,p as D,r as O,s as k,t as A,u as j}from"./dropdown-menu-CnadxdY3.js";import{n as M,t as N}from"./menu-entries-Cd5--Qz9.js";function P({trigger:e,items:t,align:n,open:r,defaultOpen:i,onOpenChange:a,className:o}){return(0,F.jsxs)(A,{open:r,defaultOpen:i,onOpenChange:a?e=>a(e):void 0,children:[(0,F.jsx)(w,{render:e}),(0,F.jsx)(O,{align:n,className:o,children:M(t,I)})]})}var F,I;function L(){return(L=e((()=>{o(),x(),N(),F=n(),I={Item:_,CheckboxItem:T,RadioGroup:k,RadioItem:v,Separator:C,Group:S,Label:E,Shortcut:j,Sub:y,SubTrigger:D,SubContent:b}})))()}var R,z,B,V,H,U,W,G,K,q,J,Y,X;function Z(){return(Z=e((()=>{t(),i(),R=o(),m(),h(),L(),z=n(),r(),{expect:B,fn:V,screen:H,waitFor:U}=__STORYBOOK_MODULE_TEST__,W=a.meta({title:`Composed/ActionMenu`,component:P,parameters:{docs:{description:{component:"ActionMenu renders a DropdownMenu from an `items` list. Every menu entry type is one object:\nactions (`item`, the default, with `icon`, `shortcut`, `destructive` and `onSelect`), `checkbox`,\n`radio-group`, `separator`, `label`, `group` and `submenu`. The same `items` work in\n[ContextActionMenu](?path=/docs/composed-contextactionmenu--docs) and\n[MenubarView](?path=/docs/composed-menubarview--docs).\nUse when the actions come from data or follow the usual layout; for custom layouts use\n[DropdownMenu](?path=/docs/ui-dropdown-menu--docs).\n\n@summary a dropdown menu of actions built from an items list"}}}}),G=W.story({name:`Default`,args:{trigger:(0,z.jsx)(g,{variant:`outline`,children:`My account`}),items:[{type:`group`,heading:`Signed in as Ada`,items:[{label:`Profile`,icon:(0,z.jsx)(d,{}),shortcut:`⇧⌘P`,onSelect:V()},{label:`Settings`,icon:(0,z.jsx)(u,{}),shortcut:`⌘,`,disabled:!0}]},{type:`separator`},{label:`Log out`,icon:(0,z.jsx)(f,{})}],className:`w-52`},play:async({canvas:e,userEvent:t,args:n})=>{await t.click(e.getByRole(`button`,{name:`My account`}));let r=await H.findByRole(`menuitem`,{name:/Profile/});await U(()=>B(r).toBeVisible()),await B(H.getByRole(`menuitem`,{name:/Settings/})).toHaveAttribute(`aria-disabled`,`true`),await t.click(r);let i=n.items[0];await B(i.items[0].onSelect).toHaveBeenCalledOnce(),await U(()=>B(H.queryByRole(`menu`)).not.toBeInTheDocument())}}),K=W.story({name:`Checkbox And Radio`,args:{trigger:(0,z.jsx)(g,{variant:`outline`,children:`View`}),items:[],className:`w-48`},render:function(e){let[t,n]=(0,R.useState)(!0),[r,i]=(0,R.useState)(`updated`);return(0,z.jsx)(P,{...e,items:[{type:`group`,heading:`Panels`,items:[{type:`checkbox`,label:`Status bar`,checked:t,onCheckedChange:n}]},{type:`separator`},{type:`group`,heading:`Sort by`,items:[{type:`radio-group`,value:r,onValueChange:i,items:[{value:`name`,label:`Name`},{value:`updated`,label:`Last updated`}]}]}]})},play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`View`}));let n=await H.findByRole(`menuitemcheckbox`,{name:`Status bar`});await U(()=>B(n).toBeVisible()),await B(n).toHaveAttribute(`aria-checked`,`true`),await t.click(n),await U(()=>B(n).toHaveAttribute(`aria-checked`,`false`)),await t.click(H.getByRole(`menuitemradio`,{name:`Name`})),await U(()=>B(H.getByRole(`menuitemradio`,{name:`Name`})).toHaveAttribute(`aria-checked`,`true`))}}),q=W.story({name:`Submenu`,args:{trigger:(0,z.jsx)(g,{variant:`outline`,children:`Share`}),items:[{label:`Copy link`,icon:(0,z.jsx)(c,{})},{type:`submenu`,label:`Send to`,items:[{label:`Email`,onSelect:V()},{label:`Slack`}]}],className:`w-44`},play:async({canvas:e,userEvent:t,args:n})=>{await t.click(e.getByRole(`button`,{name:`Share`}));let r=await H.findByRole(`menuitem`,{name:`Send to`});await U(()=>B(r).toBeVisible()),await t.click(r);let i=await H.findByRole(`menuitem`,{name:`Email`});await U(()=>B(i).toBeVisible()),await t.keyboard(`{ArrowRight}`),await U(()=>B(i).toHaveFocus()),await t.keyboard(`{Enter}`);let a=n.items[1];await B(a.items[0].onSelect).toHaveBeenCalledOnce()}}),J=W.story({name:`Destructive`,args:{trigger:(0,z.jsx)(g,{variant:`ghost`,size:`icon`,"aria-label":`More actions`,children:(0,z.jsx)(s,{})}),items:[{label:`Rename`,icon:(0,z.jsx)(p,{})},{label:`Duplicate`,icon:(0,z.jsx)(c,{})},{type:`separator`},{label:`Delete`,icon:(0,z.jsx)(l,{}),destructive:!0,onSelect:V()}],align:`end`,className:`w-40`},play:async({canvas:e,userEvent:t,args:n})=>{await t.click(e.getByRole(`button`,{name:`More actions`}));let r=await H.findByRole(`menuitem`,{name:`Delete`});await U(()=>B(r).toBeVisible()),await B(r).toHaveAttribute(`data-variant`,`destructive`),await t.click(r),await B(n.items[3].onSelect).toHaveBeenCalledOnce()}}),Y=W.story({name:`Controlled`,args:{trigger:(0,z.jsx)(g,{variant:`outline`,children:`My account`}),items:[{label:`Profile`,icon:(0,z.jsx)(d,{})},{label:`Log out`,icon:(0,z.jsx)(f,{})}],onOpenChange:V()},render:function(e){let[t,n]=(0,R.useState)(!1);return(0,z.jsxs)(`div`,{className:`flex flex-col items-start gap-2`,children:[(0,z.jsx)(P,{...e,open:t,onOpenChange:t=>{n(t),e.onOpenChange?.(t)}}),(0,z.jsxs)(`p`,{className:`text-sm text-muted-foreground`,children:[`Open: `,String(t)]})]})},play:async({canvas:e,userEvent:t,args:n})=>{await t.click(e.getByRole(`button`,{name:`My account`})),await U(()=>B(e.getByText(`Open: true`)).toBeInTheDocument()),await B(n.onOpenChange).toHaveBeenCalledWith(!0),await t.keyboard(`{Escape}`),await U(()=>B(e.getByText(`Open: false`)).toBeInTheDocument())}}),X=[`Default`,`CheckboxAndRadio`,`Submenu`,`Destructive`,`Controlled`],G.input.parameters={...G.input.parameters,docs:{...G.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...G.input.parameters?.docs?.source},description:{story:`An account menu: a group with a heading, icons and shortcut hints, and a disabled action. Picking an
action calls its \`onSelect\` and closes the menu.

@summary for a set of actions behind one button`,...G.input.parameters?.docs?.description}}},K.input.parameters={...K.input.parameters,docs:{...K.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...K.input.parameters?.docs?.source},description:{story:"`checkbox` entries toggle a setting and `radio-group` entries pick one option; both keep the menu\nopen and report through their callbacks, so the parent holds the state.\n\n@summary for view options such as visible panels and sort order",...K.input.parameters?.docs?.description}}},q.input.parameters={...q.input.parameters,docs:{...q.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...q.input.parameters?.docs?.source},description:{story:`A \`submenu\` entry groups secondary actions in a nested menu to keep the top level short.

@summary to tuck secondary actions into a nested menu`,...q.input.parameters?.docs?.description}}},J.input.parameters={...J.input.parameters,docs:{...J.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...J.input.parameters?.docs?.source},description:{story:`A row's "more actions" menu. Mark delete and other irreversible actions \`destructive\`, last and
after a separator; confirm them with [ConfirmDialog](?path=/docs/composed-confirmdialog--docs).

@summary for a row's more-actions button with a delete action`,...J.input.parameters?.docs?.description}}},Y.input.parameters={...Y.input.parameters,docs:{...Y.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...Y.input.parameters?.docs?.source},description:{story:"The parent owns the open state through `open` and `onOpenChange`, such as to close the menu from\noutside.\n\n@summary when the parent owns the open state",...Y.input.parameters?.docs?.description}}}})))()}Z();export{K as CheckboxAndRadio,Y as Controlled,G as Default,J as Destructive,q as Submenu,X as __namedExportsOrder,W as default};