import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{B as t,S as n,V as r,n as i,r as a}from"./iframe-jjVPm5WF.js";import{$t as o,Vt as s,t as c}from"./lucide-react-DNzH74PT.js";import{a as l,i as u,n as d,r as f,t as p}from"./tabs-DmIw87UC.js";var m,h,g,_,v,y,b,x,S,C,w;function T(){return(T=e((()=>{t(),i(),c(),l(),m=n(),r(),{expect:h,fn:g,waitFor:_}=__STORYBOOK_MODULE_TEST__,v=a.meta({title:`UI/Tabs`,component:p,subcomponents:{TabsList:f,TabsTrigger:u,TabsContent:d},parameters:{docs:{description:{component:`Tabs switch between views of related content in the same place, such as Account and Password
settings or Preview and Code. Only one panel shows at a time; arrow keys move between tabs. For
navigating to another page use [Navigation Menu](?path=/docs/ui-navigation-menu--docs); for sections a
user may open several at once use [Accordion](?path=/docs/ui-accordion--docs); for a value in a form
use [Toggle Group](?path=/docs/ui-toggle-group--docs).

@summary switches between views of related content in one place`}}}}),y=v.story({name:`Default`,args:{defaultValue:`account`,onValueChange:g()},render:e=>(0,m.jsxs)(p,{...e,className:`w-80`,children:[(0,m.jsxs)(f,{children:[(0,m.jsx)(u,{value:`account`,children:`Account`}),(0,m.jsx)(u,{value:`password`,children:`Password`})]}),(0,m.jsx)(d,{value:`account`,children:`Change your name and email.`}),(0,m.jsx)(d,{value:`password`,children:`Change your password.`})]}),play:async({canvas:e,userEvent:t,args:n})=>{let r=e.getByRole(`tab`,{name:`Password`});await h(r).toHaveAttribute(`aria-selected`,`false`),await t.click(r),await h(r).toHaveAttribute(`aria-selected`,`true`),await _(()=>h(e.getByText(`Change your password.`)).toBeVisible()),await h(n.onValueChange).toHaveBeenCalledOnce()}}),b=v.story({name:`Line`,render:e=>(0,m.jsxs)(p,{...e,defaultValue:`overview`,className:`w-80`,children:[(0,m.jsxs)(f,{variant:`line`,children:[(0,m.jsx)(u,{value:`overview`,children:`Overview`}),(0,m.jsx)(u,{value:`activity`,children:`Activity`}),(0,m.jsx)(u,{value:`settings`,children:`Settings`})]}),(0,m.jsx)(d,{value:`overview`,children:`Project summary.`}),(0,m.jsx)(d,{value:`activity`,children:`Recent changes.`}),(0,m.jsx)(d,{value:`settings`,children:`Project settings.`})]})}),x=v.story({name:`Vertical`,render:e=>(0,m.jsxs)(p,{...e,defaultValue:`general`,orientation:`vertical`,className:`w-96`,children:[(0,m.jsxs)(f,{children:[(0,m.jsx)(u,{value:`general`,children:`General`}),(0,m.jsx)(u,{value:`members`,children:`Members`}),(0,m.jsx)(u,{value:`billing`,children:`Billing`})]}),(0,m.jsx)(d,{value:`general`,children:`Workspace name and URL.`}),(0,m.jsx)(d,{value:`members`,children:`Invite and remove people.`}),(0,m.jsx)(d,{value:`billing`,children:`Plan and invoices.`})]}),play:async({canvas:e,userEvent:t})=>{await h(e.getByRole(`tablist`)).toHaveAttribute(`aria-orientation`,`vertical`),await t.click(e.getByRole(`tab`,{name:`General`})),await t.keyboard(`{ArrowDown}`),await h(e.getByRole(`tab`,{name:`Members`})).toHaveFocus(),await t.click(e.getByRole(`tab`,{name:`Billing`})),await _(()=>h(e.getByText(`Plan and invoices.`)).toBeVisible())}}),S=v.story({name:`With Icons`,render:e=>(0,m.jsxs)(p,{...e,defaultValue:`preview`,className:`w-80`,children:[(0,m.jsxs)(f,{children:[(0,m.jsxs)(u,{value:`preview`,children:[(0,m.jsx)(s,{"data-icon":`inline-start`}),`Preview`]}),(0,m.jsxs)(u,{value:`code`,children:[(0,m.jsx)(o,{"data-icon":`inline-start`}),`Code`]})]}),(0,m.jsx)(d,{value:`preview`,children:`The rendered component.`}),(0,m.jsx)(d,{value:`code`,children:`The source code.`})]})}),C=v.story({name:`Disabled`,render:e=>(0,m.jsxs)(p,{...e,defaultValue:`usage`,className:`w-80`,children:[(0,m.jsxs)(f,{children:[(0,m.jsx)(u,{value:`usage`,children:`Usage`}),(0,m.jsx)(u,{value:`audit`,disabled:!0,children:`Audit log`})]}),(0,m.jsx)(d,{value:`usage`,children:`Requests this month.`}),(0,m.jsx)(d,{value:`audit`,children:`Every change by every member.`})]}),play:async({canvas:e})=>{await h(e.getByRole(`tab`,{name:`Audit log`})).toHaveAttribute(`aria-disabled`,`true`)}}),w=[`Default`,`Line`,`Vertical`,`WithIcons`,`Disabled`],y.input.parameters={...y.input.parameters,docs:{...y.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Default",
  args: { defaultValue: "account", onValueChange: fn() },
  render: (args) => (
    <Tabs {...args} className="w-80">
      <TabsList>
        <TabsTrigger value="account">Account</TabsTrigger>
        <TabsTrigger value="password">Password</TabsTrigger>
      </TabsList>
      <TabsContent value="account">Change your name and email.</TabsContent>
      <TabsContent value="password">Change your password.</TabsContent>
    </Tabs>
  ),
  play: async ({ canvas, userEvent, args }) => {
    const password = canvas.getByRole("tab", { name: "Password" })
    await expect(password).toHaveAttribute("aria-selected", "false")
    await userEvent.click(password)
    await expect(password).toHaveAttribute("aria-selected", "true")
    await waitFor(() =>
      expect(canvas.getByText("Change your password.")).toBeVisible()
    )
    await expect(args.onValueChange).toHaveBeenCalledOnce()
  },
})`,...y.input.parameters?.docs?.source},description:{story:"Settings split into views. Set `defaultValue` for the first view; `onValueChange` reports a switch.\n\n@summary to split settings or content into views on one page",...y.input.parameters?.docs?.description}}},b.input.parameters={...b.input.parameters,docs:{...b.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Line",
  render: (args) => (
    <Tabs {...args} defaultValue="overview" className="w-80">
      <TabsList variant="line">
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="activity">Activity</TabsTrigger>
        <TabsTrigger value="settings">Settings</TabsTrigger>
      </TabsList>
      <TabsContent value="overview">Project summary.</TabsContent>
      <TabsContent value="activity">Recent changes.</TabsContent>
      <TabsContent value="settings">Project settings.</TabsContent>
    </Tabs>
  ),
})`,...b.input.parameters?.docs?.source},description:{story:`\`variant="line"\` on the list underlines the active tab: lighter, for page sections under a header.

@summary for page sections under a header, lighter than filled tabs`,...b.input.parameters?.docs?.description}}},x.input.parameters={...x.input.parameters,docs:{...x.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Vertical",
  render: (args) => (
    <Tabs
      {...args}
      defaultValue="general"
      orientation="vertical"
      className="w-96"
    >
      <TabsList>
        <TabsTrigger value="general">General</TabsTrigger>
        <TabsTrigger value="members">Members</TabsTrigger>
        <TabsTrigger value="billing">Billing</TabsTrigger>
      </TabsList>
      <TabsContent value="general">Workspace name and URL.</TabsContent>
      <TabsContent value="members">Invite and remove people.</TabsContent>
      <TabsContent value="billing">Plan and invoices.</TabsContent>
    </Tabs>
  ),
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("tablist")).toHaveAttribute(
      "aria-orientation",
      "vertical"
    )
    await userEvent.click(canvas.getByRole("tab", { name: "General" }))
    await userEvent.keyboard("{ArrowDown}")
    await expect(canvas.getByRole("tab", { name: "Members" })).toHaveFocus()
    await userEvent.click(canvas.getByRole("tab", { name: "Billing" }))
    await waitFor(() =>
      expect(canvas.getByText("Plan and invoices.")).toBeVisible()
    )
  },
})`,...x.input.parameters?.docs?.source},description:{story:`\`orientation="vertical"\` puts the tabs in a column beside the panel, for many sections such as a
settings page.

@summary for many sections, such as a settings page`,...x.input.parameters?.docs?.description}}},S.input.parameters={...S.input.parameters,docs:{...S.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "With Icons",
  render: (args) => (
    <Tabs {...args} defaultValue="preview" className="w-80">
      <TabsList>
        <TabsTrigger value="preview">
          <EyeIcon data-icon="inline-start" />
          Preview
        </TabsTrigger>
        <TabsTrigger value="code">
          <CodeIcon data-icon="inline-start" />
          Code
        </TabsTrigger>
      </TabsList>
      <TabsContent value="preview">The rendered component.</TabsContent>
      <TabsContent value="code">The source code.</TabsContent>
    </Tabs>
  ),
})`,...S.input.parameters?.docs?.source},description:{story:`Icons help users scan the tabs. Mark them with \`data-icon\` so the padding adjusts.

@summary when icons help users scan the tabs`,...S.input.parameters?.docs?.description}}},C.input.parameters={...C.input.parameters,docs:{...C.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Disabled",
  render: (args) => (
    <Tabs {...args} defaultValue="usage" className="w-80">
      <TabsList>
        <TabsTrigger value="usage">Usage</TabsTrigger>
        <TabsTrigger value="audit" disabled>
          Audit log
        </TabsTrigger>
      </TabsList>
      <TabsContent value="usage">Requests this month.</TabsContent>
      <TabsContent value="audit">Every change by every member.</TabsContent>
    </Tabs>
  ),
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("tab", { name: "Audit log" })
    ).toHaveAttribute("aria-disabled", "true")
  },
})`,...C.input.parameters?.docs?.source},description:{story:`Keep a view that is not available yet visible but \`disabled\`, such as a section of a higher plan.

@summary when a view is not available yet, such as on a higher plan`,...C.input.parameters?.docs?.description}}}})))()}T();export{y as Default,C as Disabled,b as Line,x as Vertical,S as WithIcons,w as __namedExportsOrder,v as default};