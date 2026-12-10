import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{B as n,S as r,V as i,n as a,r as o,z as s}from"./iframe-pYbByW2k.js";import{n as c,t as l}from"./dist-B1ljAZPu.js";import{$ as u,Dt as d,a as ee,dt as f,j as p,jn as m,qt as h,s as g,t as _}from"./lucide-react-D6Q_jQuL.js";import{r as v,t as y}from"./button-CZcxCGx-.js";import{a as te,d as ne,n as b,o as x,r as S,t as C}from"./field-DsNi70BK.js";import{c as w,i as T,l as re,n as ie,o as ae,r as oe,s as se,t as ce}from"./dialog-BNa0CNMN.js";import{i as E,r as D,t as O}from"./native-select-DIEPH8oz.js";import{n as k,t as A}from"./switch-BUlek5U3.js";import{a as j,i as M,n as le,r as ue,t as de}from"./tabs-B89Lp65G.js";function N({items:e,value:t,defaultValue:n,onValueChange:r,open:i,defaultOpen:a,onOpenChange:o,title:s,description:c,trigger:u,className:d}){let f=P.useId(),[p,m]=P.useState(()=>n??e.find(e=>!e.disabled)?.value),h=t??p,g=e=>{t===void 0&&m(e),r?.(e)};return(0,F.jsxs)(ce,{open:i,defaultOpen:a,onOpenChange:o,children:[u&&(0,F.jsx)(w,{render:u}),(0,F.jsxs)(oe,{className:l(`flex max-h-[calc(100dvh-2rem)] flex-col gap-0 overflow-hidden p-0 sm:max-w-3xl`,d),showCloseButton:!1,children:[(0,F.jsxs)(ae,{className:`border-b p-4`,children:[(0,F.jsxs)(`div`,{className:`flex items-center justify-between gap-2`,children:[(0,F.jsx)(se,{id:f,children:s}),(0,F.jsxs)(ie,{render:(0,F.jsx)(y,{variant:`ghost`,size:`icon-sm`,className:`-my-1`}),children:[(0,F.jsx)(ee,{}),(0,F.jsx)(`span`,{className:`sr-only`,children:`Close`})]})]}),c!==void 0&&(0,F.jsx)(T,{children:c})]}),(0,F.jsxs)(de,{orientation:`vertical`,value:h??null,onValueChange:e=>g(e),className:`min-h-0 flex-1 flex-col gap-0 md:flex-[0_1_28rem] md:flex-row`,children:[(0,F.jsx)(ue,{variant:`line`,"aria-labelledby":f,className:`hidden w-48 shrink-0 items-stretch justify-start overflow-y-auto border-r p-2 pr-0 group-data-vertical/tabs:h-auto md:flex`,children:e.map(e=>(0,F.jsxs)(M,{value:e.value,disabled:e.disabled,className:`h-8 flex-none group-data-vertical/tabs:after:right-0`,children:[e.icon,e.label]},e.value))}),(0,F.jsx)(`div`,{className:`border-b p-4 md:hidden`,children:(0,F.jsx)(O,{"aria-label":`Section`,className:`w-full`,value:h??``,onChange:e=>g(e.target.value),children:e.map(e=>(0,F.jsx)(D,{value:e.value,disabled:e.disabled,children:typeof e.label==`string`?e.label:e.value},e.value))})}),e.map(e=>(0,F.jsx)(le,{value:e.value,className:`min-h-0 overflow-y-auto p-4`,children:e.content},e.value))]})]})]})}var P,F;function I(){return(I=t((()=>{P=e(s(),1),_(),c(),v(),re(),E(),j(),F=r()})))()}var L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=t((()=>{n(),a(),L=s(),_(),v(),ne(),E(),k(),I(),R=r(),i(),{expect:z,fn:B,screen:V,waitFor:H}=__STORYBOOK_MODULE_TEST__,U=o.meta({title:`Composed/SectionDialog`,argTypes:{items:{control:!1},trigger:{control:!1},title:{control:!1},description:{control:!1}},component:N,globals:{viewport:{value:`desktop`,isRotated:!1}},parameters:{docs:{story:{inline:!1,height:`600px`},description:{component:"SectionDialog renders a Dialog whose body is a side nav of `items` and the panel of the selected\none. The selection is `value` / `defaultValue` / `onValueChange`; the dialog opens from `trigger`\nor through `open` / `defaultOpen` / `onOpenChange`. Below 768px the side nav becomes a select\nabove the panel, so it fits a phone.\nUse when one dialog holds several related pages, such as settings; for custom layouts use [Dialog](?path=/docs/ui-dialog--docs).\n\n@summary a dialog split into sections by a side nav, such as settings"}}}}),W=[{value:`general`,label:`General`,icon:(0,R.jsx)(p,{}),content:(0,R.jsx)(`p`,{children:`Company name, address and fiscal year.`})},{value:`billing`,label:`Billing`,icon:(0,R.jsx)(h,{}),content:(0,R.jsx)(`p`,{children:`Plan, payment method and invoices.`})},{value:`team`,label:`Team`,icon:(0,R.jsx)(g,{}),content:(0,R.jsx)(`p`,{children:`Members, roles and pending invites.`})}],G=async()=>{let e=await V.findByRole(`dialog`);return await H(()=>z(e).toBeVisible()),e},K=U.story({name:`Default`,args:{trigger:(0,R.jsx)(y,{variant:`outline`,children:`Company settings`}),title:`Company settings`,description:`Changes apply to every member of the company.`,items:W},play:async({canvas:e,userEvent:t})=>{let n=e.getByRole(`button`,{name:`Company settings`});await t.click(n),await G(),await z(V.getByText(`Company name, address and fiscal year.`)).toBeVisible();let r=V.getByRole(`tab`,{name:`Billing`});await t.click(r),await z(await V.findByText(`Plan, payment method and invoices.`)).toBeVisible(),await z(r).toHaveAttribute(`aria-selected`,`true`),await H(()=>z(V.getByRole(`tabpanel`)).toHaveAccessibleName(`Billing`)),await z(V.queryByText(`Company name, address and fiscal year.`)).not.toBeInTheDocument(),await t.keyboard(`{ArrowDown}{Enter}`),await z(V.getByRole(`tab`,{name:`Team`})).toHaveFocus(),await z(await V.findByText(`Members, roles and pending invites.`)).toBeVisible(),await t.click(V.getByRole(`button`,{name:`Close`})),await H(()=>z(V.queryByRole(`dialog`)).not.toBeInTheDocument()),await t.click(n),await G(),await t.keyboard(`{Escape}`),await H(()=>z(V.queryByRole(`dialog`)).not.toBeInTheDocument()),await H(()=>z(n).toHaveFocus())}}),q=U.story({name:`Controlled`,args:{title:`Company settings`,items:W,defaultOpen:!0,onValueChange:B()},render:function(e){let[t,n]=(0,L.useState)(`billing`);return(0,R.jsx)(N,{...e,value:t,onValueChange:t=>{n(t),e.onValueChange?.(t)}})},play:async({userEvent:e,args:t})=>{await G(),await z(V.getByText(`Plan, payment method and invoices.`)).toBeVisible(),await e.click(V.getByRole(`tab`,{name:`Team`})),await z(t.onValueChange).toHaveBeenCalledWith(`team`),await z(await V.findByText(`Members, roles and pending invites.`)).toBeVisible()}}),J=U.story({name:`Default Open`,args:{title:`Company settings`,items:W,defaultOpen:!0,defaultValue:`team`},play:async()=>{await G(),await z(V.getByText(`Members, roles and pending invites.`)).toBeVisible(),await z(V.getByRole(`tab`,{name:`Team`})).toHaveAttribute(`aria-selected`,`true`)}}),Y=U.story({name:`Disabled Item`,args:{title:`Company settings`,defaultOpen:!0,items:[{value:`general`,label:`General`,icon:(0,R.jsx)(p,{}),content:(0,R.jsx)(`p`,{children:`Company name, address and fiscal year.`})},{value:`billing`,label:`Billing`,icon:(0,R.jsx)(h,{}),disabled:!0,content:(0,R.jsx)(`p`,{children:`Plan, payment method and invoices.`})}]},play:async()=>{await G(),await z(V.getByRole(`tab`,{name:`Billing`})).toHaveAttribute(`aria-disabled`,`true`)}}),X=U.story({name:`Mobile`,globals:{viewport:{value:`mobile2`,isRotated:!1}},args:{title:`Company settings`,items:W,defaultOpen:!0},play:async({userEvent:e})=>{await G(),await z(V.queryByRole(`tab`,{name:`Billing`})).not.toBeInTheDocument();let t=V.getByRole(`combobox`,{name:`Section`});await z(t).toBeVisible(),await e.selectOptions(t,`billing`),await z(await V.findByText(`Plan, payment method and invoices.`)).toBeVisible()}}),Z=U.story({name:`Settings`,args:{trigger:(0,R.jsx)(y,{variant:`outline`,children:`Settings`}),title:`Settings`,description:`Preferences for your account on this device.`,items:[{value:`notifications`,label:`Notifications`,icon:(0,R.jsx)(m,{}),content:(0,R.jsxs)(te,{children:[(0,R.jsxs)(C,{orientation:`horizontal`,children:[(0,R.jsxs)(b,{children:[(0,R.jsx)(x,{htmlFor:`settings-orders`,children:`New orders`}),(0,R.jsx)(S,{children:`When a customer places an order.`})]}),(0,R.jsx)(A,{id:`settings-orders`,defaultChecked:!0})]}),(0,R.jsxs)(C,{orientation:`horizontal`,children:[(0,R.jsxs)(b,{children:[(0,R.jsx)(x,{htmlFor:`settings-stock`,children:`Low stock`}),(0,R.jsx)(S,{children:`When an item drops below its reorder level.`})]}),(0,R.jsx)(A,{id:`settings-stock`})]})]})},{value:`appearance`,label:`Appearance`,icon:(0,R.jsx)(u,{}),content:(0,R.jsxs)(C,{children:[(0,R.jsx)(x,{htmlFor:`settings-theme`,children:`Theme`}),(0,R.jsxs)(O,{id:`settings-theme`,defaultValue:`system`,children:[(0,R.jsx)(D,{value:`system`,children:`System`}),(0,R.jsx)(D,{value:`light`,children:`Light`}),(0,R.jsx)(D,{value:`dark`,children:`Dark`})]})]})},{value:`language`,label:`Language`,icon:(0,R.jsx)(d,{}),content:(0,R.jsxs)(C,{children:[(0,R.jsx)(x,{htmlFor:`settings-language`,children:`Language`}),(0,R.jsxs)(O,{id:`settings-language`,defaultValue:`en`,children:[(0,R.jsx)(D,{value:`en`,children:`English`}),(0,R.jsx)(D,{value:`vi`,children:`Tiếng Việt`})]}),(0,R.jsx)(S,{children:`Used for menus, emails and PDFs.`})]})},{value:`privacy`,label:`Privacy`,icon:(0,R.jsx)(f,{}),content:(0,R.jsxs)(C,{orientation:`horizontal`,children:[(0,R.jsxs)(b,{children:[(0,R.jsx)(x,{htmlFor:`settings-analytics`,children:`Usage analytics`}),(0,R.jsx)(S,{children:`Share anonymous usage data to improve the app.`})]}),(0,R.jsx)(A,{id:`settings-analytics`})]})}]},play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`Settings`})),await G(),await z(V.getByRole(`switch`,{name:`New orders`})).toBeChecked(),await t.click(V.getByRole(`tab`,{name:`Appearance`})),await z(await V.findByRole(`combobox`,{name:`Theme`})).toHaveValue(`system`)}}),Q=[`Default`,`Controlled`,`DefaultOpen`,`DisabledItem`,`Mobile`,`Settings`],K.input.parameters={...K.input.parameters,docs:{...K.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...K.input.parameters?.docs?.source},description:{story:`The \`trigger\` opens the dialog on the first section; a nav entry switches the panel.

@summary to open sections from a button`,...K.input.parameters?.docs?.description}}},q.input.parameters={...q.input.parameters,docs:{...q.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...q.input.parameters?.docs?.source},description:{story:"The parent owns the section through `value` / `onValueChange`, such as to sync it with a URL\nparam.\n\n@summary when the parent owns the selected section",...q.input.parameters?.docs?.description}}},J.input.parameters={...J.input.parameters,docs:{...J.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...J.input.parameters?.docs?.source},description:{story:"`defaultOpen` shows the dialog on first render and `defaultValue` picks its first section, such\nas when a link deep-links into one section.\n\n@summary when the dialog starts open on a given section",...J.input.parameters?.docs?.description}}},Y.input.parameters={...Y.input.parameters,docs:{...Y.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...Y.input.parameters?.docs?.source},description:{story:`\`disabled\` on an item keeps it in the nav but blocks opening it, such as a section the plan
does not include.

@summary when a section is not available`,...Y.input.parameters?.docs?.description}}},X.input.parameters={...X.input.parameters,docs:{...X.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Mobile",
  globals: { viewport: { value: "mobile2", isRotated: false } },
  args: {
    title: "Company settings",
    items,
    defaultOpen: true,
  },
  play: async ({ userEvent }) => {
    await openDialog()
    await expect(
      screen.queryByRole("tab", { name: "Billing" })
    ).not.toBeInTheDocument()
    const select = screen.getByRole("combobox", { name: "Section" })
    await expect(select).toBeVisible()
    await userEvent.selectOptions(select, "billing")
    await expect(
      await screen.findByText("Plan, payment method and invoices.")
    ).toBeVisible()
  },
})`,...X.input.parameters?.docs?.source},description:{story:`On a phone the side nav is replaced by a select above the panel.

@summary on small screens, where the nav becomes a select`,...X.input.parameters?.docs?.description}}},Z.input.parameters={...Z.input.parameters,docs:{...Z.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...Z.input.parameters?.docs?.source},description:{story:`A realistic settings dialog: notifications, appearance, language and privacy, each with its own
controls.

@summary user settings split into sections`,...Z.input.parameters?.docs?.description}}}})))()}$();export{q as Controlled,K as Default,J as DefaultOpen,Y as DisabledItem,X as Mobile,Z as Settings,Q as __namedExportsOrder,U as default};