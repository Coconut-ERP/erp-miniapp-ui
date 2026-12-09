import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{B as t,S as n,V as r,n as i,r as a}from"./iframe-jjVPm5WF.js";import{Ct as o,G as s,Tt as c,Ut as l,j as ee,t as te}from"./lucide-react-DNzH74PT.js";import{C as u,S as d,_ as f,a as p,b as m,c as h,d as g,f as _,g as v,h as y,i as b,l as x,m as S,n as C,o as w,p as T,r as E,s as D,t as O,u as k,v as A,w as j,x as M,y as N}from"./sidebar-wL2tqiu0.js";var P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{t(),i(),te(),j(),P=n(),r(),{expect:F,screen:I,waitFor:L}=__STORYBOOK_MODULE_TEST__,R=a.meta({title:`UI/Sidebar`,component:O,subcomponents:{SidebarProvider:m,SidebarTrigger:u,SidebarInset:k,SidebarHeader:h,SidebarContent:C,SidebarFooter:E,SidebarGroup:b,SidebarGroupLabel:D,SidebarGroupAction:p,SidebarGroupContent:w,SidebarMenu:g,SidebarMenuItem:y,SidebarMenuButton:S,SidebarMenuAction:_,SidebarMenuBadge:T,SidebarMenuSub:f,SidebarMenuSubItem:N,SidebarMenuSubButton:A,SidebarMenuSkeleton:v,SidebarInput:x,SidebarSeparator:d,SidebarRail:M},parameters:{layout:`fullscreen`,docs:{description:{component:"Sidebar is the app's main navigation column, beside the page content. Wrap the layout in\n`SidebarProvider` (it holds the open state, the ⌘/Ctrl+B shortcut and a cookie), put `Sidebar`\nnext to `SidebarInset` (the `<main>`), and toggle it with `SidebarTrigger`. Below 768px it becomes a\n[Sheet](?path=/docs/ui-sheet--docs). Choose how it collapses with `collapsible` (`offcanvas`, `icon`,\n`none`) and its look with `variant` (`sidebar`, `floating`, `inset`). For top-level site links use\n[Navigation Menu](?path=/docs/ui-navigation-menu--docs).\n\n@summary the app's collapsible navigation column, used inside SidebarProvider"}}},globals:{viewport:{value:`desktop`,isRotated:!1}}}),z=R.story({name:`Default`,render:e=>(0,P.jsxs)(m,{children:[(0,P.jsxs)(O,{...e,children:[(0,P.jsx)(h,{children:(0,P.jsx)(`span`,{className:`px-2 font-semibold`,children:`Acme Inc`})}),(0,P.jsx)(C,{children:(0,P.jsxs)(b,{children:[(0,P.jsx)(D,{children:`Application`}),(0,P.jsx)(w,{children:(0,P.jsxs)(g,{children:[(0,P.jsx)(y,{children:(0,P.jsxs)(S,{isActive:!0,render:(0,P.jsx)(`a`,{href:`#home`}),children:[(0,P.jsx)(c,{}),(0,P.jsx)(`span`,{children:`Home`})]})}),(0,P.jsx)(y,{children:(0,P.jsxs)(S,{render:(0,P.jsx)(`a`,{href:`#inbox`}),children:[(0,P.jsx)(o,{}),(0,P.jsx)(`span`,{children:`Inbox`})]})}),(0,P.jsx)(y,{children:(0,P.jsxs)(S,{render:(0,P.jsx)(`a`,{href:`#settings`}),children:[(0,P.jsx)(ee,{}),(0,P.jsx)(`span`,{children:`Settings`})]})})]})})]})})]}),(0,P.jsxs)(k,{children:[(0,P.jsxs)(`header`,{className:`flex h-12 items-center gap-2 border-b px-4`,children:[(0,P.jsx)(u,{}),(0,P.jsx)(`h1`,{className:`text-sm font-medium`,children:`Home`})]}),(0,P.jsx)(`div`,{className:`p-4 text-sm`,children:`Page content`})]})]}),play:async({canvas:e,canvasElement:t,userEvent:n})=>{let r=t.querySelector(`[data-slot="sidebar"]`);await F(r).toHaveAttribute(`data-state`,`expanded`),await n.click(e.getByRole(`button`,{name:`Toggle Sidebar`})),await F(r).toHaveAttribute(`data-state`,`collapsed`)}}),B=R.story({name:`Collapsible Icon`,render:e=>(0,P.jsxs)(m,{defaultOpen:!1,children:[(0,P.jsxs)(O,{...e,collapsible:`icon`,children:[(0,P.jsx)(C,{children:(0,P.jsx)(b,{children:(0,P.jsxs)(g,{children:[(0,P.jsx)(y,{children:(0,P.jsxs)(S,{isActive:!0,tooltip:`Home`,render:(0,P.jsx)(`a`,{href:`#home`}),children:[(0,P.jsx)(c,{}),(0,P.jsx)(`span`,{children:`Home`})]})}),(0,P.jsx)(y,{children:(0,P.jsxs)(S,{tooltip:`Inbox`,render:(0,P.jsx)(`a`,{href:`#inbox`}),children:[(0,P.jsx)(o,{}),(0,P.jsx)(`span`,{children:`Inbox`})]})})]})})}),(0,P.jsx)(M,{})]}),(0,P.jsx)(k,{children:(0,P.jsx)(`header`,{className:`flex h-12 items-center gap-2 border-b px-4`,children:(0,P.jsx)(u,{})})})]}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-slot="sidebar"]`);await F(t).toHaveAttribute(`data-collapsible`,`icon`)}}),V=R.story({name:`Floating`,render:e=>(0,P.jsxs)(m,{children:[(0,P.jsx)(O,{...e,variant:`floating`,children:(0,P.jsx)(C,{children:(0,P.jsx)(b,{children:(0,P.jsxs)(g,{children:[(0,P.jsx)(y,{children:(0,P.jsxs)(S,{isActive:!0,render:(0,P.jsx)(`a`,{href:`#home`}),children:[(0,P.jsx)(c,{}),(0,P.jsx)(`span`,{children:`Home`})]})}),(0,P.jsx)(y,{children:(0,P.jsxs)(S,{render:(0,P.jsx)(`a`,{href:`#inbox`}),children:[(0,P.jsx)(o,{}),(0,P.jsx)(`span`,{children:`Inbox`})]})})]})})})}),(0,P.jsx)(k,{children:(0,P.jsx)(`div`,{className:`p-4 text-sm`,children:`Page content`})})]})}),H=R.story({name:`Inset`,render:e=>(0,P.jsxs)(m,{children:[(0,P.jsx)(O,{...e,variant:`inset`,children:(0,P.jsx)(C,{children:(0,P.jsx)(b,{children:(0,P.jsxs)(g,{children:[(0,P.jsx)(y,{children:(0,P.jsxs)(S,{isActive:!0,render:(0,P.jsx)(`a`,{href:`#home`}),children:[(0,P.jsx)(c,{}),(0,P.jsx)(`span`,{children:`Home`})]})}),(0,P.jsx)(y,{children:(0,P.jsxs)(S,{render:(0,P.jsx)(`a`,{href:`#inbox`}),children:[(0,P.jsx)(o,{}),(0,P.jsx)(`span`,{children:`Inbox`})]})})]})})})}),(0,P.jsx)(k,{children:(0,P.jsx)(`div`,{className:`p-4 text-sm`,children:`Page content`})})]})}),U=R.story({name:`Right`,render:e=>(0,P.jsxs)(m,{children:[(0,P.jsx)(k,{children:(0,P.jsx)(`div`,{className:`p-4 text-sm`,children:`Page content`})}),(0,P.jsxs)(O,{...e,side:`right`,children:[(0,P.jsx)(h,{children:(0,P.jsx)(`span`,{className:`px-2 font-semibold`,children:`Details`})}),(0,P.jsx)(C,{children:(0,P.jsx)(b,{children:(0,P.jsx)(w,{className:`px-2`,children:`Created on 2 March 2026 by Olivia Martin.`})})})]})]})}),W=R.story({name:`Non-collapsible`,render:e=>(0,P.jsx)(m,{className:`min-h-0`,children:(0,P.jsx)(O,{...e,collapsible:`none`,className:`h-80 border-r`,children:(0,P.jsx)(C,{children:(0,P.jsxs)(b,{children:[(0,P.jsx)(D,{children:`Settings`}),(0,P.jsxs)(g,{children:[(0,P.jsx)(y,{children:(0,P.jsx)(S,{isActive:!0,render:(0,P.jsx)(`a`,{href:`#profile`}),children:(0,P.jsx)(`span`,{children:`Profile`})})}),(0,P.jsx)(y,{children:(0,P.jsx)(S,{render:(0,P.jsx)(`a`,{href:`#billing`}),children:(0,P.jsx)(`span`,{children:`Billing`})})})]})]})})})})}),G=R.story({name:`With Submenu`,render:e=>(0,P.jsxs)(m,{children:[(0,P.jsx)(O,{...e,children:(0,P.jsx)(C,{children:(0,P.jsx)(b,{children:(0,P.jsx)(g,{children:(0,P.jsxs)(y,{children:[(0,P.jsx)(S,{render:(0,P.jsx)(`a`,{href:`#docs`}),children:(0,P.jsx)(`span`,{children:`Documentation`})}),(0,P.jsxs)(f,{children:[(0,P.jsx)(N,{children:(0,P.jsx)(A,{isActive:!0,href:`#installation`,children:(0,P.jsx)(`span`,{children:`Installation`})})}),(0,P.jsx)(N,{children:(0,P.jsx)(A,{href:`#theming`,children:(0,P.jsx)(`span`,{children:`Theming`})})})]})]})})})})}),(0,P.jsx)(k,{children:(0,P.jsx)(`div`,{className:`p-4 text-sm`,children:`Page content`})})]})}),K=R.story({name:`With Badges`,render:e=>(0,P.jsxs)(m,{children:[(0,P.jsx)(O,{...e,children:(0,P.jsx)(C,{children:(0,P.jsxs)(b,{children:[(0,P.jsx)(D,{children:`Projects`}),(0,P.jsxs)(g,{children:[(0,P.jsxs)(y,{children:[(0,P.jsxs)(S,{render:(0,P.jsx)(`a`,{href:`#inbox`}),children:[(0,P.jsx)(o,{}),(0,P.jsx)(`span`,{children:`Inbox`})]}),(0,P.jsx)(T,{children:`24`})]}),(0,P.jsx)(y,{children:(0,P.jsxs)(S,{render:(0,P.jsx)(`a`,{href:`#website`}),children:[(0,P.jsx)(c,{}),(0,P.jsx)(`span`,{children:`Website`})]})})]})]})})}),(0,P.jsx)(k,{children:(0,P.jsx)(`div`,{className:`p-4 text-sm`,children:`Page content`})})]})}),q=R.story({name:`With Item Actions`,render:e=>(0,P.jsxs)(m,{children:[(0,P.jsx)(O,{...e,children:(0,P.jsx)(C,{children:(0,P.jsxs)(b,{children:[(0,P.jsx)(D,{children:`Projects`}),(0,P.jsxs)(g,{children:[(0,P.jsx)(y,{children:(0,P.jsxs)(S,{render:(0,P.jsx)(`a`,{href:`#inbox`}),children:[(0,P.jsx)(o,{}),(0,P.jsx)(`span`,{children:`Inbox`})]})}),(0,P.jsxs)(y,{children:[(0,P.jsxs)(S,{render:(0,P.jsx)(`a`,{href:`#website`}),children:[(0,P.jsx)(c,{}),(0,P.jsx)(`span`,{children:`Website`})]}),(0,P.jsx)(_,{showOnHover:!0,"aria-label":`More for Website`,children:(0,P.jsx)(l,{})})]})]})]})})}),(0,P.jsx)(k,{children:(0,P.jsx)(`div`,{className:`p-4 text-sm`,children:`Page content`})})]})}),J=R.story({name:`With Group Action`,render:e=>(0,P.jsxs)(m,{children:[(0,P.jsx)(O,{...e,children:(0,P.jsx)(C,{children:(0,P.jsxs)(b,{children:[(0,P.jsx)(D,{children:`Projects`}),(0,P.jsx)(p,{"aria-label":`Add project`,children:(0,P.jsx)(s,{})}),(0,P.jsxs)(g,{children:[(0,P.jsx)(y,{children:(0,P.jsxs)(S,{render:(0,P.jsx)(`a`,{href:`#inbox`}),children:[(0,P.jsx)(o,{}),(0,P.jsx)(`span`,{children:`Inbox`})]})}),(0,P.jsx)(y,{children:(0,P.jsxs)(S,{render:(0,P.jsx)(`a`,{href:`#website`}),children:[(0,P.jsx)(c,{}),(0,P.jsx)(`span`,{children:`Website`})]})})]})]})})}),(0,P.jsx)(k,{children:(0,P.jsx)(`div`,{className:`p-4 text-sm`,children:`Page content`})})]})}),Y=R.story({name:`With Search`,render:e=>(0,P.jsxs)(m,{children:[(0,P.jsxs)(O,{...e,children:[(0,P.jsx)(h,{children:(0,P.jsx)(x,{"aria-label":`Search projects`,placeholder:`Search…`})}),(0,P.jsx)(d,{}),(0,P.jsx)(C,{children:(0,P.jsxs)(b,{children:[(0,P.jsx)(D,{children:`Projects`}),(0,P.jsxs)(g,{children:[(0,P.jsx)(y,{children:(0,P.jsxs)(S,{render:(0,P.jsx)(`a`,{href:`#inbox`}),children:[(0,P.jsx)(o,{}),(0,P.jsx)(`span`,{children:`Inbox`})]})}),(0,P.jsx)(y,{children:(0,P.jsxs)(S,{render:(0,P.jsx)(`a`,{href:`#website`}),children:[(0,P.jsx)(c,{}),(0,P.jsx)(`span`,{children:`Website`})]})})]})]})})]}),(0,P.jsx)(k,{children:(0,P.jsx)(`div`,{className:`p-4 text-sm`,children:`Page content`})})]})}),X=R.story({name:`Loading`,render:e=>(0,P.jsxs)(m,{children:[(0,P.jsx)(O,{...e,children:(0,P.jsx)(C,{children:(0,P.jsxs)(b,{children:[(0,P.jsx)(D,{children:`Projects`}),(0,P.jsxs)(g,{children:[(0,P.jsx)(y,{children:(0,P.jsx)(v,{showIcon:!0})}),(0,P.jsx)(y,{children:(0,P.jsx)(v,{showIcon:!0})}),(0,P.jsx)(y,{children:(0,P.jsx)(v,{showIcon:!0})})]})]})})}),(0,P.jsx)(k,{children:(0,P.jsx)(`div`,{className:`p-4 text-sm`,children:`Page content`})})]})}),Z=R.story({name:`Mobile`,globals:{viewport:{value:`mobile2`,isRotated:!1}},render:e=>(0,P.jsxs)(m,{children:[(0,P.jsx)(O,{...e,className:`shadow-xl`,"aria-label":`Main navigation`,children:(0,P.jsx)(C,{children:(0,P.jsx)(b,{children:(0,P.jsxs)(g,{children:[(0,P.jsx)(y,{children:(0,P.jsxs)(S,{isActive:!0,render:(0,P.jsx)(`a`,{href:`#home`}),children:[(0,P.jsx)(c,{}),(0,P.jsx)(`span`,{children:`Home`})]})}),(0,P.jsx)(y,{children:(0,P.jsxs)(S,{render:(0,P.jsx)(`a`,{href:`#inbox`}),children:[(0,P.jsx)(o,{}),(0,P.jsx)(`span`,{children:`Inbox`})]})})]})})})}),(0,P.jsx)(k,{children:(0,P.jsx)(`header`,{className:`flex h-12 items-center gap-2 border-b px-4`,children:(0,P.jsx)(u,{})})})]}),play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`Toggle Sidebar`}));let n=await I.findByRole(`dialog`);await L(()=>F(n).toBeVisible()),await F(n).toHaveClass(`shadow-xl`),await F(n).toHaveAttribute(`aria-label`,`Main navigation`),await F(I.getByRole(`link`,{name:`Inbox`})).toBeInTheDocument()}}),Q=[`Default`,`CollapsibleIcon`,`Floating`,`Inset`,`Right`,`NonCollapsible`,`WithSubmenu`,`WithBadges`,`WithItemActions`,`WithGroupAction`,`WithSearch`,`Loading`,`Mobile`],z.input.parameters={...z.input.parameters,docs:{...z.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Default",
  render: (args) => (
    <SidebarProvider>
      <Sidebar {...args}>
        <SidebarHeader>
          <span className="px-2 font-semibold">Acme Inc</span>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Application</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton isActive render={<a href="#home" />}>
                    <HomeIcon />
                    <span>Home</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton render={<a href="#inbox" />}>
                    <InboxIcon />
                    <span>Inbox</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton render={<a href="#settings" />}>
                    <SettingsIcon />
                    <span>Settings</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <header className="flex h-12 items-center gap-2 border-b px-4">
          <SidebarTrigger />
          <h1 className="text-sm font-medium">Home</h1>
        </header>
        <div className="p-4 text-sm">Page content</div>
      </SidebarInset>
    </SidebarProvider>
  ),
  play: async ({ canvas, canvasElement, userEvent }) => {
    const sidebar = canvasElement.querySelector('[data-slot="sidebar"]')
    await expect(sidebar).toHaveAttribute("data-state", "expanded")
    await userEvent.click(
      canvas.getByRole("button", { name: "Toggle Sidebar" })
    )
    await expect(sidebar).toHaveAttribute("data-state", "collapsed")
  },
})`,...z.input.parameters?.docs?.source},description:{story:`The standard app shell: grouped links, the current page marked with \`isActive\`, and a trigger in
the page header that slides the sidebar off screen.

@summary for the main navigation of an app`,...z.input.parameters?.docs?.description}}},B.input.parameters={...B.input.parameters,docs:{...B.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Collapsible Icon",
  render: (args) => (
    <SidebarProvider defaultOpen={false}>
      <Sidebar {...args} collapsible="icon">
        <SidebarContent>
          <SidebarGroup>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton
                  isActive
                  tooltip="Home"
                  render={<a href="#home" />}
                >
                  <HomeIcon />
                  <span>Home</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton tooltip="Inbox" render={<a href="#inbox" />}>
                  <InboxIcon />
                  <span>Inbox</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
        <SidebarRail />
      </Sidebar>
      <SidebarInset>
        <header className="flex h-12 items-center gap-2 border-b px-4">
          <SidebarTrigger />
        </header>
      </SidebarInset>
    </SidebarProvider>
  ),
  play: async ({ canvasElement }) => {
    const sidebar = canvasElement.querySelector('[data-slot="sidebar"]')
    await expect(sidebar).toHaveAttribute("data-collapsible", "icon")
  },
})`,...B.input.parameters?.docs?.source},description:{story:'`collapsible="icon"` shrinks to an icon rail instead of hiding; `tooltip` names each icon while\ncollapsed. `defaultOpen={false}` on the provider starts it collapsed.\n\n@summary when users want more room but quick access to every section',...B.input.parameters?.docs?.description}}},V.input.parameters={...V.input.parameters,docs:{...V.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Floating",
  render: (args) => (
    <SidebarProvider>
      <Sidebar {...args} variant="floating">
        <SidebarContent>
          <SidebarGroup>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton isActive render={<a href="#home" />}>
                  <HomeIcon />
                  <span>Home</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton render={<a href="#inbox" />}>
                  <InboxIcon />
                  <span>Inbox</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <div className="p-4 text-sm">Page content</div>
      </SidebarInset>
    </SidebarProvider>
  ),
})`,...V.input.parameters?.docs?.source},description:{story:`\`variant="floating"\` detaches the sidebar into a rounded panel, for lighter, card-like layouts.

@summary for lighter, card-like app layouts`,...V.input.parameters?.docs?.description}}},H.input.parameters={...H.input.parameters,docs:{...H.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Inset",
  render: (args) => (
    <SidebarProvider>
      <Sidebar {...args} variant="inset">
        <SidebarContent>
          <SidebarGroup>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton isActive render={<a href="#home" />}>
                  <HomeIcon />
                  <span>Home</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton render={<a href="#inbox" />}>
                  <InboxIcon />
                  <span>Inbox</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <div className="p-4 text-sm">Page content</div>
      </SidebarInset>
    </SidebarProvider>
  ),
})`,...H.input.parameters?.docs?.source},description:{story:`\`variant="inset"\` frames the page content as a raised card next to the sidebar.

@summary to frame the page content as a card beside the navigation`,...H.input.parameters?.docs?.description}}},U.input.parameters={...U.input.parameters,docs:{...U.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Right",
  render: (args) => (
    <SidebarProvider>
      <SidebarInset>
        <div className="p-4 text-sm">Page content</div>
      </SidebarInset>
      <Sidebar {...args} side="right">
        <SidebarHeader>
          <span className="px-2 font-semibold">Details</span>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupContent className="px-2">
              Created on 2 March 2026 by Olivia Martin.
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  ),
})`,...U.input.parameters?.docs?.source},description:{story:`\`side="right"\` places the sidebar on the right, such as a details or chat panel.

@summary for a details or chat panel on the right edge`,...U.input.parameters?.docs?.description}}},W.input.parameters={...W.input.parameters,docs:{...W.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Non-collapsible",
  render: (args) => (
    <SidebarProvider className="min-h-0">
      <Sidebar {...args} collapsible="none" className="h-80 border-r">
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Settings</SidebarGroupLabel>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton isActive render={<a href="#profile" />}>
                  <span>Profile</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton render={<a href="#billing" />}>
                  <span>Billing</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  ),
})`,...W.input.parameters?.docs?.source},description:{story:`\`collapsible="none"\` renders a static column that cannot be hidden, for settings pages or embeds.

@summary for settings pages or embeds where navigation must stay visible`,...W.input.parameters?.docs?.description}}},G.input.parameters={...G.input.parameters,docs:{...G.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "With Submenu",
  render: (args) => (
    <SidebarProvider>
      <Sidebar {...args}>
        <SidebarContent>
          <SidebarGroup>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton render={<a href="#docs" />}>
                  <span>Documentation</span>
                </SidebarMenuButton>
                <SidebarMenuSub>
                  <SidebarMenuSubItem>
                    <SidebarMenuSubButton isActive href="#installation">
                      <span>Installation</span>
                    </SidebarMenuSubButton>
                  </SidebarMenuSubItem>
                  <SidebarMenuSubItem>
                    <SidebarMenuSubButton href="#theming">
                      <span>Theming</span>
                    </SidebarMenuSubButton>
                  </SidebarMenuSubItem>
                </SidebarMenuSub>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <div className="p-4 text-sm">Page content</div>
      </SidebarInset>
    </SidebarProvider>
  ),
})`,...G.input.parameters?.docs?.source},description:{story:`A two-level tree: \`SidebarMenuSub\` nests the pages of a section under its parent link.

@summary when sections have pages of their own`,...G.input.parameters?.docs?.description}}},K.input.parameters={...K.input.parameters,docs:{...K.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "With Badges",
  render: (args) => (
    <SidebarProvider>
      <Sidebar {...args}>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Projects</SidebarGroupLabel>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton render={<a href="#inbox" />}>
                  <InboxIcon />
                  <span>Inbox</span>
                </SidebarMenuButton>
                <SidebarMenuBadge>24</SidebarMenuBadge>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton render={<a href="#website" />}>
                  <HomeIcon />
                  <span>Website</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <div className="p-4 text-sm">Page content</div>
      </SidebarInset>
    </SidebarProvider>
  ),
})`,...K.input.parameters?.docs?.source},description:{story:`\`SidebarMenuBadge\` shows a count beside an item, such as unread messages, so users see where
new work waits without opening each page.

@summary to show unread or pending counts next to a navigation item`,...K.input.parameters?.docs?.description}}},q.input.parameters={...q.input.parameters,docs:{...q.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "With Item Actions",
  render: (args) => (
    <SidebarProvider>
      <Sidebar {...args}>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Projects</SidebarGroupLabel>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton render={<a href="#inbox" />}>
                  <InboxIcon />
                  <span>Inbox</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton render={<a href="#website" />}>
                  <HomeIcon />
                  <span>Website</span>
                </SidebarMenuButton>
                <SidebarMenuAction showOnHover aria-label="More for Website">
                  <MoreHorizontalIcon />
                </SidebarMenuAction>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <div className="p-4 text-sm">Page content</div>
      </SidebarInset>
    </SidebarProvider>
  ),
})`,...q.input.parameters?.docs?.source},description:{story:"`SidebarMenuAction` adds a menu button to one item (rename, share, delete) without leaving the\nlist; `showOnHover` keeps the column calm until the pointer reaches the item.\n\n@summary to act on one project or page (rename, share, delete) from the navigation",...q.input.parameters?.docs?.description}}},J.input.parameters={...J.input.parameters,docs:{...J.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "With Group Action",
  render: (args) => (
    <SidebarProvider>
      <Sidebar {...args}>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Projects</SidebarGroupLabel>
            <SidebarGroupAction aria-label="Add project">
              <PlusIcon />
            </SidebarGroupAction>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton render={<a href="#inbox" />}>
                  <InboxIcon />
                  <span>Inbox</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton render={<a href="#website" />}>
                  <HomeIcon />
                  <span>Website</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <div className="p-4 text-sm">Page content</div>
      </SidebarInset>
    </SidebarProvider>
  ),
})`,...J.input.parameters?.docs?.source},description:{story:`\`SidebarGroupAction\` puts an add button in the group label, so users create a project where
the list of projects lives.

@summary to let users add an entry, such as a new project, to a group`,...J.input.parameters?.docs?.description}}},Y.input.parameters={...Y.input.parameters,docs:{...Y.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "With Search",
  render: (args) => (
    <SidebarProvider>
      <Sidebar {...args}>
        <SidebarHeader>
          <SidebarInput aria-label="Search projects" placeholder="Search…" />
        </SidebarHeader>
        <SidebarSeparator />
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Projects</SidebarGroupLabel>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton render={<a href="#inbox" />}>
                  <InboxIcon />
                  <span>Inbox</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton render={<a href="#website" />}>
                  <HomeIcon />
                  <span>Website</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <div className="p-4 text-sm">Page content</div>
      </SidebarInset>
    </SidebarProvider>
  ),
})`,...Y.input.parameters?.docs?.source},description:{story:"`SidebarInput` in the header filters a long list of pages or projects; a `SidebarSeparator`\nsets it apart from the links.\n\n@summary to filter a long list of pages or projects in the sidebar",...Y.input.parameters?.docs?.description}}},X.input.parameters={...X.input.parameters,docs:{...X.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Loading",
  render: (args) => (
    <SidebarProvider>
      <Sidebar {...args}>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Projects</SidebarGroupLabel>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuSkeleton showIcon />
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuSkeleton showIcon />
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuSkeleton showIcon />
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <div className="p-4 text-sm">Page content</div>
      </SidebarInset>
    </SidebarProvider>
  ),
})`,...X.input.parameters?.docs?.source},description:{story:`While menu items load, show \`SidebarMenuSkeleton\` rows in their place.

@summary while the navigation items load`,...X.input.parameters?.docs?.description}}},Z.input.parameters={...Z.input.parameters,docs:{...Z.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Mobile",
  globals: { viewport: { value: "mobile2", isRotated: false } },
  render: (args) => (
    <SidebarProvider>
      <Sidebar {...args} className="shadow-xl" aria-label="Main navigation">
        <SidebarContent>
          <SidebarGroup>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton isActive render={<a href="#home" />}>
                  <HomeIcon />
                  <span>Home</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton render={<a href="#inbox" />}>
                  <InboxIcon />
                  <span>Inbox</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <header className="flex h-12 items-center gap-2 border-b px-4">
          <SidebarTrigger />
        </header>
      </SidebarInset>
    </SidebarProvider>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: "Toggle Sidebar" })
    )
    const sheet = await screen.findByRole("dialog")
    await waitFor(() => expect(sheet).toBeVisible())
    await expect(sheet).toHaveClass("shadow-xl")
    await expect(sheet).toHaveAttribute("aria-label", "Main navigation")
    await expect(
      screen.getByRole("link", { name: "Inbox" })
    ).toBeInTheDocument()
  },
})`,...Z.input.parameters?.docs?.source},description:{story:`On screens below 768px the sidebar opens as a Sheet from the trigger and closes on outside click.

@summary for small screens, where the sidebar opens as a sheet`,...Z.input.parameters?.docs?.description}}}})))()}$();export{B as CollapsibleIcon,z as Default,V as Floating,H as Inset,X as Loading,Z as Mobile,W as NonCollapsible,U as Right,K as WithBadges,J as WithGroupAction,q as WithItemActions,Y as WithSearch,G as WithSubmenu,Q as __namedExportsOrder,R as default};