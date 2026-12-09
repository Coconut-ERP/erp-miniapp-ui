import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{B as t,S as n,V as r,n as i,r as a}from"./iframe-kAvd67qV.js";import{d as o,i as s,o as c,t as l}from"./field-L2buKNsP.js";import{i as u,n as d,r as f,t as p}from"./native-select-HcjkWFtm.js";var m,h,g,_,v,y,b,x,S,C,w;function T(){return(T=e((()=>{t(),i(),o(),u(),m=n(),r(),{expect:h,fn:g}=__STORYBOOK_MODULE_TEST__,_=a.meta({title:`UI/Native Select`,component:p,subcomponents:{NativeSelectOption:f,NativeSelectOptGroup:d},parameters:{docs:{description:{component:`Native Select is a styled browser \`<select>\`: one value from a list, with the platform's own
picker (best on mobile and in plain forms, works without JavaScript). Label it with
[Field](?path=/docs/ui-field--docs) and \`FieldLabel\`. For a short list that should stay
visible use [Radio Group](?path=/docs/ui-radio-group--docs).
Use [Select](?path=/docs/ui-select--docs) instead when the popup must match the app's styling or show rich items.

@summary a styled browser select for one value from a list`}}}}),v=_.story({name:`Default`,args:{onChange:g()},render:e=>(0,m.jsxs)(l,{className:`w-64`,children:[(0,m.jsx)(c,{htmlFor:`native-select-default-role`,children:`Role`}),(0,m.jsxs)(p,{id:`native-select-default-role`,defaultValue:`viewer`,...e,children:[(0,m.jsx)(f,{value:`viewer`,children:`Viewer`}),(0,m.jsx)(f,{value:`editor`,children:`Editor`}),(0,m.jsx)(f,{value:`admin`,children:`Admin`})]})]}),play:async({canvas:e,userEvent:t,args:n})=>{let r=e.getByRole(`combobox`,{name:`Role`});await h(r).toHaveValue(`viewer`),await t.selectOptions(r,`editor`),await h(r).toHaveValue(`editor`),await h(n.onChange).toHaveBeenCalledOnce()}}),y=_.story({name:`With Groups`,render:()=>(0,m.jsxs)(l,{className:`w-64`,children:[(0,m.jsx)(c,{htmlFor:`native-select-groups-timezone`,children:`Time zone`}),(0,m.jsxs)(p,{id:`native-select-groups-timezone`,defaultValue:`europe-berlin`,children:[(0,m.jsxs)(d,{label:`Europe`,children:[(0,m.jsx)(f,{value:`europe-london`,children:`London`}),(0,m.jsx)(f,{value:`europe-berlin`,children:`Berlin`})]}),(0,m.jsxs)(d,{label:`America`,children:[(0,m.jsx)(f,{value:`america-new-york`,children:`New York`}),(0,m.jsx)(f,{value:`america-los-angeles`,children:`Los Angeles`})]})]})]})}),b=_.story({name:`With Placeholder`,render:()=>(0,m.jsxs)(l,{className:`w-64`,children:[(0,m.jsx)(c,{htmlFor:`native-select-placeholder-size`,children:`Size`}),(0,m.jsxs)(p,{id:`native-select-placeholder-size`,defaultValue:``,children:[(0,m.jsx)(f,{value:``,disabled:!0,children:`Choose a size`}),(0,m.jsx)(f,{value:`s`,children:`Small`}),(0,m.jsx)(f,{value:`m`,children:`Medium`}),(0,m.jsx)(f,{value:`l`,children:`Large`})]})]})}),x=_.story({name:`Sizes`,render:()=>(0,m.jsxs)(`div`,{className:`flex items-end gap-4`,children:[(0,m.jsxs)(l,{className:`w-40`,children:[(0,m.jsx)(c,{htmlFor:`native-select-sizes-sm`,children:`Small`}),(0,m.jsxs)(p,{id:`native-select-sizes-sm`,size:`sm`,children:[(0,m.jsx)(f,{value:`10`,children:`10 per page`}),(0,m.jsx)(f,{value:`25`,children:`25 per page`})]})]}),(0,m.jsxs)(l,{className:`w-40`,children:[(0,m.jsx)(c,{htmlFor:`native-select-sizes-default`,children:`Default`}),(0,m.jsxs)(p,{id:`native-select-sizes-default`,size:`default`,children:[(0,m.jsx)(f,{value:`10`,children:`10 per page`}),(0,m.jsx)(f,{value:`25`,children:`25 per page`})]})]})]})}),S=_.story({name:`Invalid`,render:()=>(0,m.jsxs)(l,{className:`w-64`,"data-invalid":!0,children:[(0,m.jsx)(c,{htmlFor:`native-select-invalid-country`,children:`Country`}),(0,m.jsxs)(p,{id:`native-select-invalid-country`,defaultValue:``,"aria-invalid":!0,"aria-describedby":`native-select-invalid-country-error`,children:[(0,m.jsx)(f,{value:``,disabled:!0,children:`Choose a country`}),(0,m.jsx)(f,{value:`de`,children:`Germany`}),(0,m.jsx)(f,{value:`fr`,children:`France`})]}),(0,m.jsx)(s,{id:`native-select-invalid-country-error`,children:`Choose your country.`})]}),play:async({canvas:e})=>{await h(e.getByRole(`combobox`,{name:`Country`})).toHaveAttribute(`aria-invalid`,`true`)}}),C=_.story({name:`Disabled`,render:()=>(0,m.jsxs)(l,{className:`w-64`,"data-disabled":!0,children:[(0,m.jsx)(c,{htmlFor:`native-select-disabled-currency`,children:`Currency`}),(0,m.jsxs)(p,{id:`native-select-disabled-currency`,defaultValue:`eur`,disabled:!0,children:[(0,m.jsx)(f,{value:`eur`,children:`EUR`}),(0,m.jsx)(f,{value:`usd`,children:`USD`})]})]}),play:async({canvas:e})=>{await h(e.getByRole(`combobox`,{name:`Currency`})).toBeDisabled()}}),w=[`Default`,`WithGroups`,`WithPlaceholder`,`Sizes`,`Invalid`,`Disabled`],v.input.parameters={...v.input.parameters,docs:{...v.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Default",
  args: { onChange: fn() },
  render: (args) => (
    <Field className="w-64">
      <FieldLabel htmlFor="native-select-default-role">Role</FieldLabel>
      <NativeSelect
        id="native-select-default-role"
        defaultValue="viewer"
        {...args}
      >
        <NativeSelectOption value="viewer">Viewer</NativeSelectOption>
        <NativeSelectOption value="editor">Editor</NativeSelectOption>
        <NativeSelectOption value="admin">Admin</NativeSelectOption>
      </NativeSelect>
    </Field>
  ),
  play: async ({ canvas, userEvent, args }) => {
    const select = canvas.getByRole("combobox", { name: "Role" })
    await expect(select).toHaveValue("viewer")
    await userEvent.selectOptions(select, "editor")
    await expect(select).toHaveValue("editor")
    await expect(args.onChange).toHaveBeenCalledOnce()
  },
})`,...v.input.parameters?.docs?.source},description:{story:`One value from a list, such as a country or a role.

@summary for one value from a short list in a plain form, such as a role`,...v.input.parameters?.docs?.description}}},y.input.parameters={...y.input.parameters,docs:{...y.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "With Groups",
  render: () => (
    <Field className="w-64">
      <FieldLabel htmlFor="native-select-groups-timezone">Time zone</FieldLabel>
      <NativeSelect
        id="native-select-groups-timezone"
        defaultValue="europe-berlin"
      >
        <NativeSelectOptGroup label="Europe">
          <NativeSelectOption value="europe-london">London</NativeSelectOption>
          <NativeSelectOption value="europe-berlin">Berlin</NativeSelectOption>
        </NativeSelectOptGroup>
        <NativeSelectOptGroup label="America">
          <NativeSelectOption value="america-new-york">
            New York
          </NativeSelectOption>
          <NativeSelectOption value="america-los-angeles">
            Los Angeles
          </NativeSelectOption>
        </NativeSelectOptGroup>
      </NativeSelect>
    </Field>
  ),
})`,...y.input.parameters?.docs?.source},description:{story:`\`NativeSelectOptGroup\` groups a long list under headings, such as time zones by region.

@summary when a long list falls into groups, such as time zones by region`,...y.input.parameters?.docs?.description}}},b.input.parameters={...b.input.parameters,docs:{...b.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "With Placeholder",
  render: () => (
    <Field className="w-64">
      <FieldLabel htmlFor="native-select-placeholder-size">Size</FieldLabel>
      <NativeSelect id="native-select-placeholder-size" defaultValue="">
        <NativeSelectOption value="" disabled>
          Choose a size
        </NativeSelectOption>
        <NativeSelectOption value="s">Small</NativeSelectOption>
        <NativeSelectOption value="m">Medium</NativeSelectOption>
        <NativeSelectOption value="l">Large</NativeSelectOption>
      </NativeSelect>
    </Field>
  ),
})`,...b.input.parameters?.docs?.source},description:{story:`A placeholder option with an empty value forces an explicit choice instead of a default.

@summary when users must make an explicit choice instead of a default`,...b.input.parameters?.docs?.description}}},x.input.parameters={...x.input.parameters,docs:{...x.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Sizes",
  render: () => (
    <div className="flex items-end gap-4">
      <Field className="w-40">
        <FieldLabel htmlFor="native-select-sizes-sm">Small</FieldLabel>
        <NativeSelect id="native-select-sizes-sm" size="sm">
          <NativeSelectOption value="10">10 per page</NativeSelectOption>
          <NativeSelectOption value="25">25 per page</NativeSelectOption>
        </NativeSelect>
      </Field>
      <Field className="w-40">
        <FieldLabel htmlFor="native-select-sizes-default">Default</FieldLabel>
        <NativeSelect id="native-select-sizes-default" size="default">
          <NativeSelectOption value="10">10 per page</NativeSelectOption>
          <NativeSelectOption value="25">25 per page</NativeSelectOption>
        </NativeSelect>
      </Field>
    </div>
  ),
})`,...x.input.parameters?.docs?.source},description:{story:'`size="sm"` for dense filters and toolbars; `default` in forms.\n\n@summary to match the density: sm in filters and toolbars',...x.input.parameters?.docs?.description}}},S.input.parameters={...S.input.parameters,docs:{...S.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Invalid",
  render: () => (
    <Field className="w-64" data-invalid>
      <FieldLabel htmlFor="native-select-invalid-country">Country</FieldLabel>
      <NativeSelect
        id="native-select-invalid-country"
        defaultValue=""
        aria-invalid
        aria-describedby="native-select-invalid-country-error"
      >
        <NativeSelectOption value="" disabled>
          Choose a country
        </NativeSelectOption>
        <NativeSelectOption value="de">Germany</NativeSelectOption>
        <NativeSelectOption value="fr">France</NativeSelectOption>
      </NativeSelect>
      <FieldError id="native-select-invalid-country-error">
        Choose your country.
      </FieldError>
    </Field>
  ),
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("combobox", { name: "Country" })
    ).toHaveAttribute("aria-invalid", "true")
  },
})`,...S.input.parameters?.docs?.source},description:{story:"No valid choice on submit: set `aria-invalid` and explain in a `FieldError`.\n\n@summary when no valid choice was made on submit",...S.input.parameters?.docs?.description}}},C.input.parameters={...C.input.parameters,docs:{...C.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Disabled",
  render: () => (
    <Field className="w-64" data-disabled>
      <FieldLabel htmlFor="native-select-disabled-currency">
        Currency
      </FieldLabel>
      <NativeSelect
        id="native-select-disabled-currency"
        defaultValue="eur"
        disabled
      >
        <NativeSelectOption value="eur">EUR</NativeSelectOption>
        <NativeSelectOption value="usd">USD</NativeSelectOption>
      </NativeSelect>
    </Field>
  ),
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("combobox", { name: "Currency" })
    ).toBeDisabled()
  },
})`,...C.input.parameters?.docs?.source},description:{story:`A choice that is fixed right now, for example a currency set by the account.

@summary when the choice is locked, such as a currency set by the account`,...C.input.parameters?.docs?.description}}}})))()}T();export{v as Default,C as Disabled,S as Invalid,x as Sizes,y as WithGroups,b as WithPlaceholder,w as __namedExportsOrder,_ as default};