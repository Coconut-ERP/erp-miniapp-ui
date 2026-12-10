import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{B as t,S as n,V as r,n as i,r as a}from"./iframe-pYbByW2k.js";import{n as o,t as s}from"./breadcrumb-nav-W174YRvC.js";var c,l,u,d,f,p,m,h,g,_,v;function y(){return(y=e((()=>{t(),i(),o(),c=n(),r(),{expect:l,fn:u}=__STORYBOOK_MODULE_TEST__,d=a.meta({title:`Composed/BreadcrumbNav`,component:s,parameters:{docs:{description:{component:"BreadcrumbNav renders a Breadcrumb from an `items` list: separators go between the levels and\nthe last item is the current page. `maxItems` collapses the middle levels into an ellipsis and\n`renderLink` swaps the links for router links.\nUse when the path comes from data, such as route segments; for custom layouts use [Breadcrumb](?path=/docs/ui-breadcrumb--docs).\n\n@summary a breadcrumb built from an items list, with collapsing and router links"}}}}),f=[{label:`Home`,href:`/`},{label:`Projects`,href:`/projects`},{label:`Settings`}],p=d.story({name:`Default`,args:{items:f},play:async({canvas:e})=>{await l(e.getByRole(`link`,{name:`Projects`})).toHaveAttribute(`href`,`/projects`),await l(e.getByText(`Settings`)).toHaveAttribute(`aria-current`,`page`)}}),m=[{label:`Home`,href:`/`},{label:`Workspace`,href:`/workspace`},{label:`Projects`,href:`/workspace/projects`},{label:`Billing`,href:`/workspace/projects/billing`},{label:`Invoices`}],h=d.story({name:`Collapsed`,args:{items:m,maxItems:4},play:async({canvas:e})=>{await l(e.getByRole(`link`,{name:`Home`})).toBeVisible(),await l(e.queryByRole(`link`,{name:`Workspace`})).not.toBeInTheDocument(),await l(e.queryByRole(`link`,{name:`Projects`})).not.toBeInTheDocument(),await l(e.getByRole(`link`,{name:`Billing`})).toBeVisible(),await l(e.getByText(`More`)).toBeInTheDocument()}}),g=d.story({name:`With Router Link`,args:{items:f,renderLink:e=>(0,c.jsx)(`a`,{href:e.href,onClick:e=>e.preventDefault()})},play:async({canvas:e,userEvent:t})=>{let n=u();window.addEventListener(`click`,n),await t.click(e.getByRole(`link`,{name:`Projects`})),window.removeEventListener(`click`,n);let[r]=n.mock.lastCall;await l(r.defaultPrevented).toBe(!0),await l(r.target).toHaveAttribute(`href`,`/projects`)}}),_=d.story({name:`Parent Without Link`,args:{items:[{label:`acme`,href:`/acme`},{label:`Repositories`},{label:`web`,href:`/acme/web`},{label:`README.md`}]},play:async({canvas:e})=>{await l(e.queryByRole(`link`,{name:`Repositories`})).not.toBeInTheDocument(),await l(e.getByText(`Repositories`)).toBeVisible(),await l(e.getByRole(`link`,{name:`web`})).toBeVisible()}}),v=[`Default`,`Collapsed`,`WithRouterLink`,`ParentWithoutLink`],p.input.parameters={...p.input.parameters,docs:{...p.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...p.input.parameters?.docs?.source},description:{story:`Parents are links and the last item is the current page, marked \`aria-current="page"\`.

@summary for the path to a page in a nested section`,...p.input.parameters?.docs?.description}}},h.input.parameters={...h.input.parameters,docs:{...h.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...h.input.parameters?.docs?.source},description:{story:`With more items than \`maxItems\`, the root and the last levels stay and the middle collapses
into an ellipsis that counts as one entry.

@summary for deep paths in a narrow header`,...h.input.parameters?.docs?.description}}},g.input.parameters={...g.input.parameters,docs:{...g.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...g.input.parameters?.docs?.source},description:{story:"`renderLink` returns the link element for each parent, such as `<Link href={item.href} />` from\na router, so navigation stays client-side; it gets the label and link classes.\n\n@summary with Next.js or another router",...g.input.parameters?.docs?.description}}},_.input.parameters={..._.input.parameters,docs:{..._.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,..._.input.parameters?.docs?.source},description:{story:`A realistic file path: a parent without \`href\`, such as a group with no page of its own, shows
as plain text.

@summary for levels that have no page`,..._.input.parameters?.docs?.description}}}})))()}y();export{h as Collapsed,p as Default,_ as ParentWithoutLink,g as WithRouterLink,v as __namedExportsOrder,d as default};