import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{B as t,S as n,V as r,n as i,r as a}from"./iframe-jjVPm5WF.js";import{n as o,r as s,t as c}from"./radio-group-BmEvxNtB.js";import{d as l,i as u,l as d,n as f,o as p,r as m,s as h,t as g}from"./field-iw7Gyxbg.js";var _,v,y,b,x,S,C,w,T,E;function D(){return(D=e((()=>{t(),i(),l(),s(),_=n(),r(),{expect:v,fn:y}=__STORYBOOK_MODULE_TEST__,b=a.meta({title:`UI/Radio Group`,component:c,subcomponents:{RadioGroupItem:o},parameters:{docs:{description:{component:"Radio Group picks exactly one option out of a short, visible list (2 to ~5 options).\nWrap it in a `FieldSet` with a `FieldLegend` and give each `RadioGroupItem` a `FieldLabel`\n(see [Field](?path=/docs/ui-field--docs)). For many options use\n[Native Select](?path=/docs/ui-native-select--docs); for independent yes/no options use\n[Checkbox](?path=/docs/ui-checkbox--docs); for a compact segmented control use\n[Toggle Group](?path=/docs/ui-toggle-group--docs).\n\n@summary a single choice out of a short visible list"}}}}),x=b.story({name:`Default`,args:{onValueChange:y()},render:e=>(0,_.jsxs)(d,{children:[(0,_.jsx)(h,{variant:`label`,children:`Delivery`}),(0,_.jsxs)(c,{defaultValue:`standard`,...e,children:[(0,_.jsxs)(g,{orientation:`horizontal`,children:[(0,_.jsx)(o,{value:`standard`,id:`radio-default-standard`}),(0,_.jsx)(p,{htmlFor:`radio-default-standard`,children:`Standard`})]}),(0,_.jsxs)(g,{orientation:`horizontal`,children:[(0,_.jsx)(o,{value:`express`,id:`radio-default-express`}),(0,_.jsx)(p,{htmlFor:`radio-default-express`,children:`Express`})]}),(0,_.jsxs)(g,{orientation:`horizontal`,children:[(0,_.jsx)(o,{value:`pickup`,id:`radio-default-pickup`}),(0,_.jsx)(p,{htmlFor:`radio-default-pickup`,children:`Pick up in store`})]})]})]}),play:async({canvas:e,userEvent:t,args:n})=>{await v(e.getByRole(`radio`,{name:`Standard`})).toBeChecked(),await t.click(e.getByRole(`radio`,{name:`Express`})),await v(e.getByRole(`radio`,{name:`Express`})).toBeChecked(),await v(e.getByRole(`radio`,{name:`Standard`})).not.toBeChecked(),await v(n.onValueChange).toHaveBeenCalledOnce()}}),S=b.story({name:`With Description`,render:()=>(0,_.jsxs)(d,{className:`w-80`,children:[(0,_.jsx)(h,{variant:`label`,children:`Plan`}),(0,_.jsxs)(c,{defaultValue:`pro`,children:[(0,_.jsxs)(g,{orientation:`horizontal`,children:[(0,_.jsx)(o,{value:`free`,id:`radio-description-free`}),(0,_.jsxs)(f,{children:[(0,_.jsx)(p,{htmlFor:`radio-description-free`,children:`Free`}),(0,_.jsx)(m,{children:`For personal projects, up to 3 members.`})]})]}),(0,_.jsxs)(g,{orientation:`horizontal`,children:[(0,_.jsx)(o,{value:`pro`,id:`radio-description-pro`}),(0,_.jsxs)(f,{children:[(0,_.jsx)(p,{htmlFor:`radio-description-pro`,children:`Pro`}),(0,_.jsx)(m,{children:`For teams, unlimited members.`})]})]})]})]})}),C=b.story({name:`Choice Cards`,render:()=>(0,_.jsxs)(d,{className:`w-80`,children:[(0,_.jsx)(h,{variant:`label`,children:`Compute`}),(0,_.jsxs)(c,{defaultValue:`cpu`,children:[(0,_.jsx)(p,{htmlFor:`radio-cards-cpu`,children:(0,_.jsxs)(g,{orientation:`horizontal`,children:[(0,_.jsxs)(f,{children:[(0,_.jsx)(`span`,{children:`CPU`}),(0,_.jsx)(m,{children:`General workloads.`})]}),(0,_.jsx)(o,{value:`cpu`,id:`radio-cards-cpu`})]})}),(0,_.jsx)(p,{htmlFor:`radio-cards-gpu`,children:(0,_.jsxs)(g,{orientation:`horizontal`,children:[(0,_.jsxs)(f,{children:[(0,_.jsx)(`span`,{children:`GPU`}),(0,_.jsx)(m,{children:`Training and inference.`})]}),(0,_.jsx)(o,{value:`gpu`,id:`radio-cards-gpu`})]})})]})]})}),w=b.story({name:`Invalid`,render:()=>(0,_.jsxs)(d,{children:[(0,_.jsx)(h,{variant:`label`,children:`Size`}),(0,_.jsxs)(c,{"aria-describedby":`radio-invalid-error`,children:[(0,_.jsxs)(g,{orientation:`horizontal`,"data-invalid":!0,children:[(0,_.jsx)(o,{value:`s`,id:`radio-invalid-s`,"aria-invalid":!0}),(0,_.jsx)(p,{htmlFor:`radio-invalid-s`,children:`Small`})]}),(0,_.jsxs)(g,{orientation:`horizontal`,"data-invalid":!0,children:[(0,_.jsx)(o,{value:`m`,id:`radio-invalid-m`,"aria-invalid":!0}),(0,_.jsx)(p,{htmlFor:`radio-invalid-m`,children:`Medium`})]})]}),(0,_.jsx)(u,{id:`radio-invalid-error`,children:`Pick a size.`})]}),play:async({canvas:e})=>{await v(e.getByRole(`radio`,{name:`Small`})).toHaveAttribute(`aria-invalid`,`true`)}}),T=b.story({name:`Disabled`,render:()=>(0,_.jsxs)(d,{children:[(0,_.jsx)(h,{variant:`label`,children:`Region`}),(0,_.jsxs)(c,{defaultValue:`eu`,children:[(0,_.jsxs)(g,{orientation:`horizontal`,children:[(0,_.jsx)(o,{value:`eu`,id:`radio-disabled-eu`}),(0,_.jsx)(p,{htmlFor:`radio-disabled-eu`,children:`Europe`})]}),(0,_.jsxs)(g,{orientation:`horizontal`,"data-disabled":!0,children:[(0,_.jsx)(o,{value:`us`,id:`radio-disabled-us`,disabled:!0}),(0,_.jsx)(p,{htmlFor:`radio-disabled-us`,children:`United States (full)`})]})]})]}),play:async({canvas:e})=>{await v(e.getByRole(`radio`,{name:`United States (full)`})).toHaveAttribute(`aria-disabled`,`true`)}}),E=[`Default`,`WithDescription`,`ChoiceCards`,`Invalid`,`Disabled`],x.input.parameters={...x.input.parameters,docs:{...x.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Default",
  args: { onValueChange: fn() },
  render: (args) => (
    <FieldSet>
      <FieldLegend variant="label">Delivery</FieldLegend>
      <RadioGroup defaultValue="standard" {...args}>
        <Field orientation="horizontal">
          <RadioGroupItem value="standard" id="radio-default-standard" />
          <FieldLabel htmlFor="radio-default-standard">Standard</FieldLabel>
        </Field>
        <Field orientation="horizontal">
          <RadioGroupItem value="express" id="radio-default-express" />
          <FieldLabel htmlFor="radio-default-express">Express</FieldLabel>
        </Field>
        <Field orientation="horizontal">
          <RadioGroupItem value="pickup" id="radio-default-pickup" />
          <FieldLabel htmlFor="radio-default-pickup">
            Pick up in store
          </FieldLabel>
        </Field>
      </RadioGroup>
    </FieldSet>
  ),
  play: async ({ canvas, userEvent, args }) => {
    await expect(canvas.getByRole("radio", { name: "Standard" })).toBeChecked()
    await userEvent.click(canvas.getByRole("radio", { name: "Express" }))
    await expect(canvas.getByRole("radio", { name: "Express" })).toBeChecked()
    await expect(
      canvas.getByRole("radio", { name: "Standard" })
    ).not.toBeChecked()
    await expect(args.onValueChange).toHaveBeenCalledOnce()
  },
})`,...x.input.parameters?.docs?.source},description:{story:`A required single choice with a sensible default, such as a plan or a delivery speed.

@summary for a required single choice with a sensible default`,...x.input.parameters?.docs?.description}}},S.input.parameters={...S.input.parameters,docs:{...S.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "With Description",
  render: () => (
    <FieldSet className="w-80">
      <FieldLegend variant="label">Plan</FieldLegend>
      <RadioGroup defaultValue="pro">
        <Field orientation="horizontal">
          <RadioGroupItem value="free" id="radio-description-free" />
          <FieldContent>
            <FieldLabel htmlFor="radio-description-free">Free</FieldLabel>
            <FieldDescription>
              For personal projects, up to 3 members.
            </FieldDescription>
          </FieldContent>
        </Field>
        <Field orientation="horizontal">
          <RadioGroupItem value="pro" id="radio-description-pro" />
          <FieldContent>
            <FieldLabel htmlFor="radio-description-pro">Pro</FieldLabel>
            <FieldDescription>For teams, unlimited members.</FieldDescription>
          </FieldContent>
        </Field>
      </RadioGroup>
    </FieldSet>
  ),
})`,...S.input.parameters?.docs?.source},description:{story:`When options need explaining, put a description under each label in a \`FieldContent\`.

@summary when the options need explaining, such as plans`,...S.input.parameters?.docs?.description}}},C.input.parameters={...C.input.parameters,docs:{...C.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Choice Cards",
  render: () => (
    <FieldSet className="w-80">
      <FieldLegend variant="label">Compute</FieldLegend>
      <RadioGroup defaultValue="cpu">
        <FieldLabel htmlFor="radio-cards-cpu">
          <Field orientation="horizontal">
            <FieldContent>
              <span>CPU</span>
              <FieldDescription>General workloads.</FieldDescription>
            </FieldContent>
            <RadioGroupItem value="cpu" id="radio-cards-cpu" />
          </Field>
        </FieldLabel>
        <FieldLabel htmlFor="radio-cards-gpu">
          <Field orientation="horizontal">
            <FieldContent>
              <span>GPU</span>
              <FieldDescription>Training and inference.</FieldDescription>
            </FieldContent>
            <RadioGroupItem value="gpu" id="radio-cards-gpu" />
          </Field>
        </FieldLabel>
      </RadioGroup>
    </FieldSet>
  ),
})`,...C.input.parameters?.docs?.source},description:{story:"Bigger click targets for a prominent choice: wrap each `Field` in a `FieldLabel` to get a\nbordered card that highlights when selected.\n\n@summary for a prominent choice that deserves big click targets",...C.input.parameters?.docs?.description}}},w.input.parameters={...w.input.parameters,docs:{...w.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Invalid",
  render: () => (
    <FieldSet>
      <FieldLegend variant="label">Size</FieldLegend>
      <RadioGroup aria-describedby="radio-invalid-error">
        <Field orientation="horizontal" data-invalid>
          <RadioGroupItem value="s" id="radio-invalid-s" aria-invalid />
          <FieldLabel htmlFor="radio-invalid-s">Small</FieldLabel>
        </Field>
        <Field orientation="horizontal" data-invalid>
          <RadioGroupItem value="m" id="radio-invalid-m" aria-invalid />
          <FieldLabel htmlFor="radio-invalid-m">Medium</FieldLabel>
        </Field>
      </RadioGroup>
      <FieldError id="radio-invalid-error">Pick a size.</FieldError>
    </FieldSet>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("radio", { name: "Small" })).toHaveAttribute(
      "aria-invalid",
      "true"
    )
  },
})`,...w.input.parameters?.docs?.source},description:{story:"No option chosen on submit: set `aria-invalid` on the items and explain in a `FieldError`.\n\n@summary when no option was chosen on submit",...w.input.parameters?.docs?.description}}},T.input.parameters={...T.input.parameters,docs:{...T.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Disabled",
  render: () => (
    <FieldSet>
      <FieldLegend variant="label">Region</FieldLegend>
      <RadioGroup defaultValue="eu">
        <Field orientation="horizontal">
          <RadioGroupItem value="eu" id="radio-disabled-eu" />
          <FieldLabel htmlFor="radio-disabled-eu">Europe</FieldLabel>
        </Field>
        <Field orientation="horizontal" data-disabled>
          <RadioGroupItem value="us" id="radio-disabled-us" disabled />
          <FieldLabel htmlFor="radio-disabled-us">
            United States (full)
          </FieldLabel>
        </Field>
      </RadioGroup>
    </FieldSet>
  ),
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("radio", { name: "United States (full)" })
    ).toHaveAttribute("aria-disabled", "true")
  },
})`,...T.input.parameters?.docs?.source},description:{story:`Disable a single option that is unavailable, or the whole group with \`disabled\`.

@summary when an option is unavailable, such as locked by plan`,...T.input.parameters?.docs?.description}}}})))()}D();export{C as ChoiceCards,x as Default,T as Disabled,w as Invalid,S as WithDescription,E as __namedExportsOrder,b as default};