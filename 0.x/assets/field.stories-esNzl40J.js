import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./jsx-runtime-DeHZSEgm.js";import{n,t as r}from"./input-nGUzsFhv.js";import{a as i,i as a,l as o,n as s,o as c,r as l,t as u}from"./field-4nWx3r0g.js";var d,f,p,m,h,g;function _(){return(_=e((()=>{o(),n(),d=t(),f={title:`UI/Field`,component:u,tags:[`autodocs`]},p={render:()=>(0,d.jsx)(i,{className:`w-80`,children:(0,d.jsxs)(u,{children:[(0,d.jsx)(c,{htmlFor:`email`,children:`Email`}),(0,d.jsxs)(s,{children:[(0,d.jsx)(r,{id:`email`,type:`email`,placeholder:`you@example.com`}),(0,d.jsx)(l,{children:`We'll never share your email.`})]})]})})},m={render:()=>(0,d.jsxs)(u,{orientation:`horizontal`,className:`w-80`,children:[(0,d.jsx)(c,{htmlFor:`name`,children:`Name`}),(0,d.jsx)(s,{children:(0,d.jsx)(r,{id:`name`,placeholder:`Jane Doe`})})]})},h={render:()=>(0,d.jsxs)(u,{"data-invalid":!0,className:`w-80`,children:[(0,d.jsx)(c,{htmlFor:`email-err`,children:`Email`}),(0,d.jsxs)(s,{children:[(0,d.jsx)(r,{id:`email-err`,"aria-invalid":!0,defaultValue:`not-an-email`}),(0,d.jsx)(a,{children:`Enter a valid email address.`})]})]})},g=[`Default`,`Horizontal`,`WithError`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => <FieldGroup className="w-80">
      <Field>
        <FieldLabel htmlFor="email">Email</FieldLabel>
        <FieldContent>
          <Input id="email" type="email" placeholder="you@example.com" />
          <FieldDescription>We'll never share your email.</FieldDescription>
        </FieldContent>
      </Field>
    </FieldGroup>
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => <Field orientation="horizontal" className="w-80">
      <FieldLabel htmlFor="name">Name</FieldLabel>
      <FieldContent>
        <Input id="name" placeholder="Jane Doe" />
      </FieldContent>
    </Field>
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () => <Field data-invalid className="w-80">
      <FieldLabel htmlFor="email-err">Email</FieldLabel>
      <FieldContent>
        <Input id="email-err" aria-invalid defaultValue="not-an-email" />
        <FieldError>Enter a valid email address.</FieldError>
      </FieldContent>
    </Field>
}`,...h.parameters?.docs?.source}}}})))()}_();export{p as Default,m as Horizontal,h as WithError,g as __namedExportsOrder,f as default};