import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{B as t,S as n,V as r,n as i,r as a}from"./iframe-jjVPm5WF.js";import{a as o,c as s,i as c,n as l,o as u,r as d,s as f,t as p}from"./pagination-9oR-Kqnh.js";var m,h,g,_,v,y,b,x;function S(){return(S=e((()=>{t(),i(),s(),m=n(),r(),{expect:h}=__STORYBOOK_MODULE_TEST__,g=a.meta({title:`UI/Pagination`,component:p,subcomponents:{PaginationContent:l,PaginationItem:c,PaginationLink:o,PaginationPrevious:f,PaginationNext:u,PaginationEllipsis:d},parameters:{docs:{description:{component:`Pagination links to the pages of a long list or table (search results, invoices) when only one page is
loaded at a time. Each entry is a link, so pages can be bookmarked; mark the current page with
\`isActive\`. For the path to the current page use [Breadcrumb](?path=/docs/ui-breadcrumb--docs); for
switching views of the same content use [Tabs](?path=/docs/ui-tabs--docs).

Props: every native \`<nav>\` attribute (plus \`className\`, merged with the default classes); there are no custom props.

@summary links to the pages of a long list, with the current page marked`}}}}),_=g.story({name:`Default`,render:e=>(0,m.jsx)(p,{...e,children:(0,m.jsxs)(l,{children:[(0,m.jsx)(c,{children:(0,m.jsx)(f,{href:`#`})}),(0,m.jsx)(c,{children:(0,m.jsx)(o,{href:`#`,children:`1`})}),(0,m.jsx)(c,{children:(0,m.jsx)(o,{href:`#`,isActive:!0,children:`2`})}),(0,m.jsx)(c,{children:(0,m.jsx)(o,{href:`#`,children:`3`})}),(0,m.jsx)(c,{children:(0,m.jsx)(d,{})}),(0,m.jsx)(c,{children:(0,m.jsx)(o,{href:`#`,children:`10`})}),(0,m.jsx)(c,{children:(0,m.jsx)(u,{href:`#`})})]})}),play:async({canvas:e})=>{await h(e.getByText(`2`)).toHaveAttribute(`aria-current`,`page`),await h(e.getByText(`3`)).not.toHaveAttribute(`aria-current`),await h(e.getByLabelText(`Go to next page`)).toHaveAttribute(`href`,`#`)}}),v=g.story({name:`Previous and Next`,render:e=>(0,m.jsx)(p,{...e,children:(0,m.jsxs)(l,{children:[(0,m.jsx)(c,{children:(0,m.jsx)(f,{href:`#`})}),(0,m.jsx)(c,{children:(0,m.jsx)(u,{href:`#`})})]})})}),y=g.story({name:`Custom Text`,render:e=>(0,m.jsx)(p,{...e,children:(0,m.jsxs)(l,{children:[(0,m.jsx)(c,{children:(0,m.jsx)(f,{href:`#`,text:`Newer`,"aria-label":`Newer posts`})}),(0,m.jsx)(c,{children:(0,m.jsx)(u,{href:`#`,text:`Older`,"aria-label":`Older posts`})})]})})}),b=g.story({name:`Small`,render:e=>(0,m.jsx)(p,{...e,children:(0,m.jsxs)(l,{children:[(0,m.jsx)(c,{children:(0,m.jsx)(o,{href:`#`,size:`icon-sm`,children:`1`})}),(0,m.jsx)(c,{children:(0,m.jsx)(o,{href:`#`,size:`icon-sm`,isActive:!0,children:`2`})}),(0,m.jsx)(c,{children:(0,m.jsx)(o,{href:`#`,size:`icon-sm`,children:`3`})})]})})}),x=[`Default`,`PreviousAndNext`,`CustomText`,`Small`],_.input.parameters={..._.input.parameters,docs:{..._.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Default",
  render: (args) => (
    <Pagination {...args}>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious href="#" />
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#">1</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#" isActive>
            2
          </PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#">3</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationEllipsis />
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#">10</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationNext href="#" />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByText("2")).toHaveAttribute("aria-current", "page")
    await expect(canvas.getByText("3")).not.toHaveAttribute("aria-current")
    await expect(canvas.getByLabelText("Go to next page")).toHaveAttribute(
      "href",
      "#"
    )
  },
})`,..._.input.parameters?.docs?.source},description:{story:`Previous/next, the pages around the current one, and an ellipsis for the gap to the last page.

@summary for a list or table with a known number of pages`,..._.input.parameters?.docs?.description}}},v.input.parameters={...v.input.parameters,docs:{...v.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Previous and Next",
  render: (args) => (
    <Pagination {...args}>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious href="#" />
        </PaginationItem>
        <PaginationItem>
          <PaginationNext href="#" />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  ),
})`,...v.input.parameters?.docs?.source},description:{story:`Feeds and cursor-based APIs where the total page count is unknown: only previous and next.

@summary for feeds and cursor-based APIs with an unknown page count`,...v.input.parameters?.docs?.description}}},y.input.parameters={...y.input.parameters,docs:{...y.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Custom Text",
  render: (args) => (
    <Pagination {...args}>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious href="#" text="Newer" aria-label="Newer posts" />
        </PaginationItem>
        <PaginationItem>
          <PaginationNext href="#" text="Older" aria-label="Older posts" />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  ),
})`,...y.input.parameters?.docs?.source},description:{story:'Change the visible label with `text`, for example to translate it or say "Older" and "Newer". The label\nis hidden on small screens; pass an `aria-label` that contains it.\n\n@summary to translate the labels or say "Older" and "Newer"',...y.input.parameters?.docs?.description}}},b.input.parameters={...b.input.parameters,docs:{...b.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Small",
  render: (args) => (
    <Pagination {...args}>
      <PaginationContent>
        <PaginationItem>
          <PaginationLink href="#" size="icon-sm">
            1
          </PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#" size="icon-sm" isActive>
            2
          </PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#" size="icon-sm">
            3
          </PaginationLink>
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  ),
})`,...b.input.parameters?.docs?.source},description:{story:`\`size="icon-sm"\` on page links for dense layouts such as a table footer.

@summary for dense layouts such as a table footer`,...b.input.parameters?.docs?.description}}}})))()}S();export{y as CustomText,_ as Default,v as PreviousAndNext,b as Small,x as __namedExportsOrder,g as default};