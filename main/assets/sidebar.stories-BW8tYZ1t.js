import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{B as n,S as r,V as i,n as a,r as o,z as s}from"./iframe-DaeI-I_N.js";import{n as c,t as l}from"./dist-B1ljAZPu.js";import{i as u,o as d}from"./useRenderElement-BYRCeprV.js";import{D as ee,G as f,dt as p,jt as m,pt as h,t as g,z as te}from"./lucide-react-B_Evnmej.js";import{r as ne,t as re}from"./button-BCLSeW1Q.js";import{n as ie,t as ae}from"./dist-CtTcp5TH.js";import{a as oe,i as se,n as ce,t as le}from"./tooltip-B4gNfi7Z.js";import{n as _,t as ue}from"./useRender-CSbcI1js.js";import{n as de,t as fe}from"./separator-nIzZz9Or.js";import{n as pe,t as me}from"./input-CHOCQEe1.js";import{n as he,t as ge}from"./skeleton-D7vbUIyx.js";import{i as _e,l as ve,o as ye,r as be,s as xe,t as Se}from"./sheet-B4RUaJUr.js";function Ce(){let[e,t]=we.useState(void 0);return we.useEffect(()=>{let e=window.matchMedia(`(max-width: 767px)`),n=()=>{t(window.innerWidth<Te)};return e.addEventListener(`change`,n),t(window.innerWidth<Te),()=>e.removeEventListener(`change`,n)},[]),!!e}var we,Te;function Ee(){return(Ee=t((()=>{we=e(s(),1),Te=768})))()}function v(){let e=P.useContext(I);if(!e)throw Error(`useSidebar must be used within a SidebarProvider.`);return e}function y({defaultOpen:e=!0,open:t,onOpenChange:n,className:r,style:i,children:a,...o}){let s=Ce(),[c,u]=P.useState(!1),[d,ee]=P.useState(e),f=t??d,p=P.useCallback(e=>{let t=typeof e==`function`?e(f):e;n?n(t):ee(t),document.cookie=`${Fe}=${t}; path=/; max-age=${Ie}`},[n,f]),m=P.useCallback(()=>s?u(e=>!e):p(e=>!e),[s,p,u]);P.useEffect(()=>{let e=e=>{e.key===Be&&(e.metaKey||e.ctrlKey)&&(e.preventDefault(),m())};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[m]);let h=f?`expanded`:`collapsed`,g=P.useMemo(()=>({state:h,open:f,setOpen:p,isMobile:s,openMobile:c,setOpenMobile:u,toggleSidebar:m}),[h,f,p,s,c,u,m]);return(0,F.jsx)(I.Provider,{value:g,children:(0,F.jsx)(`div`,{"data-slot":`sidebar-wrapper`,style:{"--sidebar-width":Le,"--sidebar-width-icon":ze,...i},className:l(`group/sidebar-wrapper flex min-h-svh w-full has-data-[variant=inset]:bg-sidebar`,r),...o,children:a})})}function b({side:e=`left`,variant:t=`sidebar`,collapsible:n=`offcanvas`,className:r,children:i,dir:a,...o}){let{isMobile:s,state:c,openMobile:u,setOpenMobile:d}=v();return n===`none`?(0,F.jsx)(`div`,{"data-slot":`sidebar`,className:l(`flex h-full w-(--sidebar-width) flex-col bg-sidebar text-sidebar-foreground`,r),...o,children:i}):s?(0,F.jsx)(Se,{open:u,onOpenChange:d,children:(0,F.jsxs)(be,{dir:a,"data-sidebar":`sidebar`,"data-slot":`sidebar`,"data-mobile":`true`,className:l(`w-(--sidebar-width) bg-sidebar p-0 text-sidebar-foreground [&>button]:hidden`,r),...o,style:{"--sidebar-width":Re},side:e,children:[(0,F.jsxs)(ye,{className:`sr-only`,children:[(0,F.jsx)(xe,{children:`Sidebar`}),(0,F.jsx)(_e,{children:`Displays the mobile sidebar.`})]}),(0,F.jsx)(`div`,{className:`flex h-full w-full flex-col`,children:i})]})}):(0,F.jsxs)(`div`,{className:`group peer hidden text-sidebar-foreground md:block`,"data-state":c,"data-collapsible":c===`collapsed`?n:``,"data-variant":t,"data-side":e,"data-slot":`sidebar`,children:[(0,F.jsx)(`div`,{"data-slot":`sidebar-gap`,className:l(`relative w-(--sidebar-width) bg-transparent transition-[width] duration-200 ease-linear`,`group-data-[collapsible=offcanvas]:w-0`,`group-data-[side=right]:rotate-180`,t===`floating`||t===`inset`?`group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)+(--spacing(4)))]`:`group-data-[collapsible=icon]:w-(--sidebar-width-icon)`)}),(0,F.jsx)(`div`,{"data-slot":`sidebar-container`,"data-side":e,className:l(`fixed inset-y-0 z-10 hidden h-svh w-(--sidebar-width) transition-[left,right,width] duration-200 ease-linear data-[side=left]:left-0 data-[side=left]:group-data-[collapsible=offcanvas]:left-[calc(var(--sidebar-width)*-1)] data-[side=right]:right-0 data-[side=right]:group-data-[collapsible=offcanvas]:right-[calc(var(--sidebar-width)*-1)] md:flex`,t===`floating`||t===`inset`?`p-2 group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)+(--spacing(4))+2px)]`:`group-data-[collapsible=icon]:w-(--sidebar-width-icon) group-data-[side=left]:border-r group-data-[side=right]:border-l`,r),...o,children:(0,F.jsx)(`div`,{"data-sidebar":`sidebar`,"data-slot":`sidebar-inner`,className:`flex size-full flex-col bg-sidebar group-data-[variant=floating]:rounded-lg group-data-[variant=floating]:shadow-sm group-data-[variant=floating]:ring-1 group-data-[variant=floating]:ring-sidebar-border`,children:i})})]})}function x({className:e,onClick:t,...n}){let{toggleSidebar:r}=v();return(0,F.jsxs)(re,{"data-sidebar":`trigger`,"data-slot":`sidebar-trigger`,variant:`ghost`,size:`icon-sm`,className:l(e),onClick:e=>{t?.(e),r()},...n,children:[(0,F.jsx)(f,{}),(0,F.jsx)(`span`,{className:`sr-only`,children:`Toggle Sidebar`})]})}function De({className:e,...t}){let{toggleSidebar:n}=v();return(0,F.jsx)(`button`,{"data-sidebar":`rail`,"data-slot":`sidebar-rail`,"aria-label":`Toggle Sidebar`,tabIndex:-1,onClick:n,title:`Toggle Sidebar`,className:l(`absolute inset-y-0 z-20 hidden w-4 transition-all ease-linear group-data-[side=left]:-right-4 group-data-[side=right]:left-0 after:absolute after:inset-y-0 after:start-1/2 after:w-[2px] hover:after:bg-sidebar-border sm:flex ltr:-translate-x-1/2 rtl:-translate-x-1/2`,`in-data-[side=left]:cursor-w-resize in-data-[side=right]:cursor-e-resize`,`[[data-side=left][data-state=collapsed]_&]:cursor-e-resize [[data-side=right][data-state=collapsed]_&]:cursor-w-resize`,`group-data-[collapsible=offcanvas]:translate-x-0 group-data-[collapsible=offcanvas]:after:left-full hover:group-data-[collapsible=offcanvas]:bg-sidebar`,`[[data-side=left][data-collapsible=offcanvas]_&]:-right-2`,`[[data-side=right][data-collapsible=offcanvas]_&]:-left-2`,e),...t})}function S({className:e,...t}){return(0,F.jsx)(`main`,{"data-slot":`sidebar-inset`,className:l(`relative flex w-full flex-1 flex-col bg-background md:peer-data-[variant=inset]:m-2 md:peer-data-[variant=inset]:ml-0 md:peer-data-[variant=inset]:rounded-xl md:peer-data-[variant=inset]:shadow-sm md:peer-data-[variant=inset]:peer-data-[state=collapsed]:ml-2`,e),...t})}function Oe({className:e,...t}){return(0,F.jsx)(me,{"data-slot":`sidebar-input`,"data-sidebar":`input`,className:l(`h-8 w-full bg-background shadow-none`,e),...t})}function C({className:e,...t}){return(0,F.jsx)(`div`,{"data-slot":`sidebar-header`,"data-sidebar":`header`,className:l(`flex flex-col gap-2 p-2`,e),...t})}function ke({className:e,...t}){return(0,F.jsx)(`div`,{"data-slot":`sidebar-footer`,"data-sidebar":`footer`,className:l(`flex flex-col gap-2 p-2`,e),...t})}function Ae({className:e,...t}){return(0,F.jsx)(fe,{"data-slot":`sidebar-separator`,"data-sidebar":`separator`,className:l(`mx-2 w-auto bg-sidebar-border`,e),...t})}function w({className:e,...t}){return(0,F.jsx)(`div`,{"data-slot":`sidebar-content`,"data-sidebar":`content`,className:l(`no-scrollbar flex min-h-0 flex-1 flex-col gap-2 overflow-auto group-data-[collapsible=icon]:overflow-hidden`,e),...t})}function T({className:e,...t}){return(0,F.jsx)(`div`,{"data-slot":`sidebar-group`,"data-sidebar":`group`,className:l(`relative flex w-full min-w-0 flex-col p-2`,e),...t})}function E({className:e,render:t,...n}){return _({defaultTagName:`div`,props:d({className:l(`flex h-8 shrink-0 items-center rounded-md px-2 text-xs font-medium text-sidebar-foreground/70 ring-sidebar-ring outline-hidden transition-[margin,opacity] duration-200 ease-linear group-data-[collapsible=icon]:-mt-8 group-data-[collapsible=icon]:opacity-0 focus-visible:ring-2 [&>svg]:size-4 [&>svg]:shrink-0`,e)},n),render:t,state:{slot:`sidebar-group-label`,sidebar:`group-label`}})}function je({className:e,render:t,...n}){return _({defaultTagName:`button`,props:d({className:l(`absolute top-3.5 right-3 flex aspect-square w-5 items-center justify-center rounded-md p-0 text-sidebar-foreground ring-sidebar-ring outline-hidden transition-transform group-data-[collapsible=icon]:hidden after:absolute after:-inset-2 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 md:after:hidden [&>svg]:size-4 [&>svg]:shrink-0`,e)},n),render:t,state:{slot:`sidebar-group-action`,sidebar:`group-action`}})}function D({className:e,...t}){return(0,F.jsx)(`div`,{"data-slot":`sidebar-group-content`,"data-sidebar":`group-content`,className:l(`w-full text-sm`,e),...t})}function O({className:e,...t}){return(0,F.jsx)(`ul`,{"data-slot":`sidebar-menu`,"data-sidebar":`menu`,className:l(`flex w-full min-w-0 flex-col gap-1`,e),...t})}function k({className:e,...t}){return(0,F.jsx)(`li`,{"data-slot":`sidebar-menu-item`,"data-sidebar":`menu-item`,className:l(`group/menu-item relative`,e),...t})}function A({render:e,isActive:t=!1,variant:n=`default`,size:r=`default`,tooltip:i,className:a,...o}){let{isMobile:s,state:c}=v(),u=_({defaultTagName:`button`,props:d({className:l(Ve({variant:n,size:r}),a)},o),render:i?(0,F.jsx)(se,{render:e}):e,state:{slot:`sidebar-menu-button`,sidebar:`menu-button`,size:r,active:t}});return i?(typeof i==`string`&&(i={children:i}),(0,F.jsxs)(le,{children:[u,(0,F.jsx)(ce,{side:`right`,align:`center`,hidden:c!==`collapsed`||s,...i})]})):u}function Me({className:e,render:t,showOnHover:n=!1,...r}){return _({defaultTagName:`button`,props:d({className:l(`absolute top-1.5 right-1 flex aspect-square w-5 items-center justify-center rounded-md p-0 text-sidebar-foreground ring-sidebar-ring outline-hidden transition-transform group-data-[collapsible=icon]:hidden peer-hover/menu-button:text-sidebar-accent-foreground peer-data-[size=default]/menu-button:top-1.5 peer-data-[size=lg]/menu-button:top-2.5 peer-data-[size=sm]/menu-button:top-1 after:absolute after:-inset-2 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 md:after:hidden [&>svg]:size-4 [&>svg]:shrink-0`,n&&`group-focus-within/menu-item:opacity-100 group-hover/menu-item:opacity-100 peer-data-active/menu-button:text-sidebar-accent-foreground aria-expanded:opacity-100 md:opacity-0`,e)},r),render:t,state:{slot:`sidebar-menu-action`,sidebar:`menu-action`}})}function Ne({className:e,...t}){return(0,F.jsx)(`div`,{"data-slot":`sidebar-menu-badge`,"data-sidebar":`menu-badge`,className:l(`pointer-events-none absolute right-1 flex h-5 min-w-5 items-center justify-center rounded-md px-1 text-xs font-medium text-sidebar-foreground tabular-nums select-none group-data-[collapsible=icon]:hidden peer-hover/menu-button:text-sidebar-accent-foreground peer-data-[size=default]/menu-button:top-1.5 peer-data-[size=lg]/menu-button:top-2.5 peer-data-[size=sm]/menu-button:top-1 peer-data-active/menu-button:text-sidebar-accent-foreground`,e),...t})}function j({className:e,showIcon:t=!1,...n}){let[r]=P.useState(()=>`${Math.floor(Math.random()*40)+50}%`);return(0,F.jsxs)(`div`,{"data-slot":`sidebar-menu-skeleton`,"data-sidebar":`menu-skeleton`,className:l(`flex h-8 items-center gap-2 rounded-md px-2`,e),...n,children:[t&&(0,F.jsx)(ge,{className:`size-4 rounded-md`,"data-sidebar":`menu-skeleton-icon`}),(0,F.jsx)(ge,{className:`h-4 max-w-(--skeleton-width) flex-1`,"data-sidebar":`menu-skeleton-text`,style:{"--skeleton-width":r}})]})}function Pe({className:e,...t}){return(0,F.jsx)(`ul`,{"data-slot":`sidebar-menu-sub`,"data-sidebar":`menu-sub`,className:l(`mx-3.5 flex min-w-0 translate-x-px flex-col gap-1 border-l border-sidebar-border px-2.5 py-0.5 group-data-[collapsible=icon]:hidden`,e),...t})}function M({className:e,...t}){return(0,F.jsx)(`li`,{"data-slot":`sidebar-menu-sub-item`,"data-sidebar":`menu-sub-item`,className:l(`group/menu-sub-item relative`,e),...t})}function N({render:e,size:t=`md`,isActive:n=!1,className:r,...i}){return _({defaultTagName:`a`,props:d({className:l(`flex h-7 min-w-0 -translate-x-px items-center gap-2 overflow-hidden rounded-md px-2 text-sidebar-foreground ring-sidebar-ring outline-hidden group-data-[collapsible=icon]:hidden hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 active:bg-sidebar-accent active:text-sidebar-accent-foreground disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 data-[size=md]:text-sm data-[size=sm]:text-xs data-active:bg-sidebar-accent data-active:text-sidebar-accent-foreground [&>span:last-child]:truncate [&>svg]:size-4 [&>svg]:shrink-0 [&>svg]:text-sidebar-accent-foreground`,r)},i),render:e,state:{slot:`sidebar-menu-sub-button`,sidebar:`menu-sub-button`,size:t,active:n}})}var P,F,Fe,Ie,Le,Re,ze,Be,I,Ve;function He(){return(He=t((()=>{P=e(s(),1),u(),ue(),ie(),c(),Ee(),ne(),pe(),de(),ve(),he(),oe(),g(),F=r(),Fe=`sidebar_state`,Ie=604800,Le=`16rem`,Re=`18rem`,ze=`3rem`,Be=`b`,I=P.createContext(null),Ve=ae(`peer/menu-button group/menu-button flex w-full items-center gap-2 overflow-hidden rounded-md p-2 text-left text-sm ring-sidebar-ring outline-hidden transition-[width,height,padding] group-has-data-[sidebar=menu-action]/menu-item:pr-8 group-data-[collapsible=icon]:size-8! group-data-[collapsible=icon]:p-2! hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 active:bg-sidebar-accent active:text-sidebar-accent-foreground disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 data-open:hover:bg-sidebar-accent data-open:hover:text-sidebar-accent-foreground data-active:bg-sidebar-accent data-active:font-medium data-active:text-sidebar-accent-foreground [&_svg]:size-4 [&_svg]:shrink-0 [&>span:last-child]:truncate`,{variants:{variant:{default:`hover:bg-sidebar-accent hover:text-sidebar-accent-foreground`,outline:`bg-background shadow-[0_0_0_1px_var(--sidebar-border)] hover:bg-sidebar-accent hover:text-sidebar-accent-foreground hover:shadow-[0_0_0_1px_var(--sidebar-accent)]`},size:{default:`h-8 text-sm`,sm:`h-7 text-xs`,lg:`h-12 text-sm group-data-[collapsible=icon]:p-0!`}},defaultVariants:{variant:`default`,size:`default`}})})))()}var L,R,z,Ue,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,$,We;function Ge(){return(Ge=t((()=>{n(),a(),g(),He(),L=r(),i(),{expect:R,screen:z,waitFor:Ue}=__STORYBOOK_MODULE_TEST__,B=o.meta({title:`UI/Sidebar`,component:b,subcomponents:{SidebarProvider:y,SidebarTrigger:x,SidebarInset:S,SidebarHeader:C,SidebarContent:w,SidebarFooter:ke,SidebarGroup:T,SidebarGroupLabel:E,SidebarGroupAction:je,SidebarGroupContent:D,SidebarMenu:O,SidebarMenuItem:k,SidebarMenuButton:A,SidebarMenuAction:Me,SidebarMenuBadge:Ne,SidebarMenuSub:Pe,SidebarMenuSubItem:M,SidebarMenuSubButton:N,SidebarMenuSkeleton:j,SidebarInput:Oe,SidebarSeparator:Ae,SidebarRail:De},parameters:{layout:`fullscreen`,docs:{description:{component:"Sidebar is the app's main navigation column, beside the page content. Wrap the layout in\n`SidebarProvider` (it holds the open state, the ⌘/Ctrl+B shortcut and a cookie), put `Sidebar`\nnext to `SidebarInset` (the `<main>`), and toggle it with `SidebarTrigger`. Below 768px it becomes a\n[Sheet](?path=/docs/ui-sheet--docs). Choose how it collapses with `collapsible` (`offcanvas`, `icon`,\n`none`) and its look with `variant` (`sidebar`, `floating`, `inset`). For top-level site links use\n[Navigation Menu](?path=/docs/ui-navigation-menu--docs).\n\n@summary the app's collapsible navigation column, used inside SidebarProvider"}}},globals:{viewport:{value:`desktop`,isRotated:!1}}}),V=B.story({name:`Default`,render:e=>(0,L.jsxs)(y,{children:[(0,L.jsxs)(b,{...e,children:[(0,L.jsx)(C,{children:(0,L.jsx)(`span`,{className:`px-2 font-semibold`,children:`Acme Inc`})}),(0,L.jsx)(w,{children:(0,L.jsxs)(T,{children:[(0,L.jsx)(E,{children:`Application`}),(0,L.jsx)(D,{children:(0,L.jsxs)(O,{children:[(0,L.jsx)(k,{children:(0,L.jsxs)(A,{isActive:!0,render:(0,L.jsx)(`a`,{href:`#home`}),children:[(0,L.jsx)(h,{}),(0,L.jsx)(`span`,{children:`Home`})]})}),(0,L.jsx)(k,{children:(0,L.jsxs)(A,{render:(0,L.jsx)(`a`,{href:`#inbox`}),children:[(0,L.jsx)(p,{}),(0,L.jsx)(`span`,{children:`Inbox`})]})}),(0,L.jsx)(k,{children:(0,L.jsxs)(A,{render:(0,L.jsx)(`a`,{href:`#settings`}),children:[(0,L.jsx)(ee,{}),(0,L.jsx)(`span`,{children:`Settings`})]})})]})})]})})]}),(0,L.jsxs)(S,{children:[(0,L.jsxs)(`header`,{className:`flex h-12 items-center gap-2 border-b px-4`,children:[(0,L.jsx)(x,{}),(0,L.jsx)(`h1`,{className:`text-sm font-medium`,children:`Home`})]}),(0,L.jsx)(`div`,{className:`p-4 text-sm`,children:`Page content`})]})]}),play:async({canvas:e,canvasElement:t,userEvent:n})=>{let r=t.querySelector(`[data-slot="sidebar"]`);await R(r).toHaveAttribute(`data-state`,`expanded`),await n.click(e.getByRole(`button`,{name:`Toggle Sidebar`})),await R(r).toHaveAttribute(`data-state`,`collapsed`)}}),H=B.story({name:`Collapsible Icon`,render:e=>(0,L.jsxs)(y,{defaultOpen:!1,children:[(0,L.jsxs)(b,{...e,collapsible:`icon`,children:[(0,L.jsx)(w,{children:(0,L.jsx)(T,{children:(0,L.jsxs)(O,{children:[(0,L.jsx)(k,{children:(0,L.jsxs)(A,{isActive:!0,tooltip:`Home`,render:(0,L.jsx)(`a`,{href:`#home`}),children:[(0,L.jsx)(h,{}),(0,L.jsx)(`span`,{children:`Home`})]})}),(0,L.jsx)(k,{children:(0,L.jsxs)(A,{tooltip:`Inbox`,render:(0,L.jsx)(`a`,{href:`#inbox`}),children:[(0,L.jsx)(p,{}),(0,L.jsx)(`span`,{children:`Inbox`})]})})]})})}),(0,L.jsx)(De,{})]}),(0,L.jsx)(S,{children:(0,L.jsx)(`header`,{className:`flex h-12 items-center gap-2 border-b px-4`,children:(0,L.jsx)(x,{})})})]}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-slot="sidebar"]`);await R(t).toHaveAttribute(`data-collapsible`,`icon`)}}),U=B.story({name:`Floating`,render:e=>(0,L.jsxs)(y,{children:[(0,L.jsx)(b,{...e,variant:`floating`,children:(0,L.jsx)(w,{children:(0,L.jsx)(T,{children:(0,L.jsxs)(O,{children:[(0,L.jsx)(k,{children:(0,L.jsxs)(A,{isActive:!0,render:(0,L.jsx)(`a`,{href:`#home`}),children:[(0,L.jsx)(h,{}),(0,L.jsx)(`span`,{children:`Home`})]})}),(0,L.jsx)(k,{children:(0,L.jsxs)(A,{render:(0,L.jsx)(`a`,{href:`#inbox`}),children:[(0,L.jsx)(p,{}),(0,L.jsx)(`span`,{children:`Inbox`})]})})]})})})}),(0,L.jsx)(S,{children:(0,L.jsx)(`div`,{className:`p-4 text-sm`,children:`Page content`})})]})}),W=B.story({name:`Inset`,render:e=>(0,L.jsxs)(y,{children:[(0,L.jsx)(b,{...e,variant:`inset`,children:(0,L.jsx)(w,{children:(0,L.jsx)(T,{children:(0,L.jsxs)(O,{children:[(0,L.jsx)(k,{children:(0,L.jsxs)(A,{isActive:!0,render:(0,L.jsx)(`a`,{href:`#home`}),children:[(0,L.jsx)(h,{}),(0,L.jsx)(`span`,{children:`Home`})]})}),(0,L.jsx)(k,{children:(0,L.jsxs)(A,{render:(0,L.jsx)(`a`,{href:`#inbox`}),children:[(0,L.jsx)(p,{}),(0,L.jsx)(`span`,{children:`Inbox`})]})})]})})})}),(0,L.jsx)(S,{children:(0,L.jsx)(`div`,{className:`p-4 text-sm`,children:`Page content`})})]})}),G=B.story({name:`Right`,render:e=>(0,L.jsxs)(y,{children:[(0,L.jsx)(S,{children:(0,L.jsx)(`div`,{className:`p-4 text-sm`,children:`Page content`})}),(0,L.jsxs)(b,{...e,side:`right`,children:[(0,L.jsx)(C,{children:(0,L.jsx)(`span`,{className:`px-2 font-semibold`,children:`Details`})}),(0,L.jsx)(w,{children:(0,L.jsx)(T,{children:(0,L.jsx)(D,{className:`px-2`,children:`Created on 2 March 2026 by Olivia Martin.`})})})]})]})}),K=B.story({name:`Non-collapsible`,render:e=>(0,L.jsx)(y,{className:`min-h-0`,children:(0,L.jsx)(b,{...e,collapsible:`none`,className:`h-80 border-r`,children:(0,L.jsx)(w,{children:(0,L.jsxs)(T,{children:[(0,L.jsx)(E,{children:`Settings`}),(0,L.jsxs)(O,{children:[(0,L.jsx)(k,{children:(0,L.jsx)(A,{isActive:!0,render:(0,L.jsx)(`a`,{href:`#profile`}),children:(0,L.jsx)(`span`,{children:`Profile`})})}),(0,L.jsx)(k,{children:(0,L.jsx)(A,{render:(0,L.jsx)(`a`,{href:`#billing`}),children:(0,L.jsx)(`span`,{children:`Billing`})})})]})]})})})})}),q=B.story({name:`With Submenu`,render:e=>(0,L.jsxs)(y,{children:[(0,L.jsx)(b,{...e,children:(0,L.jsx)(w,{children:(0,L.jsx)(T,{children:(0,L.jsx)(O,{children:(0,L.jsxs)(k,{children:[(0,L.jsx)(A,{render:(0,L.jsx)(`a`,{href:`#docs`}),children:(0,L.jsx)(`span`,{children:`Documentation`})}),(0,L.jsxs)(Pe,{children:[(0,L.jsx)(M,{children:(0,L.jsx)(N,{isActive:!0,href:`#installation`,children:(0,L.jsx)(`span`,{children:`Installation`})})}),(0,L.jsx)(M,{children:(0,L.jsx)(N,{href:`#theming`,children:(0,L.jsx)(`span`,{children:`Theming`})})})]})]})})})})}),(0,L.jsx)(S,{children:(0,L.jsx)(`div`,{className:`p-4 text-sm`,children:`Page content`})})]})}),J=B.story({name:`With Badges`,render:e=>(0,L.jsxs)(y,{children:[(0,L.jsx)(b,{...e,children:(0,L.jsx)(w,{children:(0,L.jsxs)(T,{children:[(0,L.jsx)(E,{children:`Projects`}),(0,L.jsxs)(O,{children:[(0,L.jsxs)(k,{children:[(0,L.jsxs)(A,{render:(0,L.jsx)(`a`,{href:`#inbox`}),children:[(0,L.jsx)(p,{}),(0,L.jsx)(`span`,{children:`Inbox`})]}),(0,L.jsx)(Ne,{children:`24`})]}),(0,L.jsx)(k,{children:(0,L.jsxs)(A,{render:(0,L.jsx)(`a`,{href:`#website`}),children:[(0,L.jsx)(h,{}),(0,L.jsx)(`span`,{children:`Website`})]})})]})]})})}),(0,L.jsx)(S,{children:(0,L.jsx)(`div`,{className:`p-4 text-sm`,children:`Page content`})})]})}),Y=B.story({name:`With Item Actions`,render:e=>(0,L.jsxs)(y,{children:[(0,L.jsx)(b,{...e,children:(0,L.jsx)(w,{children:(0,L.jsxs)(T,{children:[(0,L.jsx)(E,{children:`Projects`}),(0,L.jsxs)(O,{children:[(0,L.jsx)(k,{children:(0,L.jsxs)(A,{render:(0,L.jsx)(`a`,{href:`#inbox`}),children:[(0,L.jsx)(p,{}),(0,L.jsx)(`span`,{children:`Inbox`})]})}),(0,L.jsxs)(k,{children:[(0,L.jsxs)(A,{render:(0,L.jsx)(`a`,{href:`#website`}),children:[(0,L.jsx)(h,{}),(0,L.jsx)(`span`,{children:`Website`})]}),(0,L.jsx)(Me,{showOnHover:!0,"aria-label":`More for Website`,children:(0,L.jsx)(m,{})})]})]})]})})}),(0,L.jsx)(S,{children:(0,L.jsx)(`div`,{className:`p-4 text-sm`,children:`Page content`})})]})}),X=B.story({name:`With Group Action`,render:e=>(0,L.jsxs)(y,{children:[(0,L.jsx)(b,{...e,children:(0,L.jsx)(w,{children:(0,L.jsxs)(T,{children:[(0,L.jsx)(E,{children:`Projects`}),(0,L.jsx)(je,{"aria-label":`Add project`,children:(0,L.jsx)(te,{})}),(0,L.jsxs)(O,{children:[(0,L.jsx)(k,{children:(0,L.jsxs)(A,{render:(0,L.jsx)(`a`,{href:`#inbox`}),children:[(0,L.jsx)(p,{}),(0,L.jsx)(`span`,{children:`Inbox`})]})}),(0,L.jsx)(k,{children:(0,L.jsxs)(A,{render:(0,L.jsx)(`a`,{href:`#website`}),children:[(0,L.jsx)(h,{}),(0,L.jsx)(`span`,{children:`Website`})]})})]})]})})}),(0,L.jsx)(S,{children:(0,L.jsx)(`div`,{className:`p-4 text-sm`,children:`Page content`})})]})}),Z=B.story({name:`With Search`,render:e=>(0,L.jsxs)(y,{children:[(0,L.jsxs)(b,{...e,children:[(0,L.jsx)(C,{children:(0,L.jsx)(Oe,{"aria-label":`Search projects`,placeholder:`Search…`})}),(0,L.jsx)(Ae,{}),(0,L.jsx)(w,{children:(0,L.jsxs)(T,{children:[(0,L.jsx)(E,{children:`Projects`}),(0,L.jsxs)(O,{children:[(0,L.jsx)(k,{children:(0,L.jsxs)(A,{render:(0,L.jsx)(`a`,{href:`#inbox`}),children:[(0,L.jsx)(p,{}),(0,L.jsx)(`span`,{children:`Inbox`})]})}),(0,L.jsx)(k,{children:(0,L.jsxs)(A,{render:(0,L.jsx)(`a`,{href:`#website`}),children:[(0,L.jsx)(h,{}),(0,L.jsx)(`span`,{children:`Website`})]})})]})]})})]}),(0,L.jsx)(S,{children:(0,L.jsx)(`div`,{className:`p-4 text-sm`,children:`Page content`})})]})}),Q=B.story({name:`Loading`,render:e=>(0,L.jsxs)(y,{children:[(0,L.jsx)(b,{...e,children:(0,L.jsx)(w,{children:(0,L.jsxs)(T,{children:[(0,L.jsx)(E,{children:`Projects`}),(0,L.jsxs)(O,{children:[(0,L.jsx)(k,{children:(0,L.jsx)(j,{showIcon:!0})}),(0,L.jsx)(k,{children:(0,L.jsx)(j,{showIcon:!0})}),(0,L.jsx)(k,{children:(0,L.jsx)(j,{showIcon:!0})})]})]})})}),(0,L.jsx)(S,{children:(0,L.jsx)(`div`,{className:`p-4 text-sm`,children:`Page content`})})]})}),$=B.story({name:`Mobile`,globals:{viewport:{value:`mobile2`,isRotated:!1}},render:e=>(0,L.jsxs)(y,{children:[(0,L.jsx)(b,{...e,className:`shadow-xl`,"aria-label":`Main navigation`,children:(0,L.jsx)(w,{children:(0,L.jsx)(T,{children:(0,L.jsxs)(O,{children:[(0,L.jsx)(k,{children:(0,L.jsxs)(A,{isActive:!0,render:(0,L.jsx)(`a`,{href:`#home`}),children:[(0,L.jsx)(h,{}),(0,L.jsx)(`span`,{children:`Home`})]})}),(0,L.jsx)(k,{children:(0,L.jsxs)(A,{render:(0,L.jsx)(`a`,{href:`#inbox`}),children:[(0,L.jsx)(p,{}),(0,L.jsx)(`span`,{children:`Inbox`})]})})]})})})}),(0,L.jsx)(S,{children:(0,L.jsx)(`header`,{className:`flex h-12 items-center gap-2 border-b px-4`,children:(0,L.jsx)(x,{})})})]}),play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`Toggle Sidebar`}));let n=await z.findByRole(`dialog`);await Ue(()=>R(n).toBeVisible()),await R(n).toHaveClass(`shadow-xl`),await R(n).toHaveAttribute(`aria-label`,`Main navigation`),await R(z.getByRole(`link`,{name:`Inbox`})).toBeInTheDocument()}}),We=[`Default`,`CollapsibleIcon`,`Floating`,`Inset`,`Right`,`NonCollapsible`,`WithSubmenu`,`WithBadges`,`WithItemActions`,`WithGroupAction`,`WithSearch`,`Loading`,`Mobile`],V.input.parameters={...V.input.parameters,docs:{...V.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...V.input.parameters?.docs?.source},description:{story:`The standard app shell: grouped links, the current page marked with \`isActive\`, and a trigger in
the page header that slides the sidebar off screen.

@summary for the main navigation of an app`,...V.input.parameters?.docs?.description}}},H.input.parameters={...H.input.parameters,docs:{...H.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...H.input.parameters?.docs?.source},description:{story:'`collapsible="icon"` shrinks to an icon rail instead of hiding; `tooltip` names each icon while\ncollapsed. `defaultOpen={false}` on the provider starts it collapsed.\n\n@summary when users want more room but quick access to every section',...H.input.parameters?.docs?.description}}},U.input.parameters={...U.input.parameters,docs:{...U.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...U.input.parameters?.docs?.source},description:{story:`\`variant="floating"\` detaches the sidebar into a rounded panel, for lighter, card-like layouts.

@summary for lighter, card-like app layouts`,...U.input.parameters?.docs?.description}}},W.input.parameters={...W.input.parameters,docs:{...W.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...W.input.parameters?.docs?.source},description:{story:`\`variant="inset"\` frames the page content as a raised card next to the sidebar.

@summary to frame the page content as a card beside the navigation`,...W.input.parameters?.docs?.description}}},G.input.parameters={...G.input.parameters,docs:{...G.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...G.input.parameters?.docs?.source},description:{story:`\`side="right"\` places the sidebar on the right, such as a details or chat panel.

@summary for a details or chat panel on the right edge`,...G.input.parameters?.docs?.description}}},K.input.parameters={...K.input.parameters,docs:{...K.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...K.input.parameters?.docs?.source},description:{story:`\`collapsible="none"\` renders a static column that cannot be hidden, for settings pages or embeds.

@summary for settings pages or embeds where navigation must stay visible`,...K.input.parameters?.docs?.description}}},q.input.parameters={...q.input.parameters,docs:{...q.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...q.input.parameters?.docs?.source},description:{story:`A two-level tree: \`SidebarMenuSub\` nests the pages of a section under its parent link.

@summary when sections have pages of their own`,...q.input.parameters?.docs?.description}}},J.input.parameters={...J.input.parameters,docs:{...J.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...J.input.parameters?.docs?.source},description:{story:`\`SidebarMenuBadge\` shows a count beside an item, such as unread messages, so users see where
new work waits without opening each page.

@summary to show unread or pending counts next to a navigation item`,...J.input.parameters?.docs?.description}}},Y.input.parameters={...Y.input.parameters,docs:{...Y.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...Y.input.parameters?.docs?.source},description:{story:"`SidebarMenuAction` adds a menu button to one item (rename, share, delete) without leaving the\nlist; `showOnHover` keeps the column calm until the pointer reaches the item.\n\n@summary to act on one project or page (rename, share, delete) from the navigation",...Y.input.parameters?.docs?.description}}},X.input.parameters={...X.input.parameters,docs:{...X.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...X.input.parameters?.docs?.source},description:{story:`\`SidebarGroupAction\` puts an add button in the group label, so users create a project where
the list of projects lives.

@summary to let users add an entry, such as a new project, to a group`,...X.input.parameters?.docs?.description}}},Z.input.parameters={...Z.input.parameters,docs:{...Z.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...Z.input.parameters?.docs?.source},description:{story:"`SidebarInput` in the header filters a long list of pages or projects; a `SidebarSeparator`\nsets it apart from the links.\n\n@summary to filter a long list of pages or projects in the sidebar",...Z.input.parameters?.docs?.description}}},Q.input.parameters={...Q.input.parameters,docs:{...Q.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...Q.input.parameters?.docs?.source},description:{story:`While menu items load, show \`SidebarMenuSkeleton\` rows in their place.

@summary while the navigation items load`,...Q.input.parameters?.docs?.description}}},$.input.parameters={...$.input.parameters,docs:{...$.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...$.input.parameters?.docs?.source},description:{story:`On screens below 768px the sidebar opens as a Sheet from the trigger and closes on outside click.

@summary for small screens, where the sidebar opens as a sheet`,...$.input.parameters?.docs?.description}}}})))()}Ge();export{H as CollapsibleIcon,V as Default,U as Floating,W as Inset,Q as Loading,$ as Mobile,K as NonCollapsible,G as Right,J as WithBadges,X as WithGroupAction,Y as WithItemActions,Z as WithSearch,q as WithSubmenu,We as __namedExportsOrder,B as default};