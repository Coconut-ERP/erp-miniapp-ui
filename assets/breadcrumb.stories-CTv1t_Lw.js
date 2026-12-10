import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{B as t,S as n,V as r,n as i,r as a}from"./iframe-pYbByW2k.js";import{T as o,t as s}from"./lucide-react-D6Q_jQuL.js";import{a as c,h as l,m as u,r as d,t as f}from"./dropdown-menu-Dmi0Srm8.js";import{a as p,c as m,i as h,n as g,o as _,r as v,s as y,t as b}from"./breadcrumb-CR78SumX.js";var x,S,C,w,T,E,D,O,k,A;function j(){return(j=e((()=>{t(),i(),s(),m(),l(),x=n(),r(),{expect:S,screen:C,waitFor:w}=__STORYBOOK_MODULE_TEST__,T=a.meta({title:`UI/Breadcrumb`,component:b,subcomponents:{BreadcrumbList:p,BreadcrumbItem:v,BreadcrumbLink:h,BreadcrumbPage:_,BreadcrumbSeparator:y,BreadcrumbEllipsis:g},parameters:{docs:{description:{component:"Breadcrumb shows where the current page sits in a hierarchy (Home / Projects / Settings) and links to\neach parent. Put it at the top of a page in a nested section. The last entry is the current page\n(`BreadcrumbPage`), not a link. Pass `render={<RouterLink />}` to `BreadcrumbLink` for client-side\nrouting. For moving between pages of a list use [Pagination](?path=/docs/ui-pagination--docs); for the\nmain site navigation use [Navigation Menu](?path=/docs/ui-navigation-menu--docs).\n\nProps: every native `<nav>` attribute (plus `className`, merged with the default classes); there are no custom props.\n\n@summary the path from the root to the current page, with links to each parent"}}}}),E=T.story({name:`Default`,render:e=>(0,x.jsx)(b,{...e,children:(0,x.jsxs)(p,{children:[(0,x.jsx)(v,{children:(0,x.jsx)(h,{href:`#`,children:`Home`})}),(0,x.jsx)(y,{}),(0,x.jsx)(v,{children:(0,x.jsx)(h,{href:`#`,children:`Projects`})}),(0,x.jsx)(y,{}),(0,x.jsx)(v,{children:(0,x.jsx)(_,{children:`Settings`})})]})}),play:async({canvas:e})=>{await S(e.getByRole(`navigation`,{name:`breadcrumb`})).toBeInTheDocument(),await S(e.getByText(`Settings`)).toHaveAttribute(`aria-current`,`page`)}}),D=T.story({name:`With Dropdown`,render:e=>(0,x.jsx)(b,{...e,children:(0,x.jsxs)(p,{children:[(0,x.jsx)(v,{children:(0,x.jsx)(h,{href:`#`,children:`Home`})}),(0,x.jsx)(y,{}),(0,x.jsx)(v,{children:(0,x.jsxs)(f,{children:[(0,x.jsx)(u,{"aria-label":`Show hidden levels`,children:(0,x.jsx)(g,{})}),(0,x.jsxs)(d,{children:[(0,x.jsx)(c,{render:(0,x.jsx)(`a`,{href:`#`}),children:`Workspace`}),(0,x.jsx)(c,{render:(0,x.jsx)(`a`,{href:`#`}),children:`Projects`})]})]})}),(0,x.jsx)(y,{}),(0,x.jsx)(v,{children:(0,x.jsx)(_,{children:`Settings`})})]})}),play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`Show hidden levels`}));let n=await C.findByRole(`menuitem`,{name:`Projects`});await w(()=>S(n).toBeVisible())}}),O=T.story({name:`Collapsed`,render:e=>(0,x.jsx)(b,{...e,children:(0,x.jsxs)(p,{children:[(0,x.jsx)(v,{children:(0,x.jsx)(h,{href:`#`,children:`Home`})}),(0,x.jsx)(y,{}),(0,x.jsx)(v,{children:(0,x.jsx)(g,{})}),(0,x.jsx)(y,{}),(0,x.jsx)(v,{children:(0,x.jsx)(h,{href:`#`,children:`Billing`})}),(0,x.jsx)(y,{}),(0,x.jsx)(v,{children:(0,x.jsx)(_,{children:`Invoices`})})]})})}),k=T.story({name:`Custom Separator`,render:e=>(0,x.jsx)(b,{...e,children:(0,x.jsxs)(p,{children:[(0,x.jsx)(v,{children:(0,x.jsx)(h,{href:`#`,children:`acme`})}),(0,x.jsx)(y,{children:(0,x.jsx)(o,{})}),(0,x.jsx)(v,{children:(0,x.jsx)(h,{href:`#`,children:`web`})}),(0,x.jsx)(y,{children:(0,x.jsx)(o,{})}),(0,x.jsx)(v,{children:(0,x.jsx)(_,{children:`README.md`})})]})})}),A=[`Default`,`WithDropdown`,`Collapsed`,`CustomSeparator`],E.input.parameters={...E.input.parameters,docs:{...E.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Default",
  render: (args) => (
    <Breadcrumb {...args}>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="#">Home</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink href="#">Projects</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>Settings</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  ),
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("navigation", { name: "breadcrumb" })
    ).toBeInTheDocument()
    await expect(canvas.getByText("Settings")).toHaveAttribute(
      "aria-current",
      "page"
    )
  },
})`,...E.input.parameters?.docs?.source},description:{story:`A short path where every parent fits. The current page is marked \`aria-current="page"\`.

@summary to show where a page sits when every parent fits on one line`,...E.input.parameters?.docs?.description}}},D.input.parameters={...D.input.parameters,docs:{...D.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "With Dropdown",
  render: (args) => (
    <Breadcrumb {...args}>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="#">Home</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <DropdownMenu>
            <DropdownMenuTrigger aria-label="Show hidden levels">
              <BreadcrumbEllipsis />
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem render={<a href="#" />}>
                Workspace
              </DropdownMenuItem>
              <DropdownMenuItem render={<a href="#" />}>
                Projects
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>Settings</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: "Show hidden levels" })
    )
    const item = await screen.findByRole("menuitem", { name: "Projects" })
    await waitFor(() => expect(item).toBeVisible())
  },
})`,...D.input.parameters?.docs?.source},description:{story:`Deep paths: collapse the middle levels into an ellipsis that opens a
[Dropdown Menu](?path=/docs/ui-dropdown-menu--docs) of the hidden parents.

@summary for deep paths where users still need to reach the hidden parents`,...D.input.parameters?.docs?.description}}},O.input.parameters={...O.input.parameters,docs:{...O.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Collapsed",
  render: (args) => (
    <Breadcrumb {...args}>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="#">Home</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbEllipsis />
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink href="#">Billing</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>Invoices</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  ),
})`,...O.input.parameters?.docs?.source},description:{story:`Collapse the middle levels into a static ellipsis when the hidden parents need not be reachable from here.

@summary for deep paths where the hidden parents need not be reachable from here`,...O.input.parameters?.docs?.description}}},k.input.parameters={...k.input.parameters,docs:{...k.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Custom Separator",
  render: (args) => (
    <Breadcrumb {...args}>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="#">acme</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator>
          <SlashIcon />
        </BreadcrumbSeparator>
        <BreadcrumbItem>
          <BreadcrumbLink href="#">web</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator>
          <SlashIcon />
        </BreadcrumbSeparator>
        <BreadcrumbItem>
          <BreadcrumbPage>README.md</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  ),
})`,...k.input.parameters?.docs?.source},description:{story:`Pass children to \`BreadcrumbSeparator\` to match the style of the product, such as a slash for file paths.

@summary to match the product's style, such as slashes for file paths`,...k.input.parameters?.docs?.description}}}})))()}j();export{O as Collapsed,k as CustomSeparator,E as Default,D as WithDropdown,A as __namedExportsOrder,T as default};