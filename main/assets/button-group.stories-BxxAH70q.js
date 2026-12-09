import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{B as t,S as n,V as r,n as i,r as a}from"./iframe-DaeI-I_N.js";import{an as o,j as s,rn as c,t as l,tn as u,xn as d}from"./lucide-react-B_Evnmej.js";import{r as f,t as p}from"./button-BCLSeW1Q.js";import{c as m,i as h,l as g,n as _,s as v,t as y}from"./select-C0L2kllE.js";import{n as b,t as x}from"./input-CHOCQEe1.js";import{i as S,n as C,r as w,t as T}from"./button-group-BTGjaIzn.js";var E,D,O,k,A,j,M,N,P,F,I;function L(){return(L=e((()=>{t(),i(),l(),f(),S(),b(),g(),E=n(),r(),{expect:D}=__STORYBOOK_MODULE_TEST__,O=a.meta({title:`UI/Button Group`,component:T,subcomponents:{ButtonGroupSeparator:C,ButtonGroupText:w},parameters:{docs:{description:{component:`Button Group joins related controls into one bar with shared borders: toolbars, split buttons,
an input with its action, pagination arrows. It renders \`role="group"\`, so give it an
\`aria-label\`. It only lays out; for buttons that keep a pressed/selected state use
[Toggle Group](?path=/docs/ui-toggle-group--docs). For icons or text inside one text field use
[Input Group](?path=/docs/ui-input-group--docs).

@summary joins related buttons, inputs and selects into one bar`}}}}),k=O.story({name:`Default`,args:{"aria-label":`Message actions`},render:e=>(0,E.jsxs)(T,{...e,children:[(0,E.jsx)(p,{variant:`outline`,children:`Archive`}),(0,E.jsx)(p,{variant:`outline`,children:`Report`}),(0,E.jsx)(p,{variant:`outline`,children:`Snooze`})]}),play:async({canvas:e})=>{let t=e.getByRole(`group`,{name:`Message actions`});await D(t).toContainElement(e.getByRole(`button`,{name:`Report`}))}}),A=O.story({name:`With Input`,render:()=>(0,E.jsxs)(T,{"aria-label":`Search`,children:[(0,E.jsx)(x,{"aria-label":`Search query`,placeholder:`Search...`}),(0,E.jsx)(p,{variant:`outline`,"aria-label":`Search`,children:(0,E.jsx)(s,{})})]})}),j=O.story({name:`Split Button`,render:()=>(0,E.jsxs)(T,{"aria-label":`Archive`,children:[(0,E.jsxs)(p,{variant:`secondary`,children:[(0,E.jsx)(d,{"data-icon":`inline-start`}),`Archive`]}),(0,E.jsx)(C,{}),(0,E.jsx)(p,{variant:`secondary`,size:`icon`,"aria-label":`More archive options`,children:(0,E.jsx)(o,{})})]})}),M=O.story({name:`With Text`,render:()=>(0,E.jsxs)(T,{"aria-label":`Website`,children:[(0,E.jsx)(w,{children:`https://`}),(0,E.jsx)(x,{"aria-label":`Website domain`,placeholder:`example.com`})]})}),N=O.story({name:`With Select`,render:()=>(0,E.jsxs)(T,{"aria-label":`Price`,children:[(0,E.jsxs)(y,{defaultValue:`usd`,items:{usd:`USD`,eur:`EUR`,vnd:`VND`},children:[(0,E.jsx)(v,{"aria-label":`Currency`,children:(0,E.jsx)(m,{})}),(0,E.jsxs)(_,{children:[(0,E.jsx)(h,{value:`usd`,children:`USD`}),(0,E.jsx)(h,{value:`eur`,children:`EUR`}),(0,E.jsx)(h,{value:`vnd`,children:`VND`})]})]}),(0,E.jsx)(x,{"aria-label":`Amount`,placeholder:`10.00`})]})}),P=O.story({name:`Nested`,render:()=>(0,E.jsxs)(T,{"aria-label":`Pagination`,children:[(0,E.jsxs)(T,{"aria-label":`Pages`,children:[(0,E.jsx)(p,{variant:`outline`,size:`sm`,children:`1`}),(0,E.jsx)(p,{variant:`outline`,size:`sm`,children:`2`}),(0,E.jsx)(p,{variant:`outline`,size:`sm`,children:`3`})]}),(0,E.jsxs)(T,{"aria-label":`Previous and next`,children:[(0,E.jsx)(p,{variant:`outline`,size:`icon-sm`,"aria-label":`Previous page`,children:(0,E.jsx)(c,{})}),(0,E.jsx)(p,{variant:`outline`,size:`icon-sm`,"aria-label":`Next page`,children:(0,E.jsx)(u,{})})]})]})}),F=O.story({name:`Vertical`,render:()=>(0,E.jsxs)(T,{orientation:`vertical`,"aria-label":`Zoom`,children:[(0,E.jsx)(p,{variant:`outline`,children:`Zoom in`}),(0,E.jsx)(p,{variant:`outline`,children:`Reset`}),(0,E.jsx)(p,{variant:`outline`,children:`Zoom out`})]})}),I=[`Default`,`WithInput`,`SplitButton`,`WithText`,`WithSelect`,`Nested`,`Vertical`],k.input.parameters={...k.input.parameters,docs:{...k.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Default",
  args: { "aria-label": "Message actions" },
  render: (args) => (
    <ButtonGroup {...args}>
      <Button variant="outline">Archive</Button>
      <Button variant="outline">Report</Button>
      <Button variant="outline">Snooze</Button>
    </ButtonGroup>
  ),
  play: async ({ canvas }) => {
    const group = canvas.getByRole("group", { name: "Message actions" })
    await expect(group).toContainElement(
      canvas.getByRole("button", { name: "Report" })
    )
  },
})`,...k.input.parameters?.docs?.source},description:{story:`A toolbar of related actions on the same object, such as an email's Archive, Report and Snooze.

@summary for a toolbar of related actions on one object, such as an email`,...k.input.parameters?.docs?.description}}},A.input.parameters={...A.input.parameters,docs:{...A.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "With Input",
  render: () => (
    <ButtonGroup aria-label="Search">
      <Input aria-label="Search query" placeholder="Search..." />
      <Button variant="outline" aria-label="Search">
        <SearchIcon />
      </Button>
    </ButtonGroup>
  ),
})`,...A.input.parameters?.docs?.source},description:{story:`A text field with its action attached, such as a search box with a Search button.
The input stretches; the button keeps its size.

@summary for a field with its action attached, such as search`,...A.input.parameters?.docs?.description}}},j.input.parameters={...j.input.parameters,docs:{...j.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Split Button",
  render: () => (
    <ButtonGroup aria-label="Archive">
      <Button variant="secondary">
        <ArchiveIcon data-icon="inline-start" />
        Archive
      </Button>
      <ButtonGroupSeparator />
      <Button variant="secondary" size="icon" aria-label="More archive options">
        <ChevronDownIcon />
      </Button>
    </ButtonGroup>
  ),
})`,...j.input.parameters?.docs?.source},description:{story:`A main action with a menu of related ones, such as Archive plus a dropdown. Filled buttons need a
\`ButtonGroupSeparator\` because they have no border to divide them.

@summary when a main action has related alternatives in a menu`,...j.input.parameters?.docs?.description}}},M.input.parameters={...M.input.parameters,docs:{...M.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "With Text",
  render: () => (
    <ButtonGroup aria-label="Website">
      <ButtonGroupText>https://</ButtonGroupText>
      <Input aria-label="Website domain" placeholder="example.com" />
    </ButtonGroup>
  ),
})`,...M.input.parameters?.docs?.source},description:{story:`A label or unit attached to a control, such as a URL prefix before an input.

@summary for a fixed prefix or unit attached to a field, such as a URL prefix`,...M.input.parameters?.docs?.description}}},N.input.parameters={...N.input.parameters,docs:{...N.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "With Select",
  render: () => (
    <ButtonGroup aria-label="Price">
      <Select defaultValue="usd" items={{ usd: "USD", eur: "EUR", vnd: "VND" }}>
        <SelectTrigger aria-label="Currency">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="usd">USD</SelectItem>
          <SelectItem value="eur">EUR</SelectItem>
          <SelectItem value="vnd">VND</SelectItem>
        </SelectContent>
      </Select>
      <Input aria-label="Amount" placeholder="10.00" />
    </ButtonGroup>
  ),
})`,...N.input.parameters?.docs?.source},description:{story:`A value picker attached to an input, such as a currency next to an amount.

@summary when a value needs a unit picker, such as an amount and its currency`,...N.input.parameters?.docs?.description}}},P.input.parameters={...P.input.parameters,docs:{...P.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Nested",
  render: () => (
    <ButtonGroup aria-label="Pagination">
      <ButtonGroup aria-label="Pages">
        <Button variant="outline" size="sm">
          1
        </Button>
        <Button variant="outline" size="sm">
          2
        </Button>
        <Button variant="outline" size="sm">
          3
        </Button>
      </ButtonGroup>
      <ButtonGroup aria-label="Previous and next">
        <Button variant="outline" size="icon-sm" aria-label="Previous page">
          <ChevronLeftIcon />
        </Button>
        <Button variant="outline" size="icon-sm" aria-label="Next page">
          <ChevronRightIcon />
        </Button>
      </ButtonGroup>
    </ButtonGroup>
  ),
})`,...P.input.parameters?.docs?.source},description:{story:`Groups nested in a group sit apart with a gap, such as page numbers next to Previous/Next arrows.

@summary to keep related groups apart in one toolbar, such as pages and arrows`,...P.input.parameters?.docs?.description}}},F.input.parameters={...F.input.parameters,docs:{...F.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Vertical",
  render: () => (
    <ButtonGroup orientation="vertical" aria-label="Zoom">
      <Button variant="outline">Zoom in</Button>
      <Button variant="outline">Reset</Button>
      <Button variant="outline">Zoom out</Button>
    </ButtonGroup>
  ),
})`,...F.input.parameters?.docs?.source},description:{story:`A narrow side panel or a stepper that stacks controls: \`orientation="vertical"\`.

@summary for narrow side panels or steppers`,...F.input.parameters?.docs?.description}}}})))()}L();export{k as Default,P as Nested,j as SplitButton,F as Vertical,A as WithInput,N as WithSelect,M as WithText,I as __namedExportsOrder,O as default};