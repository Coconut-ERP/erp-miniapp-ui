import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{B as t,S as n,V as r,n as i,r as a}from"./iframe-pYbByW2k.js";import{F as o,Fn as s,Yt as c,t as l}from"./lucide-react-D6Q_jQuL.js";import{r as u,t as d}from"./kbd-Dt2chYWi.js";import{d as f,i as p,o as m,t as h}from"./field-DsNi70BK.js";import{a as g,i as _,n as v,o as y,r as b,s as x,t as S}from"./input-group-oiOgkmA9.js";var C,w,T,E,D,O,k,A,j,M,N;function P(){return(P=e((()=>{t(),i(),l(),f(),x(),u(),C=n(),r(),{expect:w}=__STORYBOOK_MODULE_TEST__,T=a.meta({title:`UI/Input Group`,component:S,subcomponents:{InputGroupAddon:v,InputGroupButton:b,InputGroupInput:_,InputGroupText:g,InputGroupTextarea:y},parameters:{docs:{description:{component:"Input Group puts icons, text, keyboard hints or buttons inside the border of a text field:\na search icon, a `https://` prefix, a copy button, a send button under a textarea. Use\n`InputGroupInput` or `InputGroupTextarea` as the control and `InputGroupAddon` (with `align`)\nfor the extras. Clicking an addon focuses the input. Label the control with `FieldLabel`\n(see [Field](?path=/docs/ui-field--docs)) or an `aria-label`. For a plain field use\n[Input](?path=/docs/ui-input--docs).\n\nProps: every native `<div>` attribute (plus `className`, merged with the default classes); there are no custom props.\n\n@summary a text field with icons, text or buttons inside its border"}}}}),E=T.story({name:`Default`,render:()=>(0,C.jsxs)(S,{className:`w-72`,children:[(0,C.jsx)(_,{placeholder:`Search…`,"aria-label":`Search`}),(0,C.jsx)(v,{children:(0,C.jsx)(o,{})}),(0,C.jsx)(v,{align:`inline-end`,children:(0,C.jsx)(d,{children:`⌘K`})})]}),play:async({canvas:e,userEvent:t})=>{let n=e.getByRole(`textbox`,{name:`Search`});await t.type(n,`invoices`),await w(n).toHaveValue(`invoices`)}}),D=T.story({name:`With Text`,render:()=>(0,C.jsxs)(h,{className:`w-80`,children:[(0,C.jsx)(m,{htmlFor:`input-group-text-subdomain`,children:`Subdomain`}),(0,C.jsxs)(S,{children:[(0,C.jsx)(_,{id:`input-group-text-subdomain`,placeholder:`acme`}),(0,C.jsx)(v,{children:(0,C.jsx)(g,{children:`https://`})}),(0,C.jsx)(v,{align:`inline-end`,children:(0,C.jsx)(g,{children:`.example.com`})})]})]})}),O=T.story({name:`With Button`,render:()=>(0,C.jsxs)(h,{className:`w-80`,children:[(0,C.jsx)(m,{htmlFor:`input-group-button-key`,children:`API key`}),(0,C.jsxs)(S,{children:[(0,C.jsx)(_,{id:`input-group-button-key`,defaultValue:`key_demo_8f2a9c41`,readOnly:!0}),(0,C.jsx)(v,{align:`inline-end`,children:(0,C.jsx)(b,{size:`icon-xs`,"aria-label":`Copy API key`,children:(0,C.jsx)(c,{})})})]})]}),play:async({canvas:e,userEvent:t})=>{let n=e.getByRole(`button`,{name:`Copy API key`});await t.click(n),await w(n).toHaveFocus()}}),k=T.story({name:`With Textarea`,render:()=>(0,C.jsxs)(S,{className:`w-96`,children:[(0,C.jsx)(y,{placeholder:`Ask anything…`,"aria-label":`Message`}),(0,C.jsxs)(v,{align:`block-end`,children:[(0,C.jsx)(g,{children:`Shift + Enter for a new line`}),(0,C.jsx)(b,{size:`icon-xs`,variant:`default`,className:`ml-auto`,"aria-label":`Send message`,children:(0,C.jsx)(s,{})})]})]})}),A=T.story({name:`Block Start`,render:()=>(0,C.jsxs)(S,{className:`w-80`,children:[(0,C.jsx)(_,{id:`input-group-block-email`,placeholder:`you@example.com`}),(0,C.jsx)(v,{align:`block-start`,children:(0,C.jsx)(`label`,{htmlFor:`input-group-block-email`,className:`text-foreground`,children:`Email`})})]}),play:async({canvas:e})=>{await w(e.getByRole(`textbox`,{name:`Email`})).toBeVisible()}}),j=T.story({name:`Invalid`,render:()=>(0,C.jsxs)(h,{className:`w-80`,"data-invalid":!0,children:[(0,C.jsx)(m,{htmlFor:`input-group-invalid-subdomain`,children:`Subdomain`}),(0,C.jsxs)(S,{children:[(0,C.jsx)(_,{id:`input-group-invalid-subdomain`,defaultValue:`acme inc`,"aria-invalid":!0,"aria-describedby":`input-group-invalid-subdomain-error`}),(0,C.jsx)(v,{align:`inline-end`,children:(0,C.jsx)(g,{children:`.example.com`})})]}),(0,C.jsx)(p,{id:`input-group-invalid-subdomain-error`,children:`Use letters, digits and dashes only.`})]}),play:async({canvas:e})=>{await w(e.getByRole(`textbox`,{name:`Subdomain`})).toHaveAttribute(`aria-invalid`,`true`)}}),M=T.story({name:`Disabled`,render:()=>(0,C.jsxs)(S,{className:`w-72`,children:[(0,C.jsx)(_,{placeholder:`Search…`,"aria-label":`Search`,disabled:!0}),(0,C.jsx)(v,{children:(0,C.jsx)(o,{})})]}),play:async({canvas:e})=>{await w(e.getByRole(`textbox`,{name:`Search`})).toBeDisabled()}}),N=[`Default`,`WithText`,`WithButton`,`WithTextarea`,`BlockStart`,`Invalid`,`Disabled`],E.input.parameters={...E.input.parameters,docs:{...E.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Default",
  render: () => (
    <InputGroup className="w-72">
      <InputGroupInput placeholder="Search…" aria-label="Search" />
      <InputGroupAddon>
        <SearchIcon />
      </InputGroupAddon>
      <InputGroupAddon align="inline-end">
        <Kbd>⌘K</Kbd>
      </InputGroupAddon>
    </InputGroup>
  ),
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: "Search" })
    await userEvent.type(input, "invoices")
    await expect(input).toHaveValue("invoices")
  },
})`,...E.input.parameters?.docs?.source},description:{story:`A search field with a leading icon and a keyboard shortcut hint.

@summary for a search field with a shortcut hint`,...E.input.parameters?.docs?.description}}},D.input.parameters={...D.input.parameters,docs:{...D.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "With Text",
  render: () => (
    <Field className="w-80">
      <FieldLabel htmlFor="input-group-text-subdomain">Subdomain</FieldLabel>
      <InputGroup>
        <InputGroupInput id="input-group-text-subdomain" placeholder="acme" />
        <InputGroupAddon>
          <InputGroupText>https://</InputGroupText>
        </InputGroupAddon>
        <InputGroupAddon align="inline-end">
          <InputGroupText>.example.com</InputGroupText>
        </InputGroupAddon>
      </InputGroup>
    </Field>
  ),
})`,...D.input.parameters?.docs?.source},description:{story:`Fixed text before or after the value, such as a protocol and domain, so the user types only
the variable part.

@summary when users type only the variable part, such as a subdomain`,...D.input.parameters?.docs?.description}}},O.input.parameters={...O.input.parameters,docs:{...O.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "With Button",
  render: () => (
    <Field className="w-80">
      <FieldLabel htmlFor="input-group-button-key">API key</FieldLabel>
      <InputGroup>
        <InputGroupInput
          id="input-group-button-key"
          defaultValue="key_demo_8f2a9c41"
          readOnly
        />
        <InputGroupAddon align="inline-end">
          <InputGroupButton size="icon-xs" aria-label="Copy API key">
            <CopyIcon />
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </Field>
  ),
  play: async ({ canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: "Copy API key" })
    await userEvent.click(button)
    await expect(button).toHaveFocus()
  },
})`,...O.input.parameters?.docs?.source},description:{story:"An action on the value, such as copy. Icon-only `InputGroupButton`s need an `aria-label`.\n\n@summary for an action on the value, such as copy",...O.input.parameters?.docs?.description}}},k.input.parameters={...k.input.parameters,docs:{...k.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "With Textarea",
  render: () => (
    <InputGroup className="w-96">
      <InputGroupTextarea placeholder="Ask anything…" aria-label="Message" />
      <InputGroupAddon align="block-end">
        <InputGroupText>Shift + Enter for a new line</InputGroupText>
        <InputGroupButton
          size="icon-xs"
          variant="default"
          className="ml-auto"
          aria-label="Send message"
        >
          <ArrowUpIcon />
        </InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  ),
})`,...k.input.parameters?.docs?.source},description:{story:"A message composer: `InputGroupTextarea` with a `block-end` addon for the toolbar and send\nbutton below the text.\n\n@summary for a message composer with a toolbar and send button",...k.input.parameters?.docs?.description}}},A.input.parameters={...A.input.parameters,docs:{...A.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Block Start",
  render: () => (
    <InputGroup className="w-80">
      <InputGroupInput
        id="input-group-block-email"
        placeholder="you@example.com"
      />
      <InputGroupAddon align="block-start">
        <label htmlFor="input-group-block-email" className="text-foreground">
          Email
        </label>
      </InputGroupAddon>
    </InputGroup>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("textbox", { name: "Email" })).toBeVisible()
  },
})`,...A.input.parameters?.docs?.source},description:{story:`A label above the value inside the border, using a \`block-start\` addon.

@summary when the label belongs inside the field's border`,...A.input.parameters?.docs?.description}}},j.input.parameters={...j.input.parameters,docs:{...j.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Invalid",
  render: () => (
    <Field className="w-80" data-invalid>
      <FieldLabel htmlFor="input-group-invalid-subdomain">Subdomain</FieldLabel>
      <InputGroup>
        <InputGroupInput
          id="input-group-invalid-subdomain"
          defaultValue="acme inc"
          aria-invalid
          aria-describedby="input-group-invalid-subdomain-error"
        />
        <InputGroupAddon align="inline-end">
          <InputGroupText>.example.com</InputGroupText>
        </InputGroupAddon>
      </InputGroup>
      <FieldError id="input-group-invalid-subdomain-error">
        Use letters, digits and dashes only.
      </FieldError>
    </Field>
  ),
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("textbox", { name: "Subdomain" })
    ).toHaveAttribute("aria-invalid", "true")
  },
})`,...j.input.parameters?.docs?.source},description:{story:`Set \`aria-invalid\` on the control: the whole group gets the error border.

@summary when the grouped value fails validation`,...j.input.parameters?.docs?.description}}},M.input.parameters={...M.input.parameters,docs:{...M.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Disabled",
  render: () => (
    <InputGroup className="w-72">
      <InputGroupInput placeholder="Search…" aria-label="Search" disabled />
      <InputGroupAddon>
        <SearchIcon />
      </InputGroupAddon>
    </InputGroup>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("textbox", { name: "Search" })).toBeDisabled()
  },
})`,...M.input.parameters?.docs?.source},description:{story:`Disable the control and the whole group dims.

@summary when the grouped field is locked, such as by plan or role`,...M.input.parameters?.docs?.description}}}})))()}P();export{A as BlockStart,E as Default,M as Disabled,j as Invalid,O as WithButton,D as WithText,k as WithTextarea,N as __namedExportsOrder,T as default};