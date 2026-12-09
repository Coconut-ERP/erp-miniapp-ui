import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{S as t,n,r}from"./iframe-kAvd67qV.js";import{n as i,t as a}from"./label-DPJSgDBm.js";import{n as o,t as s}from"./input--s4UZLU1.js";import{n as c,t as l}from"./checkbox-Bs3MT-fs.js";var u,d,f,p,m,h;function g(){return(g=e((()=>{n(),c(),o(),i(),u=t(),d=r.meta({title:`UI/Label`,component:a,parameters:{docs:{description:{component:"Label names a form control. Link it with `htmlFor` to the control's `id` so clicking the\nlabel focuses the control and screen readers announce it. In full forms with descriptions\nand errors, prefer `Field` and `FieldLabel` from [Field](?path=/docs/ui-field--docs).\n\nProps: every native `<label>` attribute (plus `className`, merged with the default classes); there are no custom props.\n\n@summary an accessible name for a single form control"}}}}),f=d.story({name:`Default`,render:()=>(0,u.jsxs)(`div`,{className:`grid w-64 gap-2`,children:[(0,u.jsx)(a,{htmlFor:`label-default-email`,children:`Email`}),(0,u.jsx)(s,{id:`label-default-email`,type:`email`,placeholder:`you@example.com`})]})}),p=d.story({name:`With Checkbox`,render:()=>(0,u.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,u.jsx)(l,{id:`label-checkbox-terms`}),(0,u.jsx)(a,{htmlFor:`label-checkbox-terms`,children:`Accept terms and conditions`})]})}),m=d.story({name:`Disabled`,render:()=>(0,u.jsxs)(`div`,{className:`grid w-64 gap-2`,children:[(0,u.jsx)(s,{id:`label-disabled-name`,className:`peer`,disabled:!0,defaultValue:`Acme Inc.`}),(0,u.jsx)(a,{htmlFor:`label-disabled-name`,children:`Company`})]})}),h=[`Default`,`WithCheckbox`,`Disabled`],f.input.parameters={...f.input.parameters,docs:{...f.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Default",
  render: () => (
    <div className="grid w-64 gap-2">
      <Label htmlFor="label-default-email">Email</Label>
      <Input
        id="label-default-email"
        type="email"
        placeholder="you@example.com"
      />
    </div>
  ),
})`,...f.input.parameters?.docs?.source},description:{story:`A label above a text input, the most common form pattern.

@summary to name a text input in a form`,...f.input.parameters?.docs?.description}}},p.input.parameters={...p.input.parameters,docs:{...p.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "With Checkbox",
  render: () => (
    <div className="flex items-center gap-2">
      <Checkbox id="label-checkbox-terms" />
      <Label htmlFor="label-checkbox-terms">Accept terms and conditions</Label>
    </div>
  ),
})`,...p.input.parameters?.docs?.source},description:{story:`Next to a checkbox the label sits after the control and enlarges the click target.

@summary to name a checkbox and enlarge its click target`,...p.input.parameters?.docs?.description}}},m.input.parameters={...m.input.parameters,docs:{...m.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Disabled",
  render: () => (
    <div className="grid w-64 gap-2">
      <Input
        id="label-disabled-name"
        className="peer"
        disabled
        defaultValue="Acme Inc."
      />
      <Label htmlFor="label-disabled-name">Company</Label>
    </div>
  ),
})`,...m.input.parameters?.docs?.source},description:{story:`When the control is disabled the label dims too (via the \`peer\` class on the input).

@summary when the control is locked, such as by plan or role`,...m.input.parameters?.docs?.description}}}})))()}g();export{f as Default,m as Disabled,p as WithCheckbox,h as __namedExportsOrder,d as default};