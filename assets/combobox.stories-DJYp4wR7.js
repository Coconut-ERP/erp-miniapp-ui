import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{B as t,S as n,V as r,n as i,r as a}from"./iframe-jjVPm5WF.js";import{a as o,c as s,d as c,f as l,h as u,i as d,l as f,m as p,n as m,o as h,p as g,r as _,s as v,t as y,u as b}from"./combobox-D4nk9A2j.js";import{d as x,o as S,t as C}from"./field-iw7Gyxbg.js";var w,T,E,D,O,k,A,j,M,N,P,F;function I(){return(I=e((()=>{t(),i(),x(),p(),w=n(),r(),{expect:T,fn:E,screen:D,waitFor:O}=__STORYBOOK_MODULE_TEST__,k=a.meta({title:`UI/Combobox`,component:y,subcomponents:{ComboboxInput:s,ComboboxContent:o,ComboboxList:c,ComboboxItem:f,ComboboxEmpty:h,ComboboxGroup:v,ComboboxLabel:b,ComboboxSeparator:l,ComboboxChips:_,ComboboxChip:m,ComboboxChipsInput:d,ComboboxValue:g},parameters:{docs:{description:{component:"Combobox is a text input that filters a list as the user types, then picks one or more values.\nPass the options as `items` to `Combobox`, render them in `ComboboxList` with a function child,\nand add `ComboboxEmpty` for the no-match case. Use `multiple` with `ComboboxChips` for tags.\nFor a short list without typing use [Select](?path=/docs/ui-select--docs); for a menu of actions\nand search across commands use [Command](?path=/docs/ui-command--docs).\n\nProps (Base UI `Combobox.Root`, passed through unchanged; https://base-ui.com/react/components/combobox):\n- `items`: the options (strings, objects, or groups `{ value, items }`); `ComboboxList` renders them with a function child.\n- `value` / `defaultValue` / `onValueChange(value, details)`: controlled or uncontrolled selection (an array with `multiple`).\n- `multiple`: pick several values; render them with `ComboboxChips` + `ComboboxValue`.\n- `name`, `required`, `disabled`, `readOnly`: form behaviour; with `name` the value is submitted in a hidden input.\n- `itemToStringLabel` / `itemToStringValue` / `isItemEqualToValue`: how object items are shown, submitted and compared.\n- `inputValue` / `onInputValueChange`, `filter`, `autoHighlight`, `open` / `onOpenChange`: control typing, filtering and the popup.\n\n@summary a text input that filters a list to pick one or more values"}}}}),A=k.story({name:`Default`,args:{onValueChange:E()},render:e=>(0,w.jsxs)(C,{className:`w-64`,children:[(0,w.jsx)(S,{htmlFor:`combobox-default-framework`,children:`Framework`}),(0,w.jsxs)(y,{...e,items:[`Next.js`,`Remix`,`Astro`,`SvelteKit`,`Nuxt`],children:[(0,w.jsx)(s,{id:`combobox-default-framework`,placeholder:`Search frameworks`}),(0,w.jsxs)(o,{children:[(0,w.jsx)(h,{children:`No framework found.`}),(0,w.jsx)(c,{children:e=>(0,w.jsx)(f,{value:e,children:e},e)})]})]})]}),play:async({canvas:e,userEvent:t,args:n})=>{let r=e.getByRole(`combobox`,{name:`Framework`});await t.type(r,`as`);let i=await D.findByRole(`option`,{name:`Astro`});await O(()=>T(i).toBeVisible()),await T(D.queryByRole(`option`,{name:`Remix`})).not.toBeInTheDocument(),await t.click(i),await O(()=>T(r).toHaveValue(`Astro`)),await T(n.onValueChange).toHaveBeenCalledWith(`Astro`,T.anything())}}),j=k.story({name:`Multiple`,render:function(){let e=u();return(0,w.jsxs)(C,{className:`w-80`,children:[(0,w.jsx)(S,{htmlFor:`combobox-multiple-labels`,children:`Labels`}),(0,w.jsxs)(y,{multiple:!0,defaultValue:[`Bug`],items:[`Bug`,`Feature`,`Docs`,`Question`],children:[(0,w.jsxs)(_,{ref:e,children:[(0,w.jsx)(g,{children:e=>e.map(e=>(0,w.jsx)(m,{children:e},e))}),(0,w.jsx)(d,{id:`combobox-multiple-labels`,placeholder:`Add label`})]}),(0,w.jsxs)(o,{anchor:e,children:[(0,w.jsx)(h,{children:`No label found.`}),(0,w.jsx)(c,{children:e=>(0,w.jsx)(f,{value:e,children:e},e)})]})]})]})},play:async({canvas:e,userEvent:t})=>{await t.type(e.getByRole(`combobox`,{name:`Labels`}),`Doc`);let n=await D.findByRole(`option`,{name:`Docs`});await O(()=>T(n).toBeVisible()),await t.click(n),await O(()=>T(e.getByText(`Docs`)).toBeInTheDocument()),await T(e.getByText(`Bug`)).toBeInTheDocument(),await T(e.getAllByRole(`button`,{name:`Remove`})).toHaveLength(2)}}),M=k.story({name:`With Groups`,render:()=>(0,w.jsxs)(C,{className:`w-64`,children:[(0,w.jsx)(S,{htmlFor:`combobox-groups-timezone`,children:`Time zone`}),(0,w.jsxs)(y,{items:[{value:`Europe`,items:[`London`,`Berlin`,`Paris`]},{value:`Asia`,items:[`Tokyo`,`Hanoi`,`Singapore`]}],children:[(0,w.jsx)(s,{id:`combobox-groups-timezone`,placeholder:`Search cities`}),(0,w.jsxs)(o,{children:[(0,w.jsx)(h,{children:`No city found.`}),(0,w.jsx)(c,{children:(e,t)=>(0,w.jsxs)(v,{items:e.items,children:[t>0&&(0,w.jsx)(l,{}),(0,w.jsx)(b,{children:e.value}),e.items.map(e=>(0,w.jsx)(f,{value:e,children:e},e))]},e.value)})]})]})]}),play:async({canvas:e,userEvent:t})=>{let n=e.getByRole(`combobox`,{name:`Time zone`});await t.click(n);let r=await D.findByRole(`option`,{name:`Hanoi`});await O(()=>T(r).toBeVisible()),await t.click(r),await O(()=>T(n).toHaveValue(`Hanoi`))}}),N=k.story({name:`With Clear`,render:()=>(0,w.jsxs)(C,{className:`w-64`,children:[(0,w.jsx)(S,{htmlFor:`combobox-clear-assignee`,children:`Assignee`}),(0,w.jsxs)(y,{defaultValue:`Ada Lovelace`,items:[`Ada Lovelace`,`Alan Turing`,`Grace Hopper`],children:[(0,w.jsx)(s,{id:`combobox-clear-assignee`,placeholder:`Unassigned`,showClear:!0}),(0,w.jsxs)(o,{children:[(0,w.jsx)(h,{children:`No person found.`}),(0,w.jsx)(c,{children:e=>(0,w.jsx)(f,{value:e,children:e},e)})]})]})]}),play:async({canvas:e,userEvent:t})=>{let n=e.getByRole(`combobox`,{name:`Assignee`});await T(n).toHaveValue(`Ada Lovelace`),await t.click(e.getByRole(`button`,{name:`Clear`})),await O(()=>T(n).toHaveValue(``))}}),P=k.story({name:`Disabled`,render:()=>(0,w.jsxs)(C,{className:`w-64`,"data-disabled":!0,children:[(0,w.jsx)(S,{htmlFor:`combobox-disabled-framework`,children:`Framework`}),(0,w.jsxs)(y,{disabled:!0,defaultValue:`Astro`,items:[`Next.js`,`Astro`],children:[(0,w.jsx)(s,{id:`combobox-disabled-framework`,disabled:!0}),(0,w.jsx)(o,{children:(0,w.jsx)(c,{children:e=>(0,w.jsx)(f,{value:e,children:e},e)})})]})]}),play:async({canvas:e})=>{await T(e.getByRole(`combobox`,{name:`Framework`})).toBeDisabled()}}),F=[`Default`,`Multiple`,`WithGroups`,`WithClear`,`Disabled`],A.input.parameters={...A.input.parameters,docs:{...A.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Default",
  args: { onValueChange: fn() },
  render: (args) => (
    <Field className="w-64">
      <FieldLabel htmlFor="combobox-default-framework">Framework</FieldLabel>
      <Combobox
        {...args}
        items={["Next.js", "Remix", "Astro", "SvelteKit", "Nuxt"]}
      >
        <ComboboxInput
          id="combobox-default-framework"
          placeholder="Search frameworks"
        />
        <ComboboxContent>
          <ComboboxEmpty>No framework found.</ComboboxEmpty>
          <ComboboxList>
            {(item: string) => (
              <ComboboxItem key={item} value={item}>
                {item}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </Field>
  ),
  play: async ({ canvas, userEvent, args }) => {
    const input = canvas.getByRole("combobox", { name: "Framework" })
    await userEvent.type(input, "as")
    const option = await screen.findByRole("option", { name: "Astro" })
    await waitFor(() => expect(option).toBeVisible())
    await expect(
      screen.queryByRole("option", { name: "Remix" })
    ).not.toBeInTheDocument()
    await userEvent.click(option)
    await waitFor(() => expect(input).toHaveValue("Astro"))
    await expect(args.onValueChange).toHaveBeenCalledWith(
      "Astro",
      expect.anything()
    )
  },
})`,...A.input.parameters?.docs?.source},description:{story:`A long list the user knows by name, such as a framework or a country: typing narrows it down.

@summary for a long list users know by name, such as a country`,...A.input.parameters?.docs?.description}}},j.input.parameters={...j.input.parameters,docs:{...j.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Multiple",
  render: function MultipleRender() {
    const anchor = useComboboxAnchor()
    return (
      <Field className="w-80">
        <FieldLabel htmlFor="combobox-multiple-labels">Labels</FieldLabel>
        <Combobox
          multiple
          defaultValue={["Bug"]}
          items={["Bug", "Feature", "Docs", "Question"]}
        >
          <ComboboxChips ref={anchor}>
            <ComboboxValue>
              {(values: string[]) =>
                values.map((value) => (
                  <ComboboxChip key={value}>{value}</ComboboxChip>
                ))
              }
            </ComboboxValue>
            <ComboboxChipsInput
              id="combobox-multiple-labels"
              placeholder="Add label"
            />
          </ComboboxChips>
          <ComboboxContent anchor={anchor}>
            <ComboboxEmpty>No label found.</ComboboxEmpty>
            <ComboboxList>
              {(item: string) => (
                <ComboboxItem key={item} value={item}>
                  {item}
                </ComboboxItem>
              )}
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
      </Field>
    )
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(
      canvas.getByRole("combobox", { name: "Labels" }),
      "Doc"
    )
    const option = await screen.findByRole("option", { name: "Docs" })
    await waitFor(() => expect(option).toBeVisible())
    await userEvent.click(option)
    await waitFor(() => expect(canvas.getByText("Docs")).toBeInTheDocument())
    await expect(canvas.getByText("Bug")).toBeInTheDocument()
    await expect(
      canvas.getAllByRole("button", { name: "Remove" })
    ).toHaveLength(2)
  },
})`,...j.input.parameters?.docs?.source},description:{story:`Pick several values, such as labels on an issue. Chosen values show as removable chips; anchor
the popup to the chips with \`useComboboxAnchor\`.

@summary to pick several values from a long list, such as labels on an issue`,...j.input.parameters?.docs?.description}}},M.input.parameters={...M.input.parameters,docs:{...M.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "With Groups",
  render: () => (
    <Field className="w-64">
      <FieldLabel htmlFor="combobox-groups-timezone">Time zone</FieldLabel>
      <Combobox
        items={[
          { value: "Europe", items: ["London", "Berlin", "Paris"] },
          { value: "Asia", items: ["Tokyo", "Hanoi", "Singapore"] },
        ]}
      >
        <ComboboxInput
          id="combobox-groups-timezone"
          placeholder="Search cities"
        />
        <ComboboxContent>
          <ComboboxEmpty>No city found.</ComboboxEmpty>
          <ComboboxList>
            {(group: { value: string; items: string[] }, index: number) => (
              <ComboboxGroup key={group.value} items={group.items}>
                {index > 0 && <ComboboxSeparator />}
                <ComboboxLabel>{group.value}</ComboboxLabel>
                {group.items.map((item) => (
                  <ComboboxItem key={item} value={item}>
                    {item}
                  </ComboboxItem>
                ))}
              </ComboboxGroup>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </Field>
  ),
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole("combobox", { name: "Time zone" })
    await userEvent.click(input)
    const option = await screen.findByRole("option", { name: "Hanoi" })
    await waitFor(() => expect(option).toBeVisible())
    await userEvent.click(option)
    await waitFor(() => expect(input).toHaveValue("Hanoi"))
  },
})`,...M.input.parameters?.docs?.source},description:{story:"Group options under headings, such as time zones by region. Pass groups as `items` and render\neach with `ComboboxGroup` + `ComboboxLabel`.\n\n@summary when options fall into groups, such as time zones by region",...M.input.parameters?.docs?.description}}},N.input.parameters={...N.input.parameters,docs:{...N.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "With Clear",
  render: () => (
    <Field className="w-64">
      <FieldLabel htmlFor="combobox-clear-assignee">Assignee</FieldLabel>
      <Combobox
        defaultValue="Ada Lovelace"
        items={["Ada Lovelace", "Alan Turing", "Grace Hopper"]}
      >
        <ComboboxInput
          id="combobox-clear-assignee"
          placeholder="Unassigned"
          showClear
        />
        <ComboboxContent>
          <ComboboxEmpty>No person found.</ComboboxEmpty>
          <ComboboxList>
            {(item: string) => (
              <ComboboxItem key={item} value={item}>
                {item}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </Field>
  ),
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole("combobox", { name: "Assignee" })
    await expect(input).toHaveValue("Ada Lovelace")
    await userEvent.click(canvas.getByRole("button", { name: "Clear" }))
    await waitFor(() => expect(input).toHaveValue(""))
  },
})`,...N.input.parameters?.docs?.source},description:{story:`An optional field the user may want to empty again. \`showClear\` adds a clear button.

@summary for an optional field users may want to empty again`,...N.input.parameters?.docs?.description}}},P.input.parameters={...P.input.parameters,docs:{...P.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Disabled",
  render: () => (
    <Field className="w-64" data-disabled>
      <FieldLabel htmlFor="combobox-disabled-framework">Framework</FieldLabel>
      <Combobox disabled defaultValue="Astro" items={["Next.js", "Astro"]}>
        <ComboboxInput id="combobox-disabled-framework" disabled />
        <ComboboxContent>
          <ComboboxList>
            {(item: string) => (
              <ComboboxItem key={item} value={item}>
                {item}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </Field>
  ),
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("combobox", { name: "Framework" })
    ).toBeDisabled()
  },
})`,...P.input.parameters?.docs?.source},description:{story:`The value cannot change right now, for example while the form is saving.

@summary when the value cannot change right now, such as while the form saves`,...P.input.parameters?.docs?.description}}}})))()}I();export{A as Default,P as Disabled,j as Multiple,N as WithClear,M as WithGroups,F as __namedExportsOrder,k as default};