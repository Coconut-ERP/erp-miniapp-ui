import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{B as t,S as n,V as r,n as i,r as a}from"./iframe-kAvd67qV.js";import{r as o,t as s}from"./button-BAlMaQ4r.js";import{a as c,c as l,d as u,i as d,l as f,n as p,o as m,s as h,t as g,u as _}from"./form-field-BPM0FjF7.js";import{a as v,d as y}from"./field-L2buKNsP.js";import{n as b,t as x}from"./input--s4UZLU1.js";import{n as S,t as C}from"./select-field-DUZf8Nfl.js";function w({onSubmit:e}){let t=u({resolver:f(M),defaultValues:{email:``}});return(0,E.jsx)(`form`,{className:`w-72`,noValidate:!0,onSubmit:t.handleSubmit(t=>e?.(t)),children:(0,E.jsxs)(v,{children:[(0,E.jsx)(g,{control:t.control,name:`email`,label:`Email`,description:`We send the receipt here.`,render:({field:e,id:t,invalid:n,describedBy:r})=>(0,E.jsx)(x,{id:t,type:`email`,"aria-invalid":n,"aria-describedby":r,...e})}),(0,E.jsx)(s,{type:`submit`,children:`Save`})]})})}function T(){let e=u({resolver:f(F),defaultValues:{name:``,email:``,role:null}});return(0,E.jsx)(`form`,{className:`w-80`,noValidate:!0,onSubmit:e.handleSubmit(e=>I(e)),children:(0,E.jsxs)(v,{children:[(0,E.jsx)(g,{control:e.control,name:`name`,label:`Name`,render:({field:e,id:t,invalid:n,describedBy:r})=>(0,E.jsx)(x,{id:t,"aria-invalid":n,"aria-describedby":r,...e})}),(0,E.jsx)(g,{control:e.control,name:`email`,label:`Email`,render:({field:e,id:t,invalid:n,describedBy:r})=>(0,E.jsx)(x,{id:t,type:`email`,"aria-invalid":n,"aria-describedby":r,...e})}),(0,E.jsx)(g,{control:e.control,name:`role`,label:`Role`,description:`Editors can change content; admins also manage members.`,render:({field:e,id:t,invalid:n,describedBy:r})=>(0,E.jsx)(C,{id:t,invalid:n,"aria-describedby":r,items:P,placeholder:`Select a role`,name:e.name,value:e.value,onValueChange:e.onChange,onBlur:e.onBlur,ref:e.ref})}),(0,E.jsx)(s,{type:`submit`,children:`Send invite`})]})})}var E,D,O,k,A,j,M,N,P,F,I,L,R;function z(){return(z=e((()=>{t(),i(),l(),_(),c(),o(),y(),b(),p(),S(),E=n(),r(),{expect:D,fn:O,screen:k,waitFor:A}=__STORYBOOK_MODULE_TEST__,j=a.meta({title:`Composed/FormField`,component:g,parameters:{docs:{description:{component:`FormField connects one react-hook-form field to the Field layout: it links the label to the
control with a generated id, shows the help text, and shows the validation error from RHF in
\`FieldError\`. Render the control with \`render={({ field, id, invalid, describedBy }) => ...}\`.
Use when a form is managed by react-hook-form; for custom layouts use [Field](?path=/docs/ui-field--docs).

@summary a react-hook-form field with label, help text and validation error`}}}}),M=m({email:d(`Enter a valid email address.`)}),N=j.story({name:`Default`,render:()=>(0,E.jsx)(w,{}),play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`Save`})),await D(await e.findByText(`Enter a valid email address.`)).toBeInTheDocument();let n=e.getByLabelText(`Email`);await D(n).toHaveAttribute(`aria-invalid`,`true`),await D(n).toHaveAccessibleDescription(`We send the receipt here. Enter a valid email address.`),await t.type(n,`ada@example.com`),await A(()=>D(e.queryByText(`Enter a valid email address.`)).not.toBeInTheDocument()),await D(n).toHaveAccessibleDescription(`We send the receipt here.`)}}),P=[{value:`viewer`,label:`Viewer`},{value:`editor`,label:`Editor`},{value:`admin`,label:`Admin`}],F=m({name:h().trim().min(1,`Enter a name.`),email:d(`Enter a valid email address.`),role:h().nullable().refine(e=>e!==null,`Choose a role.`)}),I=O(),L=j.story({name:`Invite Member`,render:()=>(0,E.jsx)(T,{}),play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`Send invite`})),await D(await e.findByText(`Enter a name.`)).toBeInTheDocument(),await D(e.getByText(`Choose a role.`)).toBeInTheDocument(),await D(I).not.toHaveBeenCalled(),await t.type(e.getByLabelText(`Name`),`Ada Lovelace`),await t.type(e.getByLabelText(`Email`),`ada@example.com`),await t.click(e.getByRole(`combobox`,{name:`Role`}));let n=await k.findByRole(`option`,{name:`Editor`});await A(()=>D(n).toBeVisible()),await t.click(n),await A(()=>D(e.queryByText(`Choose a role.`)).not.toBeInTheDocument()),await t.click(e.getByRole(`button`,{name:`Send invite`})),await A(()=>D(I).toHaveBeenCalledWith({name:`Ada Lovelace`,email:`ada@example.com`,role:`editor`}))}}),R=[`Default`,`InviteMember`],N.input.parameters={...N.input.parameters,docs:{...N.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Default",
  render: () => <EmailForm />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Save" }))
    await expect(
      await canvas.findByText("Enter a valid email address.")
    ).toBeInTheDocument()
    const input = canvas.getByLabelText("Email")
    await expect(input).toHaveAttribute("aria-invalid", "true")
    // the error is linked to the input, so screen readers announce it with the help text
    await expect(input).toHaveAccessibleDescription(
      "We send the receipt here. Enter a valid email address."
    )
    await userEvent.type(input, "ada@example.com")
    await waitFor(() =>
      expect(
        canvas.queryByText("Enter a valid email address.")
      ).not.toBeInTheDocument()
    )
    await expect(input).toHaveAccessibleDescription("We send the receipt here.")
  },
})`,...N.input.parameters?.docs?.source},description:{story:`An input validated with a zod schema: submitting it empty shows the error, typing a valid
address clears it.

@summary for one validated input in a react-hook-form form`,...N.input.parameters?.docs?.description}}},L.input.parameters={...L.input.parameters,docs:{...L.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Invite Member",
  render: () => <InviteForm />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Send invite" }))
    await expect(await canvas.findByText("Enter a name.")).toBeInTheDocument()
    await expect(canvas.getByText("Choose a role.")).toBeInTheDocument()
    await expect(onInvite).not.toHaveBeenCalled()

    await userEvent.type(canvas.getByLabelText("Name"), "Ada Lovelace")
    await userEvent.type(canvas.getByLabelText("Email"), "ada@example.com")
    await userEvent.click(canvas.getByRole("combobox", { name: "Role" }))
    const option = await screen.findByRole("option", { name: "Editor" })
    await waitFor(() => expect(option).toBeVisible())
    await userEvent.click(option)
    await waitFor(() =>
      expect(canvas.queryByText("Choose a role.")).not.toBeInTheDocument()
    )
    await userEvent.click(canvas.getByRole("button", { name: "Send invite" }))
    await waitFor(() =>
      expect(onInvite).toHaveBeenCalledWith({
        name: "Ada Lovelace",
        email: "ada@example.com",
        role: "editor",
      })
    )
  },
})`,...L.input.parameters?.docs?.source},description:{story:`An invite form with text inputs and a \`SelectField\`: every field shows its own error, and the
submit handler gets the parsed values once all of them are valid.

@summary for a whole form with inputs and a select, validated by zod`,...L.input.parameters?.docs?.description}}}})))()}z();export{N as Default,L as InviteMember,R as __namedExportsOrder,j as default};