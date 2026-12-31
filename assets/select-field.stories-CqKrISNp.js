import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{B as t,S as n,V as r,n as i,r as a,z as o}from"./iframe-DL2-FMdO.js";import{r as s,t as c}from"./button-7iCSzUEG.js";import{n as l,t as u}from"./input-COZhwcAy.js";import{c as d,d as f,f as p,m,n as h,o as g,p as _,s as v,t as y}from"./form-field-DkBwO-_k.js";import{a as b,d as x}from"./field-P1BGnRSD.js";import{n as S,t as C}from"./select-field-Dt98I6X4.js";function w(){let e=m({resolver:p(V),defaultValues:{role:null}});return(0,E.jsx)(`form`,{className:`w-64`,noValidate:!0,onSubmit:e.handleSubmit(()=>{}),children:(0,E.jsxs)(b,{children:[(0,E.jsx)(y,{control:e.control,name:`role`,label:`Role`,render:({field:e,id:t,invalid:n,describedBy:r})=>(0,E.jsx)(C,{id:t,invalid:n,"aria-describedby":r,items:P,placeholder:`Select a role`,name:e.name,value:e.value,onValueChange:e.onChange,onBlur:e.onBlur,ref:e.ref})}),(0,E.jsx)(c,{type:`submit`,children:`Save`})]})})}var T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{t(),i(),f(),T=o(),_(),g(),s(),x(),l(),h(),S(),E=n(),r(),{expect:D,fn:O,mocked:k,screen:A,waitFor:j,fireEvent:M}=__STORYBOOK_MODULE_TEST__,N=a.meta({title:`Composed/SelectField`,component:C,parameters:{docs:{description:{component:"SelectField renders a Select from an `items` list, so each option is declared once, with an\noptional `label` and `description` laid out by Field. It does not depend on react-hook-form:\npass `value`/`onValueChange`/`invalid`, or render it inside `FormField`.\nUse when the options come from data; for custom layouts use [Select](?path=/docs/ui-select--docs).\n\n@summary a select built from an items list, with label and help text"}}}}),P=[{value:`viewer`,label:`Viewer`},{value:`editor`,label:`Editor`},{value:`admin`,label:`Admin`}],F=N.story({name:`Default`,args:{items:P,label:`Role`,description:`Editors can change content.`,placeholder:`Select a role`,className:`w-64`},play:async({canvas:e,userEvent:t})=>{let n=e.getByRole(`combobox`,{name:`Role`});await D(n).toHaveTextContent(`Select a role`),await t.click(n);let r=await A.findByRole(`option`,{name:`Editor`});await j(()=>D(r).toBeVisible()),await t.click(r),await j(()=>D(n).toHaveTextContent(`Editor`))}}),I=N.story({name:`Controlled`,args:{items:P,label:`Role`,className:`w-64`,onValueChange:O()},render:function(e){let[t,n]=(0,T.useState)(`viewer`);return(0,E.jsxs)(`div`,{className:`flex flex-col gap-2`,children:[(0,E.jsx)(C,{...e,value:t,onValueChange:t=>{n(t),e.onValueChange?.(t)}}),(0,E.jsxs)(`p`,{className:`text-sm text-muted-foreground`,children:[`Selected: `,t]})]})},play:async({canvas:e,userEvent:t,args:n})=>{await t.click(e.getByRole(`combobox`,{name:`Role`}));let r=await A.findByRole(`option`,{name:`Admin`});await j(()=>D(r).toBeVisible()),await t.click(r),await j(()=>D(e.getByText(`Selected: admin`)).toBeInTheDocument()),await D(n.onValueChange).toHaveBeenCalledWith(`admin`)}}),L=N.story({name:`Invalid`,args:{items:P,label:`Role`,placeholder:`Select a role`,invalid:!0,className:`w-64`},play:async({canvas:e})=>{await D(e.getByRole(`combobox`,{name:`Role`})).toHaveAttribute(`aria-invalid`,`true`)}}),R=N.story({name:`Disabled`,args:{items:P,label:`Role`,defaultValue:`editor`,disabled:!0,className:`w-64`},play:async({canvas:e})=>{let t=e.getByRole(`combobox`,{name:`Role`});await D(t).toBeDisabled(),await D(t).toHaveTextContent(`Editor`)}}),z=[{value:`free`,label:`Free`},{value:`pro`,label:`Pro`},{value:`enterprise`,label:`Enterprise`,disabled:!0}],B=N.story({name:`Custom Item`,args:{items:z,label:`Plan`,defaultValue:`free`,className:`w-64`,renderItem:e=>(0,E.jsxs)(`span`,{className:`flex w-full justify-between gap-4`,children:[e.label,(0,E.jsx)(`span`,{className:`text-muted-foreground`,children:{free:`$0`,pro:`$12 / mo`,enterprise:`Contact sales`}[e.value]})]})},play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`combobox`,{name:`Plan`}));let n=await A.findByRole(`option`,{name:/Pro/});await j(()=>D(n).toBeVisible()),await D(n).toHaveTextContent(`$12 / mo`),await D(A.getByRole(`option`,{name:/Enterprise/})).toHaveAttribute(`aria-disabled`,`true`)}}),V=v({role:d().nullable().refine(e=>e!==null,`Choose a role.`)}),H=N.story({name:`In Form Field`,args:{items:P},render:()=>(0,E.jsx)(w,{}),play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`Save`})),await D(await e.findByText(`Choose a role.`)).toBeInTheDocument();let n=e.getByRole(`combobox`,{name:`Role`});await D(n).toHaveAttribute(`aria-invalid`,`true`),await j(()=>D(n).toHaveFocus()),await t.click(n);let r=await A.findByRole(`option`,{name:`Admin`});await j(()=>D(r).toBeVisible()),await t.click(r),await j(()=>D(e.queryByText(`Choose a role.`)).not.toBeInTheDocument())}}),U=N.story({name:`Mobile`,globals:{viewport:{value:`mobile2`,isRotated:!1}},args:{items:P,label:`Role`,placeholder:`Select a role`,className:`w-64`},play:async({canvas:e,userEvent:t})=>{let n=e.getByRole(`combobox`,{name:`Role`});await t.click(n);let r=(await A.findByRole(`option`,{name:`Editor`})).closest(`[data-slot=select-content]`);await j(()=>{let e=r.getBoundingClientRect();D(e.width).toBe(window.innerWidth),D(Math.abs(e.bottom-window.innerHeight)).toBeLessThan(1)});let i=r.querySelector(`[data-slot=bottom-sheet-header]`),{height:a}=r.getBoundingClientRect();M.mouseDown(i,{clientY:0}),M.mouseMove(i,{clientY:8}),await D(r.getBoundingClientRect().bottom).toBeGreaterThan(window.innerHeight+7),M.mouseUp(i,{clientY:8}),await j(()=>D(Math.abs(r.getBoundingClientRect().bottom-window.innerHeight)).toBeLessThan(1)),M.mouseDown(i,{clientY:0}),M.mouseMove(i,{clientY:a*.7}),M.mouseUp(i,{clientY:a*.7}),await j(()=>D(A.queryByRole(`listbox`)).not.toBeInTheDocument()),await D(n).toHaveTextContent(`Select a role`),await t.click(n),await j(()=>{let e=document.querySelector(`[data-slot=select-content][data-open]`);D(Math.abs(e.getBoundingClientRect().bottom-window.innerHeight)).toBeLessThan(1)}),await t.click(await A.findByRole(`option`,{name:`Editor`})),await j(()=>D(n).toHaveTextContent(`Editor`))}}),W=N.story({name:`Long List On Mobile`,globals:{viewport:{value:`mobile2`,isRotated:!1}},args:{items:Array.from({length:40},(e,t)=>({value:`w${t+1}`,label:`Warehouse ${t+1}`})),label:`Warehouse`,defaultValue:`w30`,className:`w-64`},play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`combobox`,{name:`Warehouse`}));let n=await A.findByRole(`option`,{name:`Warehouse 30`}),r=n.closest(`[data-slot=select-content]`);await j(()=>{let e=n.getBoundingClientRect();D(r.getBoundingClientRect().height).toBeLessThanOrEqual(window.innerHeight*.85+1),D(e.top).toBeGreaterThan(r.getBoundingClientRect().top),D(e.bottom).toBeLessThan(window.innerHeight)}),r.focus(),await D(r).toHaveStyle({outlineStyle:`none`})}}),G=N.story({name:`Blur Event`,args:{items:P,label:`Role`,placeholder:`Select a role`,className:`w-64`,onBlur:O()},render:e=>(0,E.jsxs)(`div`,{className:`grid gap-4`,children:[(0,E.jsx)(C,{...e}),(0,E.jsx)(u,{"aria-label":`Note`,placeholder:`Note`,className:`w-64`})]}),play:async({canvas:e,userEvent:t,args:n})=>{let r=e.getByRole(`combobox`,{name:`Role`});await t.click(r);let i=await A.findByRole(`option`,{name:`Editor`});await j(()=>D(i).toBeVisible()),await t.click(i),await j(()=>D(r).toHaveFocus()),await D(n.onBlur).not.toHaveBeenCalled(),await t.tab(),await D(n.onBlur).toHaveBeenCalledOnce(),await t.click(r);let a=await A.findByRole(`listbox`);await j(()=>D(a).toContainElement(document.activeElement)),await t.tab(),await j(()=>D(n.onBlur).toHaveBeenCalledTimes(2)),await j(()=>D(A.queryByRole(`listbox`)).not.toBeInTheDocument())}}),K=N.story({name:`In Form Field On Mobile`,globals:{viewport:{value:`mobile2`,isRotated:!1}},args:{items:P},render:()=>(0,E.jsx)(w,{}),play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`combobox`,{name:`Role`}));let n=(await A.findByRole(`listbox`)).closest(`[data-slot=select-content]`);await D(n.querySelector(`[data-slot=bottom-sheet-header]`)).toHaveTextContent(`Role`)}}),q=N.story({name:`Full Height On Mobile`,globals:{viewport:{value:`mobile2`,isRotated:!1}},args:{items:P,label:`Role`,placeholder:`Select a role`,sheetHeight:`full`,className:`w-64`},play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`combobox`,{name:`Role`}));let n=(await A.findByRole(`option`,{name:`Editor`})).closest(`[data-slot=select-content]`);await j(()=>{let e=n.getBoundingClientRect();D(Math.abs(e.top)).toBeLessThan(1),D(e.height).toBe(window.innerHeight)}),await t.click(A.getByRole(`button`,{name:`Close`})),await j(()=>D(A.queryByRole(`listbox`)).not.toBeInTheDocument());let r=e.getByRole(`combobox`,{name:`Role`});await D(r).toHaveFocus(),await D(r).toHaveTextContent(`Select a role`)}}),J=N.story({name:`Focus After Outside Press`,tags:[`!autodocs`],globals:{viewport:{value:`mobile2`,isRotated:!1}},args:{items:P,label:`Role`,className:`w-64`,onBlur:O()},beforeEach(){let e=HTMLElement.prototype.focus;return HTMLElement.prototype.focus=function(){e.call(this)},()=>{HTMLElement.prototype.focus=e}},play:async({canvas:e,userEvent:t,args:n})=>{await j(()=>D(window.innerWidth).toBeLessThan(768));let r=await e.findByRole(`combobox`,{name:`Role`});await t.click(r),await A.findByRole(`option`,{name:`Editor`}),await D(n.onBlur).not.toHaveBeenCalled(),await t.click(document.elementFromPoint(5,5)),await j(()=>D(A.queryByRole(`listbox`)).not.toBeInTheDocument()),await j(()=>D(r).toHaveFocus()),k(n.onBlur).mockClear(),r.blur(),await D(n.onBlur).toHaveBeenCalledTimes(1)}}),Y=N.story({name:`Sheet Height On Mobile`,globals:{viewport:{value:`mobile2`,isRotated:!1}},args:{items:P,label:`Role`,sheetHeight:`60dvh`,className:`w-64`},play:async({canvas:e,userEvent:t})=>{await j(()=>D(window.innerWidth).toBeLessThan(768)),await t.click(e.getByRole(`combobox`,{name:`Role`}));let n=(await A.findByRole(`option`,{name:`Editor`})).closest(`[data-slot=select-content]`);await j(()=>{let e=n.getBoundingClientRect();D(Math.abs(e.height-window.innerHeight*.6)).toBeLessThan(1),D(Math.abs(e.bottom-window.innerHeight)).toBeLessThan(1)})}}),X=N.story({name:`Swipe On Mobile`,globals:{viewport:{value:`mobile2`,isRotated:!1}},args:{items:Array.from({length:40},(e,t)=>({value:`w${t+1}`,label:`Warehouse ${t+1}`})),label:`Warehouse`,defaultValue:`w30`,className:`w-64`},play:async({canvas:e,userEvent:t})=>{await j(()=>D(window.innerWidth).toBeLessThan(768));let n=e.getByRole(`combobox`,{name:`Warehouse`});await t.click(n);let r=await A.findByRole(`option`,{name:`Warehouse 30`}),i=A.getByRole(`listbox`),a=i.closest(`[data-slot=select-content]`);await j(()=>D(Math.abs(a.getBoundingClientRect().bottom-window.innerHeight)).toBeLessThan(1));let o=async(e,t)=>{let n=(t,n)=>{let r=new Touch({identifier:1,target:e,clientX:100,clientY:n});return e.dispatchEvent(new TouchEvent(t,{bubbles:!0,cancelable:!0,touches:t===`touchend`?[]:[r],changedTouches:[r]}))};n(`touchstart`,100);let r=[];for(let e of t)await new Promise(e=>setTimeout(e,30)),r.push(n(`touchmove`,100+e));return n(`touchend`,100+t[t.length-1]),r};await D(i.scrollTop).toBeGreaterThan(0),await D(await o(r,[20,250,500])).toEqual([!0,!0,!0]),await D(a).toHaveAttribute(`data-open`),i.scrollTop=0;let s=A.getByRole(`option`,{name:`Warehouse 1`});await D(await o(s,[2,4])).toEqual([!0,!0]),await D(a).toHaveAttribute(`data-open`),await o(s,[20,250,500]),await j(()=>D(A.queryByRole(`listbox`)).not.toBeInTheDocument()),await D(n).toHaveTextContent(`Warehouse 30`)}}),Z=N.story({name:`Close Button On Mobile`,globals:{viewport:{value:`mobile2`,isRotated:!1}},args:{items:P,label:`Role`,closeLabel:`Dismiss`,className:`w-64`},play:async({canvas:e,userEvent:t})=>{await j(()=>D(window.innerWidth).toBeLessThan(768));let n=e.getByRole(`combobox`,{name:`Role`});await t.click(n);let r=await A.findByRole(`button`,{name:`Dismiss`});await D(r.getBoundingClientRect().width).toBeLessThanOrEqual(1),await t.click(r),await j(()=>D(A.queryByRole(`listbox`)).not.toBeInTheDocument()),await j(()=>D(n).toHaveFocus())}}),Q=[`Default`,`Controlled`,`Invalid`,`Disabled`,`CustomItem`,`InFormField`,`Mobile`,`LongListOnMobile`,`BlurEvent`,`InFormFieldOnMobile`,`FullHeightOnMobile`,`FocusAfterOutsidePress`,`SheetHeightOnMobile`,`SwipeOnMobile`,`CloseButtonOnMobile`],F.input.parameters={...F.input.parameters,docs:{...F.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Default",
  args: {
    items: roles,
    label: "Role",
    description: "Editors can change content.",
    placeholder: "Select a role",
    className: "w-64",
  },
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("combobox", { name: "Role" })
    await expect(trigger).toHaveTextContent("Select a role")
    await userEvent.click(trigger)
    const option = await screen.findByRole("option", { name: "Editor" })
    await waitFor(() => expect(option).toBeVisible())
    await userEvent.click(option)
    await waitFor(() => expect(trigger).toHaveTextContent("Editor"))
  },
})`,...F.input.parameters?.docs?.source},description:{story:`A labelled select with help text; the trigger shows the placeholder until the user picks.

@summary for one value from a short list`,...F.input.parameters?.docs?.description}}},I.input.parameters={...I.input.parameters,docs:{...I.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Controlled",
  args: { items: roles, label: "Role", className: "w-64", onValueChange: fn() },
  render: function ControlledRender(args) {
    const [role, setRole] = useState<string | null>("viewer")
    return (
      <div className="flex flex-col gap-2">
        <SelectField
          {...args}
          value={role}
          onValueChange={(value) => {
            setRole(value)
            args.onValueChange?.(value)
          }}
        />
        <p className="text-sm text-muted-foreground">Selected: {role}</p>
      </div>
    )
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("combobox", { name: "Role" }))
    const option = await screen.findByRole("option", { name: "Admin" })
    await waitFor(() => expect(option).toBeVisible())
    await userEvent.click(option)
    await waitFor(() =>
      expect(canvas.getByText("Selected: admin")).toBeInTheDocument()
    )
    await expect(args.onValueChange).toHaveBeenCalledWith("admin")
  },
})`,...I.input.parameters?.docs?.source},description:{story:"The parent owns the value through `value` and `onValueChange`, such as a filter in a toolbar.\n\n@summary when the parent owns the selected value",...I.input.parameters?.docs?.description}}},L.input.parameters={...L.input.parameters,docs:{...L.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Invalid",
  args: {
    items: roles,
    label: "Role",
    placeholder: "Select a role",
    invalid: true,
    className: "w-64",
  },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("combobox", { name: "Role" })
    ).toHaveAttribute("aria-invalid", "true")
  },
})`,...L.input.parameters?.docs?.source},description:{story:`A required choice left empty: \`invalid\` turns the label and trigger red.

@summary when a required choice was left empty`,...L.input.parameters?.docs?.description}}},R.input.parameters={...R.input.parameters,docs:{...R.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Disabled",
  args: {
    items: roles,
    label: "Role",
    defaultValue: "editor",
    disabled: true,
    className: "w-64",
  },
  play: async ({ canvas }) => {
    const trigger = canvas.getByRole("combobox", { name: "Role" })
    await expect(trigger).toBeDisabled()
    await expect(trigger).toHaveTextContent("Editor")
  },
})`,...R.input.parameters?.docs?.source},description:{story:`The value cannot change right now, such as while saving.

@summary when the value cannot change right now`,...R.input.parameters?.docs?.description}}},B.input.parameters={...B.input.parameters,docs:{...B.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Custom Item",
  args: {
    items: plans,
    label: "Plan",
    defaultValue: "free",
    className: "w-64",
    renderItem: (item) => {
      const prices: Record<string, string> = {
        free: "$0",
        pro: "$12 / mo",
        enterprise: "Contact sales",
      }
      return (
        <span className="flex w-full justify-between gap-4">
          {item.label}
          <span className="text-muted-foreground">{prices[item.value]}</span>
        </span>
      )
    },
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("combobox", { name: "Plan" }))
    const option = await screen.findByRole("option", { name: /Pro/ })
    await waitFor(() => expect(option).toBeVisible())
    await expect(option).toHaveTextContent("$12 / mo")
    await expect(
      screen.getByRole("option", { name: /Enterprise/ })
    ).toHaveAttribute("aria-disabled", "true")
  },
})`,...B.input.parameters?.docs?.source},description:{story:"`renderItem` customises each option, here with a price beside the plan name; a `disabled`\nitem stays visible but cannot be picked.\n\n@summary when options need more than their label",...B.input.parameters?.docs?.description}}},H.input.parameters={...H.input.parameters,docs:{...H.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "In Form Field",
  args: { items: roles },
  render: () => <RoleForm />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Save" }))
    await expect(await canvas.findByText("Choose a role.")).toBeInTheDocument()
    const trigger = canvas.getByRole("combobox", { name: "Role" })
    await expect(trigger).toHaveAttribute("aria-invalid", "true")
    // RHF shouldFocusError focuses the first invalid field through field.ref
    await waitFor(() => expect(trigger).toHaveFocus())
    await userEvent.click(trigger)
    const option = await screen.findByRole("option", { name: "Admin" })
    await waitFor(() => expect(option).toBeVisible())
    await userEvent.click(option)
    await waitFor(() =>
      expect(canvas.queryByText("Choose a role.")).not.toBeInTheDocument()
    )
  },
})`,...H.input.parameters?.docs?.source},description:{story:"Inside `FormField`, leave `label` to FormField and pass `id`, `invalid`, `describedBy`, `onBlur` and `ref` through; RHF and zod\nown the value and the error.\n\n@summary inside a react-hook-form form via FormField",...H.input.parameters?.docs?.description}}},U.input.parameters={...U.input.parameters,docs:{...U.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Mobile",
  globals: { viewport: { value: "mobile2", isRotated: false } },
  args: {
    items: roles,
    label: "Role",
    placeholder: "Select a role",
    className: "w-64",
  },
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("combobox", { name: "Role" })
    await userEvent.click(trigger)
    const option = await screen.findByRole("option", { name: "Editor" })
    const popup = option.closest("[data-slot=select-content]")!
    await waitFor(() => {
      const box = popup.getBoundingClientRect()
      expect(box.width).toBe(window.innerWidth)
      expect(Math.abs(box.bottom - window.innerHeight)).toBeLessThan(1)
    })
    // a short drag springs back, a long one closes the sheet without picking
    const handle = popup.querySelector("[data-slot=bottom-sheet-header]")!
    const { height } = popup.getBoundingClientRect()
    fireEvent.mouseDown(handle, { clientY: 0 })
    fireEvent.mouseMove(handle, { clientY: 8 })
    await expect(popup.getBoundingClientRect().bottom).toBeGreaterThan(
      window.innerHeight + 7
    )
    fireEvent.mouseUp(handle, { clientY: 8 })
    await waitFor(() =>
      expect(
        Math.abs(popup.getBoundingClientRect().bottom - window.innerHeight)
      ).toBeLessThan(1)
    )
    fireEvent.mouseDown(handle, { clientY: 0 })
    fireEvent.mouseMove(handle, { clientY: height * 0.7 })
    fireEvent.mouseUp(handle, { clientY: height * 0.7 })
    await waitFor(() =>
      expect(screen.queryByRole("listbox")).not.toBeInTheDocument()
    )
    await expect(trigger).toHaveTextContent("Select a role")
    await userEvent.click(trigger)
    // it opens again at the bottom edge, not where the swipe left it
    await waitFor(() => {
      const reopened = document.querySelector(
        "[data-slot=select-content][data-open]"
      )!
      expect(
        Math.abs(reopened.getBoundingClientRect().bottom - window.innerHeight)
      ).toBeLessThan(1)
    })
    await userEvent.click(await screen.findByRole("option", { name: "Editor" }))
    await waitFor(() => expect(trigger).toHaveTextContent("Editor"))
  },
})`,...U.input.parameters?.docs?.source},description:{story:`On screens below 768px the list opens as a sheet on the bottom edge, with \`label\` as its heading.
Nothing to set: it is the same component.

@summary on small screens, where the list opens as a bottom sheet`,...U.input.parameters?.docs?.description}}},W.input.parameters={...W.input.parameters,docs:{...W.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Long List On Mobile",
  globals: { viewport: { value: "mobile2", isRotated: false } },
  args: {
    items: Array.from({ length: 40 }, (_, i) => ({
      value: \`w\${i + 1}\`,
      label: \`Warehouse \${i + 1}\`,
    })),
    label: "Warehouse",
    defaultValue: "w30",
    className: "w-64",
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("combobox", { name: "Warehouse" }))
    const option = await screen.findByRole("option", { name: "Warehouse 30" })
    const popup = option.closest("[data-slot=select-content]")!
    await waitFor(() => {
      const box = option.getBoundingClientRect()
      expect(popup.getBoundingClientRect().height).toBeLessThanOrEqual(
        window.innerHeight * 0.85 + 1
      )
      expect(box.top).toBeGreaterThan(popup.getBoundingClientRect().top)
      expect(box.bottom).toBeLessThan(window.innerHeight)
    })
    // Base UI focuses the popup when the pointer leaves an item
    ;(popup as HTMLElement).focus()
    await expect(popup).toHaveStyle({ outlineStyle: "none" })
  },
})`,...W.input.parameters?.docs?.source},description:{story:`A list taller than the sheet scrolls inside it and opens at the selected item.

@summary for a long list on a small screen`,...W.input.parameters?.docs?.description}}},G.input.parameters={...G.input.parameters,docs:{...G.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Blur Event",
  args: {
    items: roles,
    label: "Role",
    placeholder: "Select a role",
    className: "w-64",
    onBlur: fn(),
  },
  render: (args) => (
    <div className="grid gap-4">
      <SelectField {...args} />
      <Input aria-label="Note" placeholder="Note" className="w-64" />
    </div>
  ),
  play: async ({ canvas, userEvent, args }) => {
    const trigger = canvas.getByRole("combobox", { name: "Role" })
    await userEvent.click(trigger)
    const option = await screen.findByRole("option", { name: "Editor" })
    await waitFor(() => expect(option).toBeVisible())
    await userEvent.click(option)
    await waitFor(() => expect(trigger).toHaveFocus())
    await expect(args.onBlur).not.toHaveBeenCalled()
    await userEvent.tab()
    await expect(args.onBlur).toHaveBeenCalledOnce()
    // leaving straight from the open list counts too
    await userEvent.click(trigger)
    const list = await screen.findByRole("listbox")
    await waitFor(() =>
      expect(list).toContainElement(document.activeElement as HTMLElement)
    )
    await userEvent.tab()
    await waitFor(() => expect(args.onBlur).toHaveBeenCalledTimes(2))
    await waitFor(() =>
      expect(screen.queryByRole("listbox")).not.toBeInTheDocument()
    )
  },
})`,...G.input.parameters?.docs?.source},description:{story:'`onBlur` is called when focus leaves the field, not when the list opens, so a form with\n`mode: "onBlur"` does not show an error before the user has picked.\n\n@summary for validation on blur',...G.input.parameters?.docs?.description}}},K.input.parameters={...K.input.parameters,docs:{...K.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "In Form Field On Mobile",
  globals: { viewport: { value: "mobile2", isRotated: false } },
  args: { items: roles },
  render: () => <RoleForm />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("combobox", { name: "Role" }))
    const popup = (await screen.findByRole("listbox")).closest(
      "[data-slot=select-content]"
    )!
    await expect(
      popup.querySelector("[data-slot=bottom-sheet-header]")
    ).toHaveTextContent("Role")
  },
})`,...K.input.parameters?.docs?.source},description:{story:`Inside \`FormField\` the sheet takes the label of FormField as its heading.

@summary inside a react-hook-form form on a small screen`,...K.input.parameters?.docs?.description}}},q.input.parameters={...q.input.parameters,docs:{...q.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Full Height On Mobile",
  globals: { viewport: { value: "mobile2", isRotated: false } },
  args: {
    items: roles,
    label: "Role",
    placeholder: "Select a role",
    sheetHeight: "full",
    className: "w-64",
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("combobox", { name: "Role" }))
    const option = await screen.findByRole("option", { name: "Editor" })
    const popup = option.closest("[data-slot=select-content]")!
    await waitFor(() => {
      const box = popup.getBoundingClientRect()
      expect(Math.abs(box.top)).toBeLessThan(1)
      expect(box.height).toBe(window.innerHeight)
    })
    // a full sheet leaves no backdrop to tap, so it shows the X button
    await userEvent.click(screen.getByRole("button", { name: "Close" }))
    await waitFor(() =>
      expect(screen.queryByRole("listbox")).not.toBeInTheDocument()
    )
    const trigger = canvas.getByRole("combobox", { name: "Role" })
    await expect(trigger).toHaveFocus()
    await expect(trigger).toHaveTextContent("Select a role")
  },
})`,...q.input.parameters?.docs?.source},description:{story:'`sheetHeight` fixes the height of the sheet: `"full"` for the whole screen, or a CSS height such as\n`"60dvh"`. Without it the sheet is as tall as its list, up to `--sheet-max-height`.\n\n@summary to give a long list the whole screen on mobile',...q.input.parameters?.docs?.description}}},J.input.parameters={...J.input.parameters,docs:{...J.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Focus After Outside Press",
  // replaces \`focus\` for the whole page, and the docs page runs all stories at once
  tags: ["!autodocs"],
  globals: { viewport: { value: "mobile2", isRotated: false } },
  args: {
    items: roles,
    label: "Role",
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
    const field = await canvas.findByRole("combobox", { name: "Role" })
    await userEvent.click(field)
    await screen.findByRole("option", { name: "Editor" })
    await expect(args.onBlur).not.toHaveBeenCalled()
    await userEvent.click(document.elementFromPoint(5, 5)!)
    await waitFor(() =>
      expect(screen.queryByRole("listbox")).not.toBeInTheDocument()
    )
    await waitFor(() => expect(field).toHaveFocus())
    // the synthetic press may itself move focus off the trigger before it comes back
    mocked(args.onBlur!).mockClear()
    // nothing else in this story can take focus
    field.blur()
    await expect(args.onBlur).toHaveBeenCalledTimes(1)
  },
})`,...J.input.parameters?.docs?.source},description:{story:"Chrome on Android cannot focus without scrolling, so Base UI leaves focus on `<body>` after a tap\noutside the sheet; the field takes it back, and `onBlur` runs when the user leaves.\n\n@summary focus after closing on Android",...J.input.parameters?.docs?.description}}},Y.input.parameters={...Y.input.parameters,docs:{...Y.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Sheet Height On Mobile",
  globals: { viewport: { value: "mobile2", isRotated: false } },
  args: {
    items: roles,
    label: "Role",
    sheetHeight: "60dvh",
    className: "w-64",
  },
  play: async ({ canvas, userEvent }) => {
    await waitFor(() => expect(window.innerWidth).toBeLessThan(768))
    await userEvent.click(canvas.getByRole("combobox", { name: "Role" }))
    const option = await screen.findByRole("option", { name: "Editor" })
    const popup = option.closest("[data-slot=select-content]")!
    await waitFor(() => {
      const box = popup.getBoundingClientRect()
      expect(Math.abs(box.height - window.innerHeight * 0.6)).toBeLessThan(1)
      expect(Math.abs(box.bottom - window.innerHeight)).toBeLessThan(1)
    })
  },
})`,...Y.input.parameters?.docs?.source},description:{story:`A CSS height in \`sheetHeight\` fixes the height of the sheet; a long list scrolls inside it.

@summary a sheet of a set height`,...Y.input.parameters?.docs?.description}}},X.input.parameters={...X.input.parameters,docs:{...X.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Swipe On Mobile",
  globals: { viewport: { value: "mobile2", isRotated: false } },
  args: {
    items: Array.from({ length: 40 }, (_, i) => ({
      value: \`w\${i + 1}\`,
      label: \`Warehouse \${i + 1}\`,
    })),
    label: "Warehouse",
    defaultValue: "w30",
    className: "w-64",
  },
  play: async ({ canvas, userEvent }) => {
    await waitFor(() => expect(window.innerWidth).toBeLessThan(768))
    const trigger = canvas.getByRole("combobox", { name: "Warehouse" })
    await userEvent.click(trigger)
    const option = await screen.findByRole("option", { name: "Warehouse 30" })
    const list = screen.getByRole("listbox")
    const popup = list.closest("[data-slot=select-content]")!
    await waitFor(() =>
      expect(
        Math.abs(popup.getBoundingClientRect().bottom - window.innerHeight)
      ).toBeLessThan(1)
    )
    // returns whether the browser may still act on each move: scroll, or send the click of a tap
    const swipe = async (target: Element, distances: number[]) => {
      const fire = (type: string, y: number) => {
        const touch = new Touch({
          identifier: 1,
          target,
          clientX: 100,
          clientY: y,
        })
        return target.dispatchEvent(
          new TouchEvent(type, {
            bubbles: true,
            cancelable: true,
            touches: type === "touchend" ? [] : [touch],
            changedTouches: [touch],
          })
        )
      }
      fire("touchstart", 100)
      const allowed = []
      for (const distance of distances) {
        await new Promise((resolve) => setTimeout(resolve, 30))
        allowed.push(fire("touchmove", 100 + distance))
      }
      fire("touchend", 100 + distances[distances.length - 1])
      return allowed
    }
    await expect(list.scrollTop).toBeGreaterThan(0)
    await expect(await swipe(option, [20, 250, 500])).toEqual([
      true,
      true,
      true,
    ])
    await expect(popup).toHaveAttribute("data-open")

    list.scrollTop = 0
    const first = screen.getByRole("option", { name: "Warehouse 1" })
    await expect(await swipe(first, [2, 4])).toEqual([true, true])
    await expect(popup).toHaveAttribute("data-open")
    await swipe(first, [20, 250, 500])
    await waitFor(() =>
      expect(screen.queryByRole("listbox")).not.toBeInTheDocument()
    )
    await expect(trigger).toHaveTextContent("Warehouse 30")
  },
})`,...X.input.parameters?.docs?.source},description:{story:`A swipe down closes the sheet only from the top of its list: further down it scrolls the list. A shaky
tap still picks.

@summary swiping a long list`,...X.input.parameters?.docs?.description}}},Z.input.parameters={...Z.input.parameters,docs:{...Z.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Close Button On Mobile",
  globals: { viewport: { value: "mobile2", isRotated: false } },
  args: {
    items: roles,
    label: "Role",
    closeLabel: "Dismiss",
    className: "w-64",
  },
  play: async ({ canvas, userEvent }) => {
    await waitFor(() => expect(window.innerWidth).toBeLessThan(768))
    const trigger = canvas.getByRole("combobox", { name: "Role" })
    await userEvent.click(trigger)
    const close = await screen.findByRole("button", { name: "Dismiss" })
    await expect(close.getBoundingClientRect().width).toBeLessThanOrEqual(1)
    await userEvent.click(close)
    await waitFor(() =>
      expect(screen.queryByRole("listbox")).not.toBeInTheDocument()
    )
    await waitFor(() => expect(trigger).toHaveFocus())
  },
})`,...Z.input.parameters?.docs?.source},description:{story:`A sheet that leaves a backdrop to tap has its X button for screen readers and keyboards only: it
shows when focus reaches it.

@summary closing without a swipe`,...Z.input.parameters?.docs?.description}}}})))()}$();export{G as BlurEvent,Z as CloseButtonOnMobile,I as Controlled,B as CustomItem,F as Default,R as Disabled,J as FocusAfterOutsidePress,q as FullHeightOnMobile,H as InFormField,K as InFormFieldOnMobile,L as Invalid,W as LongListOnMobile,U as Mobile,Y as SheetHeightOnMobile,X as SwipeOnMobile,Q as __namedExportsOrder,N as default};