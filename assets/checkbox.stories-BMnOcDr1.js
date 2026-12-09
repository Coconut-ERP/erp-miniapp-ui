import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{B as t,S as n,V as r,n as i,r as a}from"./iframe-jjVPm5WF.js";import{d as o,i as s,n as c,o as l,r as u,t as d}from"./field-iw7Gyxbg.js";import{n as f,t as p}from"./checkbox-CbImVw4j.js";var m,h,g,_,v,y,b,x,S,C,w;function T(){return(T=e((()=>{t(),i(),f(),o(),m=n(),r(),{expect:h,fn:g}=__STORYBOOK_MODULE_TEST__,_=a.meta({title:`UI/Checkbox`,component:p,parameters:{docs:{description:{component:`Checkbox toggles one independent yes/no option, or one item in a list where several can be
picked. Put it in a horizontal [Field](?path=/docs/ui-field--docs) with a \`FieldLabel\` after it.
For a setting that applies at once use [Switch](?path=/docs/ui-switch--docs); for exactly one
choice out of several use [Radio Group](?path=/docs/ui-radio-group--docs).

@summary a yes/no choice or one pick in a multi-select list`}}}}),v=_.story({name:`Default`,args:{onCheckedChange:g()},render:e=>(0,m.jsxs)(d,{orientation:`horizontal`,children:[(0,m.jsx)(p,{id:`checkbox-default-terms`,...e}),(0,m.jsx)(l,{htmlFor:`checkbox-default-terms`,children:`Accept terms and conditions`})]}),play:async({canvas:e,userEvent:t,args:n})=>{let r=e.getByRole(`checkbox`,{name:`Accept terms and conditions`});await h(r).not.toBeChecked(),await t.click(r),await h(r).toBeChecked(),await h(n.onCheckedChange).toHaveBeenCalledOnce()}}),y=_.story({name:`Checked`,render:()=>(0,m.jsxs)(d,{orientation:`horizontal`,children:[(0,m.jsx)(p,{id:`checkbox-checked-updates`,defaultChecked:!0}),(0,m.jsx)(l,{htmlFor:`checkbox-checked-updates`,children:`Email me product updates`})]}),play:async({canvas:e})=>{await h(e.getByRole(`checkbox`,{name:`Email me product updates`})).toBeChecked()}}),b=_.story({name:`With Description`,render:()=>(0,m.jsxs)(d,{orientation:`horizontal`,className:`w-80`,children:[(0,m.jsx)(p,{id:`checkbox-description-share`,"aria-describedby":`checkbox-description-share-help`}),(0,m.jsxs)(c,{children:[(0,m.jsx)(l,{htmlFor:`checkbox-description-share`,children:`Share usage data`}),(0,m.jsx)(u,{id:`checkbox-description-share-help`,children:`Anonymous statistics help us improve the product.`})]})]})}),x=_.story({name:`Invalid`,render:()=>(0,m.jsxs)(d,{orientation:`horizontal`,"data-invalid":!0,className:`w-80`,children:[(0,m.jsx)(p,{id:`checkbox-invalid-terms`,"aria-invalid":!0,"aria-describedby":`checkbox-invalid-terms-error`}),(0,m.jsxs)(c,{children:[(0,m.jsx)(l,{htmlFor:`checkbox-invalid-terms`,children:`Accept terms and conditions`}),(0,m.jsx)(s,{id:`checkbox-invalid-terms-error`,children:`You must accept the terms to continue.`})]})]}),play:async({canvas:e})=>{await h(e.getByRole(`checkbox`,{name:`Accept terms and conditions`})).toHaveAttribute(`aria-invalid`,`true`)}}),S=_.story({name:`Disabled`,render:()=>(0,m.jsxs)(d,{orientation:`horizontal`,"data-disabled":!0,children:[(0,m.jsx)(p,{id:`checkbox-disabled-backups`,defaultChecked:!0,disabled:!0}),(0,m.jsx)(l,{htmlFor:`checkbox-disabled-backups`,children:`Daily backups`})]}),play:async({canvas:e})=>{await h(e.getByRole(`checkbox`,{name:`Daily backups`})).toHaveAttribute(`aria-disabled`,`true`)}}),C=_.story({name:`Disabled Standalone`,render:()=>(0,m.jsx)(p,{"aria-label":`Select row`,disabled:!0}),play:async({canvas:e})=>{let t=e.getByRole(`checkbox`,{name:`Select row`});await h(t).toHaveAttribute(`data-disabled`),await h(Number(getComputedStyle(t).opacity)).toBeLessThan(1)}}),w=[`Default`,`Checked`,`WithDescription`,`Invalid`,`Disabled`,`DisabledStandalone`],v.input.parameters={...v.input.parameters,docs:{...v.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Default",
  args: { onCheckedChange: fn() },
  render: (args) => (
    <Field orientation="horizontal">
      <Checkbox id="checkbox-default-terms" {...args} />
      <FieldLabel htmlFor="checkbox-default-terms">
        Accept terms and conditions
      </FieldLabel>
    </Field>
  ),
  play: async ({ canvas, userEvent, args }) => {
    const checkbox = canvas.getByRole("checkbox", {
      name: "Accept terms and conditions",
    })
    await expect(checkbox).not.toBeChecked()
    await userEvent.click(checkbox)
    await expect(checkbox).toBeChecked()
    await expect(args.onCheckedChange).toHaveBeenCalledOnce()
  },
})`,...v.input.parameters?.docs?.source},description:{story:`A single opt-in, such as accepting terms. Clicking the label toggles it too.

@summary for a single opt-in, such as accepting the terms`,...v.input.parameters?.docs?.description}}},y.input.parameters={...y.input.parameters,docs:{...y.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Checked",
  render: () => (
    <Field orientation="horizontal">
      <Checkbox id="checkbox-checked-updates" defaultChecked />
      <FieldLabel htmlFor="checkbox-checked-updates">
        Email me product updates
      </FieldLabel>
    </Field>
  ),
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("checkbox", { name: "Email me product updates" })
    ).toBeChecked()
  },
})`,...y.input.parameters?.docs?.source},description:{story:`An option that is on by default, such as a recommended notification.

@summary for an option that is on by default, such as a recommended setting`,...y.input.parameters?.docs?.description}}},b.input.parameters={...b.input.parameters,docs:{...b.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "With Description",
  render: () => (
    <Field orientation="horizontal" className="w-80">
      <Checkbox
        id="checkbox-description-share"
        aria-describedby="checkbox-description-share-help"
      />
      <FieldContent>
        <FieldLabel htmlFor="checkbox-description-share">
          Share usage data
        </FieldLabel>
        <FieldDescription id="checkbox-description-share-help">
          Anonymous statistics help us improve the product.
        </FieldDescription>
      </FieldContent>
    </Field>
  ),
})`,...b.input.parameters?.docs?.source},description:{story:`When the label alone does not explain the consequence, add a description in a \`FieldContent\`.

@summary when the label alone does not explain the consequence`,...b.input.parameters?.docs?.description}}},x.input.parameters={...x.input.parameters,docs:{...x.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Invalid",
  render: () => (
    <Field orientation="horizontal" data-invalid className="w-80">
      <Checkbox
        id="checkbox-invalid-terms"
        aria-invalid
        aria-describedby="checkbox-invalid-terms-error"
      />
      <FieldContent>
        <FieldLabel htmlFor="checkbox-invalid-terms">
          Accept terms and conditions
        </FieldLabel>
        <FieldError id="checkbox-invalid-terms-error">
          You must accept the terms to continue.
        </FieldError>
      </FieldContent>
    </Field>
  ),
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("checkbox", { name: "Accept terms and conditions" })
    ).toHaveAttribute("aria-invalid", "true")
  },
})`,...x.input.parameters?.docs?.source},description:{story:"A required checkbox left unticked on submit: set `aria-invalid` and explain in a `FieldError`.\n\n@summary when a required checkbox was left unticked on submit",...x.input.parameters?.docs?.description}}},S.input.parameters={...S.input.parameters,docs:{...S.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Disabled",
  render: () => (
    <Field orientation="horizontal" data-disabled>
      <Checkbox id="checkbox-disabled-backups" defaultChecked disabled />
      <FieldLabel htmlFor="checkbox-disabled-backups">Daily backups</FieldLabel>
    </Field>
  ),
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("checkbox", { name: "Daily backups" })
    ).toHaveAttribute("aria-disabled", "true")
  },
})`,...S.input.parameters?.docs?.source},description:{story:`An option the user cannot change, for example one included in every plan.

@summary when an option is locked, such as one included in every plan`,...S.input.parameters?.docs?.description}}},C.input.parameters={...C.input.parameters,docs:{...C.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Disabled Standalone",
  render: () => <Checkbox aria-label="Select row" disabled />,
  play: async ({ canvas }) => {
    const checkbox = canvas.getByRole("checkbox", { name: "Select row" })
    await expect(checkbox).toHaveAttribute("data-disabled")
    await expect(Number(getComputedStyle(checkbox).opacity)).toBeLessThan(1)
  },
})`,...C.input.parameters?.docs?.source},description:{story:`A disabled checkbox outside a \`Field\` is dimmed on its own, for example in a table row.

@summary when a locked checkbox stands alone, such as in a table row`,...C.input.parameters?.docs?.description}}}})))()}T();export{y as Checked,v as Default,S as Disabled,C as DisabledStandalone,x as Invalid,b as WithDescription,w as __namedExportsOrder,_ as default};