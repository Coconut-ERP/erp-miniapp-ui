import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{B as n,S as r,V as i,n as a,r as o,z as s}from"./iframe-pYbByW2k.js";import{r as c,t as l}from"./button-CZcxCGx-.js";import{a as u,c as ee,d,l as te,m as f,o as ne,t as p}from"./combobox-BVvu_pGn.js";import{a as m,c as h,d as g,l as _,n as v,o as y,s as b,t as x,u as S}from"./form-field-CzgJbCW2.js";import{a as C,d as w,o as T,r as E,t as D}from"./field-DsNi70BK.js";import{n as O,t as re}from"./spinner-ymgJ2cju.js";import{n as ie,t as k}from"./use-item-labels-BaZuq9zK.js";function A({items:e,value:t,defaultValue:n,onValueChange:r,onInputValueChange:i,loading:a,placeholder:o,emptyText:s=`No results.`,disabled:c,name:l,renderItem:f,onBlur:m,ref:h,"aria-describedby":g,label:_,description:v,invalid:y,className:b,id:x}){let S=j.useId(),C=x??S,w=v?`${C}-description`:void 0,O=[w,g].filter(Boolean).join(` `)||void 0,k=_!==void 0||v!==void 0,A=ie(e),N=new Map(e.map(e=>[e.value,e])),P=(0,M.jsxs)(p,{items:a?[]:e.map(e=>e.value),value:t,defaultValue:n,onValueChange:e=>r?.(e),onInputValueChange:i&&(e=>i(e)),filter:i?null:void 0,itemToStringLabel:A,disabled:c,name:l,children:[(0,M.jsx)(ee,{id:C,ref:h,onBlur:m,placeholder:o,disabled:c,"aria-invalid":y||void 0,"aria-describedby":O,className:k?`w-full`:b}),(0,M.jsxs)(u,{children:[(0,M.jsx)(ne,{children:a?(0,M.jsx)(re,{}):s}),(0,M.jsx)(d,{children:e=>{let t=N.get(e);return(0,M.jsx)(te,{value:e,disabled:t.disabled,children:f?f(t):t.label},e)}})]})]});return k?(0,M.jsxs)(D,{className:b,"data-invalid":y||void 0,"data-disabled":c||void 0,children:[_!==void 0&&(0,M.jsx)(T,{htmlFor:C,children:_}),P,v!==void 0&&(0,M.jsx)(E,{id:w,children:v})]}):P}var j,M;function N(){return(N=t((()=>{j=e(s(),1),f(),w(),O(),k(),M=r()})))()}function P(){let e=g({resolver:_(X),defaultValues:{city:null}});return(0,I.jsx)(`form`,{className:`w-64`,noValidate:!0,onSubmit:e.handleSubmit(()=>{}),children:(0,I.jsxs)(C,{children:[(0,I.jsx)(x,{control:e.control,name:`city`,label:`City`,render:({field:e,id:t,invalid:n,describedBy:r})=>(0,I.jsx)(A,{id:t,invalid:n,"aria-describedby":r,items:H,placeholder:`Search cities`,name:e.name,value:e.value,onValueChange:e.onChange,onBlur:e.onBlur,ref:e.ref})}),(0,I.jsx)(l,{type:`submit`,children:`Save`})]})})}var F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=t((()=>{n(),a(),h(),F=s(),S(),m(),c(),w(),N(),v(),I=r(),i(),{expect:L,fn:R,screen:z,waitFor:B}=__STORYBOOK_MODULE_TEST__,V=o.meta({title:`Composed/ComboboxField`,component:A,parameters:{docs:{description:{component:"ComboboxField renders a Combobox from an `items` list: the user types to filter, then picks one\nvalue. It shows an optional `label` and `description` laid out by Field and does not depend on\nreact-hook-form: pass `value`/`onValueChange`/`invalid`, or render it inside `FormField`. For a\nserver search pass `onInputValueChange` and `loading`, and give the results as `items`.\nUse when the list is long and the user knows the option by name; for custom layouts use\n[Combobox](?path=/docs/ui-combobox--docs).\n\n@summary a searchable single select built from an items list, with label and help text"}}}}),H=[{value:`london`,label:`London`},{value:`berlin`,label:`Berlin`},{value:`paris`,label:`Paris`},{value:`tokyo`,label:`Tokyo`},{value:`hanoi`,label:`Hanoi`}],U=V.story({name:`Default`,args:{items:H,label:`City`,description:`Where the office is.`,placeholder:`Search cities`,className:`w-64`},play:async({canvas:e,userEvent:t})=>{let n=e.getByRole(`combobox`,{name:`City`});await t.type(n,`par`);let r=await z.findByRole(`option`,{name:`Paris`});await B(()=>L(r).toBeVisible()),await L(z.queryByRole(`option`,{name:`London`})).not.toBeInTheDocument(),await t.click(r),await B(()=>L(n).toHaveValue(`Paris`))}}),W=V.story({name:`Controlled`,args:{items:H,label:`City`,className:`w-64`,onValueChange:R()},render:function(e){let[t,n]=(0,F.useState)(`london`);return(0,I.jsxs)(`div`,{className:`flex flex-col gap-2`,children:[(0,I.jsx)(A,{...e,value:t,onValueChange:t=>{n(t),e.onValueChange?.(t)}}),(0,I.jsxs)(`p`,{className:`text-sm text-muted-foreground`,children:[`Selected: `,t]})]})},play:async({canvas:e,userEvent:t,args:n})=>{let r=e.getByRole(`combobox`,{name:`City`});await L(r).toHaveValue(`London`),await t.clear(r),await t.type(r,`tok`);let i=await z.findByRole(`option`,{name:`Tokyo`});await B(()=>L(i).toBeVisible()),await t.click(i),await B(()=>L(e.getByText(`Selected: tokyo`)).toBeInTheDocument()),await L(n.onValueChange).toHaveBeenCalledWith(`tokyo`)}}),G=V.story({name:`Async Search`,args:{items:[]},render:function(){let e=[{value:`london`,label:`London`},{value:`berlin`,label:`Berlin`},{value:`paris`,label:`Paris`},{value:`tokyo`,label:`Tokyo`},{value:`hanoi`,label:`Hanoi`}],[t,n]=(0,F.useState)(e),[r,i]=(0,F.useState)(null),[a,o]=(0,F.useState)(!1),s=(0,F.useRef)(void 0);return(0,I.jsxs)(`div`,{className:`flex w-64 flex-col gap-2`,children:[(0,I.jsx)(A,{label:`City`,placeholder:`Search cities`,emptyText:`No city found.`,items:t,loading:a,onValueChange:i,onInputValueChange:t=>{o(!0),clearTimeout(s.current),s.current=setTimeout(()=>{n(e.filter(e=>e.label.toLowerCase().includes(t.toLowerCase()))),o(!1)},300)}}),(0,I.jsxs)(`p`,{className:`text-sm text-muted-foreground`,children:[`Selected: `,r??`none`]})]})},play:async({canvas:e,userEvent:t})=>{let n=e.getByRole(`combobox`,{name:`City`});await t.type(n,`ber`),await L(await z.findByRole(`status`,{name:`Loading`})).toBeInTheDocument();let r=await z.findByRole(`option`,{name:`Berlin`});await B(()=>L(z.queryByRole(`option`,{name:`London`})).not.toBeInTheDocument()),await t.click(r),await B(()=>L(n).toHaveValue(`Berlin`)),await L(e.getByText(`Selected: berlin`)).toBeInTheDocument(),await t.tripleClick(n),await t.keyboard(`tok`),await z.findByRole(`option`,{name:`Tokyo`}),await B(()=>L(z.queryByRole(`option`,{name:`Berlin`})).not.toBeInTheDocument()),await t.keyboard(`{Escape}`),await B(()=>L(n).toHaveValue(`Berlin`))}}),K=V.story({name:`Invalid`,args:{items:H,label:`City`,placeholder:`Search cities`,invalid:!0,className:`w-64`},play:async({canvas:e})=>{await L(e.getByRole(`combobox`,{name:`City`})).toHaveAttribute(`aria-invalid`,`true`)}}),q=V.story({name:`Disabled`,args:{items:H,label:`City`,defaultValue:`paris`,disabled:!0,className:`w-64`},play:async({canvas:e})=>{let t=e.getByRole(`combobox`,{name:`City`});await L(t).toBeDisabled(),await L(t).toHaveValue(`Paris`)}}),J=[{value:`ada`,label:`Ada Lovelace`},{value:`alan`,label:`Alan Turing`},{value:`grace`,label:`Grace Hopper`,disabled:!0}],Y=V.story({name:`Custom Item`,args:{items:J,label:`Assignee`,placeholder:`Search people`,className:`w-64`,renderItem:e=>(0,I.jsxs)(`span`,{className:`flex flex-col`,children:[e.label,(0,I.jsx)(`span`,{className:`text-xs text-muted-foreground`,children:{ada:`ada@example.com`,alan:`alan@example.com`,grace:`grace@example.com`}[e.value]})]})},play:async({canvas:e,userEvent:t})=>{await t.type(e.getByRole(`combobox`,{name:`Assignee`}),`a`);let n=await z.findByRole(`option`,{name:/Alan Turing/});await B(()=>L(n).toBeVisible()),await L(n).toHaveTextContent(`alan@example.com`),await L(z.getByRole(`option`,{name:/Grace Hopper/})).toHaveAttribute(`aria-disabled`,`true`)}}),X=y({city:b().nullable().refine(e=>e!==null,`Choose a city.`)}),Z=V.story({name:`In Form Field`,args:{items:H},render:()=>(0,I.jsx)(P,{}),play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`Save`})),await L(await e.findByText(`Choose a city.`)).toBeInTheDocument();let n=e.getByRole(`combobox`,{name:`City`});await L(n).toHaveAttribute(`aria-invalid`,`true`),await B(()=>L(n).toHaveFocus()),await t.type(n,`han`);let r=await z.findByRole(`option`,{name:`Hanoi`});await B(()=>L(r).toBeVisible()),await t.click(r),await B(()=>L(e.queryByText(`Choose a city.`)).not.toBeInTheDocument())}}),Q=[`Default`,`Controlled`,`AsyncSearch`,`Invalid`,`Disabled`,`CustomItem`,`InFormField`],U.input.parameters={...U.input.parameters,docs:{...U.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Default",
  args: {
    items: cities,
    label: "City",
    description: "Where the office is.",
    placeholder: "Search cities",
    className: "w-64",
  },
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole("combobox", { name: "City" })
    await userEvent.type(input, "par")
    const option = await screen.findByRole("option", { name: "Paris" })
    await waitFor(() => expect(option).toBeVisible())
    await expect(
      screen.queryByRole("option", { name: "London" })
    ).not.toBeInTheDocument()
    await userEvent.click(option)
    await waitFor(() => expect(input).toHaveValue("Paris"))
  },
})`,...U.input.parameters?.docs?.source},description:{story:`A labelled combobox with help text; typing narrows the list.

@summary for one value from a long list`,...U.input.parameters?.docs?.description}}},W.input.parameters={...W.input.parameters,docs:{...W.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Controlled",
  args: {
    items: cities,
    label: "City",
    className: "w-64",
    onValueChange: fn(),
  },
  render: function ControlledRender(args) {
    const [city, setCity] = useState<string | null>("london")
    return (
      <div className="flex flex-col gap-2">
        <ComboboxField
          {...args}
          value={city}
          onValueChange={(value) => {
            setCity(value)
            args.onValueChange?.(value)
          }}
        />
        <p className="text-sm text-muted-foreground">Selected: {city}</p>
      </div>
    )
  },
  play: async ({ canvas, userEvent, args }) => {
    const input = canvas.getByRole("combobox", { name: "City" })
    await expect(input).toHaveValue("London")
    await userEvent.clear(input)
    await userEvent.type(input, "tok")
    const option = await screen.findByRole("option", { name: "Tokyo" })
    await waitFor(() => expect(option).toBeVisible())
    await userEvent.click(option)
    await waitFor(() =>
      expect(canvas.getByText("Selected: tokyo")).toBeInTheDocument()
    )
    await expect(args.onValueChange).toHaveBeenCalledWith("tokyo")
  },
})`,...W.input.parameters?.docs?.source},description:{story:"The parent owns the value through `value` and `onValueChange`, such as a filter in a toolbar.\n\n@summary when the parent owns the selected value",...W.input.parameters?.docs?.description}}},G.input.parameters={...G.input.parameters,docs:{...G.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Async Search",
  args: { items: [] },
  render: function AsyncSearchRender() {
    const cities = [
      { value: "london", label: "London" },
      { value: "berlin", label: "Berlin" },
      { value: "paris", label: "Paris" },
      { value: "tokyo", label: "Tokyo" },
      { value: "hanoi", label: "Hanoi" },
    ]
    const [results, setResults] = useState(cities)
    const [value, setValue] = useState<string | null>(null)
    const [loading, setLoading] = useState(false)
    const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
    return (
      <div className="flex w-64 flex-col gap-2">
        <ComboboxField
          label="City"
          placeholder="Search cities"
          emptyText="No city found."
          items={results}
          loading={loading}
          onValueChange={setValue}
          onInputValueChange={(query) => {
            // stands in for a server search: filter after a delay
            setLoading(true)
            clearTimeout(timer.current)
            timer.current = setTimeout(() => {
              setResults(
                cities.filter((city) =>
                  city.label.toLowerCase().includes(query.toLowerCase())
                )
              )
              setLoading(false)
            }, 300)
          }}
        />
        <p className="text-sm text-muted-foreground">
          Selected: {value ?? "none"}
        </p>
      </div>
    )
  },
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole("combobox", { name: "City" })
    await userEvent.type(input, "ber")
    await expect(
      await screen.findByRole("status", { name: "Loading" })
    ).toBeInTheDocument()
    const option = await screen.findByRole("option", { name: "Berlin" })
    await waitFor(() =>
      expect(
        screen.queryByRole("option", { name: "London" })
      ).not.toBeInTheDocument()
    )
    await userEvent.click(option)
    await waitFor(() => expect(input).toHaveValue("Berlin"))
    await expect(canvas.getByText("Selected: berlin")).toBeInTheDocument()
    // a new search whose results lack Berlin; closing restores the selected label
    await userEvent.tripleClick(input)
    await userEvent.keyboard("tok")
    await screen.findByRole("option", { name: "Tokyo" })
    await waitFor(() =>
      expect(
        screen.queryByRole("option", { name: "Berlin" })
      ).not.toBeInTheDocument()
    )
    await userEvent.keyboard("{Escape}")
    await waitFor(() => expect(input).toHaveValue("Berlin"))
  },
})`,...G.input.parameters?.docs?.source},description:{story:"A search on the server: `onInputValueChange` starts it, `loading` shows a spinner, and the\nresults come back as new `items`. The picked city keeps its label when later results no longer\ncontain it.\n\n@summary when the options come from a server search",...G.input.parameters?.docs?.description}}},K.input.parameters={...K.input.parameters,docs:{...K.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Invalid",
  args: {
    items: cities,
    label: "City",
    placeholder: "Search cities",
    invalid: true,
    className: "w-64",
  },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("combobox", { name: "City" })
    ).toHaveAttribute("aria-invalid", "true")
  },
})`,...K.input.parameters?.docs?.source},description:{story:`A required choice left empty: \`invalid\` turns the label and input red.

@summary when a required choice was left empty`,...K.input.parameters?.docs?.description}}},q.input.parameters={...q.input.parameters,docs:{...q.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Disabled",
  args: {
    items: cities,
    label: "City",
    defaultValue: "paris",
    disabled: true,
    className: "w-64",
  },
  play: async ({ canvas }) => {
    const input = canvas.getByRole("combobox", { name: "City" })
    await expect(input).toBeDisabled()
    await expect(input).toHaveValue("Paris")
  },
})`,...q.input.parameters?.docs?.source},description:{story:`The value cannot change right now, such as while saving.

@summary when the value cannot change right now`,...q.input.parameters?.docs?.description}}},Y.input.parameters={...Y.input.parameters,docs:{...Y.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Custom Item",
  args: {
    items: people,
    label: "Assignee",
    placeholder: "Search people",
    className: "w-64",
    renderItem: (item) => {
      const emails: Record<string, string> = {
        ada: "ada@example.com",
        alan: "alan@example.com",
        grace: "grace@example.com",
      }
      return (
        <span className="flex flex-col">
          {item.label}
          <span className="text-xs text-muted-foreground">
            {emails[item.value]}
          </span>
        </span>
      )
    },
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(
      canvas.getByRole("combobox", { name: "Assignee" }),
      "a"
    )
    const option = await screen.findByRole("option", { name: /Alan Turing/ })
    await waitFor(() => expect(option).toBeVisible())
    await expect(option).toHaveTextContent("alan@example.com")
    await expect(
      screen.getByRole("option", { name: /Grace Hopper/ })
    ).toHaveAttribute("aria-disabled", "true")
  },
})`,...Y.input.parameters?.docs?.source},description:{story:"`renderItem` customises each option, here with an email under the name; a `disabled` item stays\nvisible but cannot be picked.\n\n@summary when options need more than their label",...Y.input.parameters?.docs?.description}}},Z.input.parameters={...Z.input.parameters,docs:{...Z.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "In Form Field",
  args: { items: cities },
  render: () => <OfficeForm />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Save" }))
    await expect(await canvas.findByText("Choose a city.")).toBeInTheDocument()
    const input = canvas.getByRole("combobox", { name: "City" })
    await expect(input).toHaveAttribute("aria-invalid", "true")
    // RHF shouldFocusError focuses the first invalid field through field.ref
    await waitFor(() => expect(input).toHaveFocus())
    await userEvent.type(input, "han")
    const option = await screen.findByRole("option", { name: "Hanoi" })
    await waitFor(() => expect(option).toBeVisible())
    await userEvent.click(option)
    await waitFor(() =>
      expect(canvas.queryByText("Choose a city.")).not.toBeInTheDocument()
    )
  },
})`,...Z.input.parameters?.docs?.source},description:{story:"Inside `FormField`, leave `label` to FormField and pass `id`, `invalid`, `describedBy`, `onBlur`\nand `ref` through; RHF and zod own the value and the error.\n\n@summary inside a react-hook-form form via FormField",...Z.input.parameters?.docs?.description}}}})))()}$();export{G as AsyncSearch,W as Controlled,Y as CustomItem,U as Default,q as Disabled,Z as InFormField,K as Invalid,Q as __namedExportsOrder,V as default};