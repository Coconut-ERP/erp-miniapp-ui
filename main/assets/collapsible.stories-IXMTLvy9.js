import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{B as t,S as n,V as r,n as i,r as a}from"./iframe-DaeI-I_N.js";import{Zt as o,t as s}from"./lucide-react-B_Evnmej.js";import{r as c,t as l}from"./button-BCLSeW1Q.js";import{i as u,n as d,r as f,t as p}from"./collapsible-DlISDwsY.js";var m,h,g,_,v,y,b,x,S;function C(){return(C=e((()=>{t(),i(),s(),c(),u(),m=n(),r(),{expect:h,fn:g,waitFor:_}=__STORYBOOK_MODULE_TEST__,v=a.meta({title:`UI/Collapsible`,component:p,subcomponents:{CollapsibleTrigger:f,CollapsibleContent:d},parameters:{docs:{description:{component:`Collapsible shows and hides one region under a trigger, such as advanced options, extra rows or a
sidebar group. It has no styles of its own: style the trigger, for example with
\`render={<Button />}\`. For a list of several expandable sections use
[Accordion](?path=/docs/ui-accordion--docs); for content that floats above the page use
[Popover](?path=/docs/ui-popover--docs).

@summary shows and hides one region under a trigger`}}}}),y=v.story({name:`Default`,args:{onOpenChange:g()},render:e=>(0,m.jsxs)(p,{...e,className:`flex w-72 flex-col gap-2`,children:[(0,m.jsxs)(`div`,{className:`flex items-center justify-between`,children:[(0,m.jsx)(`span`,{className:`text-sm font-medium`,children:`3 starred repositories`}),(0,m.jsx)(f,{render:(0,m.jsx)(l,{variant:`ghost`,size:`icon-sm`,"aria-label":`Show all repositories`}),children:(0,m.jsx)(o,{})})]}),(0,m.jsx)(`div`,{className:`rounded-md border px-3 py-2 text-sm`,children:`acme/web`}),(0,m.jsxs)(d,{className:`flex flex-col gap-2`,children:[(0,m.jsx)(`div`,{className:`rounded-md border px-3 py-2 text-sm`,children:`acme/api`}),(0,m.jsx)(`div`,{className:`rounded-md border px-3 py-2 text-sm`,children:`acme/docs`})]})]}),play:async({canvas:e,userEvent:t,args:n})=>{let r=e.getByRole(`button`,{name:`Show all repositories`});await h(e.queryByText(`acme/api`)).not.toBeInTheDocument(),await t.click(r),await h(r).toHaveAttribute(`aria-expanded`,`true`),await _(()=>h(e.getByText(`acme/api`)).toBeVisible()),await h(n.onOpenChange).toHaveBeenCalledWith(!0,h.anything())}}),b=v.story({name:`Default Open`,render:e=>(0,m.jsxs)(p,{...e,defaultOpen:!0,className:`flex w-72 flex-col gap-2`,children:[(0,m.jsx)(f,{render:(0,m.jsx)(l,{variant:`outline`}),children:`Advanced options`}),(0,m.jsx)(d,{className:`rounded-md border px-3 py-2 text-sm`,children:`Cache responses for 60 seconds.`})]}),play:async({canvas:e,userEvent:t})=>{let n=e.getByRole(`button`,{name:`Advanced options`});await h(e.getByText(`Cache responses for 60 seconds.`)).toBeVisible(),await t.click(n),await h(n).toHaveAttribute(`aria-expanded`,`false`)}}),x=v.story({name:`Disabled`,render:e=>(0,m.jsxs)(p,{...e,disabled:!0,className:`flex w-72 flex-col gap-2`,children:[(0,m.jsx)(f,{render:(0,m.jsx)(l,{variant:`outline`}),children:`Advanced options`}),(0,m.jsx)(d,{className:`rounded-md border px-3 py-2 text-sm`,children:`Cache responses for 60 seconds.`})]}),play:async({canvas:e})=>{await h(e.getByRole(`button`,{name:`Advanced options`})).toBeDisabled()}}),S=[`Default`,`DefaultOpen`,`Disabled`],y.input.parameters={...y.input.parameters,docs:{...y.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Default",
  args: { onOpenChange: fn() },
  render: (args) => (
    <Collapsible {...args} className="flex w-72 flex-col gap-2">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium">3 starred repositories</span>
        <CollapsibleTrigger
          render={
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label="Show all repositories"
            />
          }
        >
          <ChevronsUpDownIcon />
        </CollapsibleTrigger>
      </div>
      <div className="rounded-md border px-3 py-2 text-sm">acme/web</div>
      <CollapsibleContent className="flex flex-col gap-2">
        <div className="rounded-md border px-3 py-2 text-sm">acme/api</div>
        <div className="rounded-md border px-3 py-2 text-sm">acme/docs</div>
      </CollapsibleContent>
    </Collapsible>
  ),
  play: async ({ canvas, userEvent, args }) => {
    const trigger = canvas.getByRole("button", {
      name: "Show all repositories",
    })
    await expect(canvas.queryByText("acme/api")).not.toBeInTheDocument()
    await userEvent.click(trigger)
    await expect(trigger).toHaveAttribute("aria-expanded", "true")
    await waitFor(() => expect(canvas.getByText("acme/api")).toBeVisible())
    await expect(args.onOpenChange).toHaveBeenCalledWith(
      true,
      expect.anything()
    )
  },
})`,...y.input.parameters?.docs?.source},description:{story:`Hide rarely used items until asked, such as the rest of a list. \`onOpenChange\` reports the toggle.

@summary to hide rarely used content until users ask for it`,...y.input.parameters?.docs?.description}}},b.input.parameters={...b.input.parameters,docs:{...b.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Default Open",
  render: (args) => (
    <Collapsible {...args} defaultOpen className="flex w-72 flex-col gap-2">
      <CollapsibleTrigger render={<Button variant="outline" />}>
        Advanced options
      </CollapsibleTrigger>
      <CollapsibleContent className="rounded-md border px-3 py-2 text-sm">
        Cache responses for 60 seconds.
      </CollapsibleContent>
    </Collapsible>
  ),
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Advanced options" })
    await expect(
      canvas.getByText("Cache responses for 60 seconds.")
    ).toBeVisible()
    await userEvent.click(trigger)
    await expect(trigger).toHaveAttribute("aria-expanded", "false")
  },
})`,...b.input.parameters?.docs?.source},description:{story:`Start open with \`defaultOpen\` when most users need the content but some want to hide it.

@summary when most users need the content but some want to hide it`,...b.input.parameters?.docs?.description}}},x.input.parameters={...x.input.parameters,docs:{...x.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Disabled",
  render: (args) => (
    <Collapsible {...args} disabled className="flex w-72 flex-col gap-2">
      <CollapsibleTrigger render={<Button variant="outline" />}>
        Advanced options
      </CollapsibleTrigger>
      <CollapsibleContent className="rounded-md border px-3 py-2 text-sm">
        Cache responses for 60 seconds.
      </CollapsibleContent>
    </Collapsible>
  ),
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("button", { name: "Advanced options" })
    ).toBeDisabled()
  },
})`,...x.input.parameters?.docs?.source},description:{story:`\`disabled\` locks the region in its current state, for example while a form is saving.

@summary when the region must stay as it is, such as while a form saves`,...x.input.parameters?.docs?.description}}}})))()}C();export{y as Default,b as DefaultOpen,x as Disabled,S as __namedExportsOrder,v as default};