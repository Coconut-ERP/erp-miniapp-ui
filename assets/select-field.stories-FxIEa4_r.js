import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{B as t,S as n,V as r,n as i,r as a,z as o}from"./iframe-pYbByW2k.js";import{r as s,t as c}from"./button-CZcxCGx-.js";import{a as l,c as u,d,l as f,n as p,o as m,s as h,t as g,u as _}from"./form-field-CzgJbCW2.js";import{a as v,d as y}from"./field-DsNi70BK.js";import{n as b,t as x}from"./select-field-DYYBFY71.js";function S(){let e=d({resolver:f(L),defaultValues:{role:null}});return(0,w.jsx)(`form`,{className:`w-64`,noValidate:!0,onSubmit:e.handleSubmit(()=>{}),children:(0,w.jsxs)(v,{children:[(0,w.jsx)(g,{control:e.control,name:`role`,label:`Role`,render:({field:e,id:t,invalid:n,describedBy:r})=>(0,w.jsx)(x,{id:t,invalid:n,"aria-describedby":r,items:A,placeholder:`Select a role`,name:e.name,value:e.value,onValueChange:e.onChange,onBlur:e.onBlur,ref:e.ref})}),(0,w.jsx)(c,{type:`submit`,children:`Save`})]})})}var C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z;function B(){return(B=e((()=>{t(),i(),u(),C=o(),_(),l(),s(),y(),p(),b(),w=n(),r(),{expect:T,fn:E,screen:D,waitFor:O}=__STORYBOOK_MODULE_TEST__,k=a.meta({title:`Composed/SelectField`,component:x,parameters:{docs:{description:{component:"SelectField renders a Select from an `items` list, so each option is declared once, with an\noptional `label` and `description` laid out by Field. It does not depend on react-hook-form:\npass `value`/`onValueChange`/`invalid`, or render it inside `FormField`.\nUse when the options come from data; for custom layouts use [Select](?path=/docs/ui-select--docs).\n\n@summary a select built from an items list, with label and help text"}}}}),A=[{value:`viewer`,label:`Viewer`},{value:`editor`,label:`Editor`},{value:`admin`,label:`Admin`}],j=k.story({name:`Default`,args:{items:A,label:`Role`,description:`Editors can change content.`,placeholder:`Select a role`,className:`w-64`},play:async({canvas:e,userEvent:t})=>{let n=e.getByRole(`combobox`,{name:`Role`});await T(n).toHaveTextContent(`Select a role`),await t.click(n);let r=await D.findByRole(`option`,{name:`Editor`});await O(()=>T(r).toBeVisible()),await t.click(r),await O(()=>T(n).toHaveTextContent(`Editor`))}}),M=k.story({name:`Controlled`,args:{items:A,label:`Role`,className:`w-64`,onValueChange:E()},render:function(e){let[t,n]=(0,C.useState)(`viewer`);return(0,w.jsxs)(`div`,{className:`flex flex-col gap-2`,children:[(0,w.jsx)(x,{...e,value:t,onValueChange:t=>{n(t),e.onValueChange?.(t)}}),(0,w.jsxs)(`p`,{className:`text-sm text-muted-foreground`,children:[`Selected: `,t]})]})},play:async({canvas:e,userEvent:t,args:n})=>{await t.click(e.getByRole(`combobox`,{name:`Role`}));let r=await D.findByRole(`option`,{name:`Admin`});await O(()=>T(r).toBeVisible()),await t.click(r),await O(()=>T(e.getByText(`Selected: admin`)).toBeInTheDocument()),await T(n.onValueChange).toHaveBeenCalledWith(`admin`)}}),N=k.story({name:`Invalid`,args:{items:A,label:`Role`,placeholder:`Select a role`,invalid:!0,className:`w-64`},play:async({canvas:e})=>{await T(e.getByRole(`combobox`,{name:`Role`})).toHaveAttribute(`aria-invalid`,`true`)}}),P=k.story({name:`Disabled`,args:{items:A,label:`Role`,defaultValue:`editor`,disabled:!0,className:`w-64`},play:async({canvas:e})=>{let t=e.getByRole(`combobox`,{name:`Role`});await T(t).toBeDisabled(),await T(t).toHaveTextContent(`Editor`)}}),F=[{value:`free`,label:`Free`},{value:`pro`,label:`Pro`},{value:`enterprise`,label:`Enterprise`,disabled:!0}],I=k.story({name:`Custom Item`,args:{items:F,label:`Plan`,defaultValue:`free`,className:`w-64`,renderItem:e=>(0,w.jsxs)(`span`,{className:`flex w-full justify-between gap-4`,children:[e.label,(0,w.jsx)(`span`,{className:`text-muted-foreground`,children:{free:`$0`,pro:`$12 / mo`,enterprise:`Contact sales`}[e.value]})]})},play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`combobox`,{name:`Plan`}));let n=await D.findByRole(`option`,{name:/Pro/});await O(()=>T(n).toBeVisible()),await T(n).toHaveTextContent(`$12 / mo`),await T(D.getByRole(`option`,{name:/Enterprise/})).toHaveAttribute(`aria-disabled`,`true`)}}),L=m({role:h().nullable().refine(e=>e!==null,`Choose a role.`)}),R=k.story({name:`In Form Field`,args:{items:A},render:()=>(0,w.jsx)(S,{}),play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`Save`})),await T(await e.findByText(`Choose a role.`)).toBeInTheDocument();let n=e.getByRole(`combobox`,{name:`Role`});await T(n).toHaveAttribute(`aria-invalid`,`true`),await O(()=>T(n).toHaveFocus()),await t.click(n);let r=await D.findByRole(`option`,{name:`Admin`});await O(()=>T(r).toBeVisible()),await t.click(r),await O(()=>T(e.queryByText(`Choose a role.`)).not.toBeInTheDocument())}}),z=[`Default`,`Controlled`,`Invalid`,`Disabled`,`CustomItem`,`InFormField`],j.input.parameters={...j.input.parameters,docs:{...j.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Default",
  args: {
    items: roles,
    label: "Role",
    description: "Editors can change content.",
    placeholder: "Select a role",
    className: "w-64",
  },
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("combobox", { name: "Role" })
    await expect(trigger).toHaveTextContent("Select a role")
    await userEvent.click(trigger)
    const option = await screen.findByRole("option", { name: "Editor" })
    await waitFor(() => expect(option).toBeVisible())
    await userEvent.click(option)
    await waitFor(() => expect(trigger).toHaveTextContent("Editor"))
  },
})`,...j.input.parameters?.docs?.source},description:{story:`A labelled select with help text; the trigger shows the placeholder until the user picks.

@summary for one value from a short list`,...j.input.parameters?.docs?.description}}},M.input.parameters={...M.input.parameters,docs:{...M.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Controlled",
  args: { items: roles, label: "Role", className: "w-64", onValueChange: fn() },
  render: function ControlledRender(args) {
    const [role, setRole] = useState<string | null>("viewer")
    return (
      <div className="flex flex-col gap-2">
        <SelectField
          {...args}
          value={role}
          onValueChange={(value) => {
            setRole(value)
            args.onValueChange?.(value)
          }}
        />
        <p className="text-sm text-muted-foreground">Selected: {role}</p>
      </div>
    )
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("combobox", { name: "Role" }))
    const option = await screen.findByRole("option", { name: "Admin" })
    await waitFor(() => expect(option).toBeVisible())
    await userEvent.click(option)
    await waitFor(() =>
      expect(canvas.getByText("Selected: admin")).toBeInTheDocument()
    )
    await expect(args.onValueChange).toHaveBeenCalledWith("admin")
  },
})`,...M.input.parameters?.docs?.source},description:{story:"The parent owns the value through `value` and `onValueChange`, such as a filter in a toolbar.\n\n@summary when the parent owns the selected value",...M.input.parameters?.docs?.description}}},N.input.parameters={...N.input.parameters,docs:{...N.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Invalid",
  args: {
    items: roles,
    label: "Role",
    placeholder: "Select a role",
    invalid: true,
    className: "w-64",
  },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("combobox", { name: "Role" })
    ).toHaveAttribute("aria-invalid", "true")
  },
})`,...N.input.parameters?.docs?.source},description:{story:`A required choice left empty: \`invalid\` turns the label and trigger red.

@summary when a required choice was left empty`,...N.input.parameters?.docs?.description}}},P.input.parameters={...P.input.parameters,docs:{...P.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Disabled",
  args: {
    items: roles,
    label: "Role",
    defaultValue: "editor",
    disabled: true,
    className: "w-64",
  },
  play: async ({ canvas }) => {
    const trigger = canvas.getByRole("combobox", { name: "Role" })
    await expect(trigger).toBeDisabled()
    await expect(trigger).toHaveTextContent("Editor")
  },
})`,...P.input.parameters?.docs?.source},description:{story:`The value cannot change right now, such as while saving.

@summary when the value cannot change right now`,...P.input.parameters?.docs?.description}}},I.input.parameters={...I.input.parameters,docs:{...I.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Custom Item",
  args: {
    items: plans,
    label: "Plan",
    defaultValue: "free",
    className: "w-64",
    renderItem: (item) => {
      const prices: Record<string, string> = {
        free: "$0",
        pro: "$12 / mo",
        enterprise: "Contact sales",
      }
      return (
        <span className="flex w-full justify-between gap-4">
          {item.label}
          <span className="text-muted-foreground">{prices[item.value]}</span>
        </span>
      )
    },
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("combobox", { name: "Plan" }))
    const option = await screen.findByRole("option", { name: /Pro/ })
    await waitFor(() => expect(option).toBeVisible())
    await expect(option).toHaveTextContent("$12 / mo")
    await expect(
      screen.getByRole("option", { name: /Enterprise/ })
    ).toHaveAttribute("aria-disabled", "true")
  },
})`,...I.input.parameters?.docs?.source},description:{story:"`renderItem` customises each option, here with a price beside the plan name; a `disabled`\nitem stays visible but cannot be picked.\n\n@summary when options need more than their label",...I.input.parameters?.docs?.description}}},R.input.parameters={...R.input.parameters,docs:{...R.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "In Form Field",
  args: { items: roles },
  render: () => <RoleForm />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Save" }))
    await expect(await canvas.findByText("Choose a role.")).toBeInTheDocument()
    const trigger = canvas.getByRole("combobox", { name: "Role" })
    await expect(trigger).toHaveAttribute("aria-invalid", "true")
    // RHF shouldFocusError focuses the first invalid field through field.ref
    await waitFor(() => expect(trigger).toHaveFocus())
    await userEvent.click(trigger)
    const option = await screen.findByRole("option", { name: "Admin" })
    await waitFor(() => expect(option).toBeVisible())
    await userEvent.click(option)
    await waitFor(() =>
      expect(canvas.queryByText("Choose a role.")).not.toBeInTheDocument()
    )
  },
})`,...R.input.parameters?.docs?.source},description:{story:"Inside `FormField`, leave `label` to FormField and pass `id`, `invalid`, `describedBy`, `onBlur` and `ref` through; RHF and zod\nown the value and the error.\n\n@summary inside a react-hook-form form via FormField",...R.input.parameters?.docs?.description}}}})))()}B();export{M as Controlled,I as CustomItem,j as Default,P as Disabled,R as InFormField,N as Invalid,z as __namedExportsOrder,k as default};