import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{B as t,S as n,V as r,n as i,r as a,z as o}from"./iframe-jjVPm5WF.js";import{n as s,t as c}from"./dist-B1ljAZPu.js";import{D as l,Dn as u,G as d,Tn as f,U as p,_t as m,j as h,st as ee,t as g,xn as _}from"./lucide-react-DNzH74PT.js";import{r as v,t as y}from"./button-Cx_8OPrE.js";import{T as b,b as x,d as S,h as C,m as w,u as T,w as E}from"./sidebar-wL2tqiu0.js";import{n as te,t as ne}from"./separator-_HFhx6--.js";import{n as re,t as ie}from"./breadcrumb-nav-0mDqT0mt.js";import{n as ae,t as D}from"./app-sidebar-g6h6gYqz.js";function oe({breadcrumb:e,renderBreadcrumbLink:t,actions:n,triggerPosition:r=`start`,stickyHeader:i}){let{toggleSidebar:a,openMobile:o}=b(),s=!e?.length&&n===void 0,l=`md:group-has-[>[data-slot=sidebar][data-collapsible=offcanvas]]/sidebar-wrapper:flex`,u=`group-has-[>[data-slot=sidebar]:not([data-collapsible])]/sidebar-wrapper:hidden`,d=(0,O.jsxs)(y,{"data-sidebar":`trigger`,"data-slot":`sidebar-trigger`,variant:`ghost`,size:`icon-sm`,"aria-expanded":o,className:c(`md:hidden`,l,u,r===`start`?`-ml-1`:`-mr-1`),onClick:a,children:[(0,O.jsx)(ee,{}),(0,O.jsx)(`span`,{className:`sr-only`,children:`Toggle Sidebar`})]});return(0,O.jsxs)(`header`,{className:c(`flex h-12 shrink-0 items-center gap-2 rounded-t-[inherit] border-b bg-background px-4`,s&&c(`md:hidden`,l),i&&`sticky top-0 z-10`),children:[r===`start`&&d,!!e?.length&&(0,O.jsxs)(O.Fragment,{children:[r===`start`&&(0,O.jsx)(ne,{orientation:`vertical`,className:c(`mr-2 md:hidden data-vertical:h-4 data-vertical:self-center`,l,u)}),(0,O.jsx)(ie,{items:e,renderLink:t})]}),(0,O.jsxs)(`div`,{className:`ml-auto flex items-center gap-2`,children:[n,r===`end`&&d]})]})}function se({sidebar:e,breadcrumb:t,renderBreadcrumbLink:n,actions:r,triggerPosition:i,stickyHeader:a,defaultOpen:o,open:s,onOpenChange:l,children:u,className:d}){return(0,O.jsxs)(x,{defaultOpen:o,open:s,onOpenChange:l,className:c(`has-[>[data-slot=sidebar][data-side=right]]:flex-row-reverse`,d),children:[e,(0,O.jsxs)(T,{className:k,children:[(0,O.jsx)(oe,{breadcrumb:t,renderBreadcrumbLink:n,actions:r,triggerPosition:i,stickyHeader:a}),u]})]})}var O,k;function A(){return(A=e((()=>{o(),g(),s(),v(),te(),E(),re(),O=n(),k=`md:peer-data-[side=right]:peer-data-[variant=inset]:ml-2 md:peer-data-[side=right]:peer-data-[variant=inset]:mr-0 md:peer-data-[side=right]:peer-data-[variant=inset]:peer-data-[state=collapsed]:mr-0.5 md:peer-data-[side=right]:peer-data-[variant=inset]:peer-data-[state=collapsed]:ml-2`})))()}var j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{t(),i(),g(),v(),E(),A(),ae(),j=n(),r(),{expect:M,fn:N,screen:P,waitFor:F}=__STORYBOOK_MODULE_TEST__,I=a.meta({title:`Composed/AppShell`,argTypes:{sidebar:{control:!1},actions:{control:!1},children:{control:!1},breadcrumb:{control:!1},renderBreadcrumbLink:{control:!1}},component:se,parameters:{layout:`fullscreen`,docs:{story:{inline:!1,height:`480px`},description:{component:"AppShell is the page frame of an app: the `sidebar` slot (usually an AppSidebar) beside the page.\nOn desktop the collapse trigger is in the AppSidebar and the header shows only with a breadcrumb\nfrom `breadcrumb` or `actions` on the right. Below 768px the header always shows, with a menu\nbutton (`triggerPosition` start or end) that opens the sidebar as a Sheet. `stickyHeader` keeps\nthe header in view; `defaultOpen` / `open` / `onOpenChange` control the sidebar.\nUse when a page needs the standard app frame; for custom layouts use [Sidebar](?path=/docs/ui-sidebar--docs).\n\n@summary a page frame with a sidebar slot, a header with breadcrumb and actions, and the page body"}}},globals:{viewport:{value:`desktop`,isRotated:!1}}}),L=(0,j.jsx)(D,{activeValue:`orders`,header:(0,j.jsx)(S,{children:(0,j.jsx)(C,{children:(0,j.jsxs)(w,{size:`lg`,children:[(0,j.jsx)(`div`,{className:`flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground`,children:(0,j.jsx)(f,{className:`size-4`})}),(0,j.jsx)(`span`,{className:`truncate font-semibold`,children:`Acme ERP`})]})})}),groups:[{label:`Overview`,items:[{value:`dashboard`,label:`Dashboard`,href:`#dashboard`,icon:(0,j.jsx)(m,{})},{value:`reports`,label:`Reports`,href:`#reports`,icon:(0,j.jsx)(_,{})}]},{label:`Operations`,items:[{value:`sales`,label:`Sales`,icon:(0,j.jsx)(l,{}),items:[{value:`orders`,label:`Orders`,href:`#orders`},{value:`quotes`,label:`Quotes`,href:`#quotes`}]},{value:`inventory`,label:`Inventory`,href:`#inventory`,icon:(0,j.jsx)(u,{})},{value:`invoices`,label:`Invoices`,href:`#invoices`,icon:(0,j.jsx)(p,{})}]},{items:[{value:`settings`,label:`Settings`,href:`#settings`,icon:(0,j.jsx)(h,{})}]}]}),R=[{label:`Sales`,href:`#sales`},{label:`Orders`}],z=I.story({args:{sidebar:L,children:(0,j.jsx)(`div`,{className:`p-4 text-sm`,children:`Orders of this month`})},play:async({canvas:e,canvasElement:t,userEvent:n})=>{await M(e.getByText(`Orders of this month`)).toBeVisible(),await M(t.querySelector(`header`)).not.toBeVisible();let r=t.querySelector(`[data-slot="sidebar"]`);await M(r).toHaveAttribute(`data-state`,`expanded`);let i=()=>r.querySelector(`[data-slot="sidebar-trigger"]`);await M(i().closest(`[data-slot="sidebar-header"]`)).not.toBeNull(),await n.click(i()),await M(r).toHaveAttribute(`data-state`,`collapsed`),await M(i().closest(`[data-slot="sidebar-footer"]`)).not.toBeNull(),await n.click(i()),await M(r).toHaveAttribute(`data-state`,`expanded`)}}),B=I.story({name:`With Breadcrumb`,args:{sidebar:L,breadcrumb:R,children:(0,j.jsx)(`div`,{className:`p-4 text-sm`,children:`Orders of this month`})},play:async({canvas:e,canvasElement:t})=>{await M(e.getByRole(`link`,{name:`Sales`})).toHaveAttribute(`href`,`#sales`),await M(e.getByText(`Orders`,{selector:`[data-slot="breadcrumb-page"]`})).toHaveAttribute(`aria-current`,`page`),await M(t.querySelector(`header [data-slot="sidebar-trigger"]`)).not.toBeVisible()}}),V=I.story({name:`Sticky Header`,args:{sidebar:L,breadcrumb:R,stickyHeader:!0,children:(0,j.jsx)(`div`,{className:`flex flex-col gap-4 p-4`,children:Array.from({length:24},(e,t)=>(0,j.jsx)(`div`,{className:`h-24 rounded-lg bg-muted`},t))})},play:async({canvasElement:e})=>{let t=e.querySelector(`header`),n=e.ownerDocument.defaultView;try{n.scrollTo(0,800),await F(()=>M(n.scrollY).toBeGreaterThan(0)),await M(t.getBoundingClientRect().top).toBe(0),await M(t).toBeVisible()}finally{n.scrollTo(0,0)}}}),H=I.story({name:`With Actions`,args:{sidebar:L,breadcrumb:R,actions:(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(y,{variant:`outline`,size:`sm`,children:`Export`}),(0,j.jsxs)(y,{size:`sm`,children:[(0,j.jsx)(d,{}),`New order`]})]}),children:(0,j.jsx)(`div`,{className:`p-4 text-sm`,children:`Orders of this month`})},play:async({canvas:e,canvasElement:t})=>{await M(t.querySelector(`header [data-slot="sidebar-trigger"]`)).not.toBeVisible(),await M(e.getByRole(`button`,{name:`Export`})).toBeVisible(),await M(e.getByRole(`button`,{name:`New order`})).toBeVisible()}}),U=I.story({args:{sidebar:L,open:!0,onOpenChange:N(),children:(0,j.jsx)(`div`,{className:`p-4 text-sm`,children:`Orders of this month`})},play:async({args:e,canvasElement:t,userEvent:n})=>{let r=t.querySelector(`[data-slot="sidebar"]`);await n.click(t.querySelector(`[data-slot="sidebar"] [data-slot="sidebar-trigger"]`)),await M(e.onOpenChange).toHaveBeenCalledWith(!1),await M(r).toHaveAttribute(`data-state`,`expanded`)}}),W=I.story({args:{sidebar:(0,j.jsx)(D,{variant:`inset`,activeValue:`dashboard`,groups:[{items:[{value:`dashboard`,label:`Dashboard`,href:`#dashboard`,icon:(0,j.jsx)(m,{})},{value:`reports`,label:`Reports`,href:`#reports`,icon:(0,j.jsx)(_,{})}]}]}),breadcrumb:[{label:`Dashboard`}],children:(0,j.jsx)(`div`,{className:`p-4 text-sm`,children:`Sales this week`})},play:async({canvasElement:e})=>{await M(e.querySelector(`[data-slot="sidebar"]`)).toHaveAttribute(`data-variant`,`inset`);let t=e.querySelector(`[data-slot="sidebar-inset"] header`);await M(t).toBeVisible();let n=e.querySelector(`[data-slot="sidebar-inset"]`);await M(getComputedStyle(t).borderTopLeftRadius).toBe(getComputedStyle(n).borderTopLeftRadius),await M(getComputedStyle(t).borderTopLeftRadius).not.toBe(`0px`)}}),G=[{items:[{value:`dashboard`,label:`Dashboard`,href:`#dashboard`,icon:(0,j.jsx)(m,{})},{value:`reports`,label:`Reports`,href:`#reports`,icon:(0,j.jsx)(_,{})}]}],K=I.story({name:`Inset Right`,args:{sidebar:(0,j.jsx)(D,{variant:`inset`,side:`right`,activeValue:`dashboard`,groups:G}),breadcrumb:[{label:`Dashboard`}],children:(0,j.jsx)(`div`,{className:`p-4 text-sm`,children:`Sales this week`})},play:async({canvasElement:e,userEvent:t})=>{let n=t=>e.querySelector(t).getBoundingClientRect(),r=e.querySelector(`[data-slot="sidebar"]`),i=async e=>{let t=n(`[data-slot="sidebar-wrapper"]`),r=n(`[data-slot="sidebar-inset"]`);await M(Math.round(r.left)).toBe(Math.round(t.left+8)),await M(Math.round(n(e).left-r.right)).toBe(8)};await i(`[data-slot="sidebar-inner"]`),await t.click(r.querySelector(`[data-slot="sidebar-trigger"]`)),await M(r).toHaveAttribute(`data-state`,`collapsed`),await F(()=>i(`[data-slot="sidebar-inner"]`))}}),q=I.story({args:{sidebar:(0,j.jsx)(D,{collapsible:`offcanvas`,activeValue:`dashboard`,groups:G}),children:(0,j.jsx)(`div`,{className:`p-4 text-sm`,children:`Sales this week`})},play:async({canvasElement:e,userEvent:t})=>{let n=e.querySelector(`[data-slot="sidebar"]`),r=e.querySelector(`header`),i=r.querySelector(`[data-slot="sidebar-trigger"]`);await M(r).not.toBeVisible(),await t.click(n.querySelector(`[data-slot="sidebar-trigger"]`)),await M(n).toHaveAttribute(`data-collapsible`,`offcanvas`),await M(i).toBeVisible(),await M(i).toHaveAttribute(`aria-expanded`,`false`),await t.click(i),await M(n).toHaveAttribute(`data-state`,`expanded`),await M(r).not.toBeVisible()}}),J=I.story({name:`Empty Breadcrumb`,args:{sidebar:L,breadcrumb:[],children:(0,j.jsx)(`div`,{className:`p-4 text-sm`,children:`Orders of this month`})},play:async({canvasElement:e})=>{await M(e.querySelector(`header`)).not.toBeVisible(),await M(e.querySelector(`[data-slot="breadcrumb"]`)).toBeNull()}}),Y=I.story({globals:{viewport:{value:`mobile2`,isRotated:!1}},args:{sidebar:L,breadcrumb:R,children:(0,j.jsx)(`div`,{className:`p-4 text-sm`,children:`Orders of this month`})},play:async({canvasElement:e,userEvent:t})=>{let n=e.querySelector(`header`),r=n.querySelector(`[data-slot="sidebar-trigger"]`);await M(n.firstElementChild).toBe(r),await M(r).toHaveAttribute(`aria-expanded`,`false`),await t.click(r);let i=await P.findByRole(`dialog`);await F(()=>M(i).toBeVisible()),await M(r).toHaveAttribute(`aria-expanded`,`true`),await M(P.getByRole(`link`,{name:`Reports`})).toBeInTheDocument(),await M(i.querySelector(`[data-slot="sidebar-trigger"]`)).toBeNull()}}),X=I.story({name:`Trigger End`,globals:{viewport:{value:`mobile2`,isRotated:!1}},args:{sidebar:L,breadcrumb:R,triggerPosition:`end`,actions:(0,j.jsxs)(y,{size:`sm`,children:[(0,j.jsx)(d,{}),`New`]}),children:(0,j.jsx)(`div`,{className:`p-4 text-sm`,children:`Orders of this month`})},play:async({canvas:e,canvasElement:t,userEvent:n})=>{let r=t.querySelector(`header`).querySelector(`[data-slot="sidebar-trigger"]`),i=e.getByRole(`button`,{name:`New`});await M(r.getBoundingClientRect().left).toBeGreaterThan(i.getBoundingClientRect().left),await n.click(r);let a=await P.findByRole(`dialog`);await F(()=>M(a).toBeVisible())}}),Z=I.story({name:`Right Sidebar`,args:{sidebar:(0,j.jsx)(D,{side:`right`,activeValue:`dashboard`,groups:[{items:[{value:`dashboard`,label:`Dashboard`,href:`#dashboard`,icon:(0,j.jsx)(m,{})},{value:`reports`,label:`Reports`,href:`#reports`,icon:(0,j.jsx)(_,{})}]}]}),children:(0,j.jsx)(`div`,{className:`p-4 text-sm`,children:`Sales this week`})},play:async({canvasElement:e})=>{let t=e.querySelector(`[data-slot="sidebar"]`).querySelector(`[data-slot="sidebar-container"]`).getBoundingClientRect(),n=e.querySelector(`[data-slot="sidebar-inset"]`).getBoundingClientRect();await M(Math.round(n.right)).toBeLessThanOrEqual(Math.round(t.left))}}),Q=[`Default`,`WithBreadcrumb`,`StickyHeader`,`WithActions`,`Controlled`,`Inset`,`InsetRight`,`Offcanvas`,`EmptyBreadcrumb`,`Mobile`,`TriggerEnd`,`RightSidebar`],z.input.parameters={...z.input.parameters,docs:{...z.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    sidebar,
    children: <div className="p-4 text-sm">Orders of this month</div>,
  },
  play: async ({ canvas, canvasElement, userEvent }) => {
    await expect(canvas.getByText("Orders of this month")).toBeVisible()
    // rendered for mobile, hidden from md up
    await expect(canvasElement.querySelector("header")).not.toBeVisible()
    const sidebarEl = canvasElement.querySelector('[data-slot="sidebar"]')!
    await expect(sidebarEl).toHaveAttribute("data-state", "expanded")
    // the rail is also a "Toggle Sidebar" button; use the trigger
    const trigger = () =>
      sidebarEl.querySelector<HTMLElement>('[data-slot="sidebar-trigger"]')!
    await expect(
      trigger().closest('[data-slot="sidebar-header"]')
    ).not.toBeNull()
    await userEvent.click(trigger())
    await expect(sidebarEl).toHaveAttribute("data-state", "collapsed")
    await expect(
      trigger().closest('[data-slot="sidebar-footer"]')
    ).not.toBeNull()
    await userEvent.click(trigger())
    await expect(sidebarEl).toHaveAttribute("data-state", "expanded")
  },
})`,...z.input.parameters?.docs?.source},description:{story:"Without `breadcrumb` or `actions` there is no header on desktop; the AppSidebar collapses to its\nicon rail from its own trigger and expands again from the trigger above its footer.\n\n@summary for the standard page of an app",...z.input.parameters?.docs?.description}}},B.input.parameters={...B.input.parameters,docs:{...B.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "With Breadcrumb",
  args: {
    sidebar,
    breadcrumb,
    children: <div className="p-4 text-sm">Orders of this month</div>,
  },
  play: async ({ canvas, canvasElement }) => {
    await expect(canvas.getByRole("link", { name: "Sales" })).toHaveAttribute(
      "href",
      "#sales"
    )
    await expect(
      canvas.getByText("Orders", { selector: '[data-slot="breadcrumb-page"]' })
    ).toHaveAttribute("aria-current", "page")
    await expect(
      canvasElement.querySelector('header [data-slot="sidebar-trigger"]')
    ).not.toBeVisible()
  },
})`,...B.input.parameters?.docs?.source},description:{story:`With \`breadcrumb\` the desktop header shows the trail, without a trigger: that stays in the
sidebar.

@summary for pages deeper in the navigation`,...B.input.parameters?.docs?.description}}},V.input.parameters={...V.input.parameters,docs:{...V.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Sticky Header",
  args: {
    sidebar,
    breadcrumb,
    stickyHeader: true,
    children: (
      <div className="flex flex-col gap-4 p-4">
        {Array.from({ length: 24 }, (_, index) => (
          <div key={index} className="h-24 rounded-lg bg-muted" />
        ))}
      </div>
    ),
  },
  play: async ({ canvasElement }) => {
    const header = canvasElement.querySelector("header")!
    const view = canvasElement.ownerDocument.defaultView!
    try {
      view.scrollTo(0, 800)
      await waitFor(() => expect(view.scrollY).toBeGreaterThan(0))
      await expect(header.getBoundingClientRect().top).toBe(0)
      await expect(header).toBeVisible()
    } finally {
      view.scrollTo(0, 0)
    }
  },
})`,...V.input.parameters?.docs?.source},description:{story:`\`stickyHeader\` keeps the header with the trigger and breadcrumb at the top while the page
scrolls.

@summary for long pages such as lists and reports`,...V.input.parameters?.docs?.description}}},H.input.parameters={...H.input.parameters,docs:{...H.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "With Actions",
  args: {
    sidebar,
    breadcrumb,
    actions: (
      <>
        <Button variant="outline" size="sm">
          Export
        </Button>
        <Button size="sm">
          <PlusIcon />
          New order
        </Button>
      </>
    ),
    children: <div className="p-4 text-sm">Orders of this month</div>,
  },
  play: async ({ canvas, canvasElement }) => {
    await expect(
      canvasElement.querySelector('header [data-slot="sidebar-trigger"]')
    ).not.toBeVisible()
    await expect(canvas.getByRole("button", { name: "Export" })).toBeVisible()
    await expect(
      canvas.getByRole("button", { name: "New order" })
    ).toBeVisible()
  },
})`,...H.input.parameters?.docs?.source},description:{story:`\`actions\` sit on the right of the header, such as the main action of the page.

@summary for page-level buttons such as "New order"`,...H.input.parameters?.docs?.description}}},U.input.parameters={...U.input.parameters,docs:{...U.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    sidebar,
    open: true,
    onOpenChange: fn(),
    children: <div className="p-4 text-sm">Orders of this month</div>,
  },
  play: async ({ args, canvasElement, userEvent }) => {
    const sidebarEl = canvasElement.querySelector('[data-slot="sidebar"]')
    await userEvent.click(
      canvasElement.querySelector<HTMLElement>(
        '[data-slot="sidebar"] [data-slot="sidebar-trigger"]'
      )!
    )
    await expect(args.onOpenChange).toHaveBeenCalledWith(false)
    await expect(sidebarEl).toHaveAttribute("data-state", "expanded")
  },
})`,...U.input.parameters?.docs?.source},description:{story:"With `open` set, the shell is controlled: the trigger in the sidebar calls `onOpenChange` with\nthe new state and the sidebar follows `open` only.\n\n@summary to keep the sidebar state in your own store",...U.input.parameters?.docs?.description}}},W.input.parameters={...W.input.parameters,docs:{...W.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    sidebar: (
      <AppSidebar
        variant="inset"
        activeValue="dashboard"
        groups={[
          {
            items: [
              {
                value: "dashboard",
                label: "Dashboard",
                href: "#dashboard",
                icon: <LayoutDashboardIcon />,
              },
              {
                value: "reports",
                label: "Reports",
                href: "#reports",
                icon: <BarChart3Icon />,
              },
            ],
          },
        ]}
      />
    ),
    breadcrumb: [{ label: "Dashboard" }],
    children: <div className="p-4 text-sm">Sales this week</div>,
  },
  play: async ({ canvasElement }) => {
    await expect(
      canvasElement.querySelector('[data-slot="sidebar"]')
    ).toHaveAttribute("data-variant", "inset")
    const header = canvasElement.querySelector<HTMLElement>(
      '[data-slot="sidebar-inset"] header'
    )!
    await expect(header).toBeVisible()
    // the header keeps the card's rounded top corners
    const inset = canvasElement.querySelector('[data-slot="sidebar-inset"]')!
    await expect(getComputedStyle(header).borderTopLeftRadius).toBe(
      getComputedStyle(inset).borderTopLeftRadius
    )
    await expect(getComputedStyle(header).borderTopLeftRadius).not.toBe("0px")
  },
})`,...W.input.parameters?.docs?.source},description:{story:`An AppSidebar with \`variant="inset"\` frames the page, header included, as a card beside the
navigation.

@summary to frame the page as a card`,...W.input.parameters?.docs?.description}}},K.input.parameters={...K.input.parameters,docs:{...K.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Inset Right",
  args: {
    sidebar: (
      <AppSidebar
        variant="inset"
        side="right"
        activeValue="dashboard"
        groups={insetGroups}
      />
    ),
    breadcrumb: [{ label: "Dashboard" }],
    children: <div className="p-4 text-sm">Sales this week</div>,
  },
  play: async ({ canvasElement, userEvent }) => {
    const rect = (selector: string) =>
      canvasElement.querySelector(selector)!.getBoundingClientRect()
    const sidebarEl = canvasElement.querySelector('[data-slot="sidebar"]')!
    // 8px from the page card to the visible sidebar panel, expanded and as the icon rail
    const check = async (to: string) => {
      const wrapper = rect('[data-slot="sidebar-wrapper"]')
      const inset = rect('[data-slot="sidebar-inset"]')
      await expect(Math.round(inset.left)).toBe(Math.round(wrapper.left + 8))
      await expect(Math.round(rect(to).left - inset.right)).toBe(8)
    }
    await check('[data-slot="sidebar-inner"]')
    await userEvent.click(
      sidebarEl.querySelector<HTMLElement>('[data-slot="sidebar-trigger"]')!
    )
    await expect(sidebarEl).toHaveAttribute("data-state", "collapsed")
    await waitFor(() => check('[data-slot="sidebar-inner"]'))
  },
})`,...K.input.parameters?.docs?.source},description:{story:`An inset AppSidebar on the right: the page card keeps an 8px margin on the outer edge and an 8px
gap to the sidebar, expanded and collapsed.

@summary to frame the page as a card beside a right sidebar`,...K.input.parameters?.docs?.description}}},q.input.parameters={...q.input.parameters,docs:{...q.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    sidebar: (
      <AppSidebar
        collapsible="offcanvas"
        activeValue="dashboard"
        groups={insetGroups}
      />
    ),
    children: <div className="p-4 text-sm">Sales this week</div>,
  },
  play: async ({ canvasElement, userEvent }) => {
    const sidebarEl = canvasElement.querySelector('[data-slot="sidebar"]')!
    const header = canvasElement.querySelector("header")!
    const hamburger = header.querySelector<HTMLElement>(
      '[data-slot="sidebar-trigger"]'
    )!
    await expect(header).not.toBeVisible()
    await userEvent.click(
      sidebarEl.querySelector<HTMLElement>('[data-slot="sidebar-trigger"]')!
    )
    await expect(sidebarEl).toHaveAttribute("data-collapsible", "offcanvas")
    await expect(hamburger).toBeVisible()
    await expect(hamburger).toHaveAttribute("aria-expanded", "false")
    await userEvent.click(hamburger)
    await expect(sidebarEl).toHaveAttribute("data-state", "expanded")
    await expect(header).not.toBeVisible()
  },
})`,...q.input.parameters?.docs?.source},description:{story:`With \`collapsible="offcanvas"\` the sidebar leaves the screen; the header and its menu button then
show on desktop too, so the sidebar can be reopened without the edge rail or Ctrl+B.

@summary when the sidebar should hide completely`,...q.input.parameters?.docs?.description}}},J.input.parameters={...J.input.parameters,docs:{...J.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Empty Breadcrumb",
  args: {
    sidebar,
    breadcrumb: [],
    children: <div className="p-4 text-sm">Orders of this month</div>,
  },
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector("header")).not.toBeVisible()
    await expect(
      canvasElement.querySelector('[data-slot="breadcrumb"]')
    ).toBeNull()
  },
})`,...J.input.parameters?.docs?.source},description:{story:`An empty \`breadcrumb\` counts as none: no breadcrumb, and no header on desktop.

@summary when the trail is built from data that can be empty`,...J.input.parameters?.docs?.description}}},Y.input.parameters={...Y.input.parameters,docs:{...Y.input.parameters?.docs,source:{originalSource:`meta.story({
  globals: { viewport: { value: "mobile2", isRotated: false } },
  args: {
    sidebar,
    breadcrumb,
    children: <div className="p-4 text-sm">Orders of this month</div>,
  },
  play: async ({ canvasElement, userEvent }) => {
    const header = canvasElement.querySelector("header")!
    const trigger = header.querySelector<HTMLElement>(
      '[data-slot="sidebar-trigger"]'
    )!
    await expect(header.firstElementChild).toBe(trigger)
    await expect(trigger).toHaveAttribute("aria-expanded", "false")
    await userEvent.click(trigger)
    const sheet = await screen.findByRole("dialog")
    await waitFor(() => expect(sheet).toBeVisible())
    await expect(trigger).toHaveAttribute("aria-expanded", "true")
    await expect(
      screen.getByRole("link", { name: "Reports" })
    ).toBeInTheDocument()
    // the Sheet has no trigger of its own: it closes from its overlay or a link
    await expect(
      sheet.querySelector('[data-slot="sidebar-trigger"]')
    ).toBeNull()
  },
})`,...Y.input.parameters?.docs?.source},description:{story:`Below 768px the header always shows; its menu button opens the sidebar as a Sheet.

@summary for small screens and mini-apps on phones`,...Y.input.parameters?.docs?.description}}},X.input.parameters={...X.input.parameters,docs:{...X.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Trigger End",
  globals: { viewport: { value: "mobile2", isRotated: false } },
  args: {
    sidebar,
    breadcrumb,
    triggerPosition: "end",
    actions: (
      <Button size="sm">
        <PlusIcon />
        New
      </Button>
    ),
    children: <div className="p-4 text-sm">Orders of this month</div>,
  },
  play: async ({ canvas, canvasElement, userEvent }) => {
    const header = canvasElement.querySelector("header")!
    const trigger = header.querySelector<HTMLElement>(
      '[data-slot="sidebar-trigger"]'
    )!
    const action = canvas.getByRole("button", { name: "New" })
    await expect(trigger.getBoundingClientRect().left).toBeGreaterThan(
      action.getBoundingClientRect().left
    )
    await userEvent.click(trigger)
    const sheet = await screen.findByRole("dialog")
    await waitFor(() => expect(sheet).toBeVisible())
  },
})`,...X.input.parameters?.docs?.source},description:{story:'`triggerPosition="end"` puts the mobile menu button on the right of the header, after the\n`actions`.\n\n@summary for apps that open navigation from the right',...X.input.parameters?.docs?.description}}},Z.input.parameters={...Z.input.parameters,docs:{...Z.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Right Sidebar",
  args: {
    sidebar: (
      <AppSidebar
        side="right"
        activeValue="dashboard"
        groups={[
          {
            items: [
              {
                value: "dashboard",
                label: "Dashboard",
                href: "#dashboard",
                icon: <LayoutDashboardIcon />,
              },
              {
                value: "reports",
                label: "Reports",
                href: "#reports",
                icon: <BarChart3Icon />,
              },
            ],
          },
        ]}
      />
    ),
    children: <div className="p-4 text-sm">Sales this week</div>,
  },
  play: async ({ canvasElement }) => {
    const container = canvasElement
      .querySelector('[data-slot="sidebar"]')!
      .querySelector('[data-slot="sidebar-container"]')!
      .getBoundingClientRect()
    const inset = canvasElement
      .querySelector('[data-slot="sidebar-inset"]')!
      .getBoundingClientRect()
    // the page ends where the sidebar starts
    await expect(Math.round(inset.right)).toBeLessThanOrEqual(
      Math.round(container.left)
    )
  },
})`,...Z.input.parameters?.docs?.source},description:{story:`A \`side="right"\` sidebar goes to the right of the page; the shell reverses the row so the page
keeps clear of it, and the sidebar trigger points the other way.

@summary to put the navigation on the right`,...Z.input.parameters?.docs?.description}}}})))()}$();export{U as Controlled,z as Default,J as EmptyBreadcrumb,W as Inset,K as InsetRight,Y as Mobile,q as Offcanvas,Z as RightSidebar,V as StickyHeader,X as TriggerEnd,H as WithActions,B as WithBreadcrumb,Q as __namedExportsOrder,I as default};