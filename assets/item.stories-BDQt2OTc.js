import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{S as t,n,r}from"./iframe-jjVPm5WF.js";import{Nn as i,Nt as a,pn as o,t as s}from"./lucide-react-DNzH74PT.js";import{r as c,t as l}from"./button-Cx_8OPrE.js";import{r as u,s as d,t as f}from"./avatar-B0FJ4kUZ.js";import{a as p,c as m,d as h,i as g,l as _,n as v,o as y,r as b,s as x,t as S,u as C}from"./item-BZ95Z6F3.js";var w,T,E,D,O,k,A,j,M,N,P;function F(){return(F=e((()=>{n(),s(),d(),c(),h(),w=t(),T=r.meta({title:`UI/Item`,component:S,subcomponents:{ItemMedia:m,ItemContent:b,ItemTitle:C,ItemDescription:g,ItemActions:v,ItemHeader:x,ItemFooter:p,ItemGroup:y,ItemSeparator:_},parameters:{docs:{description:{component:`Item is one row of content: media, a title with description, and actions. Use it for lists of
people, files, settings or notifications; group rows with \`ItemGroup\`. Pass \`render={<a href="…" />}\`
when the whole row navigates. For a larger standalone section use [Card](?path=/docs/ui-card--docs);
for tabular data with columns use [Table](?path=/docs/ui-table--docs).

@summary a row with media, title, description and actions, for lists`}}}}),E=T.story({name:`Default`,render:e=>(0,w.jsxs)(S,{...e,variant:`outline`,className:`w-96`,children:[(0,w.jsxs)(b,{children:[(0,w.jsx)(C,{children:`Two-factor authentication`}),(0,w.jsx)(g,{children:`Require a code from your phone when you sign in.`})]}),(0,w.jsx)(v,{children:(0,w.jsx)(l,{variant:`outline`,size:`sm`,children:`Enable`})})]})}),D=T.story({name:`Group`,render:e=>(0,w.jsxs)(y,{className:`w-96`,children:[(0,w.jsxs)(S,{...e,role:`listitem`,children:[(0,w.jsx)(m,{children:(0,w.jsx)(f,{children:(0,w.jsx)(u,{children:`OM`})})}),(0,w.jsxs)(b,{children:[(0,w.jsx)(C,{children:`Olivia Martin`}),(0,w.jsx)(g,{children:`olivia@example.com`})]})]}),(0,w.jsx)(_,{}),(0,w.jsxs)(S,{...e,role:`listitem`,children:[(0,w.jsx)(m,{children:(0,w.jsx)(f,{children:(0,w.jsx)(u,{children:`JL`})})}),(0,w.jsxs)(b,{children:[(0,w.jsx)(C,{children:`Jackson Lee`}),(0,w.jsx)(g,{children:`jackson@example.com`})]})]})]})}),O=T.story({name:`As Link`,render:e=>(0,w.jsxs)(S,{...e,variant:`outline`,size:`sm`,className:`w-96`,render:(0,w.jsx)(`a`,{href:`#profile`}),children:[(0,w.jsx)(m,{variant:`icon`,children:(0,w.jsx)(i,{})}),(0,w.jsx)(b,{children:(0,w.jsx)(C,{children:`Your profile is verified`})}),(0,w.jsx)(v,{children:(0,w.jsx)(o,{className:`size-4`})})]})}),k=T.story({name:`Outline`,args:{variant:`outline`},render:e=>(0,w.jsx)(S,{...e,className:`w-96`,children:(0,w.jsxs)(b,{children:[(0,w.jsx)(C,{children:`GitHub`}),(0,w.jsx)(g,{children:`Connected as @olivia`})]})})}),A=T.story({name:`Muted`,args:{variant:`muted`},render:e=>(0,w.jsx)(S,{...e,className:`w-96`,children:(0,w.jsxs)(b,{children:[(0,w.jsx)(C,{children:`Pinned: Release checklist`}),(0,w.jsx)(g,{children:`Updated 2 days ago`})]})})}),j=T.story({name:`Sizes`,render:e=>(0,w.jsxs)(`div`,{className:`flex w-96 flex-col gap-2`,children:[(0,w.jsxs)(S,{...e,variant:`outline`,size:`default`,children:[(0,w.jsx)(m,{variant:`icon`,children:(0,w.jsx)(a,{})}),(0,w.jsxs)(b,{children:[(0,w.jsx)(C,{children:`Default`}),(0,w.jsx)(g,{children:`report-2026.pdf`})]})]}),(0,w.jsxs)(S,{...e,variant:`outline`,size:`sm`,children:[(0,w.jsx)(m,{variant:`icon`,children:(0,w.jsx)(a,{})}),(0,w.jsxs)(b,{children:[(0,w.jsx)(C,{children:`Small`}),(0,w.jsx)(g,{children:`report-2026.pdf`})]})]}),(0,w.jsxs)(S,{...e,variant:`outline`,size:`xs`,children:[(0,w.jsx)(m,{variant:`icon`,children:(0,w.jsx)(a,{})}),(0,w.jsxs)(b,{children:[(0,w.jsx)(C,{children:`Extra small`}),(0,w.jsx)(g,{children:`report-2026.pdf`})]})]})]})}),M=T.story({name:`With Image`,render:e=>(0,w.jsxs)(S,{...e,variant:`outline`,className:`w-96`,children:[(0,w.jsx)(m,{variant:`image`,children:(0,w.jsx)(`img`,{src:`data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1 1'%3E%3Crect width='1' height='1' fill='%23d4d4d8'/%3E%3C/svg%3E`,alt:`Album cover of Midnight City`})}),(0,w.jsxs)(b,{children:[(0,w.jsx)(C,{children:`Midnight City`}),(0,w.jsx)(g,{children:`M83 · 4:03`})]})]})}),N=T.story({name:`With Header and Footer`,render:e=>(0,w.jsxs)(S,{...e,variant:`outline`,className:`w-96`,children:[(0,w.jsxs)(x,{children:[(0,w.jsx)(`span`,{className:`text-xs text-muted-foreground`,children:`Deployment #1024`}),(0,w.jsx)(`span`,{className:`text-xs text-muted-foreground`,children:`2 min ago`})]}),(0,w.jsxs)(b,{children:[(0,w.jsx)(C,{children:`Production build succeeded`}),(0,w.jsx)(g,{children:`main · fix: retry failed uploads`})]}),(0,w.jsx)(p,{children:(0,w.jsx)(l,{variant:`link`,size:`sm`,className:`px-0`,children:`View logs`})})]})}),P=[`Default`,`Group`,`AsLink`,`Outline`,`Muted`,`Sizes`,`WithImage`,`WithHeaderAndFooter`],E.input.parameters={...E.input.parameters,docs:{...E.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Default",
  render: (args) => (
    <Item {...args} variant="outline" className="w-96">
      <ItemContent>
        <ItemTitle>Two-factor authentication</ItemTitle>
        <ItemDescription>
          Require a code from your phone when you sign in.
        </ItemDescription>
      </ItemContent>
      <ItemActions>
        <Button variant="outline" size="sm">
          Enable
        </Button>
      </ItemActions>
    </Item>
  ),
})`,...E.input.parameters?.docs?.source},description:{story:`A single row with text and an action, such as a setting that links to its detail.

@summary for a row with text and one action, such as a setting`,...E.input.parameters?.docs?.description}}},D.input.parameters={...D.input.parameters,docs:{...D.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Group",
  render: (args) => (
    <ItemGroup className="w-96">
      <Item {...args} role="listitem">
        <ItemMedia>
          <Avatar>
            <AvatarFallback>OM</AvatarFallback>
          </Avatar>
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Olivia Martin</ItemTitle>
          <ItemDescription>olivia@example.com</ItemDescription>
        </ItemContent>
      </Item>
      <ItemSeparator />
      <Item {...args} role="listitem">
        <ItemMedia>
          <Avatar>
            <AvatarFallback>JL</AvatarFallback>
          </Avatar>
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Jackson Lee</ItemTitle>
          <ItemDescription>jackson@example.com</ItemDescription>
        </ItemContent>
      </Item>
    </ItemGroup>
  ),
})`,...D.input.parameters?.docs?.source},description:{story:'A list of people. `ItemGroup` is a list, so give each row `role="listitem"`.\n\n@summary for a list of people or records with the same layout',...D.input.parameters?.docs?.description}}},O.input.parameters={...O.input.parameters,docs:{...O.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "As Link",
  render: (args) => (
    <Item
      {...args}
      variant="outline"
      size="sm"
      className="w-96"
      render={<a href="#profile" />}
    >
      <ItemMedia variant="icon">
        <BadgeCheckIcon />
      </ItemMedia>
      <ItemContent>
        <ItemTitle>Your profile is verified</ItemTitle>
      </ItemContent>
      <ItemActions>
        <ChevronRightIcon className="size-4" />
      </ItemActions>
    </Item>
  ),
})`,...O.input.parameters?.docs?.source},description:{story:`When the whole row navigates, render it as a link so it is one focus stop.

@summary when the whole row navigates to a detail page`,...O.input.parameters?.docs?.description}}},k.input.parameters={...k.input.parameters,docs:{...k.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Outline",
  args: { variant: "outline" },
  render: (args) => (
    <Item {...args} className="w-96">
      <ItemContent>
        <ItemTitle>GitHub</ItemTitle>
        <ItemDescription>Connected as @olivia</ItemDescription>
      </ItemContent>
    </Item>
  ),
})`,...k.input.parameters?.docs?.source},description:{story:`A standalone row on the page background, such as a connected account or a file, where the
border marks its edges.

@summary for a standalone row that sits directly on the page`,...k.input.parameters?.docs?.description}}},A.input.parameters={...A.input.parameters,docs:{...A.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Muted",
  args: { variant: "muted" },
  render: (args) => (
    <Item {...args} className="w-96">
      <ItemContent>
        <ItemTitle>Pinned: Release checklist</ItemTitle>
        <ItemDescription>Updated 2 days ago</ItemDescription>
      </ItemContent>
    </Item>
  ),
})`,...A.input.parameters?.docs?.source},description:{story:`A filled row that stands apart from the content around it, such as a tip or a pinned entry.

@summary to set one row apart from the content around it`,...A.input.parameters?.docs?.description}}},j.input.parameters={...j.input.parameters,docs:{...j.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Sizes",
  render: (args) => (
    <div className="flex w-96 flex-col gap-2">
      <Item {...args} variant="outline" size="default">
        <ItemMedia variant="icon">
          <FileTextIcon />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Default</ItemTitle>
          <ItemDescription>report-2026.pdf</ItemDescription>
        </ItemContent>
      </Item>
      <Item {...args} variant="outline" size="sm">
        <ItemMedia variant="icon">
          <FileTextIcon />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Small</ItemTitle>
          <ItemDescription>report-2026.pdf</ItemDescription>
        </ItemContent>
      </Item>
      <Item {...args} variant="outline" size="xs">
        <ItemMedia variant="icon">
          <FileTextIcon />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Extra small</ItemTitle>
          <ItemDescription>report-2026.pdf</ItemDescription>
        </ItemContent>
      </Item>
    </div>
  ),
})`,...j.input.parameters?.docs?.source},description:{story:"Pick the size by density: `xs` inside menus, `sm` for compact lists, `default` elsewhere.\n\n@summary to match the density: xs in menus, sm in compact lists",...j.input.parameters?.docs?.description}}},M.input.parameters={...M.input.parameters,docs:{...M.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "With Image",
  render: (args) => (
    <Item {...args} variant="outline" className="w-96">
      <ItemMedia variant="image">
        <img
          src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1 1'%3E%3Crect width='1' height='1' fill='%23d4d4d8'/%3E%3C/svg%3E"
          alt="Album cover of Midnight City"
        />
      </ItemMedia>
      <ItemContent>
        <ItemTitle>Midnight City</ItemTitle>
        <ItemDescription>M83 · 4:03</ItemDescription>
      </ItemContent>
    </Item>
  ),
})`,...M.input.parameters?.docs?.source},description:{story:`\`ItemMedia variant="image"\` crops a thumbnail to a square that follows the row size.

@summary for rows led by a picture, such as albums or products`,...M.input.parameters?.docs?.description}}},N.input.parameters={...N.input.parameters,docs:{...N.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "With Header and Footer",
  render: (args) => (
    <Item {...args} variant="outline" className="w-96">
      <ItemHeader>
        <span className="text-xs text-muted-foreground">Deployment #1024</span>
        <span className="text-xs text-muted-foreground">2 min ago</span>
      </ItemHeader>
      <ItemContent>
        <ItemTitle>Production build succeeded</ItemTitle>
        <ItemDescription>main · fix: retry failed uploads</ItemDescription>
      </ItemContent>
      <ItemFooter>
        <Button variant="link" size="sm" className="px-0">
          View logs
        </Button>
      </ItemFooter>
    </Item>
  ),
})`,...N.input.parameters?.docs?.source},description:{story:"`ItemHeader` and `ItemFooter` span the full width above and below the content, for metadata rows.\n\n@summary for rows with metadata above and below the content",...N.input.parameters?.docs?.description}}}})))()}F();export{O as AsLink,E as Default,D as Group,A as Muted,k as Outline,j as Sizes,N as WithHeaderAndFooter,M as WithImage,P as __namedExportsOrder,T as default};