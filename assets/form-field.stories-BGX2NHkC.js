import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{B as t,S as n,V as r,n as i,r as a,z as o}from"./iframe-pYbByW2k.js";import{r as s,t as c}from"./button-CZcxCGx-.js";import{n as l,t as u}from"./input-BEUX3oUE.js";import{a as d,c as f,d as p,i as m,l as h,n as g,o as _,s as v,t as y,u as b}from"./form-field-CzgJbCW2.js";import{a as x,d as S}from"./field-DsNi70BK.js";import{n as C,t as w}from"./select-field-DYYBFY71.js";var T,E,D,O,k,A,j,M,N;function P(){return(P=e((()=>{t(),i(),f(),T=o(),b(),d(),s(),S(),l(),g(),C(),E=n(),r(),{expect:D,screen:O,waitFor:k}=__STORYBOOK_MODULE_TEST__,A=a.meta({title:`Composed/FormField`,component:y,parameters:{docs:{description:{component:`FormField connects one react-hook-form field to the Field layout: it links the label to the
control with a generated id, shows the help text, and shows the validation error from RHF in
\`FieldError\`. Render the control with \`render={({ field, id, invalid, describedBy }) => ...}\`.
Use when a form is managed by react-hook-form; for custom layouts use [Field](?path=/docs/ui-field--docs).

@summary a react-hook-form field with label, help text and validation error`}}}}),j=A.story({name:`Default`,render:function(){let e=_({email:m(`Enter a valid email address.`)}),t=p({resolver:h(e),defaultValues:{email:``}});return(0,E.jsx)(`form`,{className:`w-72`,noValidate:!0,onSubmit:t.handleSubmit(()=>{}),children:(0,E.jsxs)(x,{children:[(0,E.jsx)(y,{control:t.control,name:`email`,label:`Email`,description:`We send the receipt here.`,render:({field:e,id:t,invalid:n,describedBy:r})=>(0,E.jsx)(u,{id:t,type:`email`,"aria-invalid":n,"aria-describedby":r,...e})}),(0,E.jsx)(c,{type:`submit`,children:`Save`})]})})},play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`Save`})),await D(await e.findByText(`Enter a valid email address.`)).toBeInTheDocument();let n=e.getByLabelText(`Email`);await D(n).toHaveAttribute(`aria-invalid`,`true`),await D(n).toHaveAccessibleDescription(`We send the receipt here. Enter a valid email address.`),await t.type(n,`ada@example.com`),await k(()=>D(e.queryByText(`Enter a valid email address.`)).not.toBeInTheDocument()),await D(n).toHaveAccessibleDescription(`We send the receipt here.`)}}),M=A.story({name:`Invite Member`,render:function(){let e=_({name:v().trim().min(1,`Enter a name.`),email:m(`Enter a valid email address.`),role:v().nullable().refine(e=>e!==null,`Choose a role.`)}),[t,n]=(0,T.useState)(null),r=p({resolver:h(e),defaultValues:{name:``,email:``,role:null}});return(0,E.jsx)(`form`,{className:`w-80`,noValidate:!0,onSubmit:r.handleSubmit(n),children:(0,E.jsxs)(x,{children:[(0,E.jsx)(y,{control:r.control,name:`name`,label:`Name`,render:({field:e,id:t,invalid:n,describedBy:r})=>(0,E.jsx)(u,{id:t,"aria-invalid":n,"aria-describedby":r,...e})}),(0,E.jsx)(y,{control:r.control,name:`email`,label:`Email`,render:({field:e,id:t,invalid:n,describedBy:r})=>(0,E.jsx)(u,{id:t,type:`email`,"aria-invalid":n,"aria-describedby":r,...e})}),(0,E.jsx)(y,{control:r.control,name:`role`,label:`Role`,description:`Editors can change content; admins also manage members.`,render:({field:e,id:t,invalid:n,describedBy:r})=>(0,E.jsx)(w,{id:t,invalid:n,"aria-describedby":r,items:[{value:`viewer`,label:`Viewer`},{value:`editor`,label:`Editor`},{value:`admin`,label:`Admin`}],placeholder:`Select a role`,name:e.name,value:e.value,onValueChange:e.onChange,onBlur:e.onBlur,ref:e.ref})}),(0,E.jsx)(c,{type:`submit`,children:`Send invite`}),t&&(0,E.jsxs)(`p`,{role:`status`,children:[`Invited `,t.name,` (`,t.email,`) as `,t.role,`.`]})]})})},play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`Send invite`})),await D(await e.findByText(`Enter a name.`)).toBeInTheDocument(),await D(e.getByText(`Choose a role.`)).toBeInTheDocument(),await D(e.queryByRole(`status`)).not.toBeInTheDocument(),await t.type(e.getByLabelText(`Name`),`Ada Lovelace`),await t.type(e.getByLabelText(`Email`),`ada@example.com`),await t.click(e.getByRole(`combobox`,{name:`Role`}));let n=await O.findByRole(`option`,{name:`Editor`});await k(()=>D(n).toBeVisible()),await t.click(n),await k(()=>D(e.queryByText(`Choose a role.`)).not.toBeInTheDocument()),await t.click(e.getByRole(`button`,{name:`Send invite`})),await D(await e.findByRole(`status`)).toHaveTextContent(`Invited Ada Lovelace (ada@example.com) as editor.`)}}),N=[`Default`,`InviteMember`],j.input.parameters={...j.input.parameters,docs:{...j.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Default",
  render: function DefaultRender() {
    const emailSchema = z.object({
      email: z.email("Enter a valid email address."),
    })
    const form = useForm<
      z.input<typeof emailSchema>,
      unknown,
      z.output<typeof emailSchema>
    >({
      resolver: zodResolver(emailSchema),
      defaultValues: { email: "" },
    })
    return (
      <form className="w-72" noValidate onSubmit={form.handleSubmit(() => {})}>
        <FieldGroup>
          <FormField
            control={form.control}
            name="email"
            label="Email"
            description="We send the receipt here."
            render={({ field, id, invalid, describedBy }) => (
              <Input
                id={id}
                type="email"
                aria-invalid={invalid}
                aria-describedby={describedBy}
                {...field}
              />
            )}
          />
          <Button type="submit">Save</Button>
        </FieldGroup>
      </form>
    )
  },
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
})`,...j.input.parameters?.docs?.source},description:{story:`An input validated with a zod schema: submitting it empty shows the error, typing a valid
address clears it.

@summary for one validated input in a react-hook-form form`,...j.input.parameters?.docs?.description}}},M.input.parameters={...M.input.parameters,docs:{...M.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Invite Member",
  render: function InviteMemberRender() {
    const inviteSchema = z.object({
      name: z.string().trim().min(1, "Enter a name."),
      email: z.email("Enter a valid email address."),
      role: z
        .string()
        .nullable()
        .refine((role) => role !== null, "Choose a role."),
    })
    const [invited, setInvited] = useState<z.output<
      typeof inviteSchema
    > | null>(null)
    const form = useForm<
      z.input<typeof inviteSchema>,
      unknown,
      z.output<typeof inviteSchema>
    >({
      resolver: zodResolver(inviteSchema),
      defaultValues: { name: "", email: "", role: null },
    })
    return (
      <form
        className="w-80"
        noValidate
        onSubmit={form.handleSubmit(setInvited)}
      >
        <FieldGroup>
          <FormField
            control={form.control}
            name="name"
            label="Name"
            render={({ field, id, invalid, describedBy }) => (
              <Input
                id={id}
                aria-invalid={invalid}
                aria-describedby={describedBy}
                {...field}
              />
            )}
          />
          <FormField
            control={form.control}
            name="email"
            label="Email"
            render={({ field, id, invalid, describedBy }) => (
              <Input
                id={id}
                type="email"
                aria-invalid={invalid}
                aria-describedby={describedBy}
                {...field}
              />
            )}
          />
          <FormField
            control={form.control}
            name="role"
            label="Role"
            description="Editors can change content; admins also manage members."
            render={({ field, id, invalid, describedBy }) => (
              <SelectField
                id={id}
                invalid={invalid}
                aria-describedby={describedBy}
                items={[
                  { value: "viewer", label: "Viewer" },
                  { value: "editor", label: "Editor" },
                  { value: "admin", label: "Admin" },
                ]}
                placeholder="Select a role"
                name={field.name}
                value={field.value}
                onValueChange={field.onChange}
                onBlur={field.onBlur}
                ref={field.ref}
              />
            )}
          />
          <Button type="submit">Send invite</Button>
          {invited && (
            <p role="status">
              Invited {invited.name} ({invited.email}) as {invited.role}.
            </p>
          )}
        </FieldGroup>
      </form>
    )
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Send invite" }))
    await expect(await canvas.findByText("Enter a name.")).toBeInTheDocument()
    await expect(canvas.getByText("Choose a role.")).toBeInTheDocument()
    await expect(canvas.queryByRole("status")).not.toBeInTheDocument()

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
    await expect(await canvas.findByRole("status")).toHaveTextContent(
      "Invited Ada Lovelace (ada@example.com) as editor."
    )
  },
})`,...M.input.parameters?.docs?.source},description:{story:`An invite form with text inputs and a \`SelectField\`: every field shows its own error, and the
submit handler gets the parsed values once all of them are valid.

@summary for a whole form with inputs and a select, validated by zod`,...M.input.parameters?.docs?.description}}}})))()}P();export{j as Default,M as InviteMember,N as __namedExportsOrder,A as default};