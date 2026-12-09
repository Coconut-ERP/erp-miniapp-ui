import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{B as t,S as n,V as r,n as i,r as a}from"./iframe-DaeI-I_N.js";import{d as o,i as s,o as c,r as l,t as u}from"./field-De0DzjYF.js";import{n as d,t as f}from"./input-CHOCQEe1.js";var p,m,h,g,_,v,y,b,x;function S(){return(S=e((()=>{t(),i(),o(),d(),p=n(),r(),{expect:m}=__STORYBOOK_MODULE_TEST__,h=a.meta({title:`UI/Input`,component:f,parameters:{docs:{description:{component:`Input is a single-line text control: names, emails, passwords, numbers, files.
Always give it a label: wrap it in [Field](?path=/docs/ui-field--docs) with \`FieldLabel\`
(or use [Label](?path=/docs/ui-label--docs) with \`htmlFor\`). For multi-line text use
[Textarea](?path=/docs/ui-textarea--docs); for icons, prefixes or buttons inside the box use
[Input Group](?path=/docs/ui-input-group--docs); for one-time codes use
[Input OTP](?path=/docs/ui-input-otp--docs).

Props: every native \`<input>\` attribute (plus \`className\`, merged with the default classes); there are no custom props.

@summary a single-line text control for forms`}}}}),g=h.story({name:`Default`,render:()=>(0,p.jsxs)(u,{className:`w-64`,children:[(0,p.jsx)(c,{htmlFor:`input-default-name`,children:`Full name`}),(0,p.jsx)(f,{id:`input-default-name`,placeholder:`Ada Lovelace`})]}),play:async({canvas:e,userEvent:t})=>{let n=e.getByLabelText(`Full name`);await t.type(n,`Grace Hopper`),await m(n).toHaveValue(`Grace Hopper`)}}),_=h.story({name:`With Description`,render:()=>(0,p.jsxs)(u,{className:`w-64`,children:[(0,p.jsx)(c,{htmlFor:`input-description-email`,children:`Email`}),(0,p.jsx)(f,{id:`input-description-email`,type:`email`,placeholder:`you@example.com`,"aria-describedby":`input-description-email-help`}),(0,p.jsx)(l,{id:`input-description-email-help`,children:`We only use it to send receipts.`})]})}),v=h.story({name:`Invalid`,render:()=>(0,p.jsxs)(u,{className:`w-64`,"data-invalid":!0,children:[(0,p.jsx)(c,{htmlFor:`input-invalid-email`,children:`Email`}),(0,p.jsx)(f,{id:`input-invalid-email`,type:`email`,defaultValue:`ada@`,"aria-invalid":!0,"aria-describedby":`input-invalid-email-error`}),(0,p.jsx)(s,{id:`input-invalid-email-error`,children:`Enter a complete email address.`})]}),play:async({canvas:e})=>{await m(e.getByLabelText(`Email`)).toHaveAttribute(`aria-invalid`,`true`),await m(e.getByRole(`alert`)).toHaveTextContent(`Enter a complete email address.`)}}),y=h.story({name:`File`,render:()=>(0,p.jsxs)(u,{className:`w-64`,children:[(0,p.jsx)(c,{htmlFor:`input-file-avatar`,children:`Avatar`}),(0,p.jsx)(f,{id:`input-file-avatar`,type:`file`,accept:`image/*`})]})}),b=h.story({name:`Disabled`,render:()=>(0,p.jsxs)(u,{className:`w-64`,"data-disabled":!0,children:[(0,p.jsx)(c,{htmlFor:`input-disabled-workspace`,children:`Workspace`}),(0,p.jsx)(f,{id:`input-disabled-workspace`,defaultValue:`acme-inc`,disabled:!0})]}),play:async({canvas:e})=>{await m(e.getByLabelText(`Workspace`)).toBeDisabled()}}),x=[`Default`,`WithDescription`,`Invalid`,`FileInput`,`Disabled`],g.input.parameters={...g.input.parameters,docs:{...g.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Default",
  render: () => (
    <Field className="w-64">
      <FieldLabel htmlFor="input-default-name">Full name</FieldLabel>
      <Input id="input-default-name" placeholder="Ada Lovelace" />
    </Field>
  ),
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByLabelText("Full name")
    await userEvent.type(input, "Grace Hopper")
    await expect(input).toHaveValue("Grace Hopper")
  },
})`,...g.input.parameters?.docs?.source},description:{story:`The basic labelled text field of a form.

@summary for a single line of text in a form`,...g.input.parameters?.docs?.description}}},_.input.parameters={..._.input.parameters,docs:{..._.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "With Description",
  render: () => (
    <Field className="w-64">
      <FieldLabel htmlFor="input-description-email">Email</FieldLabel>
      <Input
        id="input-description-email"
        type="email"
        placeholder="you@example.com"
        aria-describedby="input-description-email-help"
      />
      <FieldDescription id="input-description-email-help">
        We only use it to send receipts.
      </FieldDescription>
    </Field>
  ),
})`,..._.input.parameters?.docs?.source},description:{story:`Add a description when the expected format or the use of the value is not obvious.

@summary when the expected format or use of the value is not obvious`,..._.input.parameters?.docs?.description}}},v.input.parameters={...v.input.parameters,docs:{...v.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Invalid",
  render: () => (
    <Field className="w-64" data-invalid>
      <FieldLabel htmlFor="input-invalid-email">Email</FieldLabel>
      <Input
        id="input-invalid-email"
        type="email"
        defaultValue="ada@"
        aria-invalid
        aria-describedby="input-invalid-email-error"
      />
      <FieldError id="input-invalid-email-error">
        Enter a complete email address.
      </FieldError>
    </Field>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByLabelText("Email")).toHaveAttribute(
      "aria-invalid",
      "true"
    )
    await expect(canvas.getByRole("alert")).toHaveTextContent(
      "Enter a complete email address."
    )
  },
})`,...v.input.parameters?.docs?.source},description:{story:"After validation fails, set `aria-invalid` on the input and `data-invalid` on the Field,\nand show the reason in a `FieldError`.\n\n@summary when the value fails validation and users must fix it",...v.input.parameters?.docs?.description}}},y.input.parameters={...y.input.parameters,docs:{...y.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "File",
  render: () => (
    <Field className="w-64">
      <FieldLabel htmlFor="input-file-avatar">Avatar</FieldLabel>
      <Input id="input-file-avatar" type="file" accept="image/*" />
    </Field>
  ),
})`,...y.input.parameters?.docs?.source},description:{story:`\`type="file"\` styles the native file picker button to match the other fields.

@summary for a simple file upload in a form`,...y.input.parameters?.docs?.description}}},b.input.parameters={...b.input.parameters,docs:{...b.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Disabled",
  render: () => (
    <Field className="w-64" data-disabled>
      <FieldLabel htmlFor="input-disabled-workspace">Workspace</FieldLabel>
      <Input id="input-disabled-workspace" defaultValue="acme-inc" disabled />
    </Field>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByLabelText("Workspace")).toBeDisabled()
  },
})`,...b.input.parameters?.docs?.source},description:{story:`A value the user cannot change right now, such as a field locked by a plan or a role.

@summary when a setting is locked by plan or role and cannot be edited`,...b.input.parameters?.docs?.description}}}})))()}S();export{g as Default,b as Disabled,y as FileInput,v as Invalid,_ as WithDescription,x as __namedExportsOrder,h as default};