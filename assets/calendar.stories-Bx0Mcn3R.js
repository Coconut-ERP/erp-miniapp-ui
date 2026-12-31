import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{B as t,S as n,V as r,n as i,r as a,z as o}from"./iframe-DL2-FMdO.js";import{r as s,t as c}from"./calendar-p9dZ2-UA.js";var l,u,d,f,p,m,h,g,_,v,y;function b(){return(b=e((()=>{t(),i(),l=o(),s(),u=n(),r(),{expect:d}=__STORYBOOK_MODULE_TEST__,f=a.meta({title:`UI/Calendar`,component:c,parameters:{docs:{description:{component:"Calendar shows a month grid to pick a date, several dates, or a date range (react-day-picker\nstyled for this library). Set `mode` (`single`, `multiple`, `range`), keep the value in state with\n`selected` / `onSelect`, and block days with `disabled`. Open it in a [Popover](?path=/docs/ui-popover--docs) for a date-picker\nfield. For a typed date such as a birthday, a plain [Input](?path=/docs/ui-input--docs) is faster.\n\n@summary a month grid to pick a date, several dates or a date range"}}}}),p=f.story({name:`Default`,render:function(){let[e,t]=(0,l.useState)(new Date(2026,0,15));return(0,u.jsx)(c,{mode:`single`,selected:e,onSelect:t,defaultMonth:new Date(2026,0,1),className:`rounded-lg border`})},play:async({canvas:e,userEvent:t})=>{await d(e.getByRole(`button`,{name:/January 15th, 2026, selected/})).toBeInTheDocument(),await t.click(e.getByRole(`button`,{name:/January 20th, 2026/})),await d(e.getByRole(`button`,{name:/January 20th, 2026, selected/})).toBeInTheDocument(),await d(e.getByRole(`button`,{name:/January 15th, 2026$/})).toBeInTheDocument()}}),m=f.story({name:`Range`,render:function(){let[e,t]=(0,l.useState)({from:new Date(2026,0,12),to:new Date(2026,0,16)});return(0,u.jsx)(c,{mode:`range`,selected:e,onSelect:t,defaultMonth:new Date(2026,0,1),numberOfMonths:2,className:`rounded-lg border`})},play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:/January 26th, 2026/})),await t.click(e.getByRole(`button`,{name:/February 3rd, 2026/})),await d(e.getByRole(`button`,{name:/January 26th, 2026, selected/})).toBeInTheDocument(),await d(e.getByRole(`button`,{name:/January 30th, 2026, selected/})).toBeInTheDocument(),await d(e.getByRole(`button`,{name:/February 3rd, 2026, selected/})).toBeInTheDocument()}}),h=f.story({name:`Disabled Dates`,render:function(){let[e,t]=(0,l.useState)();return(0,u.jsx)(c,{mode:`single`,selected:e,onSelect:t,defaultMonth:new Date(2026,0,1),disabled:[{before:new Date(2026,0,15)},{dayOfWeek:[0,6]}],className:`rounded-lg border`})},play:async({canvas:e,userEvent:t})=>{await d(e.getByRole(`button`,{name:/January 14th, 2026/})).toBeDisabled(),await d(e.getByRole(`button`,{name:/January 17th, 2026/})).toBeDisabled(),await t.click(e.getByRole(`button`,{name:/January 19th, 2026/})),await d(e.getByRole(`button`,{name:/January 19th, 2026, selected/})).toBeInTheDocument()}}),g=f.story({name:`Multiple`,render:function(){let[e,t]=(0,l.useState)([new Date(2026,0,15)]);return(0,u.jsx)(c,{mode:`multiple`,selected:e,onSelect:t,defaultMonth:new Date(2026,0,1),className:`rounded-lg border`})},play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:/January 22nd, 2026/})),await d(e.getByRole(`button`,{name:/January 15th, 2026, selected/})).toBeInTheDocument(),await d(e.getByRole(`button`,{name:/January 22nd, 2026, selected/})).toBeInTheDocument()}}),_=f.story({name:`Dropdown Caption`,render:function(){let[e,t]=(0,l.useState)(new Date(2026,0,15));return(0,u.jsx)(c,{mode:`single`,selected:e,onSelect:t,defaultMonth:new Date(2026,0,1),captionLayout:`dropdown`,startMonth:new Date(1950,0,1),endMonth:new Date(2030,11,1),className:`rounded-lg border`})},play:async({canvas:e,userEvent:t})=>{await t.selectOptions(e.getByRole(`combobox`,{name:/year/i}),`2027`),await d(e.getByRole(`grid`,{name:/January 2027/})).toBeInTheDocument()}}),v=f.story({name:`Week Numbers`,args:{mode:`single`,showWeekNumber:!0,defaultMonth:new Date(2026,0,1),className:`rounded-lg border`}}),y=[`Default`,`Range`,`DisabledDates`,`Multiple`,`DropdownCaption`,`WeekNumbers`],p.input.parameters={...p.input.parameters,docs:{...p.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Default",
  render: function DefaultRender() {
    const [date, setDate] = useState<Date | undefined>(new Date(2026, 0, 15))
    return (
      <Calendar
        mode="single"
        selected={date}
        onSelect={setDate}
        defaultMonth={new Date(2026, 0, 1)}
        className="rounded-lg border"
      />
    )
  },
  play: async ({ canvas, userEvent }) => {
    await expect(
      canvas.getByRole("button", { name: /January 15th, 2026, selected/ })
    ).toBeInTheDocument()
    await userEvent.click(
      canvas.getByRole("button", { name: /January 20th, 2026/ })
    )
    await expect(
      canvas.getByRole("button", { name: /January 20th, 2026, selected/ })
    ).toBeInTheDocument()
    await expect(
      canvas.getByRole("button", { name: /January 15th, 2026$/ })
    ).toBeInTheDocument()
  },
})`,...p.input.parameters?.docs?.source},description:{story:`Pick one date, such as a due date. Start on the month of the current value with \`defaultMonth\`.

@summary to pick one date, such as a due date`,...p.input.parameters?.docs?.description}}},m.input.parameters={...m.input.parameters,docs:{...m.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Range",
  render: function RangeRender() {
    const [range, setRange] = useState<DateRange | undefined>({
      from: new Date(2026, 0, 12),
      to: new Date(2026, 0, 16),
    })
    return (
      <Calendar
        mode="range"
        selected={range}
        onSelect={setRange}
        defaultMonth={new Date(2026, 0, 1)}
        numberOfMonths={2}
        className="rounded-lg border"
      />
    )
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: /January 26th, 2026/ })
    )
    await userEvent.click(
      canvas.getByRole("button", { name: /February 3rd, 2026/ })
    )
    await expect(
      canvas.getByRole("button", { name: /January 26th, 2026, selected/ })
    ).toBeInTheDocument()
    await expect(
      canvas.getByRole("button", { name: /January 30th, 2026, selected/ })
    ).toBeInTheDocument()
    await expect(
      canvas.getByRole("button", { name: /February 3rd, 2026, selected/ })
    ).toBeInTheDocument()
  },
})`,...m.input.parameters?.docs?.source},description:{story:`Pick a start and end date, such as a booking or a report period. Two months side by side make
ranges across a month boundary easy.

@summary to pick a start and end date, such as a booking or report period`,...m.input.parameters?.docs?.description}}},h.input.parameters={...h.input.parameters,docs:{...h.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Disabled Dates",
  render: function DisabledDatesRender() {
    const [date, setDate] = useState<Date | undefined>()
    return (
      <Calendar
        mode="single"
        selected={date}
        onSelect={setDate}
        defaultMonth={new Date(2026, 0, 1)}
        disabled={[{ before: new Date(2026, 0, 15) }, { dayOfWeek: [0, 6] }]}
        className="rounded-lg border"
      />
    )
  },
  play: async ({ canvas, userEvent }) => {
    await expect(
      canvas.getByRole("button", { name: /January 14th, 2026/ })
    ).toBeDisabled()
    await expect(
      canvas.getByRole("button", { name: /January 17th, 2026/ })
    ).toBeDisabled()
    await userEvent.click(
      canvas.getByRole("button", { name: /January 19th, 2026/ })
    )
    await expect(
      canvas.getByRole("button", { name: /January 19th, 2026, selected/ })
    ).toBeInTheDocument()
  },
})`,...h.input.parameters?.docs?.source},description:{story:"Block days that cannot be chosen, such as weekends and past dates for a delivery slot.\n`disabled` takes dates, ranges, `{ before }` / `{ after }` or `{ dayOfWeek }` matchers.\n\n@summary when some days cannot be chosen, such as weekends for a delivery slot",...h.input.parameters?.docs?.description}}},g.input.parameters={...g.input.parameters,docs:{...g.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Multiple",
  render: function MultipleRender() {
    const [dates, setDates] = useState<Date[] | undefined>([
      new Date(2026, 0, 15),
    ])
    return (
      <Calendar
        mode="multiple"
        selected={dates}
        onSelect={setDates}
        defaultMonth={new Date(2026, 0, 1)}
        className="rounded-lg border"
      />
    )
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: /January 22nd, 2026/ })
    )
    await expect(
      canvas.getByRole("button", { name: /January 15th, 2026, selected/ })
    ).toBeInTheDocument()
    await expect(
      canvas.getByRole("button", { name: /January 22nd, 2026, selected/ })
    ).toBeInTheDocument()
  },
})`,...g.input.parameters?.docs?.source},description:{story:`Pick several separate dates, such as the days of a recurring shift. Click a date again to remove it.

@summary to pick several separate dates, such as the days of a shift`,...g.input.parameters?.docs?.description}}},_.input.parameters={..._.input.parameters,docs:{..._.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Dropdown Caption",
  render: function DropdownCaptionRender() {
    const [date, setDate] = useState<Date | undefined>(new Date(2026, 0, 15))
    return (
      <Calendar
        mode="single"
        selected={date}
        onSelect={setDate}
        defaultMonth={new Date(2026, 0, 1)}
        captionLayout="dropdown"
        startMonth={new Date(1950, 0, 1)}
        endMonth={new Date(2030, 11, 1)}
        className="rounded-lg border"
      />
    )
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.selectOptions(
      canvas.getByRole("combobox", { name: /year/i }),
      "2027"
    )
    await expect(
      canvas.getByRole("grid", { name: /January 2027/ })
    ).toBeInTheDocument()
  },
})`,..._.input.parameters?.docs?.source},description:{story:'Jump across years quickly, such as for a date of birth: `captionLayout="dropdown"` adds month\nand year dropdowns. Bound the years with `startMonth` and `endMonth`.\n\n@summary for dates far away, such as a date of birth',..._.input.parameters?.docs?.description}}},v.input.parameters={...v.input.parameters,docs:{...v.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Week Numbers",
  args: {
    mode: "single",
    showWeekNumber: true,
    defaultMonth: new Date(2026, 0, 1),
    className: "rounded-lg border",
  },
})`,...v.input.parameters?.docs?.source},description:{story:`Planning tools that talk in week numbers, such as sprints or shift rotas: \`showWeekNumber\` adds
an ISO-style week column.

@summary for planning tools that talk in week numbers, such as sprints`,...v.input.parameters?.docs?.description}}}})))()}b();export{p as Default,h as DisabledDates,_ as DropdownCaption,g as Multiple,m as Range,v as WeekNumbers,y as __namedExportsOrder,f as default};