import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{B as t,S as n,V as r,n as i,r as a,z as o}from"./iframe-DL2-FMdO.js";import{r as s,t as c}from"./button-7iCSzUEG.js";import{c as l,d as u,f as d,i as f,m as p,n as m,o as h,p as g,s as _,t as v}from"./form-field-DkBwO-_k.js";import{a as y,d as b}from"./field-P1BGnRSD.js";import{n as x,t as S}from"./multi-select-Bd8iRTbk.js";function C(){let e=p({resolver:d(z),defaultValues:{labels:[]}});return(0,T.jsx)(`form`,{className:`w-80`,noValidate:!0,onSubmit:e.handleSubmit(()=>{}),children:(0,T.jsxs)(y,{children:[(0,T.jsx)(v,{control:e.control,name:`labels`,label:`Labels`,render:({field:e,id:t,invalid:n,describedBy:r})=>(0,T.jsx)(S,{id:t,invalid:n,"aria-describedby":r,items:j,placeholder:`Add label`,name:e.name,value:e.value,onValueChange:e.onChange,onBlur:e.onBlur,ref:e.ref})}),(0,T.jsx)(c,{type:`submit`,children:`Save`})]})})}var w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K;function q(){return(q=e((()=>{t(),i(),u(),w=o(),g(),h(),s(),b(),m(),x(),T=n(),r(),{expect:E,fn:D,screen:O,waitFor:k}=__STORYBOOK_MODULE_TEST__,A=a.meta({title:`Composed/MultiSelect`,component:S,parameters:{docs:{description:{component:"MultiSelect renders a Combobox in `multiple` mode from an `items` list: the user types to filter,\npicks several values, and each shows as a removable chip. It shows an optional `label` and\n`description` laid out by Field and does not depend on react-hook-form: pass\n`value`/`onValueChange`/`invalid`, or render it inside `FormField`.\nUse when the user picks several values, such as labels or assignees; for custom layouts use\n[Combobox](?path=/docs/ui-combobox--docs).\n\n@summary a searchable multi-select with chips, built from an items list"}}}}),j=[{value:`bug`,label:`Bug`},{value:`feature`,label:`Feature`},{value:`docs`,label:`Docs`},{value:`question`,label:`Question`},{value:`wontfix`,label:`Won't fix`,disabled:!0}],M=A.story({name:`Default`,args:{items:j,label:`Labels`,description:`Pick all that apply.`,placeholder:`Add label`,className:`w-80`},play:async({canvas:e,userEvent:t})=>{let n=e.getByRole(`combobox`,{name:`Labels`});await t.type(n,`fea`);let r=await O.findByRole(`option`,{name:`Feature`});await k(()=>E(r).toBeVisible()),await E(O.queryByRole(`option`,{name:`Bug`})).not.toBeInTheDocument(),await t.click(r),await k(()=>E(e.getByText(`Feature`)).toBeInTheDocument())}}),N=A.story({name:`Controlled`,args:{items:j,label:`Labels`,className:`w-80`,onValueChange:D()},render:function(e){let[t,n]=(0,w.useState)([`bug`]);return(0,T.jsxs)(`div`,{className:`flex flex-col gap-2`,children:[(0,T.jsx)(S,{...e,value:t,onValueChange:t=>{n(t),e.onValueChange?.(t)}}),(0,T.jsxs)(`p`,{className:`text-sm text-muted-foreground`,children:[`Selected: `,t.join(`, `)]})]})},play:async({canvas:e,userEvent:t,args:n})=>{await t.type(e.getByRole(`combobox`,{name:`Labels`}),`doc`);let r=await O.findByRole(`option`,{name:`Docs`});await k(()=>E(r).toBeVisible()),await t.click(r),await k(()=>E(e.getByText(`Selected: bug, docs`)).toBeInTheDocument()),await E(n.onValueChange).toHaveBeenCalledWith([`bug`,`docs`])}}),P=A.story({name:`Invalid`,args:{items:j,label:`Labels`,placeholder:`Add label`,invalid:!0,className:`w-80`},play:async({canvas:e})=>{await E(e.getByRole(`combobox`,{name:`Labels`})).toHaveAttribute(`aria-invalid`,`true`)}}),F=A.story({name:`Disabled`,args:{items:j,label:`Labels`,defaultValue:[`bug`,`docs`],disabled:!0,className:`w-80`},play:async({canvas:e})=>{await E(e.getByRole(`combobox`,{name:`Labels`})).toBeDisabled(),await E(e.getByText(`Bug`)).toBeInTheDocument(),await E(e.getByText(`Docs`)).toBeInTheDocument(),await E(e.getByRole(`button`,{name:`Remove Bug`})).toBeInTheDocument()}}),I=A.story({name:`Bare`,args:{items:j,placeholder:`Filter by label`,defaultValue:[`question`],className:`w-72`},play:async({canvas:e})=>{await E(e.getByRole(`combobox`)).toHaveAttribute(`placeholder`,`Filter by label`),await E(e.getByText(`Question`)).toBeInTheDocument()}}),L=[{value:`u1`,label:`Ada Lovelace`},{value:`u2`,label:`Grace Hopper`}],R=A.story({name:`Changing Items`,args:{items:L,label:`Assignees`,defaultValue:[`u1`],className:`w-80`},render:function(e){let[t,n]=(0,w.useState)(e.items);return(0,T.jsxs)(`div`,{className:`flex flex-col items-start gap-2`,children:[(0,T.jsx)(S,{...e,items:t}),(0,T.jsx)(c,{variant:`outline`,size:`sm`,onClick:()=>n([{value:`u3`,label:`Alan Turing`}]),children:`Load other results`})]})},play:async({canvas:e,userEvent:t})=>{await E(e.getByText(`Ada Lovelace`)).toBeInTheDocument(),await t.click(e.getByRole(`button`,{name:`Load other results`})),await t.type(e.getByRole(`combobox`,{name:`Assignees`}),`al`);let n=await O.findByRole(`option`,{name:`Alan Turing`});await k(()=>E(n).toBeVisible()),await E(O.queryByRole(`option`,{name:`Ada Lovelace`})).not.toBeInTheDocument(),await E(e.getByText(`Ada Lovelace`)).toBeInTheDocument(),await E(e.queryByText(`u1`)).not.toBeInTheDocument()}}),z=_({labels:f(l()).min(1,`Pick at least one label.`)}),B=A.story({name:`In Form Field`,args:{items:j},render:()=>(0,T.jsx)(C,{}),play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`Save`})),await E(await e.findByText(`Pick at least one label.`)).toBeInTheDocument();let n=e.getByRole(`combobox`,{name:`Labels`});await E(n).toHaveAttribute(`aria-invalid`,`true`),await k(()=>E(n).toHaveFocus()),await t.type(n,`bu`);let r=await O.findByRole(`option`,{name:`Bug`});await k(()=>E(r).toBeVisible()),await t.click(r),await k(()=>E(e.queryByText(`Pick at least one label.`)).not.toBeInTheDocument())}}),V=A.story({name:`Mobile`,globals:{viewport:{value:`mobile2`,isRotated:!1}},args:{items:j,label:`Labels`,placeholder:`Add label`,className:`w-80`,onBlur:D(),onValueChange:D()},play:async({canvas:e,userEvent:t,args:n})=>{let r=await e.findByRole(`combobox`,{name:`Labels`});await k(()=>E(r).toHaveAttribute(`readonly`)),await t.pointer({keys:`[TouchA]`,target:r});let i=await O.findByRole(`dialog`,{name:`Labels`});await k(()=>{let e=i.getBoundingClientRect();E(Math.abs(e.bottom-window.innerHeight)).toBeLessThan(1),E(Math.abs(e.height-window.innerHeight*.85)).toBeLessThan(1)}),await t.click(O.getByRole(`option`,{name:`Bug`}));let a=O.getByRole(`combobox`,{name:`Search`});await t.type(a,`doc`),await k(()=>E(O.getAllByRole(`option`)).toHaveLength(1)),await t.click(O.getByRole(`option`,{name:`Docs`})),await k(()=>E(a).toHaveValue(``)),await E(i).toBeVisible(),await E(n.onValueChange).toHaveBeenLastCalledWith([`bug`,`docs`]),await E(n.onBlur).not.toHaveBeenCalled(),await t.click(O.getByRole(`button`,{name:`Done`})),await k(()=>E(O.queryByRole(`dialog`)).not.toBeInTheDocument()),await E(r).toHaveFocus(),await t.click(e.getByRole(`button`,{name:`Remove Bug`})),await k(()=>E(n.onValueChange).toHaveBeenLastCalledWith([`docs`])),await E(e.queryByText(`Bug`)).not.toBeInTheDocument(),await E(O.queryByRole(`dialog`)).not.toBeInTheDocument()}}),H=A.story({name:`Many Chips On Mobile`,globals:{viewport:{value:`mobile2`,isRotated:!1}},args:{items:Array.from({length:10},(e,t)=>({value:`w${t+1}`,label:`Warehouse ${t+1}`})),label:`Warehouses`,defaultValue:Array.from({length:10},(e,t)=>`w${t+1}`),className:`w-72`,onValueChange:D()},play:async({canvas:e,userEvent:t,args:n})=>{let r=await e.findByRole(`combobox`,{name:`Warehouses`});await k(()=>E(r).toHaveAttribute(`readonly`));let i=r.closest(`[data-slot=combobox-chips]`);await E(i.scrollWidth).toBeLessThanOrEqual(i.clientWidth),await t.click(r);let a=await O.findByRole(`dialog`,{name:`Warehouses`});await t.click(await O.findByRole(`button`,{name:`Clear`})),await E(n.onValueChange).toHaveBeenLastCalledWith([]),await E(a).toBeVisible(),await k(()=>E(O.queryByRole(`button`,{name:`Clear`})).not.toBeInTheDocument()),await k(()=>E(a.contains(document.activeElement)).toBe(!0)),await t.keyboard(`{Escape}`),await k(()=>E(O.queryByRole(`dialog`)).not.toBeInTheDocument()),await E(e.queryByText(`Warehouse 1`)).not.toBeInTheDocument()}}),U=A.story({name:`Translated Full Height On Mobile`,globals:{viewport:{value:`mobile2`,isRotated:!1}},args:{items:[{value:`north`,label:`Kho Bắc`},{value:`south`,label:`Kho Nam`}],label:`Kho hàng`,placeholder:`Chọn kho`,emptyText:`Không có kết quả.`,defaultValue:[`north`],sheetHeight:`full`,searchLabel:`Tìm kiếm`,clearLabel:`Xóa`,doneLabel:`Xong`,closeLabel:`Đóng`,removeLabel:e=>`Bỏ ${e}`,className:`w-72`},play:async({canvas:e,userEvent:t})=>{let n=await e.findByRole(`combobox`,{name:`Kho hàng`});await k(()=>E(n).toHaveAttribute(`readonly`)),await E(e.getByRole(`button`,{name:`Bỏ Kho Bắc`})).toBeInTheDocument(),await t.click(n);let r=await O.findByRole(`dialog`,{name:`Kho hàng`});await k(()=>E(r.getBoundingClientRect().height).toBe(window.innerHeight)),await E(O.getByRole(`button`,{name:`Xóa`})).toBeVisible(),await E(O.getByRole(`button`,{name:`Xong`})).toBeVisible(),await t.click(O.getByRole(`button`,{name:`Đóng`})),await k(()=>E(O.queryByRole(`dialog`)).not.toBeInTheDocument())}}),W=A.story({name:`Focus After Outside Press`,tags:[`!autodocs`],globals:{viewport:{value:`mobile2`,isRotated:!1}},args:{items:j,label:`Labels`,className:`w-64`,onBlur:D()},beforeEach(){let e=HTMLElement.prototype.focus;return HTMLElement.prototype.focus=function(){e.call(this)},()=>{HTMLElement.prototype.focus=e}},play:async({canvas:e,userEvent:t,args:n})=>{await k(()=>E(window.innerWidth).toBeLessThan(768));let r=await e.findByRole(`combobox`,{name:`Labels`});await k(()=>E(r).toHaveAttribute(`readonly`)),r.focus(),await t.keyboard(`{ArrowDown}`),await k(()=>E(O.getByRole(`combobox`,{name:`Search`})).toHaveFocus()),await E(n.onBlur).not.toHaveBeenCalled(),await t.click(document.elementFromPoint(5,5)),await k(()=>E(O.queryByRole(`dialog`)).not.toBeInTheDocument()),await k(()=>E(r).toHaveFocus()),await t.tab(),await E(n.onBlur).toHaveBeenCalledTimes(1)}}),G=A.story({name:`Long Heading On Mobile`,globals:{viewport:{value:`mobile1`,isRotated:!1}},args:{items:[{value:`north`,label:`Kho Bắc`}],label:`Kho hàng`,sheetTitle:`Chọn các kho hàng nhận phiếu chuyển kho nội bộ trong tháng này`,defaultValue:[`north`],sheetHeight:`full`,clearLabel:`Xóa toàn bộ lựa chọn đã chọn`,doneLabel:`Áp dụng các kho hàng đã chọn cho toàn bộ phiếu chuyển kho`,closeLabel:`Đóng`,className:`w-64`},play:async({canvas:e,userEvent:t})=>{let n=await e.findByRole(`combobox`,{name:`Kho hàng`});await k(()=>E(n).toHaveAttribute(`readonly`)),await t.click(n),await O.findByRole(`dialog`,{name:`Chọn các kho hàng nhận phiếu chuyển kho nội bộ trong tháng này`});let r=O.getByRole(`button`,{name:`Xóa toàn bộ lựa chọn đã chọn`}).getBoundingClientRect(),i=O.getByText(/^Chọn các kho hàng/).getBoundingClientRect(),a=O.getByRole(`button`,{name:`Đóng`}).getBoundingClientRect();await E(r.right).toBeLessThanOrEqual(i.left),await E(i.right).toBeLessThanOrEqual(a.left),await E(r.width).toBeLessThanOrEqual(window.innerWidth*.4+1);let o=O.getByRole(`button`,{name:/^Áp dụng/});await E(o.scrollWidth).toBeLessThanOrEqual(o.clientWidth)}}),K=[`Default`,`Controlled`,`Invalid`,`Disabled`,`Bare`,`ChangingItems`,`InFormField`,`Mobile`,`ManyChipsOnMobile`,`TranslatedFullHeightOnMobile`,`FocusAfterOutsidePress`,`LongHeadingOnMobile`],M.input.parameters={...M.input.parameters,docs:{...M.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Default",
  args: {
    items: labels,
    label: "Labels",
    description: "Pick all that apply.",
    placeholder: "Add label",
    className: "w-80",
  },
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole("combobox", { name: "Labels" })
    await userEvent.type(input, "fea")
    const option = await screen.findByRole("option", { name: "Feature" })
    await waitFor(() => expect(option).toBeVisible())
    await expect(
      screen.queryByRole("option", { name: "Bug" })
    ).not.toBeInTheDocument()
    await userEvent.click(option)
    await waitFor(() => expect(canvas.getByText("Feature")).toBeInTheDocument())
  },
})`,...M.input.parameters?.docs?.source},description:{story:`A labelled multi-select with help text; typing narrows the list and each pick adds a chip.

@summary for several values from a list`,...M.input.parameters?.docs?.description}}},N.input.parameters={...N.input.parameters,docs:{...N.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Controlled",
  args: {
    items: labels,
    label: "Labels",
    className: "w-80",
    onValueChange: fn(),
  },
  render: function ControlledRender(args) {
    const [selected, setSelected] = useState<string[]>(["bug"])
    return (
      <div className="flex flex-col gap-2">
        <MultiSelect
          {...args}
          value={selected}
          onValueChange={(value) => {
            setSelected(value)
            args.onValueChange?.(value)
          }}
        />
        <p className="text-sm text-muted-foreground">
          Selected: {selected.join(", ")}
        </p>
      </div>
    )
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.type(
      canvas.getByRole("combobox", { name: "Labels" }),
      "doc"
    )
    const option = await screen.findByRole("option", { name: "Docs" })
    await waitFor(() => expect(option).toBeVisible())
    await userEvent.click(option)
    await waitFor(() =>
      expect(canvas.getByText("Selected: bug, docs")).toBeInTheDocument()
    )
    await expect(args.onValueChange).toHaveBeenCalledWith(["bug", "docs"])
  },
})`,...N.input.parameters?.docs?.source},description:{story:"The parent owns the values through `value` and `onValueChange`; removing a chip reports the rest.\n\n@summary when the parent owns the selected values",...N.input.parameters?.docs?.description}}},P.input.parameters={...P.input.parameters,docs:{...P.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Invalid",
  args: {
    items: labels,
    label: "Labels",
    placeholder: "Add label",
    invalid: true,
    className: "w-80",
  },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("combobox", { name: "Labels" })
    ).toHaveAttribute("aria-invalid", "true")
  },
})`,...P.input.parameters?.docs?.source},description:{story:`A required choice left empty: \`invalid\` turns the label and chips box red.

@summary when a required choice was left empty`,...P.input.parameters?.docs?.description}}},F.input.parameters={...F.input.parameters,docs:{...F.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Disabled",
  args: {
    items: labels,
    label: "Labels",
    defaultValue: ["bug", "docs"],
    disabled: true,
    className: "w-80",
  },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("combobox", { name: "Labels" })
    ).toBeDisabled()
    await expect(canvas.getByText("Bug")).toBeInTheDocument()
    await expect(canvas.getByText("Docs")).toBeInTheDocument()
    // each chip's remove button names its item
    await expect(
      canvas.getByRole("button", { name: "Remove Bug" })
    ).toBeInTheDocument()
  },
})`,...F.input.parameters?.docs?.source},description:{story:`The values cannot change right now, such as while saving.

@summary when the values cannot change right now`,...F.input.parameters?.docs?.description}}},I.input.parameters={...I.input.parameters,docs:{...I.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Bare",
  args: {
    items: labels,
    placeholder: "Filter by label",
    defaultValue: ["question"],
    className: "w-72",
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("combobox")).toHaveAttribute(
      "placeholder",
      "Filter by label"
    )
    await expect(canvas.getByText("Question")).toBeInTheDocument()
  },
})`,...I.input.parameters?.docs?.source},description:{story:"Without `label` or `description` only the chips box renders, and `className` styles it, such as\na filter in a toolbar.\n\n@summary as a bare control without label",...I.input.parameters?.docs?.description}}},R.input.parameters={...R.input.parameters,docs:{...R.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Changing Items",
  args: {
    items: team,
    label: "Assignees",
    defaultValue: ["u1"],
    className: "w-80",
  },
  render: function ChangingItemsRender(args) {
    const [items, setItems] = useState(args.items)
    return (
      <div className="flex flex-col items-start gap-2">
        <MultiSelect {...args} items={items} />
        <Button
          variant="outline"
          size="sm"
          onClick={() => setItems([{ value: "u3", label: "Alan Turing" }])}
        >
          Load other results
        </Button>
      </div>
    )
  },
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByText("Ada Lovelace")).toBeInTheDocument()
    await userEvent.click(
      canvas.getByRole("button", { name: "Load other results" })
    )
    await userEvent.type(
      canvas.getByRole("combobox", { name: "Assignees" }),
      "al"
    )
    const option = await screen.findByRole("option", { name: "Alan Turing" })
    await waitFor(() => expect(option).toBeVisible())
    await expect(
      screen.queryByRole("option", { name: "Ada Lovelace" })
    ).not.toBeInTheDocument()
    await expect(canvas.getByText("Ada Lovelace")).toBeInTheDocument()
    await expect(canvas.queryByText("u1")).not.toBeInTheDocument()
  },
})`,...R.input.parameters?.docs?.source},description:{story:"`items` can change, such as results loaded for the typed text: a selected value that is no\nlonger in `items` keeps the label it had, so its chip does not fall back to the raw value.\n\n@summary when items come from a search that changes",...R.input.parameters?.docs?.description}}},B.input.parameters={...B.input.parameters,docs:{...B.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "In Form Field",
  args: { items: labels },
  render: () => <IssueForm />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Save" }))
    await expect(
      await canvas.findByText("Pick at least one label.")
    ).toBeInTheDocument()
    const input = canvas.getByRole("combobox", { name: "Labels" })
    await expect(input).toHaveAttribute("aria-invalid", "true")
    // RHF shouldFocusError focuses the first invalid field through field.ref
    await waitFor(() => expect(input).toHaveFocus())
    await userEvent.type(input, "bu")
    const option = await screen.findByRole("option", { name: "Bug" })
    await waitFor(() => expect(option).toBeVisible())
    await userEvent.click(option)
    await waitFor(() =>
      expect(
        canvas.queryByText("Pick at least one label.")
      ).not.toBeInTheDocument()
    )
  },
})`,...B.input.parameters?.docs?.source},description:{story:"Inside `FormField`, leave `label` to FormField and pass `id`, `invalid`, `describedBy`, `onBlur`\nand `ref` through; RHF and zod own the values and the error.\n\n@summary inside a react-hook-form form via FormField",...B.input.parameters?.docs?.description}}},V.input.parameters={...V.input.parameters,docs:{...V.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Mobile",
  globals: { viewport: { value: "mobile2", isRotated: false } },
  args: {
    items: labels,
    label: "Labels",
    placeholder: "Add label",
    className: "w-80",
    onBlur: fn(),
    onValueChange: fn(),
  },
  play: async ({ canvas, userEvent, args }) => {
    const input = await canvas.findByRole("combobox", { name: "Labels" })
    await waitFor(() => expect(input).toHaveAttribute("readonly"))
    await userEvent.pointer({ keys: "[TouchA]", target: input })
    const sheet = await screen.findByRole("dialog", { name: "Labels" })
    await waitFor(() => {
      const box = sheet.getBoundingClientRect()
      expect(Math.abs(box.bottom - window.innerHeight)).toBeLessThan(1)
      expect(Math.abs(box.height - window.innerHeight * 0.85)).toBeLessThan(1)
    })
    await userEvent.click(screen.getByRole("option", { name: "Bug" }))
    const search = screen.getByRole("combobox", { name: "Search" })
    await userEvent.type(search, "doc")
    await waitFor(() => expect(screen.getAllByRole("option")).toHaveLength(1))
    await userEvent.click(screen.getByRole("option", { name: "Docs" }))
    await waitFor(() => expect(search).toHaveValue(""))
    await expect(sheet).toBeVisible()
    await expect(args.onValueChange).toHaveBeenLastCalledWith(["bug", "docs"])
    await expect(args.onBlur).not.toHaveBeenCalled()

    await userEvent.click(screen.getByRole("button", { name: "Done" }))
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )
    await expect(input).toHaveFocus()
    // removing a chip does not open the sheet
    await userEvent.click(canvas.getByRole("button", { name: "Remove Bug" }))
    await waitFor(() =>
      expect(args.onValueChange).toHaveBeenLastCalledWith(["docs"])
    )
    await expect(canvas.queryByText("Bug")).not.toBeInTheDocument()
    await expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
  },
})`,...V.input.parameters?.docs?.source},description:{story:`On screens below 768px the field opens a bottom sheet with a search box and the list. It stays open
while the user picks; the Done button, a swipe down or a tap outside closes it.

@summary on small screens, where the list opens as a bottom sheet`,...V.input.parameters?.docs?.description}}},H.input.parameters={...H.input.parameters,docs:{...H.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Many Chips On Mobile",
  globals: { viewport: { value: "mobile2", isRotated: false } },
  args: {
    items: Array.from({ length: 10 }, (_, i) => ({
      value: \`w\${i + 1}\`,
      label: \`Warehouse \${i + 1}\`,
    })),
    label: "Warehouses",
    defaultValue: Array.from({ length: 10 }, (_, i) => \`w\${i + 1}\`),
    className: "w-72",
    onValueChange: fn(),
  },
  play: async ({ canvas, userEvent, args }) => {
    const input = await canvas.findByRole("combobox", { name: "Warehouses" })
    await waitFor(() => expect(input).toHaveAttribute("readonly"))
    const box = input.closest("[data-slot=combobox-chips]")!
    await expect(box.scrollWidth).toBeLessThanOrEqual(box.clientWidth)
    await userEvent.click(input)
    const sheet = await screen.findByRole("dialog", { name: "Warehouses" })
    await userEvent.click(await screen.findByRole("button", { name: "Clear" }))
    await expect(args.onValueChange).toHaveBeenLastCalledWith([])
    await expect(sheet).toBeVisible()
    await waitFor(() =>
      expect(
        screen.queryByRole("button", { name: "Clear" })
      ).not.toBeInTheDocument()
    )
    await waitFor(() =>
      expect(sheet.contains(document.activeElement)).toBe(true)
    )
    await userEvent.keyboard("{Escape}")
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )
    await expect(canvas.queryByText("Warehouse 1")).not.toBeInTheDocument()
  },
})`,...H.input.parameters?.docs?.source},description:{story:`Many chips wrap and the field grows with them. Clear in the sheet removes them all at once.

@summary with many values on a small screen`,...H.input.parameters?.docs?.description}}},U.input.parameters={...U.input.parameters,docs:{...U.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Translated Full Height On Mobile",
  globals: { viewport: { value: "mobile2", isRotated: false } },
  args: {
    items: [
      { value: "north", label: "Kho Bắc" },
      { value: "south", label: "Kho Nam" },
    ],
    label: "Kho hàng",
    placeholder: "Chọn kho",
    emptyText: "Không có kết quả.",
    defaultValue: ["north"],
    sheetHeight: "full",
    searchLabel: "Tìm kiếm",
    clearLabel: "Xóa",
    doneLabel: "Xong",
    closeLabel: "Đóng",
    removeLabel: (label: string) => \`Bỏ \${label}\`,
    className: "w-72",
  },
  play: async ({ canvas, userEvent }) => {
    const input = await canvas.findByRole("combobox", { name: "Kho hàng" })
    await waitFor(() => expect(input).toHaveAttribute("readonly"))
    await expect(
      canvas.getByRole("button", { name: "Bỏ Kho Bắc" })
    ).toBeInTheDocument()
    await userEvent.click(input)
    const sheet = await screen.findByRole("dialog", { name: "Kho hàng" })
    await waitFor(() =>
      expect(sheet.getBoundingClientRect().height).toBe(window.innerHeight)
    )
    await expect(screen.getByRole("button", { name: "Xóa" })).toBeVisible()
    await expect(screen.getByRole("button", { name: "Xong" })).toBeVisible()
    await userEvent.click(screen.getByRole("button", { name: "Đóng" }))
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )
  },
})`,...U.input.parameters?.docs?.source},description:{story:'`sheetHeight="full"` gives the list the whole screen and adds an X button, as on every full sheet.\n`searchLabel`, `clearLabel`, `doneLabel`, `closeLabel` and `removeLabel` translate the texts.\n\n@summary for a long list on mobile, or an app in another language',...U.input.parameters?.docs?.description}}},W.input.parameters={...W.input.parameters,docs:{...W.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Focus After Outside Press",
  // replaces \`focus\` for the whole page, and the docs page runs all stories at once
  tags: ["!autodocs"],
  globals: { viewport: { value: "mobile2", isRotated: false } },
  args: {
    items: labels,
    label: "Labels",
    className: "w-64",
    onBlur: fn(),
  },
  beforeEach() {
    const focus = HTMLElement.prototype.focus
    HTMLElement.prototype.focus = function () {
      focus.call(this)
    }
    return () => {
      HTMLElement.prototype.focus = focus
    }
  },
  play: async ({ canvas, userEvent, args }) => {
    // the first render is the desktop one
    await waitFor(() => expect(window.innerWidth).toBeLessThan(768))
    const field = await canvas.findByRole("combobox", { name: "Labels" })
    await waitFor(() => expect(field).toHaveAttribute("readonly"))
    field.focus()
    await userEvent.keyboard("{ArrowDown}")
    await waitFor(() =>
      expect(screen.getByRole("combobox", { name: "Search" })).toHaveFocus()
    )
    await expect(args.onBlur).not.toHaveBeenCalled()
    await userEvent.click(document.elementFromPoint(5, 5)!)
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )
    await waitFor(() => expect(field).toHaveFocus())
    await userEvent.tab()
    await expect(args.onBlur).toHaveBeenCalledTimes(1)
  },
})`,...W.input.parameters?.docs?.source},description:{story:"Chrome on Android cannot focus without scrolling, so Base UI leaves focus on `<body>` after a tap\noutside the sheet; the field takes it back, and `onBlur` runs when the user leaves.\n\n@summary focus after closing on Android",...W.input.parameters?.docs?.description}}},G.input.parameters={...G.input.parameters,docs:{...G.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Long Heading On Mobile",
  globals: { viewport: { value: "mobile1", isRotated: false } },
  args: {
    items: [{ value: "north", label: "Kho Bắc" }],
    label: "Kho hàng",
    sheetTitle:
      "Chọn các kho hàng nhận phiếu chuyển kho nội bộ trong tháng này",
    defaultValue: ["north"],
    sheetHeight: "full",
    clearLabel: "Xóa toàn bộ lựa chọn đã chọn",
    doneLabel: "Áp dụng các kho hàng đã chọn cho toàn bộ phiếu chuyển kho",
    closeLabel: "Đóng",
    className: "w-64",
  },
  play: async ({ canvas, userEvent }) => {
    const input = await canvas.findByRole("combobox", { name: "Kho hàng" })
    await waitFor(() => expect(input).toHaveAttribute("readonly"))
    await userEvent.click(input)
    await screen.findByRole("dialog", {
      name: "Chọn các kho hàng nhận phiếu chuyển kho nội bộ trong tháng này",
    })
    const clear = screen
      .getByRole("button", { name: "Xóa toàn bộ lựa chọn đã chọn" })
      .getBoundingClientRect()
    const title = screen.getByText(/^Chọn các kho hàng/).getBoundingClientRect()
    const close = screen
      .getByRole("button", { name: "Đóng" })
      .getBoundingClientRect()
    await expect(clear.right).toBeLessThanOrEqual(title.left)
    await expect(title.right).toBeLessThanOrEqual(close.left)
    await expect(clear.width).toBeLessThanOrEqual(window.innerWidth * 0.4 + 1)
    const done = screen.getByRole("button", { name: /^Áp dụng/ })
    await expect(done.scrollWidth).toBeLessThanOrEqual(done.clientWidth)
  },
})`,...G.input.parameters?.docs?.source},description:{story:"Clear, the heading and the X share one row: a long heading wraps and a long `clearLabel` is cut.\nA long `doneLabel` wraps.\n`sheetTitle` names the sheet.\n\n@summary long texts in the sheet",...G.input.parameters?.docs?.description}}}})))()}q();export{I as Bare,R as ChangingItems,N as Controlled,M as Default,F as Disabled,W as FocusAfterOutsidePress,B as InFormField,P as Invalid,G as LongHeadingOnMobile,H as ManyChipsOnMobile,V as Mobile,U as TranslatedFullHeightOnMobile,K as __namedExportsOrder,A as default};