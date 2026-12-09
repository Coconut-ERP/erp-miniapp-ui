import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{B as t,S as n,V as r,n as i,r as a}from"./iframe-kAvd67qV.js";import{d as o,n as s,o as c,r as l,t as u}from"./field-L2buKNsP.js";import{n as d,t as f}from"./switch-BkSfMjDy.js";var p,m,h,g,_,v,y,b,x,S;function C(){return(C=e((()=>{t(),i(),o(),d(),p=n(),r(),{expect:m,fn:h}=__STORYBOOK_MODULE_TEST__,g=a.meta({title:`UI/Switch`,component:f,parameters:{docs:{description:{component:`Switch turns a setting on or off with immediate effect, like a light switch. Put it in a
horizontal [Field](?path=/docs/ui-field--docs) with a \`FieldLabel\`. When the choice only takes
effect on submit, use [Checkbox](?path=/docs/ui-checkbox--docs); for a pressed toolbar button
use [Toggle](?path=/docs/ui-toggle--docs).

@summary an on/off setting that applies immediately`}}}}),_=g.story({name:`Default`,args:{onCheckedChange:h()},render:e=>(0,p.jsxs)(u,{orientation:`horizontal`,children:[(0,p.jsx)(f,{id:`switch-default-airplane`,...e}),(0,p.jsx)(c,{htmlFor:`switch-default-airplane`,children:`Airplane mode`})]}),play:async({canvas:e,userEvent:t,args:n})=>{let r=e.getByRole(`switch`,{name:`Airplane mode`});await m(r).not.toBeChecked(),await t.click(r),await m(r).toBeChecked(),await m(n.onCheckedChange).toHaveBeenCalledOnce()}}),v=g.story({name:`With Description`,render:()=>(0,p.jsxs)(u,{orientation:`horizontal`,className:`w-80`,children:[(0,p.jsxs)(s,{children:[(0,p.jsx)(c,{htmlFor:`switch-description-marketing`,children:`Marketing emails`}),(0,p.jsx)(l,{id:`switch-description-marketing-help`,children:`News about products and features.`})]}),(0,p.jsx)(f,{id:`switch-description-marketing`,defaultChecked:!0,"aria-describedby":`switch-description-marketing-help`})]})}),y=g.story({name:`Sizes`,render:()=>(0,p.jsxs)(`div`,{className:`flex flex-col gap-3`,children:[(0,p.jsxs)(u,{orientation:`horizontal`,children:[(0,p.jsx)(f,{id:`switch-sizes-sm`,size:`sm`}),(0,p.jsx)(c,{htmlFor:`switch-sizes-sm`,children:`Small`})]}),(0,p.jsxs)(u,{orientation:`horizontal`,children:[(0,p.jsx)(f,{id:`switch-sizes-default`,size:`default`}),(0,p.jsx)(c,{htmlFor:`switch-sizes-default`,children:`Default`})]})]})}),b=g.story({name:`Invalid`,render:()=>(0,p.jsxs)(u,{orientation:`horizontal`,"data-invalid":!0,children:[(0,p.jsx)(f,{id:`switch-invalid-2fa`,"aria-invalid":!0}),(0,p.jsx)(c,{htmlFor:`switch-invalid-2fa`,children:`Two-factor authentication (required)`})]}),play:async({canvas:e})=>{await m(e.getByRole(`switch`,{name:`Two-factor authentication (required)`})).toHaveAttribute(`aria-invalid`,`true`)}}),x=g.story({name:`Disabled`,render:()=>(0,p.jsxs)(u,{orientation:`horizontal`,"data-disabled":!0,children:[(0,p.jsx)(f,{id:`switch-disabled-sso`,defaultChecked:!0,disabled:!0}),(0,p.jsx)(c,{htmlFor:`switch-disabled-sso`,children:`Single sign-on`})]}),play:async({canvas:e})=>{await m(e.getByRole(`switch`,{name:`Single sign-on`})).toHaveAttribute(`aria-disabled`,`true`)}}),S=[`Default`,`WithDescription`,`Sizes`,`Invalid`,`Disabled`],_.input.parameters={..._.input.parameters,docs:{..._.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Default",
  args: { onCheckedChange: fn() },
  render: (args) => (
    <Field orientation="horizontal">
      <Switch id="switch-default-airplane" {...args} />
      <FieldLabel htmlFor="switch-default-airplane">Airplane mode</FieldLabel>
    </Field>
  ),
  play: async ({ canvas, userEvent, args }) => {
    const control = canvas.getByRole("switch", { name: "Airplane mode" })
    await expect(control).not.toBeChecked()
    await userEvent.click(control)
    await expect(control).toBeChecked()
    await expect(args.onCheckedChange).toHaveBeenCalledOnce()
  },
})`,..._.input.parameters?.docs?.source},description:{story:`A setting that takes effect as soon as it is flipped.

@summary for a setting that takes effect as soon as it is flipped`,..._.input.parameters?.docs?.description}}},v.input.parameters={...v.input.parameters,docs:{...v.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "With Description",
  render: () => (
    <Field orientation="horizontal" className="w-80">
      <FieldContent>
        <FieldLabel htmlFor="switch-description-marketing">
          Marketing emails
        </FieldLabel>
        <FieldDescription id="switch-description-marketing-help">
          News about products and features.
        </FieldDescription>
      </FieldContent>
      <Switch
        id="switch-description-marketing"
        defaultChecked
        aria-describedby="switch-description-marketing-help"
      />
    </Field>
  ),
})`,...v.input.parameters?.docs?.source},description:{story:`A row in a settings list: label and description on the left, switch on the right.

@summary for a row in a settings list that needs explaining`,...v.input.parameters?.docs?.description}}},y.input.parameters={...y.input.parameters,docs:{...y.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Sizes",
  render: () => (
    <div className="flex flex-col gap-3">
      <Field orientation="horizontal">
        <Switch id="switch-sizes-sm" size="sm" />
        <FieldLabel htmlFor="switch-sizes-sm">Small</FieldLabel>
      </Field>
      <Field orientation="horizontal">
        <Switch id="switch-sizes-default" size="default" />
        <FieldLabel htmlFor="switch-sizes-default">Default</FieldLabel>
      </Field>
    </div>
  ),
})`,...y.input.parameters?.docs?.source},description:{story:'`size="sm"` for dense lists and tables; `default` everywhere else.\n\n@summary to match the density: sm in lists and tables',...y.input.parameters?.docs?.description}}},b.input.parameters={...b.input.parameters,docs:{...b.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Invalid",
  render: () => (
    <Field orientation="horizontal" data-invalid>
      <Switch id="switch-invalid-2fa" aria-invalid />
      <FieldLabel htmlFor="switch-invalid-2fa">
        Two-factor authentication (required)
      </FieldLabel>
    </Field>
  ),
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("switch", {
        name: "Two-factor authentication (required)",
      })
    ).toHaveAttribute("aria-invalid", "true")
  },
})`,...b.input.parameters?.docs?.source},description:{story:`Mark the switch with \`aria-invalid\` when the current value is not allowed.

@summary when the current value is not allowed`,...b.input.parameters?.docs?.description}}},x.input.parameters={...x.input.parameters,docs:{...x.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Disabled",
  render: () => (
    <Field orientation="horizontal" data-disabled>
      <Switch id="switch-disabled-sso" defaultChecked disabled />
      <FieldLabel htmlFor="switch-disabled-sso">Single sign-on</FieldLabel>
    </Field>
  ),
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("switch", { name: "Single sign-on" })
    ).toHaveAttribute("aria-disabled", "true")
  },
})`,...x.input.parameters?.docs?.source},description:{story:`A setting the user cannot change, for example one enforced by an admin.

@summary when a setting is enforced, such as by an admin`,...x.input.parameters?.docs?.description}}}})))()}C();export{_ as Default,x as Disabled,b as Invalid,y as Sizes,v as WithDescription,S as __namedExportsOrder,g as default};