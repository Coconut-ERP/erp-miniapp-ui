import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{B as n,S as r,V as i,n as a,r as o,z as s}from"./iframe-DaeI-I_N.js";import{r as c,t as l}from"./button-BCLSeW1Q.js";import{a as u,d,h as ee,i as te,l as ne,m as f,n as re,o as ie,p as ae,r as oe,t as p}from"./combobox-Cc3zJh7S.js";import{a as m,c as h,d as g,l as _,n as v,o as y,r as b,s as x,t as S,u as C}from"./form-field-BXDczEkW.js";import{a as w,d as T,o as se,r as E,t as D}from"./field-De0DzjYF.js";import{n as O,t as k}from"./use-item-labels-DJg9TbZv.js";function A({items:e,value:t,defaultValue:n,onValueChange:r,placeholder:i,emptyText:a=`No results.`,disabled:o,name:s,onBlur:c,ref:l,"aria-describedby":f,label:m,description:h,invalid:g,className:_,id:v}){let y=j.useId(),b=v??y,x=h?`${b}-description`:void 0,S=[x,f].filter(Boolean).join(` `)||void 0,C=m!==void 0||h!==void 0,w=ee(),T=O(e),k=new Set(e.filter(e=>e.disabled).map(e=>e.value)),A=(0,M.jsxs)(p,{multiple:!0,items:e.map(e=>e.value),value:t,defaultValue:n,onValueChange:e=>r?.(e),itemToStringLabel:T,disabled:o,name:s,children:[(0,M.jsxs)(oe,{ref:w,className:C?void 0:_,children:[(0,M.jsx)(ae,{children:e=>e.map(e=>(0,M.jsx)(re,{removeLabel:`Remove ${T(e)}`,children:T(e)},e))}),(0,M.jsx)(te,{id:b,ref:l,onBlur:c,placeholder:i,disabled:o,"aria-invalid":g||void 0,"aria-describedby":S})]}),(0,M.jsxs)(u,{anchor:w,children:[(0,M.jsx)(ie,{children:a}),(0,M.jsx)(d,{children:e=>(0,M.jsx)(ne,{value:e,disabled:k.has(e),children:T(e)},e)})]})]});return C?(0,M.jsxs)(D,{className:_,"data-invalid":g||void 0,"data-disabled":o||void 0,children:[m!==void 0&&(0,M.jsx)(se,{htmlFor:b,children:m}),A,h!==void 0&&(0,M.jsx)(E,{id:x,children:h})]}):A}var j,M;function N(){return(N=t((()=>{j=e(s(),1),f(),T(),k(),M=r()})))()}function P(){let e=g({resolver:_(X),defaultValues:{labels:[]}});return(0,I.jsx)(`form`,{className:`w-80`,noValidate:!0,onSubmit:e.handleSubmit(()=>{}),children:(0,I.jsxs)(w,{children:[(0,I.jsx)(S,{control:e.control,name:`labels`,label:`Labels`,render:({field:e,id:t,invalid:n,describedBy:r})=>(0,I.jsx)(A,{id:t,invalid:n,"aria-describedby":r,items:H,placeholder:`Add label`,name:e.name,value:e.value,onValueChange:e.onChange,onBlur:e.onBlur,ref:e.ref})}),(0,I.jsx)(l,{type:`submit`,children:`Save`})]})})}var F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=t((()=>{n(),a(),h(),F=s(),C(),m(),c(),T(),v(),N(),I=r(),i(),{expect:L,fn:R,screen:z,waitFor:B}=__STORYBOOK_MODULE_TEST__,V=o.meta({title:`Composed/MultiSelect`,component:A,parameters:{docs:{description:{component:"MultiSelect renders a Combobox in `multiple` mode from an `items` list: the user types to filter,\npicks several values, and each shows as a removable chip. It shows an optional `label` and\n`description` laid out by Field and does not depend on react-hook-form: pass\n`value`/`onValueChange`/`invalid`, or render it inside `FormField`.\nUse when the user picks several values, such as labels or assignees; for custom layouts use\n[Combobox](?path=/docs/ui-combobox--docs).\n\n@summary a searchable multi-select with chips, built from an items list"}}}}),H=[{value:`bug`,label:`Bug`},{value:`feature`,label:`Feature`},{value:`docs`,label:`Docs`},{value:`question`,label:`Question`},{value:`wontfix`,label:`Won't fix`,disabled:!0}],U=V.story({name:`Default`,args:{items:H,label:`Labels`,description:`Pick all that apply.`,placeholder:`Add label`,className:`w-80`},play:async({canvas:e,userEvent:t})=>{let n=e.getByRole(`combobox`,{name:`Labels`});await t.type(n,`fea`);let r=await z.findByRole(`option`,{name:`Feature`});await B(()=>L(r).toBeVisible()),await L(z.queryByRole(`option`,{name:`Bug`})).not.toBeInTheDocument(),await t.click(r),await B(()=>L(e.getByText(`Feature`)).toBeInTheDocument())}}),W=V.story({name:`Controlled`,args:{items:H,label:`Labels`,className:`w-80`,onValueChange:R()},render:function(e){let[t,n]=(0,F.useState)([`bug`]);return(0,I.jsxs)(`div`,{className:`flex flex-col gap-2`,children:[(0,I.jsx)(A,{...e,value:t,onValueChange:t=>{n(t),e.onValueChange?.(t)}}),(0,I.jsxs)(`p`,{className:`text-sm text-muted-foreground`,children:[`Selected: `,t.join(`, `)]})]})},play:async({canvas:e,userEvent:t,args:n})=>{await t.type(e.getByRole(`combobox`,{name:`Labels`}),`doc`);let r=await z.findByRole(`option`,{name:`Docs`});await B(()=>L(r).toBeVisible()),await t.click(r),await B(()=>L(e.getByText(`Selected: bug, docs`)).toBeInTheDocument()),await L(n.onValueChange).toHaveBeenCalledWith([`bug`,`docs`])}}),G=V.story({name:`Invalid`,args:{items:H,label:`Labels`,placeholder:`Add label`,invalid:!0,className:`w-80`},play:async({canvas:e})=>{await L(e.getByRole(`combobox`,{name:`Labels`})).toHaveAttribute(`aria-invalid`,`true`)}}),K=V.story({name:`Disabled`,args:{items:H,label:`Labels`,defaultValue:[`bug`,`docs`],disabled:!0,className:`w-80`},play:async({canvas:e})=>{await L(e.getByRole(`combobox`,{name:`Labels`})).toBeDisabled(),await L(e.getByText(`Bug`)).toBeInTheDocument(),await L(e.getByText(`Docs`)).toBeInTheDocument(),await L(e.getByRole(`button`,{name:`Remove Bug`})).toBeInTheDocument()}}),q=V.story({name:`Bare`,args:{items:H,placeholder:`Filter by label`,defaultValue:[`question`],className:`w-72`},play:async({canvas:e})=>{await L(e.getByRole(`combobox`)).toHaveAttribute(`placeholder`,`Filter by label`),await L(e.getByText(`Question`)).toBeInTheDocument()}}),J=[{value:`u1`,label:`Ada Lovelace`},{value:`u2`,label:`Grace Hopper`}],Y=V.story({name:`Changing Items`,args:{items:J,label:`Assignees`,defaultValue:[`u1`],className:`w-80`},render:function(e){let[t,n]=(0,F.useState)(e.items);return(0,I.jsxs)(`div`,{className:`flex flex-col items-start gap-2`,children:[(0,I.jsx)(A,{...e,items:t}),(0,I.jsx)(l,{variant:`outline`,size:`sm`,onClick:()=>n([{value:`u3`,label:`Alan Turing`}]),children:`Load other results`})]})},play:async({canvas:e,userEvent:t})=>{await L(e.getByText(`Ada Lovelace`)).toBeInTheDocument(),await t.click(e.getByRole(`button`,{name:`Load other results`})),await t.type(e.getByRole(`combobox`,{name:`Assignees`}),`al`);let n=await z.findByRole(`option`,{name:`Alan Turing`});await B(()=>L(n).toBeVisible()),await L(z.queryByRole(`option`,{name:`Ada Lovelace`})).not.toBeInTheDocument(),await L(e.getByText(`Ada Lovelace`)).toBeInTheDocument(),await L(e.queryByText(`u1`)).not.toBeInTheDocument()}}),X=y({labels:b(x()).min(1,`Pick at least one label.`)}),Z=V.story({name:`In Form Field`,args:{items:H},render:()=>(0,I.jsx)(P,{}),play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`Save`})),await L(await e.findByText(`Pick at least one label.`)).toBeInTheDocument();let n=e.getByRole(`combobox`,{name:`Labels`});await L(n).toHaveAttribute(`aria-invalid`,`true`),await B(()=>L(n).toHaveFocus()),await t.type(n,`bu`);let r=await z.findByRole(`option`,{name:`Bug`});await B(()=>L(r).toBeVisible()),await t.click(r),await B(()=>L(e.queryByText(`Pick at least one label.`)).not.toBeInTheDocument())}}),Q=[`Default`,`Controlled`,`Invalid`,`Disabled`,`Bare`,`ChangingItems`,`InFormField`],U.input.parameters={...U.input.parameters,docs:{...U.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Default",
  args: {
    items: labels,
    label: "Labels",
    description: "Pick all that apply.",
    placeholder: "Add label",
    className: "w-80",
  },
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole("combobox", { name: "Labels" })
    await userEvent.type(input, "fea")
    const option = await screen.findByRole("option", { name: "Feature" })
    await waitFor(() => expect(option).toBeVisible())
    await expect(
      screen.queryByRole("option", { name: "Bug" })
    ).not.toBeInTheDocument()
    await userEvent.click(option)
    await waitFor(() => expect(canvas.getByText("Feature")).toBeInTheDocument())
  },
})`,...U.input.parameters?.docs?.source},description:{story:`A labelled multi-select with help text; typing narrows the list and each pick adds a chip.

@summary for several values from a list`,...U.input.parameters?.docs?.description}}},W.input.parameters={...W.input.parameters,docs:{...W.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Controlled",
  args: {
    items: labels,
    label: "Labels",
    className: "w-80",
    onValueChange: fn(),
  },
  render: function ControlledRender(args) {
    const [selected, setSelected] = useState<string[]>(["bug"])
    return (
      <div className="flex flex-col gap-2">
        <MultiSelect
          {...args}
          value={selected}
          onValueChange={(value) => {
            setSelected(value)
            args.onValueChange?.(value)
          }}
        />
        <p className="text-sm text-muted-foreground">
          Selected: {selected.join(", ")}
        </p>
      </div>
    )
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.type(
      canvas.getByRole("combobox", { name: "Labels" }),
      "doc"
    )
    const option = await screen.findByRole("option", { name: "Docs" })
    await waitFor(() => expect(option).toBeVisible())
    await userEvent.click(option)
    await waitFor(() =>
      expect(canvas.getByText("Selected: bug, docs")).toBeInTheDocument()
    )
    await expect(args.onValueChange).toHaveBeenCalledWith(["bug", "docs"])
  },
})`,...W.input.parameters?.docs?.source},description:{story:"The parent owns the values through `value` and `onValueChange`; removing a chip reports the rest.\n\n@summary when the parent owns the selected values",...W.input.parameters?.docs?.description}}},G.input.parameters={...G.input.parameters,docs:{...G.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Invalid",
  args: {
    items: labels,
    label: "Labels",
    placeholder: "Add label",
    invalid: true,
    className: "w-80",
  },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("combobox", { name: "Labels" })
    ).toHaveAttribute("aria-invalid", "true")
  },
})`,...G.input.parameters?.docs?.source},description:{story:`A required choice left empty: \`invalid\` turns the label and chips box red.

@summary when a required choice was left empty`,...G.input.parameters?.docs?.description}}},K.input.parameters={...K.input.parameters,docs:{...K.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Disabled",
  args: {
    items: labels,
    label: "Labels",
    defaultValue: ["bug", "docs"],
    disabled: true,
    className: "w-80",
  },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("combobox", { name: "Labels" })
    ).toBeDisabled()
    await expect(canvas.getByText("Bug")).toBeInTheDocument()
    await expect(canvas.getByText("Docs")).toBeInTheDocument()
    // each chip's remove button names its item
    await expect(
      canvas.getByRole("button", { name: "Remove Bug" })
    ).toBeInTheDocument()
  },
})`,...K.input.parameters?.docs?.source},description:{story:`The values cannot change right now, such as while saving.

@summary when the values cannot change right now`,...K.input.parameters?.docs?.description}}},q.input.parameters={...q.input.parameters,docs:{...q.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Bare",
  args: {
    items: labels,
    placeholder: "Filter by label",
    defaultValue: ["question"],
    className: "w-72",
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("combobox")).toHaveAttribute(
      "placeholder",
      "Filter by label"
    )
    await expect(canvas.getByText("Question")).toBeInTheDocument()
  },
})`,...q.input.parameters?.docs?.source},description:{story:"Without `label` or `description` only the chips box renders, and `className` styles it, such as\na filter in a toolbar.\n\n@summary as a bare control without label",...q.input.parameters?.docs?.description}}},Y.input.parameters={...Y.input.parameters,docs:{...Y.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Changing Items",
  args: {
    items: team,
    label: "Assignees",
    defaultValue: ["u1"],
    className: "w-80",
  },
  render: function ChangingItemsRender(args) {
    const [items, setItems] = useState(args.items)
    return (
      <div className="flex flex-col items-start gap-2">
        <MultiSelect {...args} items={items} />
        <Button
          variant="outline"
          size="sm"
          onClick={() => setItems([{ value: "u3", label: "Alan Turing" }])}
        >
          Load other results
        </Button>
      </div>
    )
  },
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByText("Ada Lovelace")).toBeInTheDocument()
    await userEvent.click(
      canvas.getByRole("button", { name: "Load other results" })
    )
    await userEvent.type(
      canvas.getByRole("combobox", { name: "Assignees" }),
      "al"
    )
    const option = await screen.findByRole("option", { name: "Alan Turing" })
    await waitFor(() => expect(option).toBeVisible())
    await expect(
      screen.queryByRole("option", { name: "Ada Lovelace" })
    ).not.toBeInTheDocument()
    await expect(canvas.getByText("Ada Lovelace")).toBeInTheDocument()
    await expect(canvas.queryByText("u1")).not.toBeInTheDocument()
  },
})`,...Y.input.parameters?.docs?.source},description:{story:"`items` can change, such as results loaded for the typed text: a selected value that is no\nlonger in `items` keeps the label it had, so its chip does not fall back to the raw value.\n\n@summary when items come from a search that changes",...Y.input.parameters?.docs?.description}}},Z.input.parameters={...Z.input.parameters,docs:{...Z.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "In Form Field",
  args: { items: labels },
  render: () => <IssueForm />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Save" }))
    await expect(
      await canvas.findByText("Pick at least one label.")
    ).toBeInTheDocument()
    const input = canvas.getByRole("combobox", { name: "Labels" })
    await expect(input).toHaveAttribute("aria-invalid", "true")
    // RHF shouldFocusError focuses the first invalid field through field.ref
    await waitFor(() => expect(input).toHaveFocus())
    await userEvent.type(input, "bu")
    const option = await screen.findByRole("option", { name: "Bug" })
    await waitFor(() => expect(option).toBeVisible())
    await userEvent.click(option)
    await waitFor(() =>
      expect(
        canvas.queryByText("Pick at least one label.")
      ).not.toBeInTheDocument()
    )
  },
})`,...Z.input.parameters?.docs?.source},description:{story:"Inside `FormField`, leave `label` to FormField and pass `id`, `invalid`, `describedBy`, `onBlur`\nand `ref` through; RHF and zod own the values and the error.\n\n@summary inside a react-hook-form form via FormField",...Z.input.parameters?.docs?.description}}}})))()}$();export{q as Bare,Y as ChangingItems,W as Controlled,U as Default,K as Disabled,Z as InFormField,G as Invalid,Q as __namedExportsOrder,V as default};