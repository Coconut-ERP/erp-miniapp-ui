import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{B as n,S as r,V as i,n as a,r as o,z as s}from"./iframe-jjVPm5WF.js";import{n as c,t as l}from"./dist-B1ljAZPu.js";import{r as u,t as d}from"./button-Cx_8OPrE.js";import{n as f,r as p,t as m}from"./radio-group-BmEvxNtB.js";import{a as h,c as g,d as _,l as v,n as y,o as b,s as x,t as S,u as C}from"./form-field-CzajKiO9.js";import{a as w,d as T,l as E,n as D,o as O,r as k,s as ee,t as A}from"./field-iw7Gyxbg.js";function j({items:e,value:t,defaultValue:n,onValueChange:r,orientation:i=`vertical`,disabled:a,name:o,onBlur:s,ref:c,"aria-describedby":u,label:d,description:p,invalid:h,className:g,id:_}){let v=M.useId(),y=_??v,b=d===void 0?void 0:`${y}-legend`,x=p===void 0?void 0:`${y}-description`,S=[x,u].filter(Boolean).join(` `)||void 0,C=d!==void 0||p!==void 0,w=(0,N.jsx)(m,{id:y,value:t,defaultValue:n,onValueChange:r?e=>e!==null&&r(e):void 0,disabled:a,name:o,inputRef:c,onBlur:s,"aria-labelledby":b,"aria-describedby":S,"aria-orientation":i,className:l(i===`horizontal`&&`flex flex-wrap gap-x-6`,!C&&g),children:e.map(e=>{let t=`${y}-${e.value}`;return(0,N.jsxs)(A,{orientation:`horizontal`,className:i===`horizontal`?`w-auto`:void 0,"data-invalid":h||void 0,"data-disabled":a||e.disabled||void 0,children:[(0,N.jsx)(f,{id:t,value:e.value,disabled:e.disabled,"aria-invalid":h||void 0}),e.description===void 0?(0,N.jsx)(O,{htmlFor:t,children:e.label}):(0,N.jsxs)(D,{children:[(0,N.jsx)(O,{htmlFor:t,children:e.label}),(0,N.jsx)(k,{children:e.description})]})]},e.value)})});return C?(0,N.jsxs)(E,{className:g,"data-invalid":h||void 0,children:[d!==void 0&&(0,N.jsx)(ee,{id:b,variant:`label`,children:d}),w,p!==void 0&&(0,N.jsx)(k,{id:x,children:p})]}):w}var M,N;function P(){return(P=t((()=>{M=e(s(),1),T(),p(),c(),N=r()})))()}function F(){let e=_({resolver:v(X),defaultValues:{delivery:null}});return(0,L.jsx)(`form`,{className:`w-64`,noValidate:!0,onSubmit:e.handleSubmit(()=>{}),children:(0,L.jsxs)(w,{children:[(0,L.jsx)(S,{control:e.control,name:`delivery`,description:`Express arrives the next working day.`,render:({field:e,id:t,invalid:n,describedBy:r})=>(0,L.jsx)(j,{id:t,label:`Delivery`,invalid:n,"aria-describedby":r,items:H,name:e.name,value:e.value,onValueChange:e.onChange,onBlur:e.onBlur,ref:e.ref})}),(0,L.jsx)(d,{type:`submit`,children:`Save`})]})})}var I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=t((()=>{n(),a(),g(),I=s(),C(),h(),u(),T(),y(),P(),L=r(),i(),{expect:R,fn:z,waitFor:B}=__STORYBOOK_MODULE_TEST__,V=o.meta({title:`Composed/RadioGroupField`,component:j,parameters:{docs:{description:{component:"RadioGroupField renders a Radio Group from an `items` list, so each option and its label are\ndeclared once, with an optional `label` as the legend and a `description`. It does not depend on\nreact-hook-form: pass `value`/`onValueChange`/`invalid`, or render it inside `FormField`.\nUse when the options come from data; for custom layouts use [RadioGroup](?path=/docs/ui-radio-group--docs).\n\n@summary a radio group built from an items list, with legend and help text"}}}}),H=[{value:`standard`,label:`Standard`},{value:`express`,label:`Express`},{value:`pickup`,label:`Pick up in store`}],U=V.story({name:`Default`,args:{items:H,label:`Delivery`,description:`Express arrives the next working day.`,defaultValue:`standard`},play:async({canvas:e,userEvent:t})=>{await R(e.getByRole(`radiogroup`,{name:`Delivery`})).toBeInTheDocument(),await R(e.getByRole(`radio`,{name:`Standard`})).toBeChecked(),await t.click(e.getByText(`Express`)),await R(e.getByRole(`radio`,{name:`Express`})).toBeChecked(),await R(e.getByRole(`radio`,{name:`Standard`})).not.toBeChecked()}}),W=V.story({name:`Controlled`,args:{items:H,label:`Delivery`,onValueChange:z()},render:function(e){let[t,n]=(0,I.useState)(`standard`);return(0,L.jsxs)(`div`,{className:`flex flex-col gap-2`,children:[(0,L.jsx)(j,{...e,value:t,onValueChange:t=>{n(t),e.onValueChange?.(t)}}),(0,L.jsxs)(`p`,{className:`text-sm text-muted-foreground`,children:[`Selected: `,t]})]})},play:async({canvas:e,userEvent:t,args:n})=>{await t.click(e.getByRole(`radio`,{name:`Pick up in store`})),await B(()=>R(e.getByText(`Selected: pickup`)).toBeInTheDocument()),await R(n.onValueChange).toHaveBeenCalledWith(`pickup`)}}),G=V.story({name:`Horizontal`,args:{items:H,label:`Delivery`,defaultValue:`express`,orientation:`horizontal`},play:async({canvas:e})=>{await R(e.getByRole(`radiogroup`,{name:`Delivery`})).toHaveAttribute(`aria-orientation`,`horizontal`);let t=e.getAllByRole(`radio`).map(e=>Math.round(e.getBoundingClientRect().top));await R(new Set(t).size).toBe(1)}}),K=[{value:`free`,label:`Free`,description:`For personal projects, up to 3 members.`},{value:`pro`,label:`Pro`,description:`For teams, unlimited members.`},{value:`enterprise`,label:`Enterprise`,description:`Talk to sales first.`,disabled:!0}],q=V.story({name:`With Descriptions`,args:{items:K,label:`Plan`,defaultValue:`pro`,className:`w-80`},play:async({canvas:e})=>{await R(e.getByText(`For teams, unlimited members.`)).toBeVisible(),await R(e.getByRole(`radio`,{name:`Enterprise`})).toHaveAttribute(`aria-disabled`,`true`)}}),J=V.story({name:`Invalid`,args:{items:H,label:`Delivery`,invalid:!0},play:async({canvas:e})=>{await R(e.getByRole(`radio`,{name:`Standard`})).toHaveAttribute(`aria-invalid`,`true`)}}),Y=V.story({name:`Disabled`,args:{items:H,label:`Delivery`,defaultValue:`express`,disabled:!0},play:async({canvas:e})=>{await R(e.getByRole(`radio`,{name:`Standard`})).toHaveAttribute(`aria-disabled`,`true`),await R(e.getByRole(`radio`,{name:`Express`})).toBeChecked()}}),X=b({delivery:x().nullable().refine(e=>e!==null,`Choose a delivery option.`)}),Z=V.story({name:`In Form Field`,args:{items:H},render:()=>(0,L.jsx)(F,{}),play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`Save`})),await R(await e.findByText(`Choose a delivery option.`)).toBeInTheDocument();let n=e.getByRole(`radio`,{name:`Standard`});await R(n).toHaveAttribute(`aria-invalid`,`true`),await B(()=>R(n).toHaveFocus()),await R(e.getByRole(`radiogroup`,{name:`Delivery`})).toHaveAccessibleDescription(`Express arrives the next working day. Choose a delivery option.`),await t.click(e.getByRole(`radio`,{name:`Express`})),await B(()=>R(e.queryByText(`Choose a delivery option.`)).not.toBeInTheDocument())}}),Q=[`Default`,`Controlled`,`Horizontal`,`WithDescriptions`,`Invalid`,`Disabled`,`InFormField`],U.input.parameters={...U.input.parameters,docs:{...U.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Default",
  args: {
    items: deliveries,
    label: "Delivery",
    description: "Express arrives the next working day.",
    defaultValue: "standard",
  },
  play: async ({ canvas, userEvent }) => {
    await expect(
      canvas.getByRole("radiogroup", { name: "Delivery" })
    ).toBeInTheDocument()
    await expect(canvas.getByRole("radio", { name: "Standard" })).toBeChecked()
    await userEvent.click(canvas.getByText("Express"))
    await expect(canvas.getByRole("radio", { name: "Express" })).toBeChecked()
    await expect(
      canvas.getByRole("radio", { name: "Standard" })
    ).not.toBeChecked()
  },
})`,...U.input.parameters?.docs?.source},description:{story:`A legend above the options and help text below; clicking a label picks its option.

@summary for one value from a short visible list`,...U.input.parameters?.docs?.description}}},W.input.parameters={...W.input.parameters,docs:{...W.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Controlled",
  args: { items: deliveries, label: "Delivery", onValueChange: fn() },
  render: function ControlledRender(args) {
    const [delivery, setDelivery] = useState<string | null>("standard")
    return (
      <div className="flex flex-col gap-2">
        <RadioGroupField
          {...args}
          value={delivery}
          onValueChange={(value) => {
            setDelivery(value)
            args.onValueChange?.(value)
          }}
        />
        <p className="text-sm text-muted-foreground">Selected: {delivery}</p>
      </div>
    )
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(
      canvas.getByRole("radio", { name: "Pick up in store" })
    )
    await waitFor(() =>
      expect(canvas.getByText("Selected: pickup")).toBeInTheDocument()
    )
    await expect(args.onValueChange).toHaveBeenCalledWith("pickup")
  },
})`,...W.input.parameters?.docs?.source},description:{story:"The parent owns the value through `value` and `onValueChange`.\n\n@summary when the parent owns the selected value",...W.input.parameters?.docs?.description}}},G.input.parameters={...G.input.parameters,docs:{...G.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Horizontal",
  args: {
    items: deliveries,
    label: "Delivery",
    defaultValue: "express",
    orientation: "horizontal",
  },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("radiogroup", { name: "Delivery" })
    ).toHaveAttribute("aria-orientation", "horizontal")
    // all options sit on one row
    const tops = canvas
      .getAllByRole("radio")
      .map((radio) => Math.round(radio.getBoundingClientRect().top))
    await expect(new Set(tops).size).toBe(1)
  },
})`,...G.input.parameters?.docs?.source},description:{story:`\`orientation="horizontal"\` puts the options in a row, for two or three short labels.

@summary for a few short options in a row`,...G.input.parameters?.docs?.description}}},q.input.parameters={...q.input.parameters,docs:{...q.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "With Descriptions",
  args: { items: plans, label: "Plan", defaultValue: "pro", className: "w-80" },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByText("For teams, unlimited members.")
    ).toBeVisible()
    await expect(
      canvas.getByRole("radio", { name: "Enterprise" })
    ).toHaveAttribute("aria-disabled", "true")
  },
})`,...q.input.parameters?.docs?.source},description:{story:"An item `description` explains the option under its label; a `disabled` item stays visible but\ncannot be picked.\n\n@summary when the options need explaining, such as plans",...q.input.parameters?.docs?.description}}},J.input.parameters={...J.input.parameters,docs:{...J.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Invalid",
  args: { items: deliveries, label: "Delivery", invalid: true },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("radio", { name: "Standard" })
    ).toHaveAttribute("aria-invalid", "true")
  },
})`,...J.input.parameters?.docs?.source},description:{story:`A required choice left empty: \`invalid\` turns the options red.

@summary when a required choice was left empty`,...J.input.parameters?.docs?.description}}},Y.input.parameters={...Y.input.parameters,docs:{...Y.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Disabled",
  args: {
    items: deliveries,
    label: "Delivery",
    defaultValue: "express",
    disabled: true,
  },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("radio", { name: "Standard" })
    ).toHaveAttribute("aria-disabled", "true")
    await expect(canvas.getByRole("radio", { name: "Express" })).toBeChecked()
  },
})`,...Y.input.parameters?.docs?.source},description:{story:`The value cannot change right now, such as while saving.

@summary when the value cannot change right now`,...Y.input.parameters?.docs?.description}}},Z.input.parameters={...Z.input.parameters,docs:{...Z.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "In Form Field",
  args: { items: deliveries },
  render: () => <DeliveryForm />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Save" }))
    await expect(
      await canvas.findByText("Choose a delivery option.")
    ).toBeInTheDocument()
    const first = canvas.getByRole("radio", { name: "Standard" })
    await expect(first).toHaveAttribute("aria-invalid", "true")
    // RHF shouldFocusError focuses the first enabled radio through field.ref
    await waitFor(() => expect(first).toHaveFocus())
    await expect(
      canvas.getByRole("radiogroup", { name: "Delivery" })
    ).toHaveAccessibleDescription(
      "Express arrives the next working day. Choose a delivery option."
    )
    await userEvent.click(canvas.getByRole("radio", { name: "Express" }))
    await waitFor(() =>
      expect(
        canvas.queryByText("Choose a delivery option.")
      ).not.toBeInTheDocument()
    )
  },
})`,...Z.input.parameters?.docs?.source},description:{story:"Inside `FormField`, give the `label` to RadioGroupField (it becomes the legend that names the\ngroup; FormField's label would point at no input) and pass `id`, `invalid`, `describedBy`,\n`onBlur` and `ref` through; RHF and zod own the value and the error.\n\n@summary inside a react-hook-form form via FormField",...Z.input.parameters?.docs?.description}}}})))()}$();export{W as Controlled,U as Default,Y as Disabled,G as Horizontal,Z as InFormField,J as Invalid,q as WithDescriptions,Q as __namedExportsOrder,V as default};