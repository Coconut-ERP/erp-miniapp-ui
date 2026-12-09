import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{B as t,S as n,V as r,n as i,r as a,z as o}from"./iframe-jjVPm5WF.js";import{D as s,Dn as c,U as l,_t as u,j as ee,l as te,ln as d,lt as f,s as ne,t as re,xn as p}from"./lucide-react-DNzH74PT.js";import{r as ie,t as m}from"./button-Cx_8OPrE.js";import{a as h,h as g,i as _,l as v,m as y,o as ae,r as b,t as x}from"./dropdown-menu-CnadxdY3.js";import{C as oe,b as se,d as S,h as C,m as w,u as ce,w as T}from"./sidebar-wL2tqiu0.js";import{n as le,t as E}from"./app-sidebar-g6h6gYqz.js";import{r as D,s as ue,t as O}from"./avatar-B0FJ4kUZ.js";var k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{t(),i(),k=o(),re(),ue(),ie(),g(),T(),le(),A=n(),r(),{expect:j,fn:M,screen:N,waitFor:P}=__STORYBOOK_MODULE_TEST__,F=a.meta({title:`Composed/AppSidebar`,argTypes:{groups:{control:!1},header:{control:!1},footer:{control:!1},renderLink:{control:!1}},component:E,parameters:{layout:`fullscreen`,docs:{story:{inline:!1,height:`480px`},description:{component:"AppSidebar renders a Sidebar from `groups[].items`: links with icons and badges, one level of\ncollapsible submenus, the current page from `activeValue`, `header` / `footer` slots,\n`renderLink` for router links and a desktop collapse trigger (`showTrigger`). `variant`, `collapsible` and `side` go to the Sidebar. Place it\ninside `SidebarProvider`, next to `SidebarInset`.\nUse when the navigation comes from data, such as a route config; for custom layouts use [Sidebar](?path=/docs/ui-sidebar--docs).\n\n@summary a navigation sidebar built from a groups list, with submenus, icon collapse and slots"}}},globals:{viewport:{value:`desktop`,isRotated:!1}},decorators:[e=>(0,A.jsxs)(se,{className:`has-[>[data-slot=sidebar][data-side=right]]:flex-row-reverse`,children:[(0,A.jsx)(e,{}),(0,A.jsxs)(ce,{className:`md:peer-data-[side=right]:peer-data-[variant=inset]:mr-0 md:peer-data-[side=right]:peer-data-[variant=inset]:ml-2 md:peer-data-[side=right]:peer-data-[variant=inset]:peer-data-[state=collapsed]:mr-0.5 md:peer-data-[side=right]:peer-data-[variant=inset]:peer-data-[state=collapsed]:ml-2`,children:[(0,A.jsx)(`header`,{className:`flex h-12 items-center gap-2 border-b px-4 md:hidden`,children:(0,A.jsx)(oe,{className:`md:hidden`})}),(0,A.jsx)(`div`,{className:`p-4 text-sm`,children:`Page content`})]})]})]}),I=(e,t)=>e.querySelector(`[data-slot="${t}"]`).getBoundingClientRect(),L=[{label:`Overview`,items:[{value:`dashboard`,label:`Dashboard`,href:`#dashboard`,icon:(0,A.jsx)(u,{})},{value:`reports`,label:`Reports`,href:`#reports`,icon:(0,A.jsx)(p,{})}]},{label:`Operations`,items:[{value:`sales`,label:`Sales`,icon:(0,A.jsx)(s,{}),items:[{value:`orders`,label:`Orders`,href:`#orders`},{value:`quotes`,label:`Quotes`,href:`#quotes`}]},{value:`inventory`,label:`Inventory`,icon:(0,A.jsx)(c,{}),items:[{value:`products`,label:`Products`,href:`#products`},{value:`stock`,label:`Stock`,href:`#stock`}]},{value:`invoices`,label:`Invoices`,href:`#invoices`,icon:(0,A.jsx)(l,{})},{value:`customers`,label:`Customers`,href:`#customers`,icon:(0,A.jsx)(ne,{}),disabled:!0}]},{items:[{value:`settings`,label:`Settings`,href:`#settings`,icon:(0,A.jsx)(ee,{})}]}],R=F.story({name:`Grouped`,args:{groups:L,activeValue:`dashboard`},play:async({canvas:e})=>{await j(e.getByText(`Overview`)).toBeVisible(),await j(e.getByText(`Operations`)).toBeVisible(),await j(e.getByRole(`link`,{name:`Reports`})).toHaveAttribute(`href`,`#reports`),await j(e.getByRole(`link`,{name:`Customers`})).toHaveAttribute(`aria-disabled`,`true`)}}),z=F.story({name:`With Submenus`,args:{groups:L},play:async({canvas:e,userEvent:t})=>{let n=e.getByRole(`button`,{name:`Sales`});await j(n).toHaveAttribute(`aria-expanded`,`false`),await j(e.queryByRole(`link`,{name:`Orders`})).not.toBeInTheDocument(),await t.click(n),await j(n).toHaveAttribute(`aria-expanded`,`true`),await j(await e.findByRole(`link`,{name:`Orders`})).toHaveAttribute(`href`,`#orders`),await t.click(n),await P(()=>j(e.queryByRole(`link`,{name:`Orders`})).not.toBeInTheDocument())}}),B=F.story({name:`Active Item`,args:{groups:L,activeValue:`stock`},play:async({canvas:e})=>{let t=e.getByRole(`link`,{name:`Stock`});await j(t).toHaveAttribute(`aria-current`,`page`),await j(t).toHaveAttribute(`data-active`),await j(e.getByRole(`button`,{name:`Inventory`})).toHaveAttribute(`aria-expanded`,`true`),await j(e.queryByRole(`link`,{name:`Orders`})).not.toBeInTheDocument()}}),V=F.story({name:`Active Item Change`,args:{groups:L,activeValue:`dashboard`},render:function(e){let[t,n]=(0,k.useState)(e.activeValue);return(0,A.jsx)(E,{...e,activeValue:t,footer:(0,A.jsx)(m,{variant:`outline`,onClick:()=>n(`stock`),children:`Go to Stock`})})},play:async({canvas:e,userEvent:t})=>{let n=e.getByRole(`button`,{name:`Inventory`});await j(n).toHaveAttribute(`aria-expanded`,`false`),await t.click(e.getByRole(`button`,{name:`Go to Stock`})),await j(n).toHaveAttribute(`aria-expanded`,`true`),await j(await e.findByRole(`link`,{name:`Stock`})).toHaveAttribute(`aria-current`,`page`),await t.click(n),await j(n).toHaveAttribute(`aria-expanded`,`false`)}}),H=F.story({name:`Collapsible Icon`,args:{groups:L,activeValue:`dashboard`},play:async({canvas:e,canvasElement:t,userEvent:n})=>{let r=t.querySelector(`[data-slot="sidebar"]`),i=()=>r.querySelector(`[data-slot="sidebar-trigger"]`),a=()=>{let t=e.getByRole(`link`,{name:`Reports`}).querySelector(`svg`).getBoundingClientRect();return Math.round(t.left+t.width/2)},o=()=>{let e=i().querySelector(`svg`).getBoundingClientRect();return Math.round(e.left+e.width/2)};await j(i().closest(`[data-slot="sidebar-footer"]`)).not.toBeNull(),await j(r.querySelector(`[data-slot="sidebar-header"]`)).toBeNull(),await j(o()).toBe(a()),await j(i()).toHaveAccessibleName(`Collapse`),await n.click(i()),await j(r).toHaveAttribute(`data-collapsible`,`icon`),await j(i().closest(`[data-slot="sidebar-footer"]`)).not.toBeNull(),await P(()=>j(o()).toBe(a())),await j(i()).toHaveAccessibleName(`Expand`),await P(()=>j(e.getByText(`Overview`)).not.toBeVisible()),await n.hover(e.getByRole(`link`,{name:`Reports`}));let s=await N.findByText(`Reports`,{selector:`[data-slot="tooltip-content"]`},{timeout:3e3});await P(()=>j(s).toBeVisible()),await n.click(e.getByRole(`button`,{name:`Sales`})),await j(r).toHaveAttribute(`data-state`,`expanded`),await j(await e.findByRole(`link`,{name:`Orders`})).toBeVisible(),await n.click(i()),await n.click(i()),await j(r).toHaveAttribute(`data-state`,`expanded`),await j(i().closest(`[data-slot="sidebar-footer"]`)).not.toBeNull()}}),U=F.story({name:`Hide Trigger`,args:{groups:L,activeValue:`dashboard`,showTrigger:!1},play:async({canvasElement:e})=>{await j(e.querySelector(`[data-slot="sidebar"] [data-slot="sidebar-trigger"]`)).toBeNull()}}),W=F.story({name:`Trigger Labels`,args:{groups:L,activeValue:`dashboard`,triggerLabels:{collapse:`Thu gọn`,expand:`Mở rộng`}},play:async({canvasElement:e,userEvent:t})=>{let n=()=>e.querySelector(`[data-slot="sidebar"] [data-slot="sidebar-trigger"]`);await j(n()).toHaveAccessibleName(`Thu gọn`),await t.click(n()),await j(n()).toHaveAccessibleName(`Mở rộng`)}}),G=F.story({name:`Right Side`,args:{groups:L,activeValue:`dashboard`,side:`right`},play:async({canvasElement:e,userEvent:t})=>{let n=e.querySelector(`[data-slot="sidebar"]`);await j(n).toHaveAttribute(`data-side`,`right`);let r=async()=>{let t=I(e,`sidebar-container`);await j(Math.round(t.right)).toBe(Math.round(I(e,`sidebar-wrapper`).right)),await j(Math.round(I(e,`sidebar-inset`).right)).toBe(Math.round(t.left))};await r(),await t.click(n.querySelector(`[data-slot="sidebar-trigger"]`)),await j(n).toHaveAttribute(`data-state`,`collapsed`),await P(r)}}),K=F.story({name:`Inset`,args:{groups:L,activeValue:`dashboard`,variant:`inset`},play:async({canvasElement:e})=>{await j(e.querySelector(`[data-slot="sidebar"]`)).toHaveAttribute(`data-variant`,`inset`);let t=I(e,`sidebar-wrapper`),n=I(e,`sidebar-inset`),r=I(e,`sidebar-inner`);await j(Math.round(n.left-r.right)).toBe(8),await j(Math.round(n.top-t.top)).toBe(8),await j(Math.round(t.right-n.right)).toBe(8)}}),q=F.story({name:`Floating`,args:{groups:L,activeValue:`dashboard`,variant:`floating`},play:async({canvasElement:e})=>{await j(e.querySelector(`[data-slot="sidebar"]`)).toHaveAttribute(`data-variant`,`floating`);let t=I(e,`sidebar-container`),n=I(e,`sidebar-inner`);await j(Math.round(n.left-t.left)).toBe(8),await j(Math.round(n.top-t.top)).toBe(8),await j(Math.round(t.right-n.right)).toBe(8),await j(Math.round(I(e,`sidebar-inset`).left)).toBe(Math.round(t.right))}}),J=F.story({name:`Header and Footer Slots`,args:{groups:L,activeValue:`dashboard`,header:(0,A.jsx)(S,{children:(0,A.jsx)(C,{children:(0,A.jsxs)(x,{children:[(0,A.jsxs)(y,{render:(0,A.jsx)(w,{size:`lg`}),children:[(0,A.jsx)(O,{className:`rounded-lg`,children:(0,A.jsx)(D,{className:`rounded-lg`,children:`AC`})}),(0,A.jsxs)(`div`,{className:`grid flex-1 text-left text-sm leading-tight`,children:[(0,A.jsx)(`span`,{className:`truncate font-medium`,children:`Acme Inc`}),(0,A.jsx)(`span`,{className:`truncate text-xs`,children:`Enterprise`})]}),(0,A.jsx)(d,{className:`ml-auto`})]}),(0,A.jsx)(b,{align:`start`,className:`min-w-56`,children:(0,A.jsxs)(_,{children:[(0,A.jsx)(ae,{children:`Teams`}),(0,A.jsx)(h,{children:`Acme Inc`}),(0,A.jsx)(h,{children:`Acme Corp.`})]})})]})})}),footer:(0,A.jsx)(S,{children:(0,A.jsx)(C,{children:(0,A.jsxs)(x,{children:[(0,A.jsxs)(y,{render:(0,A.jsx)(w,{size:`lg`}),children:[(0,A.jsx)(O,{children:(0,A.jsx)(D,{children:`LN`})}),(0,A.jsxs)(`div`,{className:`grid flex-1 text-left text-sm leading-tight`,children:[(0,A.jsx)(`span`,{className:`truncate font-medium`,children:`Lan Nguyen`}),(0,A.jsx)(`span`,{className:`truncate text-xs`,children:`lan@acme.vn`})]}),(0,A.jsx)(d,{className:`ml-auto`})]}),(0,A.jsxs)(b,{align:`end`,side:`top`,className:`min-w-56`,children:[(0,A.jsxs)(h,{children:[(0,A.jsx)(te,{}),`Account`]}),(0,A.jsx)(v,{}),(0,A.jsxs)(h,{children:[(0,A.jsx)(f,{}),`Log out`]})]})]})})})},play:async({canvas:e,canvasElement:t,userEvent:n})=>{let r=t.querySelector(`[data-slot="sidebar"]`),i=()=>r.querySelector(`[data-slot="sidebar-trigger"]`),a=r.querySelector(`[data-slot="sidebar-header"]`);await j(a.lastElementChild).toBe(i()),await n.click(i());let o=r.querySelector(`[data-slot="sidebar-footer"]`);await j(o.firstElementChild.contains(i())).toBe(!0),await n.click(i()),await j(r).toHaveAttribute(`data-state`,`expanded`),await n.click(e.getByRole(`button`,{name:/Acme Inc/}));let s=await N.findByRole(`menuitem`,{name:`Acme Corp.`});await P(()=>j(s).toBeVisible()),await n.keyboard(`{Escape}`),await n.click(e.getByRole(`button`,{name:/Lan Nguyen/}));let c=await N.findByRole(`menuitem`,{name:`Log out`});await P(()=>j(c).toBeVisible())}}),Y=F.story({name:`With Badges`,args:{activeValue:`inbox`,groups:[{label:`Work`,items:[{value:`inbox`,label:`Approvals`,href:`#approvals`,icon:(0,A.jsx)(l,{}),badge:12},{value:`orders`,label:`Orders`,href:`#orders`,icon:(0,A.jsx)(s,{}),badge:`New`},{value:`reports`,label:`Reports`,href:`#reports`,icon:(0,A.jsx)(p,{})}]}]},play:async({canvas:e})=>{await j(e.getByText(`12`)).toBeVisible(),await j(e.getByText(`New`)).toBeVisible()}}),X=F.story({name:`Mobile`,globals:{viewport:{value:`mobile2`,isRotated:!1}},args:{groups:L,activeValue:`dashboard`,renderLink:e=>(0,A.jsx)(`a`,{href:e.href,onClick:e=>e.preventDefault()})},play:async({canvasElement:e,userEvent:t})=>{await t.click(e.querySelector(`[data-slot="sidebar-trigger"]`));let n=await N.findByRole(`dialog`);await P(()=>j(n).toBeVisible()),await t.click(N.getByRole(`link`,{name:`Reports`})),await P(()=>j(N.queryByRole(`dialog`)).not.toBeInTheDocument())}}),Z=F.story({name:`Custom Link`,args:{groups:L,activeValue:`dashboard`,renderLink:e=>(0,A.jsx)(`a`,{href:e.href,"data-router-link":``,onClick:e=>e.preventDefault()})},play:async({canvas:e,canvasElement:t,userEvent:n})=>{let r=e.getByRole(`link`,{name:`Reports`});await j(r).toHaveAttribute(`data-router-link`);let i=t.querySelectorAll(`[data-slot="sidebar"] a[href]`);await j(i.length).toBeGreaterThan(0);for(let e of i)await j(e).toHaveAttribute(`data-router-link`);let a=M();window.addEventListener(`click`,a);try{await n.click(r)}finally{window.removeEventListener(`click`,a)}let[o]=a.mock.lastCall;await j(o.defaultPrevented).toBe(!0)}}),Q=[`Default`,`WithSubmenus`,`ActiveItem`,`ActiveItemChange`,`CollapsibleIcon`,`HideTrigger`,`TriggerLabels`,`RightSide`,`Inset`,`Floating`,`HeaderFooterSlots`,`WithBadges`,`Mobile`,`CustomLink`],R.input.parameters={...R.input.parameters,docs:{...R.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Grouped",
  args: { groups, activeValue: "dashboard" },
  play: async ({ canvas }) => {
    await expect(canvas.getByText("Overview")).toBeVisible()
    await expect(canvas.getByText("Operations")).toBeVisible()
    await expect(canvas.getByRole("link", { name: "Reports" })).toHaveAttribute(
      "href",
      "#reports"
    )
    await expect(
      canvas.getByRole("link", { name: "Customers" })
    ).toHaveAttribute("aria-disabled", "true")
  },
})`,...R.input.parameters?.docs?.source},description:{story:"Entries in labelled groups; a group without `label` has no heading. A `disabled` entry stays\nvisible but cannot be reached.\n\n@summary for the main navigation of an app",...R.input.parameters?.docs?.description}}},z.input.parameters={...z.input.parameters,docs:{...z.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "With Submenus",
  args: { groups },
  play: async ({ canvas, userEvent }) => {
    const sales = canvas.getByRole("button", { name: "Sales" })
    await expect(sales).toHaveAttribute("aria-expanded", "false")
    await expect(
      canvas.queryByRole("link", { name: "Orders" })
    ).not.toBeInTheDocument()
    await userEvent.click(sales)
    await expect(sales).toHaveAttribute("aria-expanded", "true")
    await expect(
      await canvas.findByRole("link", { name: "Orders" })
    ).toHaveAttribute("href", "#orders")
    await userEvent.click(sales)
    await waitFor(() =>
      expect(
        canvas.queryByRole("link", { name: "Orders" })
      ).not.toBeInTheDocument()
    )
  },
})`,...z.input.parameters?.docs?.source},description:{story:`An entry with \`items\` opens and closes a submenu of its pages instead of linking.

@summary when sections have pages of their own`,...z.input.parameters?.docs?.description}}},B.input.parameters={...B.input.parameters,docs:{...B.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Active Item",
  args: { groups, activeValue: "stock" },
  play: async ({ canvas }) => {
    const stock = canvas.getByRole("link", { name: "Stock" })
    await expect(stock).toHaveAttribute("aria-current", "page")
    await expect(stock).toHaveAttribute("data-active")
    await expect(
      canvas.getByRole("button", { name: "Inventory" })
    ).toHaveAttribute("aria-expanded", "true")
    await expect(
      canvas.queryByRole("link", { name: "Orders" })
    ).not.toBeInTheDocument()
  },
})`,...B.input.parameters?.docs?.source},description:{story:'`activeValue` marks the current page with `aria-current="page"`; when it is a submenu page, that\nsubmenu starts open.\n\n@summary to show where the user is',...B.input.parameters?.docs?.description}}},V.input.parameters={...V.input.parameters,docs:{...V.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Active Item Change",
  args: { groups, activeValue: "dashboard" },
  render: function ActiveItemChangeRender(args) {
    const [activeValue, setActiveValue] = useState(args.activeValue)
    return (
      <AppSidebar
        {...args}
        activeValue={activeValue}
        footer={
          <Button variant="outline" onClick={() => setActiveValue("stock")}>
            Go to Stock
          </Button>
        }
      />
    )
  },
  play: async ({ canvas, userEvent }) => {
    const inventory = canvas.getByRole("button", { name: "Inventory" })
    await expect(inventory).toHaveAttribute("aria-expanded", "false")
    await userEvent.click(canvas.getByRole("button", { name: "Go to Stock" }))
    await expect(inventory).toHaveAttribute("aria-expanded", "true")
    await expect(
      await canvas.findByRole("link", { name: "Stock" })
    ).toHaveAttribute("aria-current", "page")
    // the user can still close it
    await userEvent.click(inventory)
    await expect(inventory).toHaveAttribute("aria-expanded", "false")
  },
})`,...V.input.parameters?.docs?.source},description:{story:`When \`activeValue\` changes to a page of a closed submenu, such as after browser back, that
submenu opens.

@summary when the current page changes from outside the sidebar`,...V.input.parameters?.docs?.description}}},H.input.parameters={...H.input.parameters,docs:{...H.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Collapsible Icon",
  args: { groups, activeValue: "dashboard" },
  play: async ({ canvas, canvasElement, userEvent }) => {
    const sidebar = canvasElement.querySelector('[data-slot="sidebar"]')!
    // the rail is also a "Toggle Sidebar" button; use the trigger
    const trigger = () =>
      sidebar.querySelector<HTMLElement>('[data-slot="sidebar-trigger"]')!
    // no header slot: the trigger sits above the footer, on the menu icon column, in both states
    const iconX = () => {
      const icon = canvas
        .getByRole("link", { name: "Reports" })
        .querySelector("svg")!
        .getBoundingClientRect()
      return Math.round(icon.left + icon.width / 2)
    }
    const triggerX = () => {
      const r = trigger().querySelector("svg")!.getBoundingClientRect()
      return Math.round(r.left + r.width / 2)
    }
    await expect(
      trigger().closest('[data-slot="sidebar-footer"]')
    ).not.toBeNull()
    await expect(
      sidebar.querySelector('[data-slot="sidebar-header"]')
    ).toBeNull()
    await expect(triggerX()).toBe(iconX())
    await expect(trigger()).toHaveAccessibleName("Collapse")
    await userEvent.click(trigger())
    await expect(sidebar).toHaveAttribute("data-collapsible", "icon")
    await expect(
      trigger().closest('[data-slot="sidebar-footer"]')
    ).not.toBeNull()
    await waitFor(() => expect(triggerX()).toBe(iconX()))
    await expect(trigger()).toHaveAccessibleName("Expand")
    await waitFor(() => expect(canvas.getByText("Overview")).not.toBeVisible())
    await userEvent.hover(canvas.getByRole("link", { name: "Reports" }))
    const tooltip = await screen.findByText(
      "Reports",
      { selector: '[data-slot="tooltip-content"]' },
      { timeout: 3000 }
    )
    await waitFor(() => expect(tooltip).toBeVisible())
    // a submenu parent expands the rail and opens its submenu
    await userEvent.click(canvas.getByRole("button", { name: "Sales" }))
    await expect(sidebar).toHaveAttribute("data-state", "expanded")
    await expect(
      await canvas.findByRole("link", { name: "Orders" })
    ).toBeVisible()
    // the trigger in the rail expands it too
    await userEvent.click(trigger())
    await userEvent.click(trigger())
    await expect(sidebar).toHaveAttribute("data-state", "expanded")
    await expect(
      trigger().closest('[data-slot="sidebar-footer"]')
    ).not.toBeNull()
  },
})`,...H.input.parameters?.docs?.source},description:{story:`\`collapsible="icon"\` (the default) shrinks to an icon rail: group labels and submenus hide and
each icon names its entry in a tooltip. With no \`header\` the trigger sits above the footer, on the
menu icon column, in both states; with one it moves to the end of the header row when expanded.

@summary when users want more room but quick access to every section`,...H.input.parameters?.docs?.description}}},U.input.parameters={...U.input.parameters,docs:{...U.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Hide Trigger",
  args: { groups, activeValue: "dashboard", showTrigger: false },
  play: async ({ canvasElement }) => {
    await expect(
      canvasElement.querySelector(
        '[data-slot="sidebar"] [data-slot="sidebar-trigger"]'
      )
    ).toBeNull()
  },
})`,...U.input.parameters?.docs?.source},description:{story:`\`showTrigger={false}\` leaves out the collapse trigger, such as when the page header has its own;
the edge rail and Ctrl+B still toggle the sidebar.

@summary when the app places the toggle elsewhere`,...U.input.parameters?.docs?.description}}},W.input.parameters={...W.input.parameters,docs:{...W.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Trigger Labels",
  args: {
    groups,
    activeValue: "dashboard",
    triggerLabels: { collapse: "Thu gọn", expand: "Mở rộng" },
  },
  play: async ({ canvasElement, userEvent }) => {
    const trigger = () =>
      canvasElement.querySelector<HTMLElement>(
        '[data-slot="sidebar"] [data-slot="sidebar-trigger"]'
      )!
    await expect(trigger()).toHaveAccessibleName("Thu gọn")
    await userEvent.click(trigger())
    await expect(trigger()).toHaveAccessibleName("Mở rộng")
  },
})`,...W.input.parameters?.docs?.source},description:{story:`\`triggerLabels\` changes the text of the bottom trigger entry, such as for a translated app; the
expand text is its tooltip in the icon rail.

@summary to translate the collapse entry`,...W.input.parameters?.docs?.description}}},G.input.parameters={...G.input.parameters,docs:{...G.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Right Side",
  args: { groups, activeValue: "dashboard", side: "right" },
  play: async ({ canvasElement, userEvent }) => {
    const sidebar = canvasElement.querySelector('[data-slot="sidebar"]')!
    await expect(sidebar).toHaveAttribute("data-side", "right")
    // the page ends where the sidebar starts, expanded and as an icon rail
    const check = async () => {
      const container = rectOf(canvasElement, "sidebar-container")
      await expect(Math.round(container.right)).toBe(
        Math.round(rectOf(canvasElement, "sidebar-wrapper").right)
      )
      await expect(
        Math.round(rectOf(canvasElement, "sidebar-inset").right)
      ).toBe(Math.round(container.left))
    }
    await check()
    await userEvent.click(
      sidebar.querySelector<HTMLElement>('[data-slot="sidebar-trigger"]')!
    )
    await expect(sidebar).toHaveAttribute("data-state", "collapsed")
    await waitFor(check)
  },
})`,...G.input.parameters?.docs?.source},description:{story:`\`side="right"\` puts the sidebar on the right edge; the trigger stays at the end of the header row
and above the footer in the rail.

@summary for right-to-left reading or a secondary navigation`,...G.input.parameters?.docs?.description}}},K.input.parameters={...K.input.parameters,docs:{...K.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Inset",
  args: { groups, activeValue: "dashboard", variant: "inset" },
  play: async ({ canvasElement }) => {
    await expect(
      canvasElement.querySelector('[data-slot="sidebar"]')
    ).toHaveAttribute("data-variant", "inset")
    // the page card: 8px from the sidebar and from the top, right and bottom edges
    const wrapper = rectOf(canvasElement, "sidebar-wrapper")
    const inset = rectOf(canvasElement, "sidebar-inset")
    const inner = rectOf(canvasElement, "sidebar-inner")
    await expect(Math.round(inset.left - inner.right)).toBe(8)
    await expect(Math.round(inset.top - wrapper.top)).toBe(8)
    await expect(Math.round(wrapper.right - inset.right)).toBe(8)
  },
})`,...K.input.parameters?.docs?.source},description:{story:`\`variant="inset"\` frames the page content as a card beside the navigation.

@summary to frame the page content as a card`,...K.input.parameters?.docs?.description}}},q.input.parameters={...q.input.parameters,docs:{...q.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Floating",
  args: { groups, activeValue: "dashboard", variant: "floating" },
  play: async ({ canvasElement }) => {
    await expect(
      canvasElement.querySelector('[data-slot="sidebar"]')
    ).toHaveAttribute("data-variant", "floating")
    // the panel floats 8px inside its column; the page starts after the column
    const container = rectOf(canvasElement, "sidebar-container")
    const inner = rectOf(canvasElement, "sidebar-inner")
    await expect(Math.round(inner.left - container.left)).toBe(8)
    await expect(Math.round(inner.top - container.top)).toBe(8)
    await expect(Math.round(container.right - inner.right)).toBe(8)
    await expect(Math.round(rectOf(canvasElement, "sidebar-inset").left)).toBe(
      Math.round(container.right)
    )
  },
})`,...q.input.parameters?.docs?.source},description:{story:`\`variant="floating"\` detaches the sidebar into a rounded panel.

@summary for lighter, card-like layouts`,...q.input.parameters?.docs?.description}}},J.input.parameters={...J.input.parameters,docs:{...J.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Header and Footer Slots",
  args: {
    groups,
    activeValue: "dashboard",
    header: (
      <SidebarMenu>
        <SidebarMenuItem>
          <DropdownMenu>
            <DropdownMenuTrigger render={<SidebarMenuButton size="lg" />}>
              <Avatar className="rounded-lg">
                <AvatarFallback className="rounded-lg">AC</AvatarFallback>
              </Avatar>
              <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-medium">Acme Inc</span>
                <span className="truncate text-xs">Enterprise</span>
              </div>
              <ChevronsUpDownIcon className="ml-auto" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="min-w-56">
              <DropdownMenuGroup>
                <DropdownMenuLabel>Teams</DropdownMenuLabel>
                <DropdownMenuItem>Acme Inc</DropdownMenuItem>
                <DropdownMenuItem>Acme Corp.</DropdownMenuItem>
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </SidebarMenuItem>
      </SidebarMenu>
    ),
    footer: (
      <SidebarMenu>
        <SidebarMenuItem>
          <DropdownMenu>
            <DropdownMenuTrigger render={<SidebarMenuButton size="lg" />}>
              <Avatar>
                <AvatarFallback>LN</AvatarFallback>
              </Avatar>
              <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-medium">Lan Nguyen</span>
                <span className="truncate text-xs">lan@acme.vn</span>
              </div>
              <ChevronsUpDownIcon className="ml-auto" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" side="top" className="min-w-56">
              <DropdownMenuItem>
                <UserIcon />
                Account
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <LogOutIcon />
                Log out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </SidebarMenuItem>
      </SidebarMenu>
    ),
  },
  play: async ({ canvas, canvasElement, userEvent }) => {
    const sidebar = canvasElement.querySelector('[data-slot="sidebar"]')!
    const trigger = () =>
      sidebar.querySelector<HTMLElement>('[data-slot="sidebar-trigger"]')!
    const header = sidebar.querySelector('[data-slot="sidebar-header"]')!
    await expect(header.lastElementChild).toBe(trigger())
    await userEvent.click(trigger())
    const footer = sidebar.querySelector('[data-slot="sidebar-footer"]')!
    await expect(footer.firstElementChild!.contains(trigger())).toBe(true)
    await userEvent.click(trigger())
    await expect(sidebar).toHaveAttribute("data-state", "expanded")
    await userEvent.click(canvas.getByRole("button", { name: /Acme Inc/ }))
    const team = await screen.findByRole("menuitem", { name: "Acme Corp." })
    await waitFor(() => expect(team).toBeVisible())
    await userEvent.keyboard("{Escape}")
    await userEvent.click(canvas.getByRole("button", { name: /Lan Nguyen/ }))
    const logOut = await screen.findByRole("menuitem", { name: "Log out" })
    await waitFor(() => expect(logOut).toBeVisible())
  },
})`,...J.input.parameters?.docs?.source},description:{story:"`header` and `footer` take any content; here a team switcher and a user menu built from\nDropdownMenu and Avatar inside a `SidebarMenu`. The trigger sits beside the team switcher when\nexpanded and above the user menu in the icon rail.\n\n@summary for a team switcher above and a user menu below the navigation",...J.input.parameters?.docs?.description}}},Y.input.parameters={...Y.input.parameters,docs:{...Y.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "With Badges",
  args: {
    activeValue: "inbox",
    groups: [
      {
        label: "Work",
        items: [
          {
            value: "inbox",
            label: "Approvals",
            href: "#approvals",
            icon: <ReceiptIcon />,
            badge: 12,
          },
          {
            value: "orders",
            label: "Orders",
            href: "#orders",
            icon: <ShoppingCartIcon />,
            badge: "New",
          },
          {
            value: "reports",
            label: "Reports",
            href: "#reports",
            icon: <BarChart3Icon />,
          },
        ],
      },
    ],
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByText("12")).toBeVisible()
    await expect(canvas.getByText("New")).toBeVisible()
  },
})`,...Y.input.parameters?.docs?.source},description:{story:`\`badge\` shows a count or short status on the right of an entry, such as orders waiting.

@summary to show unread or pending counts next to an entry`,...Y.input.parameters?.docs?.description}}},X.input.parameters={...X.input.parameters,docs:{...X.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Mobile",
  globals: { viewport: { value: "mobile2", isRotated: false } },
  args: {
    groups,
    activeValue: "dashboard",
    // stands in for a router link: client-side navigation keeps the page and its Sheet
    renderLink: (item) => (
      <a href={item.href} onClick={(event) => event.preventDefault()} />
    ),
  },
  play: async ({ canvasElement, userEvent }) => {
    // the rail is also a "Toggle Sidebar" button; use the header trigger
    await userEvent.click(
      canvasElement.querySelector<HTMLElement>('[data-slot="sidebar-trigger"]')!
    )
    const sheet = await screen.findByRole("dialog")
    await waitFor(() => expect(sheet).toBeVisible())
    // a link closes the Sheet, as client-side navigation keeps the page
    await userEvent.click(screen.getByRole("link", { name: "Reports" }))
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )
  },
})`,...X.input.parameters?.docs?.source},description:{story:`Below 768px the sidebar opens as a Sheet from the trigger; a link closes it.

@summary for small screens and mini-apps on phones`,...X.input.parameters?.docs?.description}}},Z.input.parameters={...Z.input.parameters,docs:{...Z.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Custom Link",
  args: {
    groups,
    activeValue: "dashboard",
    // stands in for a router link such as Next's \`<Link href={item.href} />\`
    renderLink: (item) => (
      <a
        href={item.href}
        data-router-link=""
        onClick={(event) => event.preventDefault()}
      />
    ),
  },
  play: async ({ canvas, canvasElement, userEvent }) => {
    const reports = canvas.getByRole("link", { name: "Reports" })
    await expect(reports).toHaveAttribute("data-router-link")
    // every entry with href comes from renderLink, not the default <a>
    const links = canvasElement.querySelectorAll(
      '[data-slot="sidebar"] a[href]'
    )
    await expect(links.length).toBeGreaterThan(0)
    for (const link of links)
      await expect(link).toHaveAttribute("data-router-link")
    // window listeners run after React's, so they see whether the link handled the click itself
    const clicks = fn()
    window.addEventListener("click", clicks)
    try {
      await userEvent.click(reports)
    } finally {
      window.removeEventListener("click", clicks)
    }
    const [event] = clicks.mock.lastCall as [MouseEvent]
    await expect(event.defaultPrevented).toBe(true)
  },
})`,...Z.input.parameters?.docs?.source},description:{story:"`renderLink` returns the link element for each entry with `href`, such as\n`<Link href={item.href} />` from a router, so navigation stays client-side.\n\n@summary with Next.js or another router",...Z.input.parameters?.docs?.description}}}})))()}$();export{B as ActiveItem,V as ActiveItemChange,H as CollapsibleIcon,Z as CustomLink,R as Default,q as Floating,J as HeaderFooterSlots,U as HideTrigger,K as Inset,X as Mobile,G as RightSide,W as TriggerLabels,Y as WithBadges,z as WithSubmenus,Q as __namedExportsOrder,F as default};