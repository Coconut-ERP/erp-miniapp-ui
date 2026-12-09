import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{S as t,n,r}from"./iframe-kAvd67qV.js";import{n as i,t as a}from"./separator-BVm5Oh7v.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),i(),o=t(),s=r.meta({title:`UI/Separator`,component:a,parameters:{docs:{description:{component:`Separator draws a thin line between groups of content, horizontally or vertically.
For a labelled divider ("or", a date in a chat) use [Marker](?path=/docs/ui-marker--docs)
with \`variant="separator"\`; in forms use \`FieldSeparator\`.

@summary a thin line between groups of content`}}}}),c=s.story({name:`Default`,render:()=>(0,o.jsxs)(`div`,{className:`w-64`,children:[(0,o.jsx)(`p`,{className:`text-sm font-medium`,children:`Account`}),(0,o.jsx)(`p`,{className:`text-sm text-muted-foreground`,children:`Manage your profile.`}),(0,o.jsx)(a,{className:`my-4`}),(0,o.jsx)(`p`,{className:`text-sm text-muted-foreground`,children:`Signed in as ada@example.com`})]})}),l=s.story({name:`Vertical`,render:()=>(0,o.jsxs)(`div`,{className:`flex h-5 items-center gap-4 text-sm`,children:[(0,o.jsx)(`span`,{children:`Docs`}),(0,o.jsx)(a,{orientation:`vertical`}),(0,o.jsx)(`span`,{children:`Blog`}),(0,o.jsx)(a,{orientation:`vertical`}),(0,o.jsx)(`span`,{children:`Changelog`})]})}),u=[`Default`,`Vertical`],c.input.parameters={...c.input.parameters,docs:{...c.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Default",
  render: () => (
    <div className="w-64">
      <p className="text-sm font-medium">Account</p>
      <p className="text-sm text-muted-foreground">Manage your profile.</p>
      <Separator className="my-4" />
      <p className="text-sm text-muted-foreground">
        Signed in as ada@example.com
      </p>
    </div>
  ),
})`,...c.input.parameters?.docs?.source},description:{story:`Splits stacked sections, such as a header from the content below it.

@summary to split stacked sections, such as a header from its content`,...c.input.parameters?.docs?.description}}},l.input.parameters={...l.input.parameters,docs:{...l.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Vertical",
  render: () => (
    <div className="flex h-5 items-center gap-4 text-sm">
      <span>Docs</span>
      <Separator orientation="vertical" />
      <span>Blog</span>
      <Separator orientation="vertical" />
      <span>Changelog</span>
    </div>
  ),
})`,...l.input.parameters?.docs?.source},description:{story:`Splits items in a row, such as links in a footer or toolbar. The row needs a height.

@summary to split items in a row, such as toolbar groups`,...l.input.parameters?.docs?.description}}}})))()}d();export{c as Default,l as Vertical,u as __namedExportsOrder,s as default};