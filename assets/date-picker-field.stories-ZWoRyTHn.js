import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{B as t,S as n,V as r,n as i,r as a,z as o}from"./iframe-O7Wkrg95.js";import{r as s,t as c}from"./button-pc7gaolx.js";import{n as l,t as u}from"./input-bMpDEWUG.js";import{c as d,d as f,f as p,m,n as h,o as g,p as _,s as v,t as y}from"./form-field-BZCv2upf.js";import{a as b,d as x}from"./field-CfTIn6Gx.js";import{n as S,t as C}from"./date-picker-field-Dh3k-tKj.js";import{n as w,t as T}from"./vi-CIDiz_k0.js";function E(){let e=m({resolver:p(W),defaultValues:{due:null}});return(0,O.jsx)(`form`,{className:`w-64`,noValidate:!0,onSubmit:e.handleSubmit(()=>{}),children:(0,O.jsxs)(b,{children:[(0,O.jsx)(y,{control:e.control,name:`due`,label:`Due date`,render:({field:e,id:t,invalid:n,describedBy:r})=>(0,O.jsx)(C,{id:t,invalid:n,"aria-describedby":r,name:e.name,value:e.value,onValueChange:e.onChange,onBlur:e.onBlur,ref:e.ref})}),(0,O.jsx)(c,{type:`submit`,children:`Save`})]})})}var D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{t(),i(),f(),D=o(),T(),_(),g(),s(),x(),l(),S(),h(),O=n(),r(),{expect:k,fn:A,screen:j,waitFor:M,within:N}=__STORYBOOK_MODULE_TEST__,P=a.meta({title:`Composed/DatePickerField`,component:C,parameters:{docs:{description:{component:'DatePickerField picks one day from a calendar. The value is a `"YYYY-MM-DD"` string, so it goes\ninto a form or JSON as is and does not shift by a day between time zones. It shows an optional\n`label` and `description` laid out by Field and does not depend on react-hook-form: pass\n`value`/`onValueChange`/`invalid`, or render it inside `FormField`.\nUse for a day near today, such as a due date; for ranges, several days or custom layouts use\n[Calendar](?path=/docs/ui-calendar--docs).\n\n@summary a date field with a calendar, for one day held as a "YYYY-MM-DD" string'}}}}),F=P.story({name:`Default`,args:{label:`Due date`,description:`When the invoice must be paid.`,defaultValue:`2026-01-15`,className:`w-64`,onBlur:A(),onValueChange:A()},play:async({canvas:e,userEvent:t,args:n})=>{let r=e.getByRole(`button`,{name:`Due date`});await k(r).toHaveTextContent(`Jan 15, 2026`),await k(r).toHaveAccessibleDescription(`Jan 15, 2026 When the invoice must be paid.`),await t.click(r);let i=await j.findByRole(`dialog`,{name:`Due date`});await M(()=>k(N(i).getByRole(`button`,{name:/January 15th/})).toHaveFocus()),await t.click(N(i).getByRole(`button`,{name:/January 31st/})),await M(()=>k(j.queryByRole(`dialog`)).not.toBeInTheDocument()),await k(n.onValueChange).toHaveBeenCalledWith(`2026-01-31`),await k(r).toHaveTextContent(`Jan 31, 2026`),await M(()=>k(r).toHaveFocus()),await k(n.onBlur).not.toHaveBeenCalled(),await t.click(r),await t.click(await j.findByRole(`button`,{name:/January 31st/})),await M(()=>k(j.queryByRole(`dialog`)).not.toBeInTheDocument()),await k(n.onValueChange).toHaveBeenCalledTimes(1)}}),I=P.story({name:`Controlled`,args:{label:`Delivery date`},render:function(){let[e,t]=(0,D.useState)(`2026-03-01`);return(0,O.jsxs)(`div`,{className:`flex w-64 flex-col gap-2`,children:[(0,O.jsx)(C,{label:`Delivery date`,value:e,onValueChange:t}),(0,O.jsxs)(`p`,{className:`text-sm text-muted-foreground`,children:[`Selected: `,e??`none`]})]})},play:async({canvas:e,userEvent:t})=>{let n=e.getByRole(`button`,{name:`Delivery date`});await t.click(n),await t.click(await j.findByRole(`button`,{name:`Clear`})),await M(()=>k(e.getByText(`Selected: none`)).toBeInTheDocument()),await k(n).toHaveTextContent(`Pick a date`)}}),L=P.story({name:`Min Max`,args:{label:`Delivery date`,description:`Between 10 and 20 January.`,min:`2026-01-10`,max:`2026-01-20`,className:`w-64`},play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`Delivery date`})),await k(await j.findByRole(`button`,{name:/January 9th/})).toBeDisabled(),await k(j.getByRole(`button`,{name:/January 10th/})).toBeEnabled(),await k(j.getByRole(`button`,{name:/January 20th/})).toBeEnabled(),await k(j.getByRole(`button`,{name:/January 21st/})).toBeDisabled()}}),R=P.story({name:`In Vietnamese`,args:{label:`Ngày giao`,placeholder:`Chọn ngày`,clearLabel:`Xóa`,closeLabel:`Đóng`,locale:w,defaultValue:`2026-01-15`,className:`w-64`},play:async({canvas:e,userEvent:t})=>{let n=e.getByRole(`button`,{name:`Ngày giao`});await k(n).toHaveTextContent(`15 thg 1, 2026`),await t.click(n);let r=await j.findByRole(`combobox`,{name:`Chọn tháng`});await k(r).toHaveTextContent(`Tháng 1`),await k(j.getByRole(`combobox`,{name:`Chọn năm`})).toHaveTextContent(`2026`),await t.click(r),await t.click(await j.findByRole(`option`,{name:`Tháng 9`})),await M(()=>k(r).toHaveTextContent(`Tháng 9`))}}),z=P.story({name:`Month And Year`,args:{label:`Birth date`,defaultValue:`2026-01-15`,className:`w-64`,onBlur:A(),onValueChange:A()},play:async({canvas:e,userEvent:t,args:n})=>{let r=e.getByRole(`button`,{name:`Birth date`});await t.click(r);let i=await j.findByRole(`combobox`,{name:/month/i}),a=j.getByRole(`combobox`,{name:/year/i});await t.click(a),await t.click(await j.findByRole(`option`,{name:`1990`})),await M(()=>k(a).toHaveFocus()),await t.click(i),await t.keyboard(`{Escape}`),await M(()=>k(i).toHaveFocus()),await t.click(i),await t.click(await j.findByRole(`option`,{name:`Sep`})),await M(()=>k(i).toHaveTextContent(`Sep`)),await k(n.onBlur).not.toHaveBeenCalled(),await t.click(j.getByRole(`button`,{name:/September 2nd, 1990/})),await k(n.onValueChange).toHaveBeenCalledWith(`1990-09-02`),await k(r).toHaveTextContent(`Sep 2, 1990`)}}),B=P.story({name:`Month And Year On Mobile`,globals:{viewport:{value:`mobile1`,isRotated:!1}},args:{label:`Birth date`,defaultValue:`2026-01-15`,className:`w-64`,onValueChange:A()},play:async({canvas:e,userEvent:t,args:n})=>{await M(()=>k(document.querySelector(`[data-slot=drawer-trigger]`)).toBeTruthy()),await t.click(e.getByRole(`button`,{name:`Birth date`}));let r=await j.findByRole(`combobox`,{name:/month/i}),i=j.getByRole(`combobox`,{name:/year/i});for(let e of[r,i])await k(e.tagName).toBe(`SELECT`),await k(e.offsetHeight).toBeGreaterThanOrEqual(36),await k(getComputedStyle(e).fontSize).toBe(`16px`);await t.selectOptions(i,`1990`),await t.selectOptions(r,`Sep`),await t.click(j.getByRole(`button`,{name:/September 2nd, 1990/})),await k(n.onValueChange).toHaveBeenCalledWith(`1990-09-02`)}}),V=P.story({name:`Min Max Menus`,args:{label:`Delivery date`,min:`2026-01-10`,max:`2026-03-20`,defaultValue:`2026-01-15`,className:`w-64`},play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`Delivery date`})),await t.click(await j.findByRole(`combobox`,{name:/month/i}));let n=()=>j.getAllByRole(`option`).filter(e=>!e.hasAttribute(`data-disabled`)).map(e=>e.textContent);await M(()=>k(n()).toEqual([`Jan`,`Feb`,`Mar`])),await t.keyboard(`{Escape}`),await t.click(j.getByRole(`combobox`,{name:/year/i})),await M(()=>k(n()).toEqual([`2026`]))}}),H=P.story({name:`Invalid`,args:{label:`Due date`,invalid:!0,className:`w-64`},play:async({canvas:e})=>{await k(e.getByRole(`button`,{name:`Due date`})).toHaveAttribute(`aria-invalid`,`true`)}}),U=P.story({name:`Disabled`,args:{label:`Due date`,defaultValue:`2026-01-15`,disabled:!0,className:`w-64`},play:async({canvas:e})=>{await k(e.getByRole(`button`,{name:`Due date`})).toBeDisabled()}}),W=v({due:d().nullable().refine(e=>e!==null,`Choose a due date.`)}),G=P.story({name:`In Form Field`,render:()=>(0,O.jsx)(E,{}),play:async({canvas:e,canvasElement:t,userEvent:n})=>{await n.click(e.getByRole(`button`,{name:`Save`})),await k(await e.findByText(`Choose a due date.`)).toBeInTheDocument();let r=e.getByRole(`button`,{name:`Due date`});await M(()=>k(r).toHaveFocus()),await n.keyboard(`{Enter}`),await M(()=>k(document.activeElement?.closest(`td`)).not.toBeNull()),await n.keyboard(`{Enter}`),await M(()=>k(e.queryByText(`Choose a due date.`)).not.toBeInTheDocument());let i=new FormData(t.querySelector(`form`));await k(i.get(`due`)).toMatch(/^\d{4}-\d{2}-\d{2}$/)}}),K=P.story({name:`Mobile`,globals:{viewport:{value:`mobile1`,isRotated:!1}},args:{label:`Due date`,defaultValue:`2026-02-01`,className:`w-64`,onBlur:A(),onValueChange:A()},play:async({canvas:e,userEvent:t,args:n})=>{await M(()=>k(document.querySelector(`[data-slot=drawer-trigger]`)).toBeTruthy());let r=e.getByRole(`button`,{name:`Due date`});await t.click(r);let i=await j.findByRole(`dialog`,{name:`Due date`});await M(()=>{let e=i.getBoundingClientRect();k(e.width).toBe(window.innerWidth),k(Math.abs(e.bottom-window.innerHeight)).toBeLessThan(1)});let a=i.querySelector(`[data-slot=date-picker-sheet-body]`);await k(a.scrollWidth).toBeLessThanOrEqual(a.clientWidth);let{height:o}=i.getBoundingClientRect();await t.click(j.getByRole(`button`,{name:/next month/i})),await k(i.getBoundingClientRect().height).toBeCloseTo(o,1);let s=j.getByRole(`button`,{name:/March 31st/});await k(s.getBoundingClientRect().width).toBeGreaterThan(36),await t.click(s),await M(()=>k(j.queryByRole(`dialog`)).not.toBeInTheDocument()),await k(n.onValueChange).toHaveBeenCalledWith(`2026-03-31`),await k(r).toHaveTextContent(`Mar 31, 2026`),await k(r).toHaveFocus(),await k(n.onBlur).not.toHaveBeenCalled(),await t.click(r),await t.click(await j.findByRole(`button`,{name:`Clear`})),await M(()=>k(j.queryByRole(`dialog`)).not.toBeInTheDocument()),await k(n.onValueChange).toHaveBeenLastCalledWith(null),await k(r).toHaveTextContent(`Pick a date`)}}),q=P.story({name:`Focus After Outside Press`,tags:[`!autodocs`],globals:{viewport:{value:`mobile2`,isRotated:!1}},args:{label:`Due date`,className:`w-64`,onBlur:A()},beforeEach(){let e=HTMLElement.prototype.focus;return HTMLElement.prototype.focus=function(){e.call(this)},()=>{HTMLElement.prototype.focus=e}},play:async({canvas:e,userEvent:t,args:n})=>{await M(()=>k(window.innerWidth).toBeLessThan(768));let r=await e.findByRole(`button`,{name:`Due date`});await M(()=>k(r).toHaveAttribute(`data-slot`,`drawer-trigger`)),await t.click(r),await j.findByRole(`dialog`,{name:`Due date`}),await k(n.onBlur).not.toHaveBeenCalled(),await t.click(document.elementFromPoint(5,5)),await M(()=>k(j.queryByRole(`dialog`)).not.toBeInTheDocument()),await M(()=>k(r).toHaveFocus()),await t.tab(),await k(n.onBlur).toHaveBeenCalledTimes(1)}}),J=P.story({name:`Keyboard On Mobile`,globals:{viewport:{value:`mobile1`,isRotated:!1}},args:{label:`Due date`,defaultValue:`2026-02-10`,className:`w-64`},play:async({canvas:e,userEvent:t})=>{let n=e.getByRole(`button`,{name:`Due date`});await M(()=>k(n.isConnected&&window.innerWidth<768).toBe(!0)),await M(()=>k(e.getByRole(`button`,{name:`Due date`})).toHaveAttribute(`data-slot`,`drawer-trigger`)),e.getByRole(`button`,{name:`Due date`}).focus(),await t.keyboard(`{Enter}`);let r=await j.findByRole(`button`,{name:/February 10th/});await M(()=>k(r).toHaveFocus())}}),Y=P.story({name:`Not A Date`,args:{label:`Due date`,defaultValue:`2026-02-31`,name:`dueDate`,className:`w-64`},play:async({canvas:e,canvasElement:t,userEvent:n})=>{await k(t.querySelector(`input[name=dueDate]`)).toHaveValue(``),await n.click(e.getByRole(`button`,{name:`Due date`})),await j.findByRole(`dialog`,{name:`Due date`}),await k(j.queryByRole(`button`,{name:`Clear`})).not.toBeInTheDocument()}}),X=P.story({name:`In Form Field On Mobile`,globals:{viewport:{value:`mobile2`,isRotated:!1}},render:()=>(0,O.jsx)(E,{}),play:async({canvas:e,userEvent:t})=>{await M(()=>k(e.getByRole(`button`,{name:`Due date`})).toHaveAttribute(`data-slot`,`drawer-trigger`)),await t.click(e.getByRole(`button`,{name:`Due date`}));let n=await j.findByRole(`dialog`,{name:`Due date`});await k(n.querySelector(`[data-slot=drawer-title]`)).toHaveTextContent(`Due date`)}}),Z=P.story({name:`Blur Event`,args:{label:`Due date`,className:`w-64`,onBlur:A()},render:e=>(0,O.jsxs)(`div`,{className:`grid gap-80`,children:[(0,O.jsx)(C,{...e}),(0,O.jsx)(u,{"aria-label":`Note`,placeholder:`Note`,className:`w-64`})]}),play:async({canvas:e,userEvent:t,args:n})=>{await t.click(e.getByRole(`button`,{name:`Due date`}));let r=await j.findByRole(`dialog`,{name:`Due date`});await M(()=>k(r).toContainElement(document.activeElement)),await k(n.onBlur).not.toHaveBeenCalled(),await t.click(e.getByRole(`textbox`,{name:`Note`})),await M(()=>k(j.queryByRole(`dialog`)).not.toBeInTheDocument()),await k(n.onBlur).toHaveBeenCalledOnce()}}),Q=[`Default`,`Controlled`,`MinMax`,`InVietnamese`,`MonthAndYear`,`MonthAndYearOnMobile`,`MinMaxMenus`,`Invalid`,`Disabled`,`InFormField`,`Mobile`,`FocusAfterOutsidePress`,`KeyboardOnMobile`,`NotADate`,`InFormFieldOnMobile`,`BlurEvent`],F.input.parameters={...F.input.parameters,docs:{...F.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Default",
  args: {
    label: "Due date",
    description: "When the invoice must be paid.",
    defaultValue: "2026-01-15",
    className: "w-64",
    onBlur: fn(),
    onValueChange: fn(),
  },
  play: async ({ canvas, userEvent, args }) => {
    const trigger = canvas.getByRole("button", { name: "Due date" })
    await expect(trigger).toHaveTextContent("Jan 15, 2026")
    // the label names the button, so the date must be in its description
    await expect(trigger).toHaveAccessibleDescription(
      "Jan 15, 2026 When the invoice must be paid."
    )
    await userEvent.click(trigger)
    const calendar = await screen.findByRole("dialog", { name: "Due date" })
    await waitFor(() =>
      expect(
        within(calendar).getByRole("button", { name: /January 15th/ })
      ).toHaveFocus()
    )
    await userEvent.click(
      within(calendar).getByRole("button", { name: /January 31st/ })
    )
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )
    await expect(args.onValueChange).toHaveBeenCalledWith("2026-01-31")
    await expect(trigger).toHaveTextContent("Jan 31, 2026")
    await waitFor(() => expect(trigger).toHaveFocus())
    await expect(args.onBlur).not.toHaveBeenCalled()
    // picking the same day again keeps it
    await userEvent.click(trigger)
    await userEvent.click(
      await screen.findByRole("button", { name: /January 31st/ })
    )
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )
    await expect(args.onValueChange).toHaveBeenCalledTimes(1)
  },
})`,...F.input.parameters?.docs?.source},description:{story:`A labelled date with help text. Picking a day closes the calendar.

@summary for one day, such as a due date`,...F.input.parameters?.docs?.description}}},I.input.parameters={...I.input.parameters,docs:{...I.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Controlled",
  args: { label: "Delivery date" },
  render: function ControlledRender() {
    const [day, setDay] = useState<string | null>("2026-03-01")
    return (
      <div className="flex w-64 flex-col gap-2">
        <DatePickerField
          label="Delivery date"
          value={day}
          onValueChange={setDay}
        />
        <p className="text-sm text-muted-foreground">
          Selected: {day ?? "none"}
        </p>
      </div>
    )
  },
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Delivery date" })
    await userEvent.click(trigger)
    await userEvent.click(await screen.findByRole("button", { name: "Clear" }))
    await waitFor(() =>
      expect(canvas.getByText("Selected: none")).toBeInTheDocument()
    )
    await expect(trigger).toHaveTextContent("Pick a date")
  },
})`,...I.input.parameters?.docs?.source},description:{story:"The parent owns the value through `value` and `onValueChange`. Clear reports `null`.\n\n@summary when the parent owns the selected day",...I.input.parameters?.docs?.description}}},L.input.parameters={...L.input.parameters,docs:{...L.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Min Max",
  args: {
    label: "Delivery date",
    description: "Between 10 and 20 January.",
    min: "2026-01-10",
    max: "2026-01-20",
    className: "w-64",
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Delivery date" }))
    // without a value it opens on a month that has days to pick
    await expect(
      await screen.findByRole("button", { name: /January 9th/ })
    ).toBeDisabled()
    await expect(
      screen.getByRole("button", { name: /January 10th/ })
    ).toBeEnabled()
    await expect(
      screen.getByRole("button", { name: /January 20th/ })
    ).toBeEnabled()
    await expect(
      screen.getByRole("button", { name: /January 21st/ })
    ).toBeDisabled()
  },
})`,...L.input.parameters?.docs?.source},description:{story:"`min` and `max` block the days outside, and the arrows stop at their months.\n\n@summary when only some days can be picked",...L.input.parameters?.docs?.description}}},R.input.parameters={...R.input.parameters,docs:{...R.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "In Vietnamese",
  args: {
    label: "Ngày giao",
    placeholder: "Chọn ngày",
    clearLabel: "Xóa",
    closeLabel: "Đóng",
    locale: vi,
    defaultValue: "2026-01-15",
    className: "w-64",
  },
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Ngày giao" })
    await expect(trigger).toHaveTextContent("15 thg 1, 2026")
    await userEvent.click(trigger)
    // the menus take their names and months from the locale
    const month = await screen.findByRole("combobox", { name: "Chọn tháng" })
    await expect(month).toHaveTextContent("Tháng 1")
    await expect(
      screen.getByRole("combobox", { name: "Chọn năm" })
    ).toHaveTextContent("2026")
    await userEvent.click(month)
    await userEvent.click(
      await screen.findByRole("option", { name: "Tháng 9" })
    )
    await waitFor(() => expect(month).toHaveTextContent("Tháng 9"))
  },
})`,...R.input.parameters?.docs?.source},description:{story:'`locale` translates the calendar and the shown date; the value stays `"YYYY-MM-DD"`. Translate the\nother texts with `placeholder`, `clearLabel` and `closeLabel`.\n\n@summary to show dates in another language',...R.input.parameters?.docs?.description}}},z.input.parameters={...z.input.parameters,docs:{...z.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Month And Year",
  args: {
    label: "Birth date",
    defaultValue: "2026-01-15",
    className: "w-64",
    onBlur: fn(),
    onValueChange: fn(),
  },
  play: async ({ canvas, userEvent, args }) => {
    const trigger = canvas.getByRole("button", { name: "Birth date" })
    await userEvent.click(trigger)
    const month = await screen.findByRole("combobox", { name: /month/i })
    const year = screen.getByRole("combobox", { name: /year/i })
    await userEvent.click(year)
    await userEvent.click(await screen.findByRole("option", { name: "1990" }))
    await waitFor(() => expect(year).toHaveFocus())
    await userEvent.click(month)
    await userEvent.keyboard("{Escape}")
    await waitFor(() => expect(month).toHaveFocus())
    await userEvent.click(month)
    await userEvent.click(await screen.findByRole("option", { name: "Sep" }))
    await waitFor(() => expect(month).toHaveTextContent("Sep"))
    await expect(args.onBlur).not.toHaveBeenCalled()
    await userEvent.click(
      screen.getByRole("button", { name: /September 2nd, 1990/ })
    )
    await expect(args.onValueChange).toHaveBeenCalledWith("1990-09-02")
    await expect(trigger).toHaveTextContent("Sep 2, 1990")
  },
})`,...z.input.parameters?.docs?.source},description:{story:"The heading has a menu for the month and one for the year, between the arrows. Years go from 100\nback to 10 ahead, or follow `min` and `max`, and always include the selected day.\n\n@summary to jump to a day far from today, such as a birth date",...z.input.parameters?.docs?.description}}},B.input.parameters={...B.input.parameters,docs:{...B.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Month And Year On Mobile",
  globals: { viewport: { value: "mobile1", isRotated: false } },
  args: {
    label: "Birth date",
    defaultValue: "2026-01-15",
    className: "w-64",
    onValueChange: fn(),
  },
  play: async ({ canvas, userEvent, args }) => {
    await waitFor(() =>
      expect(document.querySelector("[data-slot=drawer-trigger]")).toBeTruthy()
    )
    await userEvent.click(canvas.getByRole("button", { name: "Birth date" }))
    const month = await screen.findByRole("combobox", { name: /month/i })
    const year = screen.getByRole("combobox", { name: /year/i })
    for (const menu of [month, year]) {
      await expect(menu.tagName).toBe("SELECT")
      await expect(menu.offsetHeight).toBeGreaterThanOrEqual(36)
      await expect(getComputedStyle(menu).fontSize).toBe("16px")
    }
    await userEvent.selectOptions(year, "1990")
    await userEvent.selectOptions(month, "Sep")
    await userEvent.click(
      screen.getByRole("button", { name: /September 2nd, 1990/ })
    )
    await expect(args.onValueChange).toHaveBeenCalledWith("1990-09-02")
  },
})`,...B.input.parameters?.docs?.source},description:{story:`Below 768px the two menus are the phone's own, so no sheet opens on top of the sheet.

@summary choosing a month and year on a phone`,...B.input.parameters?.docs?.description}}},V.input.parameters={...V.input.parameters,docs:{...V.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Min Max Menus",
  args: {
    label: "Delivery date",
    min: "2026-01-10",
    max: "2026-03-20",
    defaultValue: "2026-01-15",
    className: "w-64",
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Delivery date" }))
    await userEvent.click(
      await screen.findByRole("combobox", { name: /month/i })
    )
    const enabled = () =>
      screen
        .getAllByRole("option")
        .filter((option) => !option.hasAttribute("data-disabled"))
        .map((option) => option.textContent)
    await waitFor(() => expect(enabled()).toEqual(["Jan", "Feb", "Mar"]))
    await userEvent.keyboard("{Escape}")
    await userEvent.click(screen.getByRole("combobox", { name: /year/i }))
    await waitFor(() => expect(enabled()).toEqual(["2026"]))
  },
})`,...V.input.parameters?.docs?.source},description:{story:"The menus offer only the months and years between `min` and `max`.\n\n@summary when the allowed days span a few months",...V.input.parameters?.docs?.description}}},H.input.parameters={...H.input.parameters,docs:{...H.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Invalid",
  args: { label: "Due date", invalid: true, className: "w-64" },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("button", { name: "Due date" })
    ).toHaveAttribute("aria-invalid", "true")
  },
})`,...H.input.parameters?.docs?.source},description:{story:`A required day left empty: \`invalid\` turns the label and the button red.

@summary when a required day was left empty`,...H.input.parameters?.docs?.description}}},U.input.parameters={...U.input.parameters,docs:{...U.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Disabled",
  args: {
    label: "Due date",
    defaultValue: "2026-01-15",
    disabled: true,
    className: "w-64",
  },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("button", { name: "Due date" })
    ).toBeDisabled()
  },
})`,...U.input.parameters?.docs?.source},description:{story:`The value cannot change right now, such as while saving.

@summary when the value cannot change right now`,...U.input.parameters?.docs?.description}}},G.input.parameters={...G.input.parameters,docs:{...G.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "In Form Field",
  render: () => <InvoiceForm />,
  play: async ({ canvas, canvasElement, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Save" }))
    await expect(
      await canvas.findByText("Choose a due date.")
    ).toBeInTheDocument()
    const trigger = canvas.getByRole("button", { name: "Due date" })
    // RHF shouldFocusError focuses the first invalid field through field.ref
    await waitFor(() => expect(trigger).toHaveFocus())
    await userEvent.keyboard("{Enter}")
    await waitFor(() =>
      expect(document.activeElement?.closest("td")).not.toBeNull()
    )
    await userEvent.keyboard("{Enter}")
    await waitFor(() =>
      expect(canvas.queryByText("Choose a due date.")).not.toBeInTheDocument()
    )
    const data = new FormData(canvasElement.querySelector("form")!)
    await expect(data.get("due")).toMatch(/^\\d{4}-\\d{2}-\\d{2}$/)
  },
})`,...G.input.parameters?.docs?.source},description:{story:"Inside `FormField`, leave `label` to FormField and pass `id`, `invalid`, `describedBy`, `onBlur`\nand `ref` through; RHF and zod own the value and the error.\n\n@summary inside a react-hook-form form via FormField",...G.input.parameters?.docs?.description}}},K.input.parameters={...K.input.parameters,docs:{...K.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Mobile",
  globals: { viewport: { value: "mobile1", isRotated: false } },
  args: {
    label: "Due date",
    defaultValue: "2026-02-01",
    className: "w-64",
    onBlur: fn(),
    onValueChange: fn(),
  },
  play: async ({ canvas, userEvent, args }) => {
    // the first render is the desktop one
    await waitFor(() =>
      expect(document.querySelector("[data-slot=drawer-trigger]")).toBeTruthy()
    )
    const trigger = canvas.getByRole("button", { name: "Due date" })
    await userEvent.click(trigger)
    const sheet = await screen.findByRole("dialog", { name: "Due date" })
    await waitFor(() => {
      const box = sheet.getBoundingClientRect()
      expect(box.width).toBe(window.innerWidth)
      expect(Math.abs(box.bottom - window.innerHeight)).toBeLessThan(1)
    })
    const body = sheet.querySelector("[data-slot=date-picker-sheet-body]")!
    await expect(body.scrollWidth).toBeLessThanOrEqual(body.clientWidth)
    // paging does not change the height of the sheet
    const { height } = sheet.getBoundingClientRect()
    await userEvent.click(screen.getByRole("button", { name: /next month/i }))
    await expect(sheet.getBoundingClientRect().height).toBeCloseTo(height, 1)
    const day = screen.getByRole("button", { name: /March 31st/ })
    await expect(day.getBoundingClientRect().width).toBeGreaterThan(36)
    await userEvent.click(day)
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )
    await expect(args.onValueChange).toHaveBeenCalledWith("2026-03-31")
    await expect(trigger).toHaveTextContent("Mar 31, 2026")
    await expect(trigger).toHaveFocus()
    await expect(args.onBlur).not.toHaveBeenCalled()
    await userEvent.click(trigger)
    await userEvent.click(await screen.findByRole("button", { name: "Clear" }))
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )
    await expect(args.onValueChange).toHaveBeenLastCalledWith(null)
    await expect(trigger).toHaveTextContent("Pick a date")
  },
})`,...K.input.parameters?.docs?.source},description:{story:`On screens below 768px the calendar opens in a bottom sheet, with \`label\` as its heading. Picking a
day, a swipe down or a tap outside closes it.

@summary on small screens, where the calendar opens as a bottom sheet`,...K.input.parameters?.docs?.description}}},q.input.parameters={...q.input.parameters,docs:{...q.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Focus After Outside Press",
  // replaces \`focus\` for the whole page, and the docs page runs all stories at once
  tags: ["!autodocs"],
  globals: { viewport: { value: "mobile2", isRotated: false } },
  args: {
    label: "Due date",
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
    const field = await canvas.findByRole("button", { name: "Due date" })
    await waitFor(() =>
      expect(field).toHaveAttribute("data-slot", "drawer-trigger")
    )
    await userEvent.click(field)
    await screen.findByRole("dialog", { name: "Due date" })
    await expect(args.onBlur).not.toHaveBeenCalled()
    await userEvent.click(document.elementFromPoint(5, 5)!)
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )
    await waitFor(() => expect(field).toHaveFocus())
    await userEvent.tab()
    await expect(args.onBlur).toHaveBeenCalledTimes(1)
  },
})`,...q.input.parameters?.docs?.source},description:{story:"Chrome on Android cannot focus without scrolling, so Base UI leaves focus on `<body>` after a tap\noutside the sheet; the field takes it back, and `onBlur` runs when the user leaves.\n\n@summary focus after closing on Android",...q.input.parameters?.docs?.description}}},J.input.parameters={...J.input.parameters,docs:{...J.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Keyboard On Mobile",
  globals: { viewport: { value: "mobile1", isRotated: false } },
  args: { label: "Due date", defaultValue: "2026-02-10", className: "w-64" },
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Due date" })
    await waitFor(() =>
      expect(trigger.isConnected && window.innerWidth < 768).toBe(true)
    )
    await waitFor(() =>
      expect(canvas.getByRole("button", { name: "Due date" })).toHaveAttribute(
        "data-slot",
        "drawer-trigger"
      )
    )
    canvas.getByRole("button", { name: "Due date" }).focus()
    await userEvent.keyboard("{Enter}")
    const day = await screen.findByRole("button", { name: /February 10th/ })
    await waitFor(() => expect(day).toHaveFocus())
  },
})`,...J.input.parameters?.docs?.source},description:{story:`A keyboard opens the sheet at the selected day, as in the popover.

@summary keyboard use in a narrow window`,...J.input.parameters?.docs?.description}}},Y.input.parameters={...Y.input.parameters,docs:{...Y.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Not A Date",
  args: {
    label: "Due date",
    defaultValue: "2026-02-31",
    name: "dueDate",
    className: "w-64",
  },
  play: async ({ canvas, canvasElement, userEvent }) => {
    await expect(
      canvasElement.querySelector("input[name=dueDate]")
    ).toHaveValue("")
    await userEvent.click(canvas.getByRole("button", { name: "Due date" }))
    await screen.findByRole("dialog", { name: "Due date" })
    await expect(
      screen.queryByRole("button", { name: "Clear" })
    ).not.toBeInTheDocument()
  },
})`,...Y.input.parameters?.docs?.source},description:{story:`A string that is not a date counts as empty: no Clear, and the form gets \`""\`.

@summary a value from elsewhere that is not a date`,...Y.input.parameters?.docs?.description}}},X.input.parameters={...X.input.parameters,docs:{...X.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "In Form Field On Mobile",
  globals: { viewport: { value: "mobile2", isRotated: false } },
  render: () => <InvoiceForm />,
  play: async ({ canvas, userEvent }) => {
    await waitFor(() =>
      expect(canvas.getByRole("button", { name: "Due date" })).toHaveAttribute(
        "data-slot",
        "drawer-trigger"
      )
    )
    await userEvent.click(canvas.getByRole("button", { name: "Due date" }))
    const sheet = await screen.findByRole("dialog", { name: "Due date" })
    await expect(
      sheet.querySelector("[data-slot=drawer-title]")
    ).toHaveTextContent("Due date")
  },
})`,...X.input.parameters?.docs?.source},description:{story:`Inside \`FormField\`, the sheet takes the form label as its heading.

@summary a form on a small screen`,...X.input.parameters?.docs?.description}}},Z.input.parameters={...Z.input.parameters,docs:{...Z.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Blur Event",
  args: { label: "Due date", className: "w-64", onBlur: fn() },
  render: (args) => (
    <div className="grid gap-80">
      <DatePickerField {...args} />
      <Input aria-label="Note" placeholder="Note" className="w-64" />
    </div>
  ),
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Due date" }))
    const calendar = await screen.findByRole("dialog", { name: "Due date" })
    await waitFor(() =>
      expect(calendar).toContainElement(document.activeElement as HTMLElement)
    )
    await expect(args.onBlur).not.toHaveBeenCalled()
    await userEvent.click(canvas.getByRole("textbox", { name: "Note" }))
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )
    await expect(args.onBlur).toHaveBeenCalledOnce()
  },
})`,...Z.input.parameters?.docs?.source},description:{story:`\`onBlur\` is called when focus leaves the field, also by a click on another field while the calendar
is open.

@summary for validation on blur`,...Z.input.parameters?.docs?.description}}}})))()}$();export{Z as BlurEvent,I as Controlled,F as Default,U as Disabled,q as FocusAfterOutsidePress,G as InFormField,X as InFormFieldOnMobile,R as InVietnamese,H as Invalid,J as KeyboardOnMobile,L as MinMax,V as MinMaxMenus,K as Mobile,z as MonthAndYear,B as MonthAndYearOnMobile,Y as NotADate,Q as __namedExportsOrder,P as default};