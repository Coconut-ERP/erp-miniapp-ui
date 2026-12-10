import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{S as t,n,r}from"./iframe-pYbByW2k.js";import{L as i,kt as a,t as o}from"./lucide-react-D6Q_jQuL.js";import{r as s,t as c}from"./button-CZcxCGx-.js";import{a as l,i as u,n as d,o as f,r as p,s as m,t as h}from"./empty-CKmeswvB.js";var g,_,v,y,b,x,S;function C(){return(C=e((()=>{n(),o(),s(),m(),g=t(),_=r.meta({title:`UI/Empty`,component:h,subcomponents:{EmptyHeader:u,EmptyMedia:l,EmptyTitle:f,EmptyDescription:p,EmptyContent:d},parameters:{docs:{description:{component:`Empty fills the space of a list, table or page that has no data yet, and tells the user why and
what to do next. Use it instead of a blank area. For content that is still loading use
[Skeleton](?path=/docs/ui-skeleton--docs); for an error use [Alert](?path=/docs/ui-alert--docs).

Props: every native \`<div>\` attribute (plus \`className\`, merged with the default classes); there are no custom props.

@summary a placeholder for a list or page with no data, with a next step`}}}}),v=_.story({name:`Default`,render:e=>(0,g.jsxs)(h,{...e,children:[(0,g.jsxs)(u,{children:[(0,g.jsx)(l,{variant:`icon`,children:(0,g.jsx)(a,{})}),(0,g.jsx)(f,{children:`No projects yet`}),(0,g.jsx)(p,{children:`Create your first project to start deploying.`})]}),(0,g.jsx)(d,{children:(0,g.jsxs)(`div`,{className:`flex gap-2`,children:[(0,g.jsx)(c,{children:`Create project`}),(0,g.jsx)(c,{variant:`outline`,children:`Import project`})]})})]})}),y=_.story({name:`No Results`,render:e=>(0,g.jsxs)(h,{...e,children:[(0,g.jsxs)(u,{children:[(0,g.jsx)(l,{variant:`icon`,children:(0,g.jsx)(i,{})}),(0,g.jsx)(f,{children:`No results found`}),(0,g.jsx)(p,{children:`No invoices match “acme”. Try another search term.`})]}),(0,g.jsx)(d,{children:(0,g.jsx)(c,{variant:`outline`,size:`sm`,children:`Clear search`})})]})}),b=_.story({name:`Outline`,render:e=>(0,g.jsx)(h,{...e,className:`border`,children:(0,g.jsxs)(u,{children:[(0,g.jsx)(f,{children:`No files uploaded`}),(0,g.jsx)(p,{children:`Drag files here or browse to upload.`})]})})}),x=_.story({name:`With Image`,render:e=>(0,g.jsx)(h,{...e,children:(0,g.jsxs)(u,{children:[(0,g.jsx)(l,{children:(0,g.jsx)(`img`,{src:`data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1 1'%3E%3Ccircle cx='.5' cy='.5' r='.5' fill='%23d4d4d8'/%3E%3C/svg%3E`,alt:``,className:`size-12 rounded-full`})}),(0,g.jsx)(f,{children:`No messages`}),(0,g.jsx)(p,{children:`When teammates mention you, it shows up here.`})]})})}),S=[`Default`,`NoResults`,`Outline`,`WithImage`],v.input.parameters={...v.input.parameters,docs:{...v.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Default",
  render: (args) => (
    <Empty {...args}>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <FolderIcon />
        </EmptyMedia>
        <EmptyTitle>No projects yet</EmptyTitle>
        <EmptyDescription>
          Create your first project to start deploying.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <div className="flex gap-2">
          <Button>Create project</Button>
          <Button variant="outline">Import project</Button>
        </div>
      </EmptyContent>
    </Empty>
  ),
})`,...v.input.parameters?.docs?.source},description:{story:`The first visit before anything exists: explain the feature and offer the action that creates data.

@summary for a first visit, before any data exists`,...v.input.parameters?.docs?.description}}},y.input.parameters={...y.input.parameters,docs:{...y.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "No Results",
  render: (args) => (
    <Empty {...args}>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <SearchXIcon />
        </EmptyMedia>
        <EmptyTitle>No results found</EmptyTitle>
        <EmptyDescription>
          No invoices match “acme”. Try another search term.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button variant="outline" size="sm">
          Clear search
        </Button>
      </EmptyContent>
    </Empty>
  ),
})`,...y.input.parameters?.docs?.source},description:{story:`A search or filter matched nothing. Offer a way out, such as clearing the filters.

@summary when a search or filter matched nothing`,...y.input.parameters?.docs?.description}}},b.input.parameters={...b.input.parameters,docs:{...b.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Outline",
  render: (args) => (
    <Empty {...args} className="border">
      <EmptyHeader>
        <EmptyTitle>No files uploaded</EmptyTitle>
        <EmptyDescription>
          Drag files here or browse to upload.
        </EmptyDescription>
      </EmptyHeader>
    </Empty>
  ),
})`,...b.input.parameters?.docs?.source},description:{story:`A dashed border marks the area where content will appear, such as a drop zone or an empty panel.

@summary for an area where content will appear, such as a drop zone`,...b.input.parameters?.docs?.description}}},x.input.parameters={...x.input.parameters,docs:{...x.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "With Image",
  render: (args) => (
    <Empty {...args}>
      <EmptyHeader>
        <EmptyMedia>
          <img
            src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1 1'%3E%3Ccircle cx='.5' cy='.5' r='.5' fill='%23d4d4d8'/%3E%3C/svg%3E"
            alt=""
            className="size-12 rounded-full"
          />
        </EmptyMedia>
        <EmptyTitle>No messages</EmptyTitle>
        <EmptyDescription>
          When teammates mention you, it shows up here.
        </EmptyDescription>
      </EmptyHeader>
    </Empty>
  ),
})`,...x.input.parameters?.docs?.source},description:{story:`\`EmptyMedia\` with the default variant shows larger media, such as an avatar or illustration.

@summary when a picture or avatar explains the empty state better than an icon`,...x.input.parameters?.docs?.description}}}})))()}C();export{v as Default,y as NoResults,b as Outline,x as WithImage,S as __namedExportsOrder,_ as default};