import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{B as n,S as r,V as i,n as a,r as o,z as s}from"./iframe-kAvd67qV.js";import{a as c,c as l,i as u,n as d,o as f,r as p,s as m,t as h}from"./breadcrumb-CMv_N_tz.js";function g({items:e,renderLink:t,maxItems:n,className:r}){let i=Math.max(n??1/0,3),a=e.length>i?i-2:void 0,o=a===void 0?e.map((e,t)=>({item:e,index:t})):[{item:e[0],index:0},...e.slice(-a).map((t,n)=>({item:t,index:e.length-a+n}))],s=e.length-1;return(0,v.jsx)(h,{className:r,children:(0,v.jsx)(c,{children:o.map(({item:e,index:n},r)=>(0,v.jsxs)(_.Fragment,{children:[r>0&&(0,v.jsx)(m,{}),r===1&&a!==void 0&&(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(p,{children:(0,v.jsx)(d,{})}),(0,v.jsx)(m,{})]}),(0,v.jsx)(p,{children:n===s?(0,v.jsx)(f,{children:e.label}):e.href===void 0?e.label:(0,v.jsx)(u,{href:e.href,render:t?.(e),children:e.label})})]},n))})})}var _,v;function y(){return(y=t((()=>{_=e(s(),1),l(),v=r()})))()}var b,x,S,C,w,T,E,D,O,k,A;function j(){return(j=t((()=>{n(),a(),y(),b=r(),i(),{expect:x,fn:S}=__STORYBOOK_MODULE_TEST__,C=o.meta({title:`Composed/BreadcrumbNav`,component:g,parameters:{docs:{description:{component:"BreadcrumbNav renders a Breadcrumb from an `items` list: separators go between the levels and\nthe last item is the current page. `maxItems` collapses the middle levels into an ellipsis and\n`renderLink` swaps the links for router links.\nUse when the path comes from data, such as route segments; for custom layouts use [Breadcrumb](?path=/docs/ui-breadcrumb--docs).\n\n@summary a breadcrumb built from an items list, with collapsing and router links"}}}}),w=[{label:`Home`,href:`/`},{label:`Projects`,href:`/projects`},{label:`Settings`}],T=C.story({name:`Default`,args:{items:w},play:async({canvas:e})=>{await x(e.getByRole(`link`,{name:`Projects`})).toHaveAttribute(`href`,`/projects`),await x(e.getByText(`Settings`)).toHaveAttribute(`aria-current`,`page`)}}),E=[{label:`Home`,href:`/`},{label:`Workspace`,href:`/workspace`},{label:`Projects`,href:`/workspace/projects`},{label:`Billing`,href:`/workspace/projects/billing`},{label:`Invoices`}],D=C.story({name:`Collapsed`,args:{items:E,maxItems:4},play:async({canvas:e})=>{await x(e.getByRole(`link`,{name:`Home`})).toBeVisible(),await x(e.queryByRole(`link`,{name:`Workspace`})).not.toBeInTheDocument(),await x(e.queryByRole(`link`,{name:`Projects`})).not.toBeInTheDocument(),await x(e.getByRole(`link`,{name:`Billing`})).toBeVisible(),await x(e.getByText(`More`)).toBeInTheDocument()}}),O=C.story({name:`With Router Link`,args:{items:w,renderLink:e=>(0,b.jsx)(`a`,{href:e.href,onClick:e=>e.preventDefault()})},play:async({canvas:e,userEvent:t})=>{let n=S();window.addEventListener(`click`,n),await t.click(e.getByRole(`link`,{name:`Projects`})),window.removeEventListener(`click`,n);let[r]=n.mock.lastCall;await x(r.defaultPrevented).toBe(!0),await x(r.target).toHaveAttribute(`href`,`/projects`)}}),k=C.story({name:`Parent Without Link`,args:{items:[{label:`acme`,href:`/acme`},{label:`Repositories`},{label:`web`,href:`/acme/web`},{label:`README.md`}]},play:async({canvas:e})=>{await x(e.queryByRole(`link`,{name:`Repositories`})).not.toBeInTheDocument(),await x(e.getByText(`Repositories`)).toBeVisible(),await x(e.getByRole(`link`,{name:`web`})).toBeVisible()}}),A=[`Default`,`Collapsed`,`WithRouterLink`,`ParentWithoutLink`],T.input.parameters={...T.input.parameters,docs:{...T.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Default",
  args: { items: path },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("link", { name: "Projects" })
    ).toHaveAttribute("href", "/projects")
    await expect(canvas.getByText("Settings")).toHaveAttribute(
      "aria-current",
      "page"
    )
  },
})`,...T.input.parameters?.docs?.source},description:{story:`Parents are links and the last item is the current page, marked \`aria-current="page"\`.

@summary for the path to a page in a nested section`,...T.input.parameters?.docs?.description}}},D.input.parameters={...D.input.parameters,docs:{...D.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Collapsed",
  args: { items: deep, maxItems: 4 },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("link", { name: "Home" })).toBeVisible()
    await expect(
      canvas.queryByRole("link", { name: "Workspace" })
    ).not.toBeInTheDocument()
    await expect(
      canvas.queryByRole("link", { name: "Projects" })
    ).not.toBeInTheDocument()
    await expect(canvas.getByRole("link", { name: "Billing" })).toBeVisible()
    await expect(canvas.getByText("More")).toBeInTheDocument()
  },
})`,...D.input.parameters?.docs?.source},description:{story:`With more items than \`maxItems\`, the root and the last levels stay and the middle collapses
into an ellipsis that counts as one entry.

@summary for deep paths in a narrow header`,...D.input.parameters?.docs?.description}}},O.input.parameters={...O.input.parameters,docs:{...O.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "With Router Link",
  args: {
    items: path,
    // stands in for a router link such as Next's \`<Link href={item.href} />\`
    renderLink: (item) => (
      <a href={item.href} onClick={(event) => event.preventDefault()} />
    ),
  },
  play: async ({ canvas, userEvent }) => {
    // window listeners run after React's, so they see whether the link handled the click itself
    const clicks = fn()
    window.addEventListener("click", clicks)
    await userEvent.click(canvas.getByRole("link", { name: "Projects" }))
    window.removeEventListener("click", clicks)
    const [event] = clicks.mock.lastCall as [MouseEvent]
    await expect(event.defaultPrevented).toBe(true)
    await expect(event.target).toHaveAttribute("href", "/projects")
  },
})`,...O.input.parameters?.docs?.source},description:{story:"`renderLink` returns the link element for each parent, such as `<Link href={item.href} />` from\na router, so navigation stays client-side; it gets the label and link classes.\n\n@summary with Next.js or another router",...O.input.parameters?.docs?.description}}},k.input.parameters={...k.input.parameters,docs:{...k.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Parent Without Link",
  args: {
    items: [
      { label: "acme", href: "/acme" },
      { label: "Repositories" },
      { label: "web", href: "/acme/web" },
      { label: "README.md" },
    ],
  },
  play: async ({ canvas }) => {
    await expect(
      canvas.queryByRole("link", { name: "Repositories" })
    ).not.toBeInTheDocument()
    await expect(canvas.getByText("Repositories")).toBeVisible()
    await expect(canvas.getByRole("link", { name: "web" })).toBeVisible()
  },
})`,...k.input.parameters?.docs?.source},description:{story:`A realistic file path: a parent without \`href\`, such as a group with no page of its own, shows
as plain text.

@summary for levels that have no page`,...k.input.parameters?.docs?.description}}}})))()}j();export{D as Collapsed,T as Default,k as ParentWithoutLink,O as WithRouterLink,A as __namedExportsOrder,C as default};