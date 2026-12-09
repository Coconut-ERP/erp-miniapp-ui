import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./jsx-runtime-DeHZSEgm.js";import{i as n,r}from"./react-BH_1_7GR.js";import{a as i,o as a}from"./blocks-BgenbRM4.js";function o(e){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...n(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(i,{title:`Patterns/Forms`}),`
`,(0,c.jsx)(t.h1,{id:`forms`,children:`Forms`}),`
`,(0,c.jsx)(t.h2,{id:`when`,children:`When`}),`
`,(0,c.jsx)(t.p,{children:`Collecting or editing structured data.`}),`
`,(0,c.jsx)(t.h2,{id:`composition`,children:`Composition`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`PageHeader`}),` + `,(0,c.jsx)(t.code,{children:`FormStack`}),` + `,(0,c.jsx)(t.code,{children:`Field`}),` / `,(0,c.jsx)(t.code,{children:`Label`}),` + controls + primary/secondary `,(0,c.jsx)(t.code,{children:`Button`}),`s.`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-tsx`,children:`import { Button, Field, FieldLabel, FormStack, Input, PageHeader } from "@erp/miniapp-ui";

<>
  <PageHeader title="Edit profile" description="Update contact details" />
  <FormStack>
    <Field>
      <FieldLabel htmlFor="email">Email</FieldLabel>
      <Input id="email" type="email" />
    </Field>
    <div className="flex gap-2">
      <Button type="submit">Save</Button>
      <Button type="button" variant="outline">Cancel</Button>
    </div>
  </FormStack>
</>
`})}),`
`,(0,c.jsx)(t.h2,{id:`do`,children:`Do`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`One vertical rhythm (`,(0,c.jsx)(t.code,{children:`FormStack`}),` / `,(0,c.jsx)(t.code,{children:`gap-4`}),`).`]}),`
`,(0,c.jsxs)(t.li,{children:[`Surface validation with `,(0,c.jsx)(t.code,{children:`FieldError`}),` + `,(0,c.jsx)(t.code,{children:`aria-invalid`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`dont`,children:`Don't`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Don't invent a parallel form kit outside `,(0,c.jsx)(t.code,{children:`Field`}),`.`]}),`
`]})]})}function s(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),r(),a()})))()}l();export{s as default};