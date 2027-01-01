import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{B as n,S as r,V as i,n as ee,r as a,z as o}from"./iframe-O7Wkrg95.js";import{n as s,t as c}from"./dist-B1ljAZPu.js";import{$ as l,Dt as u,dt as te,hn as ne,j as d,jn as f,pn as re,qt as p,s as m,t as h}from"./lucide-react-BtHclhv1.js";import{r as g,t as _}from"./button-pc7gaolx.js";import{n as v,t as y}from"./input-bMpDEWUG.js";import{c as ie,i as ae,l as oe,o as se,r as ce,s as le,t as ue,u as b}from"./drawer-DRIusuFK.js";import{a as x,d as S,n as C,o as w,r as T,t as E}from"./field-CfTIn6Gx.js";import{n as D,t as de}from"./sheet-buttons-CQM7oekT.js";import{i as O,r as k,t as A}from"./native-select-D9rggwYb.js";import{n as fe,t as j}from"./switch-CJwmlKi3.js";import{a as pe,i as me,n as he,r as ge,t as _e}from"./tabs-DQmHTlHf.js";function M({items:e,value:t,defaultValue:n,onValueChange:r,open:i,defaultOpen:ee,onOpenChange:a,title:o,description:s,trigger:l,className:u,closeLabel:te=`Close`,backLabel:d=`Back`}){let f=N.useId(),p=N.useRef(null),[m,h]=N.useState(()=>n??e.find(e=>!e.disabled)?.value),g=t??m,v=e=>{t===void 0&&h(e),r?.(e)},y=t!==void 0||n!==void 0,[b,x]=N.useState(y),[S,C]=N.useState(g);g!==S&&(C(g),x(!0));let w=e.find(e=>e.value===g),T=b&&w!==void 0,E=N.useRef(null),D=N.useRef(null),O=N.useRef(b);return N.useEffect(()=>{O.current!==b&&(O.current=b,b?E.current?.focus():D.current?.querySelector(`[aria-current]`)?.focus())},[b]),(0,P.jsxs)(ue,{open:i,defaultOpen:ee,onOpenChange:a?e=>a(e):void 0,onOpenChangeComplete:e=>!e&&x(y),showSwipeHandle:!0,children:[l&&(0,P.jsx)(ie,{render:l}),(0,P.jsx)(oe,{children:(0,P.jsxs)(ce,{desktop:`dialog`,sheetHeight:`full`,ref:p,initialFocus:e=>e!==`touch`||p.current,className:c(`overflow-hidden md:max-w-3xl md:data-[swipe-direction=down]:[--drawer-content-max-height:calc(100dvh-2rem)]`,u),children:[(0,P.jsxs)(se,{className:`border-b p-4 max-md:px-12 md:gap-2 md:p-4`,children:[(0,P.jsxs)(`div`,{className:`flex items-center justify-center gap-2 md:justify-between`,children:[T&&(0,P.jsxs)(_,{ref:E,variant:`ghost`,size:`icon-sm`,className:`absolute left-3 md:hidden`,onClick:()=>x(!1),children:[(0,P.jsx)(ne,{}),(0,P.jsx)(`span`,{className:`sr-only`,children:d})]}),(0,P.jsxs)(le,{id:f,className:`md:leading-none`,children:[(0,P.jsx)(`span`,{className:c(T&&`max-md:hidden`),children:o}),T&&(0,P.jsx)(`span`,{className:`md:hidden`,children:w.label})]}),(0,P.jsx)(de,{label:te,className:`md:static md:-my-1`})]}),s!==void 0&&(0,P.jsx)(ae,{className:c(`md:text-wrap *:[a]:underline *:[a]:underline-offset-3 *:[a]:hover:text-foreground`,T&&`max-md:hidden`),children:s})]}),(0,P.jsxs)(_e,{orientation:`vertical`,value:g??null,onValueChange:e=>v(e),className:`min-h-0 flex-1 flex-col gap-0 md:flex-[0_1_28rem] md:flex-row`,children:[(0,P.jsx)(ge,{variant:`line`,"aria-labelledby":f,className:`hidden w-48 shrink-0 items-stretch justify-start overflow-y-auto border-r p-2 pr-0 group-data-vertical/tabs:h-auto md:flex`,children:e.map(e=>(0,P.jsxs)(me,{value:e.value,disabled:e.disabled,className:`h-8 flex-none group-data-vertical/tabs:after:right-0`,children:[e.icon,e.label]},e.value))}),(0,P.jsx)(`nav`,{ref:D,"aria-labelledby":f,className:c(`min-h-0 flex-1 overflow-y-auto overscroll-contain p-2 md:hidden`,T&&`hidden`),children:e.map(e=>(0,P.jsxs)(`button`,{type:`button`,disabled:e.disabled,"aria-current":e.value===g||void 0,onClick:()=>{e.value===g?x(!0):v(e.value)},className:`flex min-h-12 w-full items-center gap-3 rounded-md px-3 text-left text-base outline-none focus-visible:ring-3 focus-visible:ring-ring/50 active:bg-accent disabled:opacity-50 [&_svg]:size-5 [&_svg]:shrink-0 [&_svg]:text-muted-foreground`,children:[e.icon,(0,P.jsx)(`span`,{className:`min-w-0 flex-1`,children:e.label}),(0,P.jsx)(re,{})]},e.value))}),e.map(e=>(0,P.jsx)(he,{value:e.value,className:c(`min-h-0 overflow-y-auto overscroll-contain p-4`,!T&&`max-md:hidden`),children:e.content},e.value))]})]})})]})}var N,P;function F(){return(F=t((()=>{N=e(o(),1),s(),b(),pe(),h(),g(),D(),P=r()})))()}var I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,$,ve;function ye(){return(ye=t((()=>{n(),ee(),I=o(),h(),g(),S(),v(),O(),fe(),F(),L=r(),i(),{expect:R,fn:z,screen:B,waitFor:V}=__STORYBOOK_MODULE_TEST__,H=a.meta({title:`Composed/SectionDialog`,argTypes:{items:{control:!1},trigger:{control:!1},title:{control:!1},description:{control:!1}},component:M,globals:{viewport:{value:`desktop`,isRotated:!1}},parameters:{docs:{story:{inline:!1,height:`600px`},description:{component:"SectionDialog is a dialog whose body is a side nav of `items` and the panel of the selected\none. The selection is `value` / `defaultValue` / `onValueChange`; the dialog opens from `trigger`\nor through `open` / `defaultOpen` / `onOpenChange`. Below 768px it is a full-height bottom\nsheet with an X and swipe down to close; it shows the list of sections, then the picked one with\na back button.\nUse when one dialog holds several related pages, such as settings; for custom layouts use [Dialog](?path=/docs/ui-dialog--docs).\n\n@summary a dialog split into sections by a side nav, such as settings"}}}}),U=[{value:`general`,label:`General`,icon:(0,L.jsx)(d,{}),content:(0,L.jsx)(`p`,{children:`Company name, address and fiscal year.`})},{value:`billing`,label:`Billing`,icon:(0,L.jsx)(p,{}),content:(0,L.jsx)(`p`,{children:`Plan, payment method and invoices.`})},{value:`team`,label:`Team`,icon:(0,L.jsx)(m,{}),content:(0,L.jsx)(`p`,{children:`Members, roles and pending invites.`})}],W=async()=>{let e=await B.findByRole(`dialog`);return await V(()=>R(e).toBeVisible()),e},G=H.story({name:`Default`,args:{trigger:(0,L.jsx)(_,{variant:`outline`,children:`Company settings`}),title:`Company settings`,description:`Changes apply to every member of the company.`,items:U},play:async({canvas:e,userEvent:t})=>{let n=e.getByRole(`button`,{name:`Company settings`});await t.click(n),await W(),await R(B.getByText(`Company name, address and fiscal year.`)).toBeVisible();let r=B.getByRole(`tab`,{name:`Billing`});await t.click(r),await R(await B.findByText(`Plan, payment method and invoices.`)).toBeVisible(),await R(r).toHaveAttribute(`aria-selected`,`true`),await R(r).toHaveFocus(),await V(()=>R(B.getByRole(`tabpanel`)).toHaveAccessibleName(`Billing`)),await R(B.queryByText(`Company name, address and fiscal year.`)).not.toBeInTheDocument(),await t.keyboard(`{ArrowDown}{Enter}`),await R(B.getByRole(`tab`,{name:`Team`})).toHaveFocus(),await R(await B.findByText(`Members, roles and pending invites.`)).toBeVisible(),await t.click(B.getByRole(`button`,{name:`Close`})),await V(()=>R(B.queryByRole(`dialog`)).not.toBeInTheDocument()),await t.click(n),await W(),await t.keyboard(`{Escape}`),await V(()=>R(B.queryByRole(`dialog`)).not.toBeInTheDocument()),await V(()=>R(n).toHaveFocus())}}),K=H.story({name:`Controlled`,args:{title:`Company settings`,items:U,defaultOpen:!0,onValueChange:z()},render:function(e){let[t,n]=(0,I.useState)(`billing`);return(0,L.jsx)(M,{...e,value:t,onValueChange:t=>{n(t),e.onValueChange?.(t)}})},play:async({userEvent:e,args:t})=>{await W(),await R(B.getByText(`Plan, payment method and invoices.`)).toBeVisible(),await e.click(B.getByRole(`tab`,{name:`Team`})),await R(t.onValueChange).toHaveBeenCalledWith(`team`),await R(await B.findByText(`Members, roles and pending invites.`)).toBeVisible()}}),q=H.story({name:`Default Open`,args:{title:`Company settings`,items:U,defaultOpen:!0,defaultValue:`team`},play:async()=>{await W(),await R(B.getByText(`Members, roles and pending invites.`)).toBeVisible(),await R(B.getByRole(`tab`,{name:`Team`})).toHaveAttribute(`aria-selected`,`true`)}}),J=H.story({name:`Disabled Item`,args:{title:`Company settings`,defaultOpen:!0,items:[{value:`general`,label:`General`,icon:(0,L.jsx)(d,{}),content:(0,L.jsx)(`p`,{children:`Company name, address and fiscal year.`})},{value:`billing`,label:`Billing`,icon:(0,L.jsx)(p,{}),disabled:!0,content:(0,L.jsx)(`p`,{children:`Plan, payment method and invoices.`})}]},play:async()=>{await W(),await R(B.getByRole(`tab`,{name:`Billing`})).toHaveAttribute(`aria-disabled`,`true`)}}),Y=H.story({name:`Mobile`,globals:{viewport:{value:`mobile2`,isRotated:!1}},args:{title:`Company settings`,description:`Changes apply to every member of the company.`,items:U,defaultOpen:!0},play:async({userEvent:e})=>{let t=await W();await R(B.queryByRole(`tab`,{name:`Billing`})).not.toBeInTheDocument(),await R(B.getByRole(`navigation`,{name:`Company settings`})).toBeVisible(),await R(B.queryByRole(`button`,{name:`Back`})).not.toBeInTheDocument(),await e.click(B.getByRole(`button`,{name:`Billing`})),await R(await B.findByText(`Plan, payment method and invoices.`)).toBeVisible(),await R(B.getByRole(`heading`,{name:`Billing`})).toBeVisible(),await R(t).toHaveAccessibleName(`Billing`),await R(B.getByText(`Changes apply to every member of the company.`)).not.toBeVisible();let n=B.getByRole(`button`,{name:`Back`});await V(()=>R(n).toHaveFocus()),await e.click(n),await R(t).toHaveAccessibleName(`Company settings`);let r=B.getByRole(`button`,{name:`Billing`});await R(r).toHaveAttribute(`aria-current`,`true`),await V(()=>R(r).toHaveFocus())}}),X=H.story({name:`Mobile Default Value`,globals:{viewport:{value:`mobile2`,isRotated:!1}},args:{trigger:(0,L.jsx)(_,{variant:`outline`,children:`Company settings`}),title:`Company settings`,defaultValue:`billing`,onValueChange:z(),items:U.map(e=>e.value===`billing`?{...e,content:(0,L.jsx)(y,{"aria-label":`Tax code`})}:e)},play:async({canvas:e,userEvent:t,args:n})=>{let r=e.getByRole(`button`,{name:`Company settings`});await t.click(r);let i=await W();await R(i).toHaveAccessibleName(`Billing`),await t.type(B.getByRole(`textbox`),`0101`),await t.click(B.getByRole(`button`,{name:`Back`})),await R(B.queryByRole(`textbox`)).not.toBeInTheDocument(),await t.click(B.getByRole(`button`,{name:`Billing`})),await R(B.getByRole(`textbox`)).toHaveValue(`0101`),await R(n.onValueChange).not.toHaveBeenCalled(),await t.click(B.getByRole(`button`,{name:`Back`})),await t.click(B.getByRole(`button`,{name:`Close`})),await V(()=>R(B.queryByRole(`dialog`)).not.toBeInTheDocument()),await V(()=>R(r).toHaveFocus()),await t.click(r),await R(await W()).toHaveAccessibleName(`Billing`)}}),Z=H.story({name:`Mobile Controlled`,globals:{viewport:{value:`mobile2`,isRotated:!1}},args:{title:`Company settings`,items:U,defaultOpen:!0,onValueChange:z()},render:function(e){let[t,n]=(0,I.useState)(`general`);return(0,L.jsx)(M,{...e,value:t,onValueChange:t=>{t!==`billing`&&n(t),e.onValueChange?.(t)}})},play:async({userEvent:e,args:t})=>{let n=await W();await R(n).toHaveAccessibleName(`General`),await e.click(B.getByRole(`button`,{name:`Back`})),await e.click(B.getByRole(`button`,{name:`Billing`})),await R(t.onValueChange).toHaveBeenLastCalledWith(`billing`),await R(n).toHaveAccessibleName(`Company settings`),await e.click(B.getByRole(`button`,{name:`Team`})),await R(t.onValueChange).toHaveBeenLastCalledWith(`team`),await R(n).toHaveAccessibleName(`Team`),await R(t.onValueChange).toHaveBeenCalledTimes(2)}}),Q=H.story({name:`Translated`,globals:{viewport:{value:`mobile2`,isRotated:!1}},args:{title:`Cài đặt công ty`,closeLabel:`Đóng`,backLabel:`Quay lại`,defaultOpen:!0,items:[{value:`general`,label:`Chung`,icon:(0,L.jsx)(d,{}),content:(0,L.jsx)(`p`,{children:`Tên công ty, địa chỉ và năm tài chính.`})},{value:`billing`,label:(0,L.jsxs)(`span`,{children:[`Thanh toán `,(0,L.jsx)(`strong`,{children:`(mới)`})]}),icon:(0,L.jsx)(p,{}),content:(0,L.jsx)(`p`,{children:`Gói dịch vụ và hóa đơn.`})}]},play:async({userEvent:e})=>{let t=await W();await R(B.getByRole(`button`,{name:`Đóng`})).toBeDefined(),await e.click(B.getByRole(`button`,{name:/Thanh toán/})),await R(t).toHaveAccessibleName(`Thanh toán (mới)`),await R(await B.findByText(`Gói dịch vụ và hóa đơn.`)).toBeVisible(),await e.click(B.getByRole(`button`,{name:`Quay lại`})),await R(t).toHaveAccessibleName(`Cài đặt công ty`)}}),$=H.story({name:`Settings`,args:{trigger:(0,L.jsx)(_,{variant:`outline`,children:`Settings`}),title:`Settings`,description:`Preferences for your account on this device.`,items:[{value:`notifications`,label:`Notifications`,icon:(0,L.jsx)(f,{}),content:(0,L.jsxs)(x,{children:[(0,L.jsxs)(E,{orientation:`horizontal`,children:[(0,L.jsxs)(C,{children:[(0,L.jsx)(w,{htmlFor:`settings-orders`,children:`New orders`}),(0,L.jsx)(T,{children:`When a customer places an order.`})]}),(0,L.jsx)(j,{id:`settings-orders`,defaultChecked:!0})]}),(0,L.jsxs)(E,{orientation:`horizontal`,children:[(0,L.jsxs)(C,{children:[(0,L.jsx)(w,{htmlFor:`settings-stock`,children:`Low stock`}),(0,L.jsx)(T,{children:`When an item drops below its reorder level.`})]}),(0,L.jsx)(j,{id:`settings-stock`})]})]})},{value:`appearance`,label:`Appearance`,icon:(0,L.jsx)(l,{}),content:(0,L.jsxs)(E,{children:[(0,L.jsx)(w,{htmlFor:`settings-theme`,children:`Theme`}),(0,L.jsxs)(A,{id:`settings-theme`,defaultValue:`system`,children:[(0,L.jsx)(k,{value:`system`,children:`System`}),(0,L.jsx)(k,{value:`light`,children:`Light`}),(0,L.jsx)(k,{value:`dark`,children:`Dark`})]})]})},{value:`language`,label:`Language`,icon:(0,L.jsx)(u,{}),content:(0,L.jsxs)(E,{children:[(0,L.jsx)(w,{htmlFor:`settings-language`,children:`Language`}),(0,L.jsxs)(A,{id:`settings-language`,defaultValue:`en`,children:[(0,L.jsx)(k,{value:`en`,children:`English`}),(0,L.jsx)(k,{value:`vi`,children:`Tiếng Việt`})]}),(0,L.jsx)(T,{children:`Used for menus, emails and PDFs.`})]})},{value:`privacy`,label:`Privacy`,icon:(0,L.jsx)(te,{}),content:(0,L.jsxs)(E,{orientation:`horizontal`,children:[(0,L.jsxs)(C,{children:[(0,L.jsx)(w,{htmlFor:`settings-analytics`,children:`Usage analytics`}),(0,L.jsx)(T,{children:`Share anonymous usage data to improve the app.`})]}),(0,L.jsx)(j,{id:`settings-analytics`})]})}]},play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`Settings`})),await W(),await R(B.getByRole(`switch`,{name:`New orders`})).toBeChecked(),await t.click(B.getByRole(`tab`,{name:`Appearance`})),await R(await B.findByRole(`combobox`,{name:`Theme`})).toHaveValue(`system`)}}),ve=[`Default`,`Controlled`,`DefaultOpen`,`DisabledItem`,`Mobile`,`MobileDefaultValue`,`MobileControlled`,`Translated`,`Settings`],G.input.parameters={...G.input.parameters,docs:{...G.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Default",
  args: {
    trigger: <Button variant="outline">Company settings</Button>,
    title: "Company settings",
    description: "Changes apply to every member of the company.",
    items,
  },
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Company settings" })
    await userEvent.click(trigger)
    await openDialog()
    await expect(
      screen.getByText("Company name, address and fiscal year.")
    ).toBeVisible()
    const billing = screen.getByRole("tab", { name: "Billing" })
    await userEvent.click(billing)
    await expect(
      await screen.findByText("Plan, payment method and invoices.")
    ).toBeVisible()
    await expect(billing).toHaveAttribute("aria-selected", "true")
    await expect(billing).toHaveFocus()
    await waitFor(() =>
      expect(screen.getByRole("tabpanel")).toHaveAccessibleName("Billing")
    )
    await expect(
      screen.queryByText("Company name, address and fiscal year.")
    ).not.toBeInTheDocument()
    // arrow keys move focus between sections; Enter opens the focused one
    await userEvent.keyboard("{ArrowDown}{Enter}")
    await expect(screen.getByRole("tab", { name: "Team" })).toHaveFocus()
    await expect(
      await screen.findByText("Members, roles and pending invites.")
    ).toBeVisible()
    // the close button and Escape both close it; focus goes back to the trigger
    await userEvent.click(screen.getByRole("button", { name: "Close" }))
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )
    await userEvent.click(trigger)
    await openDialog()
    await userEvent.keyboard("{Escape}")
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )
    await waitFor(() => expect(trigger).toHaveFocus())
  },
})`,...G.input.parameters?.docs?.source},description:{story:`The \`trigger\` opens the dialog on the first section; a nav entry switches the panel.

@summary to open sections from a button`,...G.input.parameters?.docs?.description}}},K.input.parameters={...K.input.parameters,docs:{...K.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Controlled",
  args: {
    title: "Company settings",
    items,
    defaultOpen: true,
    onValueChange: fn(),
  },
  render: function ControlledRender(args) {
    const [value, setValue] = useState("billing")
    return (
      <SectionDialog
        {...args}
        value={value}
        onValueChange={(next) => {
          setValue(next)
          args.onValueChange?.(next)
        }}
      />
    )
  },
  play: async ({ userEvent, args }) => {
    await openDialog()
    await expect(
      screen.getByText("Plan, payment method and invoices.")
    ).toBeVisible()
    await userEvent.click(screen.getByRole("tab", { name: "Team" }))
    await expect(args.onValueChange).toHaveBeenCalledWith("team")
    await expect(
      await screen.findByText("Members, roles and pending invites.")
    ).toBeVisible()
  },
})`,...K.input.parameters?.docs?.source},description:{story:"The parent owns the section through `value` / `onValueChange`, such as to sync it with a URL\nparam.\n\n@summary when the parent owns the selected section",...K.input.parameters?.docs?.description}}},q.input.parameters={...q.input.parameters,docs:{...q.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Default Open",
  args: {
    title: "Company settings",
    items,
    defaultOpen: true,
    defaultValue: "team",
  },
  play: async () => {
    await openDialog()
    await expect(
      screen.getByText("Members, roles and pending invites.")
    ).toBeVisible()
    await expect(screen.getByRole("tab", { name: "Team" })).toHaveAttribute(
      "aria-selected",
      "true"
    )
  },
})`,...q.input.parameters?.docs?.source},description:{story:"`defaultOpen` shows the dialog on first render and `defaultValue` picks its first section, such\nas when a link deep-links into one section.\n\n@summary when the dialog starts open on a given section",...q.input.parameters?.docs?.description}}},J.input.parameters={...J.input.parameters,docs:{...J.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Disabled Item",
  args: {
    title: "Company settings",
    defaultOpen: true,
    items: [
      {
        value: "general",
        label: "General",
        icon: <SettingsIcon />,
        content: <p>Company name, address and fiscal year.</p>,
      },
      {
        value: "billing",
        label: "Billing",
        icon: <CreditCardIcon />,
        disabled: true,
        content: <p>Plan, payment method and invoices.</p>,
      },
    ],
  },
  play: async () => {
    await openDialog()
    await expect(screen.getByRole("tab", { name: "Billing" })).toHaveAttribute(
      "aria-disabled",
      "true"
    )
  },
})`,...J.input.parameters?.docs?.source},description:{story:`\`disabled\` on an item keeps it in the nav but blocks opening it, such as a section the plan
does not include.

@summary when a section is not available`,...J.input.parameters?.docs?.description}}},Y.input.parameters={...Y.input.parameters,docs:{...Y.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Mobile",
  globals: { viewport: { value: "mobile2", isRotated: false } },
  args: {
    title: "Company settings",
    description: "Changes apply to every member of the company.",
    items,
    defaultOpen: true,
  },
  play: async ({ userEvent }) => {
    const dialog = await openDialog()
    await expect(
      screen.queryByRole("tab", { name: "Billing" })
    ).not.toBeInTheDocument()
    await expect(
      screen.getByRole("navigation", { name: "Company settings" })
    ).toBeVisible()
    await expect(
      screen.queryByRole("button", { name: "Back" })
    ).not.toBeInTheDocument()
    await userEvent.click(screen.getByRole("button", { name: "Billing" }))
    await expect(
      await screen.findByText("Plan, payment method and invoices.")
    ).toBeVisible()
    await expect(screen.getByRole("heading", { name: "Billing" })).toBeVisible()
    await expect(dialog).toHaveAccessibleName("Billing")
    await expect(
      screen.getByText("Changes apply to every member of the company.")
    ).not.toBeVisible()
    const back = screen.getByRole("button", { name: "Back" })
    await waitFor(() => expect(back).toHaveFocus())
    await userEvent.click(back)
    await expect(dialog).toHaveAccessibleName("Company settings")
    const row = screen.getByRole("button", { name: "Billing" })
    await expect(row).toHaveAttribute("aria-current", "true")
    await waitFor(() => expect(row).toHaveFocus())
  },
})`,...Y.input.parameters?.docs?.source},description:{story:`On a phone it is a full-height bottom sheet that opens on the list of sections; a picked section
takes its place, with a back button.

@summary on small screens, where the nav becomes a list`,...Y.input.parameters?.docs?.description}}},X.input.parameters={...X.input.parameters,docs:{...X.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Mobile Default Value",
  globals: { viewport: { value: "mobile2", isRotated: false } },
  args: {
    trigger: <Button variant="outline">Company settings</Button>,
    title: "Company settings",
    defaultValue: "billing",
    onValueChange: fn(),
    items: items.map((item) =>
      item.value === "billing"
        ? { ...item, content: <Input aria-label="Tax code" /> }
        : item
    ),
  },
  play: async ({ canvas, userEvent, args }) => {
    const trigger = canvas.getByRole("button", { name: "Company settings" })
    await userEvent.click(trigger)
    const dialog = await openDialog()
    await expect(dialog).toHaveAccessibleName("Billing")
    await userEvent.type(screen.getByRole("textbox"), "0101")
    await userEvent.click(screen.getByRole("button", { name: "Back" }))
    await expect(screen.queryByRole("textbox")).not.toBeInTheDocument()
    await userEvent.click(screen.getByRole("button", { name: "Billing" }))
    await expect(screen.getByRole("textbox")).toHaveValue("0101")
    await expect(args.onValueChange).not.toHaveBeenCalled()
    await userEvent.click(screen.getByRole("button", { name: "Back" }))
    await userEvent.click(screen.getByRole("button", { name: "Close" }))
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )
    await waitFor(() => expect(trigger).toHaveFocus())
    await userEvent.click(trigger)
    await expect(await openDialog()).toHaveAccessibleName("Billing")
  },
})`,...X.input.parameters?.docs?.source},description:{story:`With \`defaultValue\` the sheet opens in that section, and again after it was closed from the list.
What was typed stays when the user goes back and picks the same section.

@summary on small screens, opened on a given section`,...X.input.parameters?.docs?.description}}},Z.input.parameters={...Z.input.parameters,docs:{...Z.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Mobile Controlled",
  globals: { viewport: { value: "mobile2", isRotated: false } },
  args: {
    title: "Company settings",
    items,
    defaultOpen: true,
    onValueChange: fn(),
  },
  render: function MobileControlledRender(args) {
    const [value, setValue] = useState("general")
    return (
      <SectionDialog
        {...args}
        value={value}
        onValueChange={(next) => {
          if (next !== "billing") setValue(next)
          args.onValueChange?.(next)
        }}
      />
    )
  },
  play: async ({ userEvent, args }) => {
    const dialog = await openDialog()
    await expect(dialog).toHaveAccessibleName("General")
    await userEvent.click(screen.getByRole("button", { name: "Back" }))
    await userEvent.click(screen.getByRole("button", { name: "Billing" }))
    await expect(args.onValueChange).toHaveBeenLastCalledWith("billing")
    await expect(dialog).toHaveAccessibleName("Company settings")
    await userEvent.click(screen.getByRole("button", { name: "Team" }))
    await expect(args.onValueChange).toHaveBeenLastCalledWith("team")
    await expect(dialog).toHaveAccessibleName("Team")
    await expect(args.onValueChange).toHaveBeenCalledTimes(2)
  },
})`,...Z.input.parameters?.docs?.source},description:{story:`A controlled parent may refuse a pick, such as to keep unsaved changes: the list stays. A new
\`value\` from the app opens that section.

@summary controlled, on small screens`,...Z.input.parameters?.docs?.description}}},Q.input.parameters={...Q.input.parameters,docs:{...Q.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Translated",
  globals: { viewport: { value: "mobile2", isRotated: false } },
  args: {
    title: "Cài đặt công ty",
    closeLabel: "Đóng",
    backLabel: "Quay lại",
    defaultOpen: true,
    items: [
      {
        value: "general",
        label: "Chung",
        icon: <SettingsIcon />,
        content: <p>Tên công ty, địa chỉ và năm tài chính.</p>,
      },
      {
        value: "billing",
        label: (
          <span>
            Thanh toán <strong>(mới)</strong>
          </span>
        ),
        icon: <CreditCardIcon />,
        content: <p>Gói dịch vụ và hóa đơn.</p>,
      },
    ],
  },
  play: async ({ userEvent }) => {
    const dialog = await openDialog()
    await expect(screen.getByRole("button", { name: "Đóng" })).toBeDefined()
    await userEvent.click(screen.getByRole("button", { name: /Thanh toán/ }))
    await expect(dialog).toHaveAccessibleName("Thanh toán (mới)")
    await expect(
      await screen.findByText("Gói dịch vụ và hóa đơn.")
    ).toBeVisible()
    await userEvent.click(screen.getByRole("button", { name: "Quay lại" }))
    await expect(dialog).toHaveAccessibleName("Cài đặt công ty")
  },
})`,...Q.input.parameters?.docs?.source},description:{story:"`backLabel` and `closeLabel` translate the built-in texts. A section label may be a node, such as\na name with a badge; the list and the heading show it as is.\n\n@summary translated, with node section labels, on small screens",...Q.input.parameters?.docs?.description}}},$.input.parameters={...$.input.parameters,docs:{...$.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Settings",
  args: {
    trigger: <Button variant="outline">Settings</Button>,
    title: "Settings",
    description: "Preferences for your account on this device.",
    items: [
      {
        value: "notifications",
        label: "Notifications",
        icon: <BellIcon />,
        content: (
          <FieldGroup>
            <Field orientation="horizontal">
              <FieldContent>
                <FieldLabel htmlFor="settings-orders">New orders</FieldLabel>
                <FieldDescription>
                  When a customer places an order.
                </FieldDescription>
              </FieldContent>
              <Switch id="settings-orders" defaultChecked />
            </Field>
            <Field orientation="horizontal">
              <FieldContent>
                <FieldLabel htmlFor="settings-stock">Low stock</FieldLabel>
                <FieldDescription>
                  When an item drops below its reorder level.
                </FieldDescription>
              </FieldContent>
              <Switch id="settings-stock" />
            </Field>
          </FieldGroup>
        ),
      },
      {
        value: "appearance",
        label: "Appearance",
        icon: <PaletteIcon />,
        content: (
          <Field>
            <FieldLabel htmlFor="settings-theme">Theme</FieldLabel>
            <NativeSelect id="settings-theme" defaultValue="system">
              <NativeSelectOption value="system">System</NativeSelectOption>
              <NativeSelectOption value="light">Light</NativeSelectOption>
              <NativeSelectOption value="dark">Dark</NativeSelectOption>
            </NativeSelect>
          </Field>
        ),
      },
      {
        value: "language",
        label: "Language",
        icon: <GlobeIcon />,
        content: (
          <Field>
            <FieldLabel htmlFor="settings-language">Language</FieldLabel>
            <NativeSelect id="settings-language" defaultValue="en">
              <NativeSelectOption value="en">English</NativeSelectOption>
              <NativeSelectOption value="vi">Tiếng Việt</NativeSelectOption>
            </NativeSelect>
            <FieldDescription>
              Used for menus, emails and PDFs.
            </FieldDescription>
          </Field>
        ),
      },
      {
        value: "privacy",
        label: "Privacy",
        icon: <LockIcon />,
        content: (
          <Field orientation="horizontal">
            <FieldContent>
              <FieldLabel htmlFor="settings-analytics">
                Usage analytics
              </FieldLabel>
              <FieldDescription>
                Share anonymous usage data to improve the app.
              </FieldDescription>
            </FieldContent>
            <Switch id="settings-analytics" />
          </Field>
        ),
      },
    ],
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Settings" }))
    await openDialog()
    await expect(
      screen.getByRole("switch", { name: "New orders" })
    ).toBeChecked()
    await userEvent.click(screen.getByRole("tab", { name: "Appearance" }))
    await expect(
      await screen.findByRole("combobox", { name: "Theme" })
    ).toHaveValue("system")
  },
})`,...$.input.parameters?.docs?.source},description:{story:`A realistic settings dialog: notifications, appearance, language and privacy, each with its own
controls.

@summary user settings split into sections`,...$.input.parameters?.docs?.description}}}})))()}ye();export{K as Controlled,G as Default,q as DefaultOpen,J as DisabledItem,Y as Mobile,Z as MobileControlled,X as MobileDefaultValue,$ as Settings,Q as Translated,ve as __namedExportsOrder,H as default};