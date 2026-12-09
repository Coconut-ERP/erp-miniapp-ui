import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{B as n,S as r,V as i,n as a,r as o,z as s}from"./iframe-jjVPm5WF.js";import{Cn as c,_t as l,j as u,l as d,qt as f,t as p}from"./lucide-react-DNzH74PT.js";import{r as m,t as h}from"./button-Cx_8OPrE.js";import{n as g,r as _,t as v}from"./kbd-VIM0HtVd.js";import{a as y,c as b,i as x,l as S,n as C,o as w,r as T,s as E,t as D,u as O}from"./command-BLI8A9Ap.js";function k({groups:e,placeholder:t,emptyText:n=`No results.`,open:r,onOpenChange:i,title:a,description:o,className:s}){let c=r!==void 0,l=(0,j.jsxs)(D,{label:a,className:c?void 0:s,children:[(0,j.jsx)(y,{placeholder:t}),(0,j.jsxs)(E,{children:[(0,j.jsx)(T,{children:n}),e.map((e,t)=>(0,j.jsxs)(A.Fragment,{children:[t>0&&(0,j.jsx)(b,{}),(0,j.jsx)(x,{heading:e.heading,value:`group-${t}`,children:e.items.map(e=>(0,j.jsxs)(w,{value:e.value,keywords:[...typeof e.label==`string`?[e.label]:[],...e.keywords??[]],disabled:e.disabled,onSelect:()=>{e.onSelect(),c&&i?.(!1)},children:[e.icon,e.label,e.shortcut!==void 0&&(0,j.jsx)(S,{children:e.shortcut})]},e.value))})]},t))]})]});return c?(0,j.jsx)(C,{open:r,onOpenChange:e=>i?.(e),title:a,description:o,className:s,children:l}):l}var A,j;function M(){return(M=t((()=>{A=e(s(),1),O(),j=r()})))()}var N,P,F,I,L,R,z,B,V,H,U,W;function G(){return(G=t((()=>{n(),a(),N=s(),p(),m(),_(),M(),P=r(),i(),{expect:F,fn:I,screen:L,waitFor:R}=__STORYBOOK_MODULE_TEST__,z=o.meta({title:`Composed/CommandMenu`,component:k,parameters:{docs:{description:{component:"CommandMenu renders a Command from a `groups` list: each group has an optional `heading` and\n`items` with `icon`, `shortcut`, `keywords`, `disabled` and `onSelect`. Typing filters by value,\ntext label and keywords; `emptyText` shows when nothing matches. Pass `open`/`onOpenChange` to\nshow it as a ⌘K palette in a dialog that closes after a command runs.\nUse when the commands come from data or follow the usual layout; for custom layouts use\n[Command](?path=/docs/ui-command--docs).\n\n@summary a searchable command list or ⌘K palette built from a groups list"}}}}),B=z.story({name:`Inline`,args:{groups:[{heading:`Suggestions`,items:[{value:`calendar`,label:`Calendar`,icon:(0,P.jsx)(c,{}),onSelect:()=>{}},{value:`billing`,label:`Billing`,icon:(0,P.jsx)(f,{}),keywords:[`invoice`,`payment`],onSelect:()=>{}}]},{heading:`Settings`,items:[{value:`profile`,label:`Profile`,icon:(0,P.jsx)(d,{}),shortcut:`⌘P`,onSelect:()=>{}},{value:`settings`,label:`Settings`,icon:(0,P.jsx)(u,{}),shortcut:`⌘S`,onSelect:I()}]}],placeholder:`Type a command or search...`,emptyText:`No results found.`,title:`Command menu`,className:`w-80 rounded-lg border`},play:async({canvas:e,userEvent:t,args:n})=>{await t.type(e.getByRole(`combobox`),`sett`),await R(()=>F(e.queryByRole(`option`,{name:/Calendar/})).not.toBeInTheDocument()),await t.click(e.getByRole(`option`,{name:/Settings/})),await F(n.groups[1].items[1].onSelect).toHaveBeenCalledOnce()}}),V=z.story({name:`Dialog`,args:{groups:[{heading:`Pages`,items:[{value:`dashboard`,label:`Dashboard`,icon:(0,P.jsx)(l,{}),onSelect:()=>{}},{value:`billing`,label:`Billing`,icon:(0,P.jsx)(f,{}),keywords:[`invoice`],onSelect:I()}]}],placeholder:`Search pages...`,emptyText:`No pages found.`,title:`Command palette`,description:`Search for a page to open`,onOpenChange:I()},render:function(e){let[t,n]=(0,N.useState)(!1);return(0,P.jsxs)(P.Fragment,{children:[(0,P.jsxs)(h,{variant:`outline`,onClick:()=>n(!0),children:[`Search`,(0,P.jsxs)(g,{children:[(0,P.jsx)(v,{children:`⌘`}),(0,P.jsx)(v,{children:`K`})]})]}),(0,P.jsx)(k,{...e,open:t,onOpenChange:t=>{n(t),e.onOpenChange?.(t)}})]})},play:async({canvas:e,userEvent:t,args:n})=>{await t.click(e.getByRole(`button`,{name:/Search/}));let r=await L.findByRole(`dialog`);await R(()=>F(r).toBeVisible()),await t.type(L.getByRole(`combobox`),`invoice`),await R(()=>F(L.queryByRole(`option`,{name:/Dashboard/})).not.toBeInTheDocument()),await t.keyboard(`{Enter}`),await F(n.groups[0].items[1].onSelect).toHaveBeenCalledOnce(),await F(n.onOpenChange).toHaveBeenCalledWith(!1),await R(()=>F(L.queryByRole(`dialog`)).not.toBeInTheDocument())}}),H=z.story({name:`Empty State`,args:{groups:[{heading:`Recent files`,items:[{value:`report.pdf`,label:`report.pdf`,onSelect:()=>{}},{value:`budget.xlsx`,label:`budget.xlsx`,onSelect:()=>{}}]}],placeholder:`Search files...`,emptyText:`No files found.`,title:`Search files`,className:`w-64 rounded-lg border`},play:async({canvas:e,userEvent:t})=>{await t.type(e.getByRole(`combobox`),`zzz`),await F(await e.findByText(`No files found.`)).toBeInTheDocument(),await F(e.queryByRole(`option`)).not.toBeInTheDocument()}}),U=z.story({name:`Disabled Item`,args:{groups:[{heading:`Repository`,items:[{value:`rename`,label:`Rename repository`,onSelect:()=>{}},{value:`delete`,label:`Delete repository`,disabled:!0,onSelect:I()}]}],placeholder:`Search actions...`,emptyText:`No actions found.`,title:`Repository actions`,className:`w-72 rounded-lg border`},play:async({canvas:e,userEvent:t,args:n})=>{let r=e.getByRole(`option`,{name:`Delete repository`});await F(r).toHaveAttribute(`aria-disabled`,`true`),await t.click(e.getByRole(`option`,{name:`Rename repository`})),await F(n.groups[0].items[1].onSelect).not.toHaveBeenCalled()}}),W=[`Inline`,`Dialog`,`EmptyState`,`DisabledItem`],B.input.parameters={...B.input.parameters,docs:{...B.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Inline",
  args: {
    groups: [
      {
        heading: "Suggestions",
        items: [
          {
            value: "calendar",
            label: "Calendar",
            icon: <CalendarIcon />,
            onSelect: () => {},
          },
          {
            value: "billing",
            label: "Billing",
            icon: <CreditCardIcon />,
            keywords: ["invoice", "payment"],
            onSelect: () => {},
          },
        ],
      },
      {
        heading: "Settings",
        items: [
          {
            value: "profile",
            label: "Profile",
            icon: <UserIcon />,
            shortcut: "⌘P",
            onSelect: () => {},
          },
          {
            value: "settings",
            label: "Settings",
            icon: <SettingsIcon />,
            shortcut: "⌘S",
            onSelect: fn(),
          },
        ],
      },
    ],
    placeholder: "Type a command or search...",
    emptyText: "No results found.",
    title: "Command menu",
    className: "w-80 rounded-lg border",
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.type(canvas.getByRole("combobox"), "sett")
    await waitFor(() =>
      expect(
        canvas.queryByRole("option", { name: /Calendar/ })
      ).not.toBeInTheDocument()
    )
    await userEvent.click(canvas.getByRole("option", { name: /Settings/ }))
    await expect(args.groups[1].items[1].onSelect).toHaveBeenCalledOnce()
  },
})`,...B.input.parameters?.docs?.source},description:{story:`An inline menu, such as a search panel in a sidebar. Typing filters the commands; Enter or a
click runs one through its \`onSelect\`.

@summary for a search panel shown in the page`,...B.input.parameters?.docs?.description}}},V.input.parameters={...V.input.parameters,docs:{...V.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Dialog",
  args: {
    groups: [
      {
        heading: "Pages",
        items: [
          {
            value: "dashboard",
            label: "Dashboard",
            icon: <LayoutDashboardIcon />,
            onSelect: () => {},
          },
          {
            value: "billing",
            label: "Billing",
            icon: <CreditCardIcon />,
            keywords: ["invoice"],
            onSelect: fn(),
          },
        ],
      },
    ],
    placeholder: "Search pages...",
    emptyText: "No pages found.",
    title: "Command palette",
    description: "Search for a page to open",
    onOpenChange: fn(),
  },
  render: function DialogRender(args) {
    const [open, setOpen] = useState(false)
    return (
      <>
        <Button variant="outline" onClick={() => setOpen(true)}>
          Search
          <KbdGroup>
            <Kbd>⌘</Kbd>
            <Kbd>K</Kbd>
          </KbdGroup>
        </Button>
        <CommandMenu
          {...args}
          open={open}
          onOpenChange={(next) => {
            setOpen(next)
            args.onOpenChange?.(next)
          }}
        />
      </>
    )
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("button", { name: /Search/ }))
    const dialog = await screen.findByRole("dialog")
    await waitFor(() => expect(dialog).toBeVisible())
    await userEvent.type(screen.getByRole("combobox"), "invoice")
    await waitFor(() =>
      expect(
        screen.queryByRole("option", { name: /Dashboard/ })
      ).not.toBeInTheDocument()
    )
    await userEvent.keyboard("{Enter}")
    await expect(args.groups[0].items[1].onSelect).toHaveBeenCalledOnce()
    await expect(args.onOpenChange).toHaveBeenCalledWith(false)
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )
  },
})`,...V.input.parameters?.docs?.source},description:{story:'The app-wide ⌘K palette: the parent owns `open` through `onOpenChange`; running a command calls\nits `onSelect` and closes the dialog. `keywords` find Billing by typing "invoice".\n\n@summary for an app-wide ⌘K palette',...V.input.parameters?.docs?.description}}},H.input.parameters={...H.input.parameters,docs:{...H.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Empty State",
  args: {
    groups: [
      {
        heading: "Recent files",
        items: [
          { value: "report.pdf", label: "report.pdf", onSelect: () => {} },
          { value: "budget.xlsx", label: "budget.xlsx", onSelect: () => {} },
        ],
      },
    ],
    placeholder: "Search files...",
    emptyText: "No files found.",
    title: "Search files",
    className: "w-64 rounded-lg border",
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByRole("combobox"), "zzz")
    await expect(await canvas.findByText("No files found.")).toBeInTheDocument()
    await expect(canvas.queryByRole("option")).not.toBeInTheDocument()
  },
})`,...H.input.parameters?.docs?.source},description:{story:`When the search matches no command, \`emptyText\` replaces the list.

@summary to tell users their search matched nothing`,...H.input.parameters?.docs?.description}}},U.input.parameters={...U.input.parameters,docs:{...U.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Disabled Item",
  args: {
    groups: [
      {
        heading: "Repository",
        items: [
          { value: "rename", label: "Rename repository", onSelect: () => {} },
          {
            value: "delete",
            label: "Delete repository",
            disabled: true,
            onSelect: fn(),
          },
        ],
      },
    ],
    placeholder: "Search actions...",
    emptyText: "No actions found.",
    title: "Repository actions",
    className: "w-72 rounded-lg border",
  },
  play: async ({ canvas, userEvent, args }) => {
    const item = canvas.getByRole("option", { name: "Delete repository" })
    await expect(item).toHaveAttribute("aria-disabled", "true")
    await userEvent.click(
      canvas.getByRole("option", { name: "Rename repository" })
    )
    await expect(args.groups[0].items[1].onSelect).not.toHaveBeenCalled()
  },
})`,...U.input.parameters?.docs?.source},description:{story:`A \`disabled\` command stays listed but cannot run, such as without permission.

@summary when a command exists but cannot run now`,...U.input.parameters?.docs?.description}}}})))()}G();export{V as Dialog,U as DisabledItem,H as EmptyState,B as Inline,W as __namedExportsOrder,z as default};