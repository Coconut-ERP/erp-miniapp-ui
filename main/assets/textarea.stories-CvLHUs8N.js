import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{B as t,S as n,V as r,n as i,r as a}from"./iframe-kAvd67qV.js";import{d as o,i as s,o as c,r as l,t as u}from"./field-L2buKNsP.js";import{n as d,t as f}from"./textarea-DFyT_3o2.js";var p,m,h,g,_,v,y,b;function x(){return(x=e((()=>{t(),i(),o(),d(),p=n(),r(),{expect:m}=__STORYBOOK_MODULE_TEST__,h=a.meta({title:`UI/Textarea`,component:f,parameters:{docs:{description:{component:"Textarea is a multi-line text control for comments, messages and descriptions. It grows with\nits content (`field-sizing-content`). Label it with [Field](?path=/docs/ui-field--docs).\nFor a single line use [Input](?path=/docs/ui-input--docs); for a send button or toolbar inside\nthe box use `InputGroupTextarea` from [Input Group](?path=/docs/ui-input-group--docs).\n\nProps: every native `<textarea>` attribute (plus `className`, merged with the default classes); there are no custom props.\n\n@summary a multi-line text control that grows with its content"}}}}),g=h.story({name:`Default`,render:()=>(0,p.jsxs)(u,{className:`w-80`,children:[(0,p.jsx)(c,{htmlFor:`textarea-default-comment`,children:`Comment`}),(0,p.jsx)(f,{id:`textarea-default-comment`,placeholder:`Write a comment…`})]}),play:async({canvas:e,userEvent:t})=>{let n=e.getByLabelText(`Comment`);await t.type(n,`Looks good to me.`),await m(n).toHaveValue(`Looks good to me.`)}}),_=h.story({name:`With Description`,render:()=>(0,p.jsxs)(u,{className:`w-80`,children:[(0,p.jsx)(c,{htmlFor:`textarea-description-bio`,children:`Bio`}),(0,p.jsx)(f,{id:`textarea-description-bio`,placeholder:`Tell us about yourself`,"aria-describedby":`textarea-description-bio-help`}),(0,p.jsx)(l,{id:`textarea-description-bio-help`,children:`Shown on your public profile. Max 160 characters.`})]})}),v=h.story({name:`Invalid`,render:()=>(0,p.jsxs)(u,{className:`w-80`,"data-invalid":!0,children:[(0,p.jsx)(c,{htmlFor:`textarea-invalid-reason`,children:`Reason`}),(0,p.jsx)(f,{id:`textarea-invalid-reason`,"aria-invalid":!0,"aria-describedby":`textarea-invalid-reason-error`}),(0,p.jsx)(s,{id:`textarea-invalid-reason-error`,children:`Tell us why you are leaving.`})]}),play:async({canvas:e})=>{await m(e.getByLabelText(`Reason`)).toHaveAttribute(`aria-invalid`,`true`)}}),y=h.story({name:`Disabled`,render:()=>(0,p.jsxs)(u,{className:`w-80`,"data-disabled":!0,children:[(0,p.jsx)(c,{htmlFor:`textarea-disabled-notes`,children:`Notes`}),(0,p.jsx)(f,{id:`textarea-disabled-notes`,defaultValue:`Submitted for review.`,disabled:!0})]}),play:async({canvas:e})=>{await m(e.getByLabelText(`Notes`)).toBeDisabled()}}),b=[`Default`,`WithDescription`,`Invalid`,`Disabled`],g.input.parameters={...g.input.parameters,docs:{...g.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Default",
  render: () => (
    <Field className="w-80">
      <FieldLabel htmlFor="textarea-default-comment">Comment</FieldLabel>
      <Textarea id="textarea-default-comment" placeholder="Write a comment…" />
    </Field>
  ),
  play: async ({ canvas, userEvent }) => {
    const textarea = canvas.getByLabelText("Comment")
    await userEvent.type(textarea, "Looks good to me.")
    await expect(textarea).toHaveValue("Looks good to me.")
  },
})`,...g.input.parameters?.docs?.source},description:{story:`Free-form text of more than one line, such as a comment.

@summary for free-form text of more than one line, such as a comment`,...g.input.parameters?.docs?.description}}},_.input.parameters={..._.input.parameters,docs:{..._.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "With Description",
  render: () => (
    <Field className="w-80">
      <FieldLabel htmlFor="textarea-description-bio">Bio</FieldLabel>
      <Textarea
        id="textarea-description-bio"
        placeholder="Tell us about yourself"
        aria-describedby="textarea-description-bio-help"
      />
      <FieldDescription id="textarea-description-bio-help">
        Shown on your public profile. Max 160 characters.
      </FieldDescription>
    </Field>
  ),
})`,..._.input.parameters?.docs?.source},description:{story:`A description tells the user what to write and where it will appear.

@summary to tell users what to write and where it will appear`,..._.input.parameters?.docs?.description}}},v.input.parameters={...v.input.parameters,docs:{...v.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Invalid",
  render: () => (
    <Field className="w-80" data-invalid>
      <FieldLabel htmlFor="textarea-invalid-reason">Reason</FieldLabel>
      <Textarea
        id="textarea-invalid-reason"
        aria-invalid
        aria-describedby="textarea-invalid-reason-error"
      />
      <FieldError id="textarea-invalid-reason-error">
        Tell us why you are leaving.
      </FieldError>
    </Field>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByLabelText("Reason")).toHaveAttribute(
      "aria-invalid",
      "true"
    )
  },
})`,...v.input.parameters?.docs?.source},description:{story:"After validation fails, set `aria-invalid` and show the reason in a `FieldError`.\n\n@summary when the text fails validation and users must fix it",...v.input.parameters?.docs?.description}}},y.input.parameters={...y.input.parameters,docs:{...y.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Disabled",
  render: () => (
    <Field className="w-80" data-disabled>
      <FieldLabel htmlFor="textarea-disabled-notes">Notes</FieldLabel>
      <Textarea
        id="textarea-disabled-notes"
        defaultValue="Submitted for review."
        disabled
      />
    </Field>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByLabelText("Notes")).toBeDisabled()
  },
})`,...y.input.parameters?.docs?.source},description:{story:`Text that cannot be edited right now, for example while a submission is being reviewed.

@summary when the text is locked, such as while it is being reviewed`,...y.input.parameters?.docs?.description}}}})))()}x();export{g as Default,y as Disabled,v as Invalid,_ as WithDescription,b as __namedExportsOrder,h as default};