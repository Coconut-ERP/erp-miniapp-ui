import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{B as t,S as n,V as r,n as i,r as a,z as o}from"./iframe-jjVPm5WF.js";import{a as s,i as c,n as l,r as u,t as d}from"./tabs-DmIw87UC.js";function f({items:e,value:t,defaultValue:n,onValueChange:r,variant:i,className:a,listClassName:o}){return(0,p.jsxs)(d,{value:t,defaultValue:t===void 0?n??e.find(e=>!e.disabled)?.value:void 0,onValueChange:r?e=>r(e):void 0,className:a,children:[(0,p.jsx)(u,{variant:i,className:o,children:e.map(e=>(0,p.jsx)(c,{value:e.value,disabled:e.disabled,children:e.label},e.value))}),e.map(e=>e.content!==void 0&&(0,p.jsx)(l,{value:e.value,children:e.content},e.value))]})}var p;function m(){return(m=e((()=>{o(),s(),p=n()})))()}var h,g,_,v,y,b,x,S,C,w,T,E;function D(){return(D=e((()=>{t(),i(),h=o(),m(),g=n(),r(),{expect:_,fn:v,waitFor:y}=__STORYBOOK_MODULE_TEST__,b=a.meta({title:`Composed/TabsView`,component:f,parameters:{docs:{description:{component:"TabsView renders Tabs from an `items` list, so each tab and its panel are declared once. Give an\nitem `content` for its panel; when no item has `content` only the tab list renders, for tabs that\nswitch state or a URL param while the page renders the view itself.\nUse when the tabs come from data; for custom layouts use [Tabs](?path=/docs/ui-tabs--docs).\n\n@summary tabs built from an items list, with or without panels"}}}}),x=[{value:`account`,label:`Account`,content:`Change your name and email.`},{value:`password`,label:`Password`,content:`Change your password.`},{value:`billing`,label:`Billing`,content:`Plan and invoices.`,disabled:!0}],S=b.story({name:`Default`,args:{items:x,className:`w-80`},play:async({canvas:e,userEvent:t})=>{await _(e.getByText(`Change your name and email.`)).toBeVisible(),await _(e.getByRole(`tab`,{name:`Billing`})).toHaveAttribute(`aria-disabled`,`true`),await t.click(e.getByRole(`tab`,{name:`Password`})),await y(()=>_(e.getByText(`Change your password.`)).toBeVisible()),await _(e.getByRole(`tab`,{name:`Password`})).toHaveAttribute(`aria-selected`,`true`)}}),C=[{value:`7d`,label:`7 days`},{value:`30d`,label:`30 days`},{value:`90d`,label:`90 days`}],w=b.story({name:`Trigger Only`,args:{items:C,defaultValue:`30d`,variant:`line`,onValueChange:v()},play:async({canvas:e,userEvent:t,args:n})=>{await _(e.queryByRole(`tabpanel`)).not.toBeInTheDocument(),await _(e.getByRole(`tab`,{name:`30 days`})).toHaveAttribute(`aria-selected`,`true`),await t.click(e.getByRole(`tab`,{name:`90 days`})),await _(n.onValueChange).toHaveBeenCalledWith(`90d`)}}),T=b.story({name:`Controlled`,args:{items:x,className:`w-80`,onValueChange:v()},render:function(e){let[t,n]=(0,h.useState)(`password`);return(0,g.jsxs)(`div`,{className:`flex flex-col gap-2`,children:[(0,g.jsx)(f,{...e,value:t,onValueChange:t=>{n(t),e.onValueChange?.(t)}}),(0,g.jsxs)(`p`,{className:`text-sm text-muted-foreground`,children:[`Active: `,t]})]})},play:async({canvas:e,userEvent:t,args:n})=>{await _(e.getByText(`Change your password.`)).toBeVisible(),await _(n.onValueChange).not.toHaveBeenCalled(),await t.click(e.getByRole(`tab`,{name:`Account`})),await y(()=>_(e.getByText(`Active: account`)).toBeInTheDocument()),await _(n.onValueChange).toHaveBeenCalledWith(`account`)}}),E=[`Default`,`TriggerOnly`,`Controlled`],S.input.parameters={...S.input.parameters,docs:{...S.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Default",
  args: { items: settings, className: "w-80" },
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByText("Change your name and email.")).toBeVisible()
    await expect(canvas.getByRole("tab", { name: "Billing" })).toHaveAttribute(
      "aria-disabled",
      "true"
    )
    await userEvent.click(canvas.getByRole("tab", { name: "Password" }))
    await waitFor(() =>
      expect(canvas.getByText("Change your password.")).toBeVisible()
    )
    await expect(canvas.getByRole("tab", { name: "Password" })).toHaveAttribute(
      "aria-selected",
      "true"
    )
  },
})`,...S.input.parameters?.docs?.source},description:{story:"Each item shows its `content` when active; the first enabled tab is active by default and a\n`disabled` item cannot be picked.\n\n@summary for views of related content in one place",...S.input.parameters?.docs?.description}}},w.input.parameters={...w.input.parameters,docs:{...w.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Trigger Only",
  args: {
    items: ranges,
    defaultValue: "30d",
    variant: "line",
    onValueChange: fn(),
  },
  play: async ({ canvas, userEvent, args }) => {
    await expect(canvas.queryByRole("tabpanel")).not.toBeInTheDocument()
    await expect(canvas.getByRole("tab", { name: "30 days" })).toHaveAttribute(
      "aria-selected",
      "true"
    )
    await userEvent.click(canvas.getByRole("tab", { name: "90 days" }))
    await expect(args.onValueChange).toHaveBeenCalledWith("90d")
  },
})`,...w.input.parameters?.docs?.source},description:{story:'Items without `content` render only the tab list, here a date-range switch above a chart the\npage renders; `variant="line"` underlines the active tab.\n\n@summary when the tabs only switch state or a URL param',...w.input.parameters?.docs?.description}}},T.input.parameters={...T.input.parameters,docs:{...T.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Controlled",
  args: { items: settings, className: "w-80", onValueChange: fn() },
  render: function ControlledRender(args) {
    const [tab, setTab] = useState("password")
    return (
      <div className="flex flex-col gap-2">
        <TabsView
          {...args}
          value={tab}
          onValueChange={(value) => {
            setTab(value)
            args.onValueChange?.(value)
          }}
        />
        <p className="text-sm text-muted-foreground">Active: {tab}</p>
      </div>
    )
  },
  play: async ({ canvas, userEvent, args }) => {
    await expect(canvas.getByText("Change your password.")).toBeVisible()
    await expect(args.onValueChange).not.toHaveBeenCalled()
    await userEvent.click(canvas.getByRole("tab", { name: "Account" }))
    await waitFor(() =>
      expect(canvas.getByText("Active: account")).toBeInTheDocument()
    )
    await expect(args.onValueChange).toHaveBeenCalledWith("account")
  },
})`,...T.input.parameters?.docs?.source},description:{story:"The parent owns the active tab through `value` and `onValueChange`, such as one synced to the URL.\n\n@summary when the parent owns the active tab",...T.input.parameters?.docs?.description}}}})))()}D();export{T as Controlled,S as Default,w as TriggerOnly,E as __namedExportsOrder,b as default};