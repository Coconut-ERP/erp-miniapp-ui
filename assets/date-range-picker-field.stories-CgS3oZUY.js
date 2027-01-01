import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{B as n,S as r,V as i,n as a,r as o,z as s}from"./iframe-O7Wkrg95.js";import{r as c,t as l}from"./button-pc7gaolx.js";import{n as ee,t as u}from"./use-mobile-BytcnfgL.js";import{d,f as te,l as f,m as p,n as m,o as h,p as g,r as _,s as v,t as y,u as b}from"./form-field-BZCv2upf.js";import{a as x,d as S}from"./field-CfTIn6Gx.js";import{n as ne,t as C}from"./use-field-value-yMgLvFBU.js";import{r as w,t as re}from"./calendar-CahQg0x6.js";import{a as T,c as E,i as ie,n as D,o as ae,r as oe,s as se}from"./iso-date-DS421H5A.js";import{n as O,t as k}from"./vi-CIDiz_k0.js";function ce(e){return f(_,e)}function le(){return(le=t((()=>{b(),h()})))()}function A({value:e,defaultValue:t=null,onValueChange:n,min:r,max:i,locale:a,placeholder:o=`Pick a period`,fromName:s,toName:c,...l}){let u=ee(),[d,te]=j.useState(!1),[f,p]=j.useState(),[m,h]=j.useState(),[g,_]=ne(e,t,null,n),v=`${g?.from}/${g?.to}`,y=f?.over===v?f.day:void 0,b=D(g?.from),x=D(g?.to),S=b&&x&&b<=x?{from:b,to:x}:void 0,C=D(r),w=D(i),T=se(C,w,S?.from,S?.to),E=u||T.startMonth.getFullYear()===T.endMonth.getFullYear()&&T.startMonth.getMonth()===T.endMonth.getMonth();function O(e){p(void 0),e&&h(void 0),te(e)}function k(e){(e?.from!==g?.from||e?.to!==g?.to)&&_(e),O(!1)}return(0,M.jsx)(ie,{...l,open:d,onOpenChange:O,text:S&&new Intl.DateTimeFormat(a?.code??`en-US`,{dateStyle:`medium`}).formatRange(S.from,S.to),placeholder:o,onClear:S&&(()=>k(null)),inputs:[[s,S&&g.from],[c,S&&g.to]].map(([e,t],n)=>e!==void 0&&(0,M.jsx)(`input`,{type:`hidden`,name:e,value:t??``,disabled:l.disabled},n)),children:(0,M.jsx)(re,{mode:`range`,required:!0,resetOnSelect:!0,selected:y?{from:y,to:void 0}:S,onSelect:({from:e,to:t})=>{e&&t?k({from:oe(e),to:oe(t)}):e&&p({day:e,over:v})},month:m??S?.from??new Date,onMonthChange:h,...T,...ae(u,a),numberOfMonths:E?1:2,showOutsideDays:E,disabled:[...C?[{before:C}]:[],...w?[{after:w}]:[]],fixedWeeks:!0,locale:a,className:u?`mx-auto w-full max-w-sm bg-transparent p-0 [--cell-size:--spacing(9)]`:void 0})})}var j,M;function N(){return(N=t((()=>{j=e(s(),1),w(),u(),E(),T(),C(),M=r()})))()}var P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,$,ue;function de(){return(de=t((()=>{n(),a(),d(),P=s(),k(),g(),h(),le(),c(),S(),N(),m(),F=r(),i(),{expect:I,fn:L,screen:R,waitFor:z}=__STORYBOOK_MODULE_TEST__,B=o.meta({title:`Composed/DateRangePickerField`,component:A,parameters:{docs:{description:{component:`DateRangePickerField picks a period of whole days from a calendar. The value is
\`{ from, to }\`, two \`"YYYY-MM-DD"\` strings, both days included. The first day clicked starts the
period and the second one ends it, in either order. Closing before the second day keeps the old
value. For one day use [DatePickerField](?path=/docs/composed-datepickerfield--docs).

@summary a field for a period, held as two "YYYY-MM-DD" strings`}}}}),V=B.story({name:`Default`,args:{label:`Report period`,description:`Invoices dated in these days.`,defaultValue:{from:`2026-01-12`,to:`2026-01-16`},fromName:`from`,toName:`to`,className:`w-64`,onBlur:L(),onValueChange:L()},play:async({canvas:e,canvasElement:t,userEvent:n,args:r})=>{let i=e.getByRole(`button`,{name:`Report period`});await I(i).toHaveAccessibleDescription(/^Jan 12\s–\s16, 2026 Invoices dated in these days\.$/),await n.click(i),await z(()=>I(R.getAllByRole(`grid`)).toHaveLength(2)),await z(()=>I(R.getByRole(`button`,{name:/January 12th.*selected/})).toHaveFocus()),await n.click(R.getByRole(`button`,{name:/January 28th/})),await I(R.getAllByRole(`button`,{name:/, selected$/})).toHaveLength(1),await I(r.onValueChange).not.toHaveBeenCalled(),await n.click(R.getByRole(`button`,{name:/February 3rd/})),await z(()=>I(R.queryByRole(`dialog`)).not.toBeInTheDocument()),await I(r.onValueChange).toHaveBeenCalledTimes(1),await I(r.onValueChange).toHaveBeenCalledWith({from:`2026-01-28`,to:`2026-02-03`}),await I(i).toHaveTextContent(/Jan 28\s–\sFeb 3, 2026/);let a=new FormData;for(let e of t.querySelectorAll(`input`))a.set(e.name,e.value);await I(Object.fromEntries(a)).toEqual({from:`2026-01-28`,to:`2026-02-03`}),await z(()=>I(i).toHaveFocus()),await I(r.onBlur).not.toHaveBeenCalled()}}),H=B.story({name:`Picking Backwards`,args:{label:`Leave`,defaultValue:{from:`2026-01-12`,to:`2026-01-16`},className:`w-64`,onValueChange:L()},play:async({canvas:e,userEvent:t,args:n})=>{let r=e.getByRole(`button`,{name:`Leave`});await t.click(r),await t.click(await R.findByRole(`button`,{name:/January 23rd/})),await t.click(R.getByRole(`button`,{name:/January 20th/})),await I(n.onValueChange).toHaveBeenLastCalledWith({from:`2026-01-20`,to:`2026-01-23`}),await z(()=>I(R.queryByRole(`dialog`)).not.toBeInTheDocument()),await t.click(r);let i=await R.findByRole(`button`,{name:/January 9th/});await t.click(i),await t.click(i),await I(n.onValueChange).toHaveBeenLastCalledWith({from:`2026-01-09`,to:`2026-01-09`})}}),U=B.story({name:`Abandoning A Draft`,args:{label:`Leave`,defaultValue:{from:`2026-01-12`,to:`2026-01-16`},className:`w-64`,onValueChange:L()},play:async({canvas:e,userEvent:t,args:n})=>{let r=e.getByRole(`button`,{name:`Leave`});await t.click(r),await t.click(await R.findByRole(`button`,{name:/January 27th/})),await t.keyboard(`{Escape}`),await z(()=>I(R.queryByRole(`dialog`)).not.toBeInTheDocument()),await I(n.onValueChange).not.toHaveBeenCalled(),await I(r).toHaveTextContent(/Jan 12\s–\s16, 2026/),await t.click(r),await R.findByRole(`dialog`),await I(R.getAllByRole(`button`,{name:/, selected$/})).toHaveLength(5)}}),W=B.story({name:`Keyboard`,args:{label:`Leave`,defaultValue:{from:`2026-01-30`,to:`2026-01-30`},className:`w-64`,onValueChange:L()},play:async({canvas:e,userEvent:t,args:n})=>{e.getByRole(`button`,{name:`Leave`}).focus(),await t.keyboard(`{Enter}`);let r=e=>R.getByRole(`button`,{name:e});await z(()=>I(r(/January 30th/)).toHaveFocus()),await t.keyboard(`{Enter}`),await t.keyboard(`{ArrowDown}`),await z(()=>I(r(/February 6th/)).toHaveFocus()),await t.keyboard(`{Enter}`),await I(n.onValueChange).toHaveBeenCalledWith({from:`2026-01-30`,to:`2026-02-06`})}}),G=B.story({name:`Controlled`,args:{label:`Booking`},render:function(){let[e,t]=(0,P.useState)({from:`2026-03-01`,to:`2026-03-05`});return(0,F.jsxs)(`div`,{className:`flex w-64 flex-col gap-2`,children:[(0,F.jsx)(A,{label:`Booking`,value:e,onValueChange:t}),(0,F.jsxs)(`p`,{className:`text-sm text-muted-foreground`,children:[`Selected: `,e?`${e.from} to ${e.to}`:`none`]})]})},play:async({canvas:e,userEvent:t})=>{let n=e.getByRole(`button`,{name:`Booking`});await t.click(n),await t.click(await R.findByRole(`button`,{name:`Clear`})),await z(()=>I(e.getByText(`Selected: none`)).toBeInTheDocument()),await I(n).toHaveTextContent(`Pick a period`)}}),K=B.story({name:`Min Max`,args:{label:`Delivery window`,description:`Between 10 and 20 January.`,min:`2026-01-10`,max:`2026-01-20`,className:`w-64`},play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`Delivery window`})),await I(await R.findByRole(`button`,{name:/January 9th/})).toBeDisabled(),await I(R.getAllByRole(`grid`)).toHaveLength(1),await I(R.getByRole(`button`,{name:/next month/i})).toHaveAttribute(`aria-disabled`,`true`)}}),q=B.story({name:`Last Months`,args:{label:`Report period`,defaultValue:{from:`2026-12-05`,to:`2026-12-10`},min:`2026-03-05`,max:`2026-12-20`,className:`w-64`},play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`Report period`})),await z(()=>I(R.getAllByRole(`grid`)).toHaveLength(2)),await t.click(R.getAllByRole(`combobox`,{name:/month/i})[0]),await t.click(await R.findByRole(`option`,{name:`Dec`})),await I(R.getAllByRole(`grid`)).toHaveLength(2),await I(R.getByRole(`grid`,{name:`December 2026`})).toBeVisible()}}),J=B.story({name:`In Vietnamese`,args:{label:`Kỳ báo cáo`,placeholder:`Chọn khoảng ngày`,clearLabel:`Xóa`,closeLabel:`Đóng`,locale:O,defaultValue:{from:`2026-01-12`,to:`2026-02-16`},className:`w-72`},play:async({canvas:e,userEvent:t})=>{let n=e.getByRole(`button`,{name:`Kỳ báo cáo`});await I(n).toHaveTextContent(/12 thg 1.*16 thg 2, 2026/),await t.click(n);let r=await R.findAllByRole(`combobox`,{name:`Chọn tháng`});await I(r[0]).toHaveTextContent(`Tháng 1`),await I(r[1]).toHaveTextContent(`Tháng 2`)}}),Y=B.story({name:`Invalid`,args:{label:`Report period`,invalid:!0,className:`w-64`},play:async({canvas:e})=>{await I(e.getByRole(`button`,{name:`Report period`})).toHaveAttribute(`aria-invalid`,`true`)}}),X=B.story({name:`Disabled`,args:{label:`Report period`,defaultValue:{from:`2026-01-12`,to:`2026-01-16`},disabled:!0,className:`w-64`},play:async({canvas:e})=>{await I(e.getByRole(`button`,{name:`Report period`})).toBeDisabled()}}),Z=B.story({name:`Not A Period`,args:{label:`Report period`,defaultValue:{from:`2026-01-16`,to:`2026-01-12`},fromName:`from`,toName:`to`,className:`w-64`},play:async({canvas:e,canvasElement:t})=>{await I(e.getByRole(`button`,{name:`Report period`})).toHaveTextContent(`Pick a period`);for(let e of t.querySelectorAll(`input`))await I(e).toHaveValue(``)}}),Q=B.story({name:`In Form Field`,render:function(){let e=v({period:v({from:ce(),to:ce()}).nullable().refine(e=>e!==null,`Choose a period.`)}),t=p({resolver:te(e),defaultValues:{period:null}}),[n,r]=(0,P.useState)(``);return(0,F.jsx)(`form`,{className:`w-64`,noValidate:!0,onSubmit:t.handleSubmit(e=>r(JSON.stringify(e))),children:(0,F.jsxs)(x,{children:[(0,F.jsx)(y,{control:t.control,name:`period`,label:`Report period`,render:({field:e,id:t,invalid:n,describedBy:r})=>(0,F.jsx)(A,{id:t,invalid:n,"aria-describedby":r,value:e.value,onValueChange:e.onChange,onBlur:e.onBlur,ref:e.ref})}),(0,F.jsx)(l,{type:`submit`,children:`Save`}),(0,F.jsx)(`output`,{className:`text-sm wrap-anywhere`,children:n})]})})},play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`Save`})),await I(await e.findByText(`Choose a period.`)).toBeInTheDocument();let n=e.getByRole(`button`,{name:`Report period`});await z(()=>I(n).toHaveFocus()),await t.keyboard(`{Enter}`),await z(()=>I(document.activeElement?.closest(`td`)).not.toBeNull()),await t.keyboard(`{Enter}{ArrowRight}{Enter}`),await z(()=>I(e.queryByText(`Choose a period.`)).not.toBeInTheDocument()),await t.click(e.getByRole(`button`,{name:`Save`})),await I(await e.findByText(/"period":\{"from":"\d{4}-\d\d-\d\d","to":/)).toBeInTheDocument()}}),$=B.story({name:`Mobile`,globals:{viewport:{value:`mobile1`,isRotated:!1}},args:{label:`Report period`,defaultValue:{from:`2026-02-02`,to:`2026-02-06`},className:`w-64`,onBlur:L(),onValueChange:L()},play:async({canvas:e,userEvent:t,args:n})=>{await z(()=>I(document.querySelector(`[data-slot=drawer-trigger]`)).toBeTruthy());let r=e.getByRole(`button`,{name:`Report period`});await t.click(r);let i=await R.findByRole(`dialog`,{name:`Report period`});await I(R.getAllByRole(`grid`)).toHaveLength(1),await t.click(R.getByRole(`button`,{name:/next month/i})),await t.click(R.getByRole(`button`,{name:/March 30th/})),await I(i).toBeInTheDocument(),await t.click(R.getByRole(`button`,{name:/next month/i})),await t.click(R.getByRole(`button`,{name:/April 10th/})),await z(()=>I(R.queryByRole(`dialog`)).not.toBeInTheDocument()),await I(n.onValueChange).toHaveBeenCalledTimes(1),await I(n.onValueChange).toHaveBeenCalledWith({from:`2026-03-30`,to:`2026-04-10`}),await I(r).toHaveFocus(),await I(n.onBlur).not.toHaveBeenCalled()}}),ue=[`Default`,`PickingBackwards`,`AbandoningADraft`,`Keyboard`,`Controlled`,`MinMax`,`LastMonths`,`InVietnamese`,`Invalid`,`Disabled`,`NotAPeriod`,`InFormField`,`Mobile`],V.input.parameters={...V.input.parameters,docs:{...V.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Default",
  args: {
    label: "Report period",
    description: "Invoices dated in these days.",
    defaultValue: { from: "2026-01-12", to: "2026-01-16" },
    fromName: "from",
    toName: "to",
    className: "w-64",
    onBlur: fn(),
    onValueChange: fn(),
  },
  play: async ({ canvas, canvasElement, userEvent, args }) => {
    const trigger = canvas.getByRole("button", { name: "Report period" })
    await expect(trigger).toHaveAccessibleDescription(
      /^Jan 12\\s–\\s16, 2026 Invoices dated in these days\\.$/
    )
    await userEvent.click(trigger)
    await waitFor(() => expect(screen.getAllByRole("grid")).toHaveLength(2))
    await waitFor(() =>
      expect(
        screen.getByRole("button", { name: /January 12th.*selected/ })
      ).toHaveFocus()
    )
    await userEvent.click(screen.getByRole("button", { name: /January 28th/ }))
    // only the new first day is selected until the last one is picked
    await expect(
      screen.getAllByRole("button", { name: /, selected$/ })
    ).toHaveLength(1)
    await expect(args.onValueChange).not.toHaveBeenCalled()
    await userEvent.click(screen.getByRole("button", { name: /February 3rd/ }))
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )
    await expect(args.onValueChange).toHaveBeenCalledTimes(1)
    await expect(args.onValueChange).toHaveBeenCalledWith({
      from: "2026-01-28",
      to: "2026-02-03",
    })
    await expect(trigger).toHaveTextContent(/Jan 28\\s–\\sFeb 3, 2026/)
    const data = new FormData()
    for (const input of canvasElement.querySelectorAll("input")) {
      data.set(input.name, input.value)
    }
    await expect(Object.fromEntries(data)).toEqual({
      from: "2026-01-28",
      to: "2026-02-03",
    })
    await waitFor(() => expect(trigger).toHaveFocus())
    await expect(args.onBlur).not.toHaveBeenCalled()
  },
})`,...V.input.parameters?.docs?.source},description:{story:`Two months side by side. The second day clicked closes the calendar.

@summary for a period, such as a report`,...V.input.parameters?.docs?.description}}},H.input.parameters={...H.input.parameters,docs:{...H.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Picking Backwards",
  args: {
    label: "Leave",
    defaultValue: { from: "2026-01-12", to: "2026-01-16" },
    className: "w-64",
    onValueChange: fn(),
  },
  play: async ({ canvas, userEvent, args }) => {
    const trigger = canvas.getByRole("button", { name: "Leave" })
    await userEvent.click(trigger)
    await userEvent.click(
      await screen.findByRole("button", { name: /January 23rd/ })
    )
    await userEvent.click(screen.getByRole("button", { name: /January 20th/ }))
    await expect(args.onValueChange).toHaveBeenLastCalledWith({
      from: "2026-01-20",
      to: "2026-01-23",
    })
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )
    await userEvent.click(trigger)
    const day = await screen.findByRole("button", { name: /January 9th/ })
    await userEvent.click(day)
    await userEvent.click(day)
    await expect(args.onValueChange).toHaveBeenLastCalledWith({
      from: "2026-01-09",
      to: "2026-01-09",
    })
  },
})`,...H.input.parameters?.docs?.source},description:{story:`The second day may be before the first one, and the same day twice is a period of one day.

@summary picking the last day first`,...H.input.parameters?.docs?.description}}},U.input.parameters={...U.input.parameters,docs:{...U.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Abandoning A Draft",
  args: {
    label: "Leave",
    defaultValue: { from: "2026-01-12", to: "2026-01-16" },
    className: "w-64",
    onValueChange: fn(),
  },
  play: async ({ canvas, userEvent, args }) => {
    const trigger = canvas.getByRole("button", { name: "Leave" })
    await userEvent.click(trigger)
    await userEvent.click(
      await screen.findByRole("button", { name: /January 27th/ })
    )
    await userEvent.keyboard("{Escape}")
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )
    await expect(args.onValueChange).not.toHaveBeenCalled()
    await expect(trigger).toHaveTextContent(/Jan 12\\s–\\s16, 2026/)
    await userEvent.click(trigger)
    await screen.findByRole("dialog")
    await expect(
      screen.getAllByRole("button", { name: /, selected$/ })
    ).toHaveLength(5)
  },
})`,...U.input.parameters?.docs?.source},description:{story:`Closing after the first day keeps the old period, and the calendar opens on it again.

@summary leaving a period unfinished`,...U.input.parameters?.docs?.description}}},W.input.parameters={...W.input.parameters,docs:{...W.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Keyboard",
  args: {
    label: "Leave",
    defaultValue: { from: "2026-01-30", to: "2026-01-30" },
    className: "w-64",
    onValueChange: fn(),
  },
  play: async ({ canvas, userEvent, args }) => {
    canvas.getByRole("button", { name: "Leave" }).focus()
    await userEvent.keyboard("{Enter}")
    const day = (name: RegExp) => screen.getByRole("button", { name })
    await waitFor(() => expect(day(/January 30th/)).toHaveFocus())
    await userEvent.keyboard("{Enter}")
    await userEvent.keyboard("{ArrowDown}")
    await waitFor(() => expect(day(/February 6th/)).toHaveFocus())
    await userEvent.keyboard("{Enter}")
    await expect(args.onValueChange).toHaveBeenCalledWith({
      from: "2026-01-30",
      to: "2026-02-06",
    })
  },
})`,...W.input.parameters?.docs?.source},description:{story:`Arrow keys move between days, also into the next month, and Enter picks the first and the last day.

@summary picking a period with the keyboard`,...W.input.parameters?.docs?.description}}},G.input.parameters={...G.input.parameters,docs:{...G.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Controlled",
  args: { label: "Booking" },
  render: function ControlledRender() {
    const [period, setPeriod] = useState<DateRangeValue | null>({
      from: "2026-03-01",
      to: "2026-03-05",
    })
    return (
      <div className="flex w-64 flex-col gap-2">
        <DateRangePickerField
          label="Booking"
          value={period}
          onValueChange={setPeriod}
        />
        <p className="text-sm text-muted-foreground">
          Selected: {period ? \`\${period.from} to \${period.to}\` : "none"}
        </p>
      </div>
    )
  },
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Booking" })
    await userEvent.click(trigger)
    await userEvent.click(await screen.findByRole("button", { name: "Clear" }))
    await waitFor(() =>
      expect(canvas.getByText("Selected: none")).toBeInTheDocument()
    )
    await expect(trigger).toHaveTextContent("Pick a period")
  },
})`,...G.input.parameters?.docs?.source},description:{story:"The parent owns the value through `value` and `onValueChange`. Clear reports `null`.\n\n@summary when the parent owns the period",...G.input.parameters?.docs?.description}}},K.input.parameters={...K.input.parameters,docs:{...K.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Min Max",
  args: {
    label: "Delivery window",
    description: "Between 10 and 20 January.",
    min: "2026-01-10",
    max: "2026-01-20",
    className: "w-64",
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: "Delivery window" })
    )
    await expect(
      await screen.findByRole("button", { name: /January 9th/ })
    ).toBeDisabled()
    await expect(screen.getAllByRole("grid")).toHaveLength(1)
    await expect(
      screen.getByRole("button", { name: /next month/i })
    ).toHaveAttribute("aria-disabled", "true")
  },
})`,...K.input.parameters?.docs?.source},description:{story:"`min` and `max` block the days outside. Within one month the calendar shows that month only.\n\n@summary when only some days can be picked",...K.input.parameters?.docs?.description}}},q.input.parameters={...q.input.parameters,docs:{...q.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Last Months",
  args: {
    label: "Report period",
    defaultValue: { from: "2026-12-05", to: "2026-12-10" },
    min: "2026-03-05",
    max: "2026-12-20",
    className: "w-64",
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Report period" }))
    await waitFor(() => expect(screen.getAllByRole("grid")).toHaveLength(2))
    await userEvent.click(
      screen.getAllByRole("combobox", { name: /month/i })[0]
    )
    await userEvent.click(await screen.findByRole("option", { name: "Dec" }))
    await expect(screen.getAllByRole("grid")).toHaveLength(2)
    await expect(
      screen.getByRole("grid", { name: "December 2026" })
    ).toBeVisible()
  },
})`,...q.input.parameters?.docs?.source},description:{story:`Two months stay in view up to the last one that \`max\` allows, also after a pick in the menus.

@summary at the end of the allowed range`,...q.input.parameters?.docs?.description}}},J.input.parameters={...J.input.parameters,docs:{...J.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "In Vietnamese",
  args: {
    label: "Kỳ báo cáo",
    placeholder: "Chọn khoảng ngày",
    clearLabel: "Xóa",
    closeLabel: "Đóng",
    locale: vi,
    defaultValue: { from: "2026-01-12", to: "2026-02-16" },
    className: "w-72",
  },
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Kỳ báo cáo" })
    await expect(trigger).toHaveTextContent(/12 thg 1.*16 thg 2, 2026/)
    await userEvent.click(trigger)
    const months = await screen.findAllByRole("combobox", {
      name: "Chọn tháng",
    })
    await expect(months[0]).toHaveTextContent("Tháng 1")
    await expect(months[1]).toHaveTextContent("Tháng 2")
  },
})`,...J.input.parameters?.docs?.source},description:{story:"`locale` translates the calendar and the shown period. Translate the other texts with\n`placeholder`, `clearLabel` and `closeLabel`.\n\n@summary to show dates in another language",...J.input.parameters?.docs?.description}}},Y.input.parameters={...Y.input.parameters,docs:{...Y.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Invalid",
  args: { label: "Report period", invalid: true, className: "w-64" },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("button", { name: "Report period" })
    ).toHaveAttribute("aria-invalid", "true")
  },
})`,...Y.input.parameters?.docs?.source},description:{story:`A required period left empty: \`invalid\` turns the label and the button red.

@summary when a required period was left empty`,...Y.input.parameters?.docs?.description}}},X.input.parameters={...X.input.parameters,docs:{...X.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Disabled",
  args: {
    label: "Report period",
    defaultValue: { from: "2026-01-12", to: "2026-01-16" },
    disabled: true,
    className: "w-64",
  },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("button", { name: "Report period" })
    ).toBeDisabled()
  },
})`,...X.input.parameters?.docs?.source},description:{story:`The value cannot change right now, such as while saving.

@summary when the value cannot change right now`,...X.input.parameters?.docs?.description}}},Z.input.parameters={...Z.input.parameters,docs:{...Z.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Not A Period",
  args: {
    label: "Report period",
    defaultValue: { from: "2026-01-16", to: "2026-01-12" },
    fromName: "from",
    toName: "to",
    className: "w-64",
  },
  play: async ({ canvas, canvasElement }) => {
    await expect(
      canvas.getByRole("button", { name: "Report period" })
    ).toHaveTextContent("Pick a period")
    for (const input of canvasElement.querySelectorAll("input")) {
      await expect(input).toHaveValue("")
    }
  },
})`,...Z.input.parameters?.docs?.source},description:{story:`A period that ends before it starts, or misses a day, counts as empty and submits \`""\`.

@summary a value from elsewhere that is not a period`,...Z.input.parameters?.docs?.description}}},Q.input.parameters={...Q.input.parameters,docs:{...Q.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "In Form Field",
  render: function FormRender() {
    const schema = z.object({
      period: z
        .object({ from: z.iso.date(), to: z.iso.date() })
        .nullable()
        .refine((period) => period !== null, "Choose a period."),
    })
    const form = useForm<
      z.input<typeof schema>,
      unknown,
      z.output<typeof schema>
    >({
      resolver: zodResolver(schema),
      defaultValues: { period: null },
    })
    const [saved, setSaved] = useState("")
    return (
      <form
        className="w-64"
        noValidate
        onSubmit={form.handleSubmit((values) =>
          setSaved(JSON.stringify(values))
        )}
      >
        <FieldGroup>
          <FormField
            control={form.control}
            name="period"
            label="Report period"
            render={({ field, id, invalid, describedBy }) => (
              <DateRangePickerField
                id={id}
                invalid={invalid}
                aria-describedby={describedBy}
                value={field.value}
                onValueChange={field.onChange}
                onBlur={field.onBlur}
                ref={field.ref}
              />
            )}
          />
          <Button type="submit">Save</Button>
          <output className="text-sm wrap-anywhere">{saved}</output>
        </FieldGroup>
      </form>
    )
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Save" }))
    await expect(
      await canvas.findByText("Choose a period.")
    ).toBeInTheDocument()
    const trigger = canvas.getByRole("button", { name: "Report period" })
    // RHF shouldFocusError focuses the first invalid field through field.ref
    await waitFor(() => expect(trigger).toHaveFocus())
    await userEvent.keyboard("{Enter}")
    await waitFor(() =>
      expect(document.activeElement?.closest("td")).not.toBeNull()
    )
    await userEvent.keyboard("{Enter}{ArrowRight}{Enter}")
    await waitFor(() =>
      expect(canvas.queryByText("Choose a period.")).not.toBeInTheDocument()
    )
    await userEvent.click(canvas.getByRole("button", { name: "Save" }))
    await expect(
      await canvas.findByText(/"period":\\{"from":"\\d{4}-\\d\\d-\\d\\d","to":/)
    ).toBeInTheDocument()
  },
})`,...Q.input.parameters?.docs?.source},description:{story:"Inside `FormField`, leave `label` to FormField and pass `id`, `invalid`, `describedBy`, `onBlur`\nand `ref` through; RHF and zod own the value and the error.\n\n@summary inside a react-hook-form form via FormField",...Q.input.parameters?.docs?.description}}},$.input.parameters={...$.input.parameters,docs:{...$.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Mobile",
  globals: { viewport: { value: "mobile1", isRotated: false } },
  args: {
    label: "Report period",
    defaultValue: { from: "2026-02-02", to: "2026-02-06" },
    className: "w-64",
    onBlur: fn(),
    onValueChange: fn(),
  },
  play: async ({ canvas, userEvent, args }) => {
    // the first render is the desktop one
    await waitFor(() =>
      expect(document.querySelector("[data-slot=drawer-trigger]")).toBeTruthy()
    )
    const trigger = canvas.getByRole("button", { name: "Report period" })
    await userEvent.click(trigger)
    const sheet = await screen.findByRole("dialog", { name: "Report period" })
    await expect(screen.getAllByRole("grid")).toHaveLength(1)
    await userEvent.click(screen.getByRole("button", { name: /next month/i }))
    await userEvent.click(screen.getByRole("button", { name: /March 30th/ }))
    await expect(sheet).toBeInTheDocument()
    await userEvent.click(screen.getByRole("button", { name: /next month/i }))
    await userEvent.click(screen.getByRole("button", { name: /April 10th/ }))
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )
    await expect(args.onValueChange).toHaveBeenCalledTimes(1)
    await expect(args.onValueChange).toHaveBeenCalledWith({
      from: "2026-03-30",
      to: "2026-04-10",
    })
    await expect(trigger).toHaveFocus()
    await expect(args.onBlur).not.toHaveBeenCalled()
  },
})`,...$.input.parameters?.docs?.source},description:{story:`Below 768px the calendar shows one month in a bottom sheet.

@summary on small screens, where the calendar opens as a bottom sheet`,...$.input.parameters?.docs?.description}}}})))()}de();export{U as AbandoningADraft,G as Controlled,V as Default,X as Disabled,Q as InFormField,J as InVietnamese,Y as Invalid,W as Keyboard,q as LastMonths,K as MinMax,$ as Mobile,Z as NotAPeriod,H as PickingBackwards,ue as __namedExportsOrder,B as default};