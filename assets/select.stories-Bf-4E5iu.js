import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{B as t,S as n,V as r,n as i,r as a}from"./iframe-DL2-FMdO.js";import{a as o,c as s,i as c,l,n as u,o as d,r as f,s as p,t as m}from"./select-DPVXcoOw.js";import{d as h,i as g,o as _,t as v}from"./field-P1BGnRSD.js";var y,b,x,S,C,w,T,E,D,O,k,A,j,M,N;function P(){return(P=e((()=>{t(),i(),h(),l(),y=n(),r(),{expect:b,fn:x,screen:S,waitFor:C}=__STORYBOOK_MODULE_TEST__,w=a.meta({title:`UI/Select`,component:m,subcomponents:{SelectTrigger:p,SelectValue:s,SelectContent:u,SelectItem:c,SelectGroup:f,SelectLabel:o,SelectSeparator:d},parameters:{docs:{description:{component:"Select picks one value from a list in a styled popup that matches the rest of the UI.\nCompose `Select` > `SelectTrigger` (with `SelectValue`) + `SelectContent` > `SelectItem`, and pass\n`items` to `Select` so the trigger shows the label instead of the raw value.\nFor the browser's own picker (best on mobile, works without JavaScript) use\n[Native Select](?path=/docs/ui-native-select--docs); for a long list the user should type to filter\nuse [Combobox](?path=/docs/ui-combobox--docs); for 2–5 always-visible options use\n[Radio Group](?path=/docs/ui-radio-group--docs).\n\n@summary a styled dropdown to pick one value from a list"}}}}),T=w.story({name:`Default`,args:{onValueChange:x()},render:e=>(0,y.jsxs)(v,{className:`w-64`,children:[(0,y.jsx)(_,{htmlFor:`select-default-role`,children:`Role`}),(0,y.jsxs)(m,{...e,items:[{value:`viewer`,label:`Viewer`},{value:`editor`,label:`Editor`},{value:`admin`,label:`Admin`}],children:[(0,y.jsx)(p,{id:`select-default-role`,className:`w-full`,children:(0,y.jsx)(s,{placeholder:`Select a role`})}),(0,y.jsxs)(u,{children:[(0,y.jsx)(c,{value:`viewer`,children:`Viewer`}),(0,y.jsx)(c,{value:`editor`,children:`Editor`}),(0,y.jsx)(c,{value:`admin`,children:`Admin`})]})]})]}),play:async({canvas:e,userEvent:t,args:n})=>{let r=e.getByRole(`combobox`,{name:`Role`});await b(r).toHaveTextContent(`Select a role`),await t.click(r);let i=await S.findByRole(`option`,{name:`Editor`});await C(()=>b(i).toBeVisible()),await t.click(i),await C(()=>b(r).toHaveTextContent(`Editor`)),await b(n.onValueChange).toHaveBeenCalledOnce()}}),E=w.story({name:`With Groups`,render:()=>(0,y.jsxs)(v,{className:`w-64`,children:[(0,y.jsx)(_,{htmlFor:`select-groups-timezone`,children:`Time zone`}),(0,y.jsxs)(m,{defaultValue:`europe-berlin`,items:{"europe-london":`London`,"europe-berlin":`Berlin`,"america-new-york":`New York`,"america-los-angeles":`Los Angeles`},children:[(0,y.jsx)(p,{id:`select-groups-timezone`,className:`w-full`,children:(0,y.jsx)(s,{})}),(0,y.jsxs)(u,{children:[(0,y.jsxs)(f,{children:[(0,y.jsx)(o,{children:`Europe`}),(0,y.jsx)(c,{value:`europe-london`,children:`London`}),(0,y.jsx)(c,{value:`europe-berlin`,children:`Berlin`})]}),(0,y.jsx)(d,{}),(0,y.jsxs)(f,{children:[(0,y.jsx)(o,{children:`America`}),(0,y.jsx)(c,{value:`america-new-york`,children:`New York`}),(0,y.jsx)(c,{value:`america-los-angeles`,children:`Los Angeles`})]})]})]})]}),play:async({canvas:e,userEvent:t})=>{let n=e.getByRole(`combobox`,{name:`Time zone`});await b(n).toHaveTextContent(`Berlin`),await t.click(n);let r=await S.findByRole(`option`,{name:`New York`});await C(()=>b(r).toBeVisible()),await t.click(r),await C(()=>b(n).toHaveTextContent(`New York`))}}),D=w.story({name:`Multiple`,render:()=>(0,y.jsxs)(v,{className:`w-64`,children:[(0,y.jsx)(_,{htmlFor:`select-multiple-channels`,children:`Notify me by`}),(0,y.jsxs)(m,{multiple:!0,defaultValue:[`email`],items:{email:`Email`,sms:`SMS`,push:`Push`},children:[(0,y.jsx)(p,{id:`select-multiple-channels`,className:`w-full`,children:(0,y.jsx)(s,{})}),(0,y.jsxs)(u,{children:[(0,y.jsx)(c,{value:`email`,children:`Email`}),(0,y.jsx)(c,{value:`sms`,children:`SMS`}),(0,y.jsx)(c,{value:`push`,children:`Push`})]})]})]}),play:async({canvas:e,userEvent:t})=>{let n=e.getByRole(`combobox`,{name:`Notify me by`});await t.click(n);let r=await S.findByRole(`option`,{name:`Push`});await C(()=>b(r).toBeVisible()),await t.click(r),await C(()=>b(r).toHaveAttribute(`aria-selected`,`true`)),await b(S.getByRole(`option`,{name:`Email`})).toHaveAttribute(`aria-selected`,`true`)}}),O=w.story({name:`Sizes`,render:()=>(0,y.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,y.jsxs)(m,{defaultValue:`week`,items:{day:`Today`,week:`This week`,month:`This month`},children:[(0,y.jsx)(p,{size:`sm`,"aria-label":`Period, small`,children:(0,y.jsx)(s,{})}),(0,y.jsxs)(u,{children:[(0,y.jsx)(c,{value:`day`,children:`Today`}),(0,y.jsx)(c,{value:`week`,children:`This week`}),(0,y.jsx)(c,{value:`month`,children:`This month`})]})]}),(0,y.jsxs)(m,{defaultValue:`week`,items:{day:`Today`,week:`This week`,month:`This month`},children:[(0,y.jsx)(p,{size:`default`,"aria-label":`Period, default`,children:(0,y.jsx)(s,{})}),(0,y.jsxs)(u,{children:[(0,y.jsx)(c,{value:`day`,children:`Today`}),(0,y.jsx)(c,{value:`week`,children:`This week`}),(0,y.jsx)(c,{value:`month`,children:`This month`})]})]})]})}),k=w.story({name:`Disabled Item`,render:()=>(0,y.jsxs)(v,{className:`w-64`,children:[(0,y.jsx)(_,{htmlFor:`select-disabled-item-plan`,children:`Plan`}),(0,y.jsxs)(m,{defaultValue:`free`,items:{free:`Free`,pro:`Pro`,enterprise:`Enterprise`},children:[(0,y.jsx)(p,{id:`select-disabled-item-plan`,className:`w-full`,children:(0,y.jsx)(s,{})}),(0,y.jsxs)(u,{children:[(0,y.jsx)(c,{value:`free`,children:`Free`}),(0,y.jsx)(c,{value:`pro`,children:`Pro`}),(0,y.jsx)(c,{value:`enterprise`,disabled:!0,children:`Enterprise`})]})]})]}),play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`combobox`,{name:`Plan`}));let n=await S.findByRole(`option`,{name:`Enterprise`});await b(n).toHaveAttribute(`aria-disabled`,`true`)}}),A=w.story({name:`Disabled`,render:()=>(0,y.jsxs)(v,{className:`w-64`,"data-disabled":!0,children:[(0,y.jsx)(_,{htmlFor:`select-disabled-role`,children:`Role`}),(0,y.jsxs)(m,{disabled:!0,defaultValue:`viewer`,items:{viewer:`Viewer`,editor:`Editor`},children:[(0,y.jsx)(p,{id:`select-disabled-role`,className:`w-full`,children:(0,y.jsx)(s,{})}),(0,y.jsxs)(u,{children:[(0,y.jsx)(c,{value:`viewer`,children:`Viewer`}),(0,y.jsx)(c,{value:`editor`,children:`Editor`})]})]})]}),play:async({canvas:e})=>{await b(e.getByRole(`combobox`,{name:`Role`})).toBeDisabled()}}),j=w.story({name:`Invalid`,render:()=>(0,y.jsxs)(v,{className:`w-64`,"data-invalid":!0,children:[(0,y.jsx)(_,{htmlFor:`select-invalid-country`,children:`Country`}),(0,y.jsxs)(m,{items:{de:`Germany`,fr:`France`,vn:`Vietnam`},children:[(0,y.jsx)(p,{id:`select-invalid-country`,className:`w-full`,"aria-invalid":!0,children:(0,y.jsx)(s,{placeholder:`Select a country`})}),(0,y.jsxs)(u,{children:[(0,y.jsx)(c,{value:`de`,children:`Germany`}),(0,y.jsx)(c,{value:`fr`,children:`France`}),(0,y.jsx)(c,{value:`vn`,children:`Vietnam`})]})]}),(0,y.jsx)(g,{children:`Choose a country.`})]}),play:async({canvas:e})=>{await b(e.getByRole(`combobox`,{name:`Country`})).toHaveAttribute(`aria-invalid`,`true`)}}),M=w.story({name:`Mobile Sheet`,globals:{viewport:{value:`mobile2`,isRotated:!1}},render:()=>(0,y.jsxs)(v,{className:`w-64`,children:[(0,y.jsx)(_,{htmlFor:`select-sheet-role`,children:`Role`}),(0,y.jsxs)(m,{items:{viewer:`Viewer`,editor:`Editor`},children:[(0,y.jsx)(p,{id:`select-sheet-role`,className:`w-full`,children:(0,y.jsx)(s,{placeholder:`Select a role`})}),(0,y.jsxs)(u,{mobile:`sheet`,sheetTitle:`Role`,children:[(0,y.jsx)(c,{value:`viewer`,children:`Viewer`}),(0,y.jsx)(c,{value:`editor`,children:`Editor`})]})]})]}),play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`combobox`,{name:`Role`}));let n=await S.findByRole(`option`,{name:`Editor`}),r=n.closest(`[data-slot=select-content]`);await C(()=>{let e=r.getBoundingClientRect();b(e.width).toBe(window.innerWidth),b(Math.abs(e.bottom-window.innerHeight)).toBeLessThan(1)}),await b(n.getBoundingClientRect().height).toBeGreaterThan(43.9)}}),N=[`Default`,`WithGroups`,`Multiple`,`Sizes`,`DisabledItem`,`Disabled`,`Invalid`,`MobileSheet`],T.input.parameters={...T.input.parameters,docs:{...T.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Default",
  args: { onValueChange: fn() },
  render: (args) => (
    <Field className="w-64">
      <FieldLabel htmlFor="select-default-role">Role</FieldLabel>
      <Select
        {...args}
        items={[
          { value: "viewer", label: "Viewer" },
          { value: "editor", label: "Editor" },
          { value: "admin", label: "Admin" },
        ]}
      >
        <SelectTrigger id="select-default-role" className="w-full">
          <SelectValue placeholder="Select a role" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="viewer">Viewer</SelectItem>
          <SelectItem value="editor">Editor</SelectItem>
          <SelectItem value="admin">Admin</SelectItem>
        </SelectContent>
      </Select>
    </Field>
  ),
  play: async ({ canvas, userEvent, args }) => {
    const trigger = canvas.getByRole("combobox", { name: "Role" })
    await expect(trigger).toHaveTextContent("Select a role")
    await userEvent.click(trigger)
    const option = await screen.findByRole("option", { name: "Editor" })
    await waitFor(() => expect(option).toBeVisible())
    await userEvent.click(option)
    await waitFor(() => expect(trigger).toHaveTextContent("Editor"))
    await expect(args.onValueChange).toHaveBeenCalledOnce()
  },
})`,...T.input.parameters?.docs?.source},description:{story:`One value from a short list, such as a role in a form. Label the trigger with \`FieldLabel\`.

@summary for one value from a short list in a styled form`,...T.input.parameters?.docs?.description}}},E.input.parameters={...E.input.parameters,docs:{...E.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "With Groups",
  render: () => (
    <Field className="w-64">
      <FieldLabel htmlFor="select-groups-timezone">Time zone</FieldLabel>
      <Select
        defaultValue="europe-berlin"
        items={{
          "europe-london": "London",
          "europe-berlin": "Berlin",
          "america-new-york": "New York",
          "america-los-angeles": "Los Angeles",
        }}
      >
        <SelectTrigger id="select-groups-timezone" className="w-full">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>Europe</SelectLabel>
            <SelectItem value="europe-london">London</SelectItem>
            <SelectItem value="europe-berlin">Berlin</SelectItem>
          </SelectGroup>
          <SelectSeparator />
          <SelectGroup>
            <SelectLabel>America</SelectLabel>
            <SelectItem value="america-new-york">New York</SelectItem>
            <SelectItem value="america-los-angeles">Los Angeles</SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
    </Field>
  ),
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("combobox", { name: "Time zone" })
    await expect(trigger).toHaveTextContent("Berlin")
    await userEvent.click(trigger)
    const option = await screen.findByRole("option", { name: "New York" })
    await waitFor(() => expect(option).toBeVisible())
    await userEvent.click(option)
    await waitFor(() => expect(trigger).toHaveTextContent("New York"))
  },
})`,...E.input.parameters?.docs?.source},description:{story:"Long lists read faster in groups, such as time zones by region. `SelectLabel` names each\n`SelectGroup`, `SelectSeparator` divides them.\n\n@summary when a long list falls into groups, such as time zones by region",...E.input.parameters?.docs?.description}}},D.input.parameters={...D.input.parameters,docs:{...D.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Multiple",
  render: () => (
    <Field className="w-64">
      <FieldLabel htmlFor="select-multiple-channels">Notify me by</FieldLabel>
      <Select
        multiple
        defaultValue={["email"]}
        items={{ email: "Email", sms: "SMS", push: "Push" }}
      >
        <SelectTrigger id="select-multiple-channels" className="w-full">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="email">Email</SelectItem>
          <SelectItem value="sms">SMS</SelectItem>
          <SelectItem value="push">Push</SelectItem>
        </SelectContent>
      </Select>
    </Field>
  ),
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("combobox", { name: "Notify me by" })
    await userEvent.click(trigger)
    const option = await screen.findByRole("option", { name: "Push" })
    await waitFor(() => expect(option).toBeVisible())
    await userEvent.click(option)
    await waitFor(() => expect(option).toHaveAttribute("aria-selected", "true"))
    await expect(screen.getByRole("option", { name: "Email" })).toHaveAttribute(
      "aria-selected",
      "true"
    )
  },
})`,...D.input.parameters?.docs?.source},description:{story:`Pick several values, such as notification channels. The trigger lists the chosen labels.

@summary to pick several values, such as notification channels`,...D.input.parameters?.docs?.description}}},O.input.parameters={...O.input.parameters,docs:{...O.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Sizes",
  render: () => (
    <div className="flex items-center gap-2">
      <Select
        defaultValue="week"
        items={{ day: "Today", week: "This week", month: "This month" }}
      >
        <SelectTrigger size="sm" aria-label="Period, small">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="day">Today</SelectItem>
          <SelectItem value="week">This week</SelectItem>
          <SelectItem value="month">This month</SelectItem>
        </SelectContent>
      </Select>
      <Select
        defaultValue="week"
        items={{ day: "Today", week: "This week", month: "This month" }}
      >
        <SelectTrigger size="default" aria-label="Period, default">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="day">Today</SelectItem>
          <SelectItem value="week">This week</SelectItem>
          <SelectItem value="month">This month</SelectItem>
        </SelectContent>
      </Select>
    </div>
  ),
})`,...O.input.parameters?.docs?.source},description:{story:'`size="sm"` on the trigger fits toolbars, filters and table headers; `default` is for forms.\n\n@summary to match the density: sm in toolbars, filters and table headers',...O.input.parameters?.docs?.description}}},k.input.parameters={...k.input.parameters,docs:{...k.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Disabled Item",
  render: () => (
    <Field className="w-64">
      <FieldLabel htmlFor="select-disabled-item-plan">Plan</FieldLabel>
      <Select
        defaultValue="free"
        items={{ free: "Free", pro: "Pro", enterprise: "Enterprise" }}
      >
        <SelectTrigger id="select-disabled-item-plan" className="w-full">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="free">Free</SelectItem>
          <SelectItem value="pro">Pro</SelectItem>
          <SelectItem value="enterprise" disabled>
            Enterprise
          </SelectItem>
        </SelectContent>
      </Select>
    </Field>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("combobox", { name: "Plan" }))
    const option = await screen.findByRole("option", { name: "Enterprise" })
    await expect(option).toHaveAttribute("aria-disabled", "true")
  },
})`,...k.input.parameters?.docs?.source},description:{story:`An option that exists but cannot be chosen right now, such as a plan the account cannot use.

@summary when an option exists but cannot be chosen, such as a locked plan`,...k.input.parameters?.docs?.description}}},A.input.parameters={...A.input.parameters,docs:{...A.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Disabled",
  render: () => (
    <Field className="w-64" data-disabled>
      <FieldLabel htmlFor="select-disabled-role">Role</FieldLabel>
      <Select
        disabled
        defaultValue="viewer"
        items={{ viewer: "Viewer", editor: "Editor" }}
      >
        <SelectTrigger id="select-disabled-role" className="w-full">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="viewer">Viewer</SelectItem>
          <SelectItem value="editor">Editor</SelectItem>
        </SelectContent>
      </Select>
    </Field>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("combobox", { name: "Role" })).toBeDisabled()
  },
})`,...A.input.parameters?.docs?.source},description:{story:`The value cannot change right now, for example while the form is saving.

@summary when the value cannot change right now, such as while saving`,...A.input.parameters?.docs?.description}}},j.input.parameters={...j.input.parameters,docs:{...j.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Invalid",
  render: () => (
    <Field className="w-64" data-invalid>
      <FieldLabel htmlFor="select-invalid-country">Country</FieldLabel>
      <Select items={{ de: "Germany", fr: "France", vn: "Vietnam" }}>
        <SelectTrigger
          id="select-invalid-country"
          className="w-full"
          aria-invalid
        >
          <SelectValue placeholder="Select a country" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="de">Germany</SelectItem>
          <SelectItem value="fr">France</SelectItem>
          <SelectItem value="vn">Vietnam</SelectItem>
        </SelectContent>
      </Select>
      <FieldError>Choose a country.</FieldError>
    </Field>
  ),
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("combobox", { name: "Country" })
    ).toHaveAttribute("aria-invalid", "true")
  },
})`,...j.input.parameters?.docs?.source},description:{story:"A required choice was left empty. Set `aria-invalid` on the trigger and explain with `FieldError`.\n\n@summary when a required choice was left empty",...j.input.parameters?.docs?.description}}},M.input.parameters={...M.input.parameters,docs:{...M.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Mobile Sheet",
  globals: { viewport: { value: "mobile2", isRotated: false } },
  render: () => (
    <Field className="w-64">
      <FieldLabel htmlFor="select-sheet-role">Role</FieldLabel>
      <Select items={{ viewer: "Viewer", editor: "Editor" }}>
        <SelectTrigger id="select-sheet-role" className="w-full">
          <SelectValue placeholder="Select a role" />
        </SelectTrigger>
        <SelectContent mobile="sheet" sheetTitle="Role">
          <SelectItem value="viewer">Viewer</SelectItem>
          <SelectItem value="editor">Editor</SelectItem>
        </SelectContent>
      </Select>
    </Field>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("combobox", { name: "Role" }))
    const option = await screen.findByRole("option", { name: "Editor" })
    const popup = option.closest("[data-slot=select-content]")!
    await waitFor(() => {
      const box = popup.getBoundingClientRect()
      expect(box.width).toBe(window.innerWidth)
      expect(Math.abs(box.bottom - window.innerHeight)).toBeLessThan(1)
    })
    // 44px, less a sub-pixel rounding error
    await expect(option.getBoundingClientRect().height).toBeGreaterThan(43.9)
  },
})`,...M.input.parameters?.docs?.source},description:{story:`\`mobile="sheet"\` opens the list as a sheet on the bottom edge of screens below 768px, with taller
rows and \`sheetTitle\` as its heading. From 768px up it is the usual dropdown.
[SelectField](?path=/docs/composed-selectfield--docs) does this by default.

@summary to open the list as a bottom sheet on small screens`,...M.input.parameters?.docs?.description}}}})))()}P();export{T as Default,A as Disabled,k as DisabledItem,j as Invalid,M as MobileSheet,D as Multiple,O as Sizes,E as WithGroups,N as __namedExportsOrder,w as default};