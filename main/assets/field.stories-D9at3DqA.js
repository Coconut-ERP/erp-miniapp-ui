import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{B as t,S as n,V as r,n as i,r as a}from"./iframe-DaeI-I_N.js";import{r as o,t as s}from"./button-BCLSeW1Q.js";import{a as c,c as l,d as u,i as d,l as f,n as p,o as m,r as h,s as g,t as _,u as v}from"./field-De0DzjYF.js";import{n as y,r as b,t as x}from"./radio-group-D9_UM_7E.js";import{n as S,t as C}from"./input-CHOCQEe1.js";import{n as w,t as T}from"./checkbox-NfLWY-TM.js";import{n as E,t as D}from"./switch-qb104L-7.js";var O,k,A,j,M,N,P,F,I,L,R,z,B,V;function H(){return(H=e((()=>{t(),i(),o(),w(),u(),S(),b(),E(),O=n(),r(),{expect:k}=__STORYBOOK_MODULE_TEST__,A=a.meta({title:`UI/Field`,component:_,subcomponents:{FieldLabel:m,FieldDescription:h,FieldError:d,FieldGroup:c,FieldSet:f,FieldLegend:g,FieldSeparator:l,FieldContent:p,FieldTitle:v},parameters:{docs:{description:{component:"Field lays out one form control with its `FieldLabel`, `FieldDescription` and `FieldError`.\nSet `data-invalid` on the Field (and `aria-invalid` on the control) to turn the label red, and\n`data-disabled` to dim it. `orientation` is `vertical` (label above), `horizontal` (control\nbeside the label, for checkboxes and switches) or `responsive` (horizontal from the `md`\ncontainer width of a `FieldGroup`). Group fields with `FieldGroup`, and related controls with\n`FieldSet` + `FieldLegend`. For a bare label without layout use [Label](?path=/docs/ui-label--docs).\n\n@summary the layout of a form control with its label, description and error"}}}}),j=A.story({name:`Default`,render:()=>(0,O.jsxs)(_,{className:`w-72`,children:[(0,O.jsx)(m,{htmlFor:`field-default-username`,children:`Username`}),(0,O.jsx)(C,{id:`field-default-username`,placeholder:`ada`,"aria-describedby":`field-default-username-help`}),(0,O.jsx)(h,{id:`field-default-username-help`,children:`Choose a unique name of 3 to 20 characters.`})]}),play:async({canvas:e,userEvent:t})=>{let n=e.getByRole(`textbox`,{name:`Username`});await t.type(n,`ada`),await k(n).toHaveValue(`ada`)}}),M=A.story({name:`Form`,render:()=>(0,O.jsx)(`form`,{className:`w-96`,onSubmit:e=>e.preventDefault(),children:(0,O.jsxs)(c,{children:[(0,O.jsxs)(f,{children:[(0,O.jsx)(g,{children:`Shipping address`}),(0,O.jsx)(h,{children:`Where should we send your order?`}),(0,O.jsxs)(c,{children:[(0,O.jsxs)(_,{children:[(0,O.jsx)(m,{htmlFor:`field-form-street`,children:`Street`}),(0,O.jsx)(C,{id:`field-form-street`,autoComplete:`street-address`})]}),(0,O.jsxs)(`div`,{className:`grid grid-cols-2 gap-4`,children:[(0,O.jsxs)(_,{children:[(0,O.jsx)(m,{htmlFor:`field-form-city`,children:`City`}),(0,O.jsx)(C,{id:`field-form-city`,autoComplete:`address-level2`})]}),(0,O.jsxs)(_,{children:[(0,O.jsx)(m,{htmlFor:`field-form-zip`,children:`Postal code`}),(0,O.jsx)(C,{id:`field-form-zip`,autoComplete:`postal-code`})]})]})]})]}),(0,O.jsx)(l,{}),(0,O.jsxs)(_,{orientation:`horizontal`,children:[(0,O.jsx)(T,{id:`field-form-billing`,defaultChecked:!0}),(0,O.jsx)(m,{htmlFor:`field-form-billing`,children:`Use as billing address`})]}),(0,O.jsxs)(_,{orientation:`horizontal`,children:[(0,O.jsx)(s,{type:`submit`,children:`Continue`}),(0,O.jsx)(s,{type:`button`,variant:`outline`,children:`Back`})]})]})})}),N=A.story({name:`Invalid`,render:()=>(0,O.jsxs)(_,{className:`w-72`,"data-invalid":!0,children:[(0,O.jsx)(m,{htmlFor:`field-invalid-email`,children:`Email`}),(0,O.jsx)(C,{id:`field-invalid-email`,type:`email`,defaultValue:`ada@`,"aria-invalid":!0,"aria-describedby":`field-invalid-email-error`}),(0,O.jsx)(d,{id:`field-invalid-email-error`,children:`Enter a complete email address.`})]}),play:async({canvas:e})=>{await k(e.getByRole(`textbox`,{name:`Email`})).toHaveAttribute(`aria-invalid`,`true`),await k(e.getByRole(`alert`)).toHaveTextContent(`Enter a complete email address.`)}}),P=A.story({name:`Multiple Errors`,render:()=>(0,O.jsxs)(_,{className:`w-72`,"data-invalid":!0,children:[(0,O.jsx)(m,{htmlFor:`field-errors-password`,children:`Password`}),(0,O.jsx)(C,{id:`field-errors-password`,type:`password`,defaultValue:`abc`,"aria-invalid":!0,"aria-describedby":`field-errors-password-error`}),(0,O.jsx)(d,{id:`field-errors-password-error`,errors:[{message:`Use at least 8 characters.`},{message:`Include a number.`},{message:`Include a number.`}]})]}),play:async({canvas:e})=>{await k(e.getAllByRole(`listitem`)).toHaveLength(2)}}),F=A.story({name:`Horizontal`,render:()=>(0,O.jsxs)(_,{orientation:`horizontal`,className:`w-80`,children:[(0,O.jsxs)(p,{children:[(0,O.jsx)(m,{htmlFor:`field-horizontal-notifications`,children:`Push notifications`}),(0,O.jsx)(h,{id:`field-horizontal-notifications-help`,children:`Get notified about mentions and replies.`})]}),(0,O.jsx)(D,{id:`field-horizontal-notifications`,"aria-describedby":`field-horizontal-notifications-help`})]})}),I=A.story({name:`Responsive`,render:()=>(0,O.jsx)(c,{className:`max-w-2xl`,children:(0,O.jsxs)(_,{orientation:`responsive`,children:[(0,O.jsxs)(p,{children:[(0,O.jsx)(m,{htmlFor:`field-responsive-name`,children:`Display name`}),(0,O.jsx)(h,{children:`Shown on your profile and in comments.`})]}),(0,O.jsx)(C,{id:`field-responsive-name`,className:`md:w-64`,defaultValue:`Ada Lovelace`})]})})}),L=A.story({name:`Checkbox Group`,render:()=>(0,O.jsxs)(f,{children:[(0,O.jsx)(g,{variant:`label`,children:`Notify me about`}),(0,O.jsx)(h,{children:`We will email you for the selected events.`}),(0,O.jsxs)(c,{"data-slot":`checkbox-group`,children:[(0,O.jsxs)(_,{orientation:`horizontal`,children:[(0,O.jsx)(T,{id:`field-checkbox-comments`,defaultChecked:!0}),(0,O.jsx)(m,{htmlFor:`field-checkbox-comments`,children:`Comments`})]}),(0,O.jsxs)(_,{orientation:`horizontal`,children:[(0,O.jsx)(T,{id:`field-checkbox-mentions`}),(0,O.jsx)(m,{htmlFor:`field-checkbox-mentions`,children:`Mentions`})]})]})]})}),R=A.story({name:`Choice Card`,render:()=>(0,O.jsxs)(f,{className:`w-80`,children:[(0,O.jsx)(g,{variant:`label`,children:`Billing period`}),(0,O.jsxs)(x,{defaultValue:`yearly`,children:[(0,O.jsx)(m,{htmlFor:`field-card-monthly`,children:(0,O.jsxs)(_,{orientation:`horizontal`,children:[(0,O.jsxs)(p,{children:[(0,O.jsx)(v,{children:`Monthly`}),(0,O.jsx)(h,{children:`$12 per month.`})]}),(0,O.jsx)(y,{value:`monthly`,id:`field-card-monthly`})]})}),(0,O.jsx)(m,{htmlFor:`field-card-yearly`,children:(0,O.jsxs)(_,{orientation:`horizontal`,children:[(0,O.jsxs)(p,{children:[(0,O.jsx)(v,{children:`Yearly`}),(0,O.jsx)(h,{children:`$120 per year, two months free.`})]}),(0,O.jsx)(y,{value:`yearly`,id:`field-card-yearly`})]})})]})]}),play:async({canvas:e,userEvent:t})=>{await t.click(e.getByText(`Monthly`)),await k(e.getByRole(`radio`,{name:/Monthly/})).toBeChecked()}}),z=A.story({name:`Separator`,render:()=>(0,O.jsxs)(c,{className:`w-72`,children:[(0,O.jsx)(_,{children:(0,O.jsx)(s,{variant:`outline`,children:`Continue with Google`})}),(0,O.jsx)(l,{children:`Or`}),(0,O.jsxs)(_,{children:[(0,O.jsx)(m,{htmlFor:`field-separator-email`,children:`Email`}),(0,O.jsx)(C,{id:`field-separator-email`,type:`email`})]})]})}),B=A.story({name:`Disabled`,render:()=>(0,O.jsxs)(_,{className:`w-72`,"data-disabled":!0,children:[(0,O.jsx)(m,{htmlFor:`field-disabled-plan`,children:`Plan`}),(0,O.jsx)(C,{id:`field-disabled-plan`,defaultValue:`Enterprise`,disabled:!0}),(0,O.jsx)(h,{children:`Contact your admin to change the plan.`})]}),play:async({canvas:e})=>{await k(e.getByRole(`textbox`,{name:`Plan`})).toBeDisabled()}}),V=[`Default`,`Form`,`Invalid`,`MultipleErrors`,`Horizontal`,`Responsive`,`CheckboxGroup`,`ChoiceCard`,`Separator`,`Disabled`],j.input.parameters={...j.input.parameters,docs:{...j.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Default",
  render: () => (
    <Field className="w-72">
      <FieldLabel htmlFor="field-default-username">Username</FieldLabel>
      <Input
        id="field-default-username"
        placeholder="ada"
        aria-describedby="field-default-username-help"
      />
      <FieldDescription id="field-default-username-help">
        Choose a unique name of 3 to 20 characters.
      </FieldDescription>
    </Field>
  ),
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: "Username" })
    await userEvent.type(input, "ada")
    await expect(input).toHaveValue("ada")
  },
})`,...j.input.parameters?.docs?.source},description:{story:`The basic vertical field: label, control and a help text.

@summary for any labelled form control with help text`,...j.input.parameters?.docs?.description}}},M.input.parameters={...M.input.parameters,docs:{...M.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Form",
  render: () => (
    <form className="w-96" onSubmit={(event) => event.preventDefault()}>
      <FieldGroup>
        <FieldSet>
          <FieldLegend>Shipping address</FieldLegend>
          <FieldDescription>Where should we send your order?</FieldDescription>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="field-form-street">Street</FieldLabel>
              <Input id="field-form-street" autoComplete="street-address" />
            </Field>
            <div className="grid grid-cols-2 gap-4">
              <Field>
                <FieldLabel htmlFor="field-form-city">City</FieldLabel>
                <Input id="field-form-city" autoComplete="address-level2" />
              </Field>
              <Field>
                <FieldLabel htmlFor="field-form-zip">Postal code</FieldLabel>
                <Input id="field-form-zip" autoComplete="postal-code" />
              </Field>
            </div>
          </FieldGroup>
        </FieldSet>
        <FieldSeparator />
        <Field orientation="horizontal">
          <Checkbox id="field-form-billing" defaultChecked />
          <FieldLabel htmlFor="field-form-billing">
            Use as billing address
          </FieldLabel>
        </Field>
        <Field orientation="horizontal">
          <Button type="submit">Continue</Button>
          <Button type="button" variant="outline">
            Back
          </Button>
        </Field>
      </FieldGroup>
    </form>
  ),
})`,...M.input.parameters?.docs?.source},description:{story:"A whole form: `FieldSet` and `FieldLegend` for a section, `FieldGroup` to space the fields,\n`FieldSeparator` between sections and a submit Button in a horizontal Field.\n\n@summary to lay out a whole form with sections and a submit button",...M.input.parameters?.docs?.description}}},N.input.parameters={...N.input.parameters,docs:{...N.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Invalid",
  render: () => (
    <Field className="w-72" data-invalid>
      <FieldLabel htmlFor="field-invalid-email">Email</FieldLabel>
      <Input
        id="field-invalid-email"
        type="email"
        defaultValue="ada@"
        aria-invalid
        aria-describedby="field-invalid-email-error"
      />
      <FieldError id="field-invalid-email-error">
        Enter a complete email address.
      </FieldError>
    </Field>
  ),
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("textbox", { name: "Email" })
    ).toHaveAttribute("aria-invalid", "true")
    await expect(canvas.getByRole("alert")).toHaveTextContent(
      "Enter a complete email address."
    )
  },
})`,...N.input.parameters?.docs?.source},description:{story:'After validation fails: `data-invalid` on the Field, `aria-invalid` on the control and the\nmessage in `FieldError` (rendered as `role="alert"`).\n\n@summary when a value fails validation and users must fix it',...N.input.parameters?.docs?.description}}},P.input.parameters={...P.input.parameters,docs:{...P.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Multiple Errors",
  render: () => (
    <Field className="w-72" data-invalid>
      <FieldLabel htmlFor="field-errors-password">Password</FieldLabel>
      <Input
        id="field-errors-password"
        type="password"
        defaultValue="abc"
        aria-invalid
        aria-describedby="field-errors-password-error"
      />
      <FieldError
        id="field-errors-password-error"
        errors={[
          { message: "Use at least 8 characters." },
          { message: "Include a number." },
          { message: "Include a number." },
        ]}
      />
    </Field>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole("listitem")).toHaveLength(2)
  },
})`,...P.input.parameters?.docs?.source},description:{story:"Pass validator output to `errors`: duplicates are removed and several messages become a list.\nThis fits form libraries that return `{ message }` objects.\n\n@summary when a validator returns several messages for one field",...P.input.parameters?.docs?.description}}},F.input.parameters={...F.input.parameters,docs:{...F.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Horizontal",
  render: () => (
    <Field orientation="horizontal" className="w-80">
      <FieldContent>
        <FieldLabel htmlFor="field-horizontal-notifications">
          Push notifications
        </FieldLabel>
        <FieldDescription id="field-horizontal-notifications-help">
          Get notified about mentions and replies.
        </FieldDescription>
      </FieldContent>
      <Switch
        id="field-horizontal-notifications"
        aria-describedby="field-horizontal-notifications-help"
      />
    </Field>
  ),
})`,...F.input.parameters?.docs?.source},description:{story:'`orientation="horizontal"` puts the control beside its label, for checkboxes and switches.\nWrap label and description in `FieldContent` to stack them.\n\n@summary for checkboxes and switches that sit beside their label',...F.input.parameters?.docs?.description}}},I.input.parameters={...I.input.parameters,docs:{...I.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Responsive",
  render: () => (
    <FieldGroup className="max-w-2xl">
      <Field orientation="responsive">
        <FieldContent>
          <FieldLabel htmlFor="field-responsive-name">Display name</FieldLabel>
          <FieldDescription>
            Shown on your profile and in comments.
          </FieldDescription>
        </FieldContent>
        <Input
          id="field-responsive-name"
          className="md:w-64"
          defaultValue="Ada Lovelace"
        />
      </Field>
    </FieldGroup>
  ),
})`,...I.input.parameters?.docs?.source},description:{story:'`orientation="responsive"` stacks on narrow containers and goes horizontal once the parent\n`FieldGroup` is at least `md` wide, for settings pages that also render in a sidebar.\n\n@summary for settings forms that render in both narrow and wide containers',...I.input.parameters?.docs?.description}}},L.input.parameters={...L.input.parameters,docs:{...L.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Checkbox Group",
  render: () => (
    <FieldSet>
      <FieldLegend variant="label">Notify me about</FieldLegend>
      <FieldDescription>
        We will email you for the selected events.
      </FieldDescription>
      <FieldGroup data-slot="checkbox-group">
        <Field orientation="horizontal">
          <Checkbox id="field-checkbox-comments" defaultChecked />
          <FieldLabel htmlFor="field-checkbox-comments">Comments</FieldLabel>
        </Field>
        <Field orientation="horizontal">
          <Checkbox id="field-checkbox-mentions" />
          <FieldLabel htmlFor="field-checkbox-mentions">Mentions</FieldLabel>
        </Field>
      </FieldGroup>
    </FieldSet>
  ),
})`,...L.input.parameters?.docs?.source},description:{story:"A set of related choices: `FieldSet` + `FieldLegend` name the group, each option is a\nhorizontal Field.\n\n@summary for a set of related choices under one name",...L.input.parameters?.docs?.description}}},R.input.parameters={...R.input.parameters,docs:{...R.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Choice Card",
  render: () => (
    <FieldSet className="w-80">
      <FieldLegend variant="label">Billing period</FieldLegend>
      <RadioGroup defaultValue="yearly">
        <FieldLabel htmlFor="field-card-monthly">
          <Field orientation="horizontal">
            <FieldContent>
              <FieldTitle>Monthly</FieldTitle>
              <FieldDescription>$12 per month.</FieldDescription>
            </FieldContent>
            <RadioGroupItem value="monthly" id="field-card-monthly" />
          </Field>
        </FieldLabel>
        <FieldLabel htmlFor="field-card-yearly">
          <Field orientation="horizontal">
            <FieldContent>
              <FieldTitle>Yearly</FieldTitle>
              <FieldDescription>
                $120 per year, two months free.
              </FieldDescription>
            </FieldContent>
            <RadioGroupItem value="yearly" id="field-card-yearly" />
          </Field>
        </FieldLabel>
      </RadioGroup>
    </FieldSet>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText("Monthly"))
    await expect(canvas.getByRole("radio", { name: /Monthly/ })).toBeChecked()
  },
})`,...R.input.parameters?.docs?.source},description:{story:"A `FieldLabel` that wraps a whole Field becomes a selectable card; use `FieldTitle` for the\ncard heading so there is only one `<label>`.\n\n@summary for a prominent choice, such as a plan, shown as cards",...R.input.parameters?.docs?.description}}},z.input.parameters={...z.input.parameters,docs:{...z.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Separator",
  render: () => (
    <FieldGroup className="w-72">
      <Field>
        <Button variant="outline">Continue with Google</Button>
      </Field>
      <FieldSeparator>Or</FieldSeparator>
      <Field>
        <FieldLabel htmlFor="field-separator-email">Email</FieldLabel>
        <Input id="field-separator-email" type="email" />
      </Field>
    </FieldGroup>
  ),
})`,...z.input.parameters?.docs?.source},description:{story:`\`FieldSeparator\` with text splits alternatives, such as social sign-in versus email.

@summary to split alternative ways to fill a form, such as social vs. email`,...z.input.parameters?.docs?.description}}},B.input.parameters={...B.input.parameters,docs:{...B.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Disabled",
  render: () => (
    <Field className="w-72" data-disabled>
      <FieldLabel htmlFor="field-disabled-plan">Plan</FieldLabel>
      <Input id="field-disabled-plan" defaultValue="Enterprise" disabled />
      <FieldDescription>
        Contact your admin to change the plan.
      </FieldDescription>
    </Field>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("textbox", { name: "Plan" })).toBeDisabled()
  },
})`,...B.input.parameters?.docs?.source},description:{story:`\`data-disabled\` on the Field dims the label together with the disabled control.

@summary when a field is locked, such as by plan or role`,...B.input.parameters?.docs?.description}}}})))()}H();export{L as CheckboxGroup,R as ChoiceCard,j as Default,B as Disabled,M as Form,F as Horizontal,N as Invalid,P as MultipleErrors,I as Responsive,z as Separator,V as __namedExportsOrder,A as default};