import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./jsx-runtime-DeHZSEgm.js";import{n,t as r}from"./utils-Dm4OyE3Q.js";import{n as i,t as a}from"./x-Nnnls8Se.js";import{n as o,t as s}from"./dist-BhQfhzKx.js";import{a as c,c as l,i as u,n as d,o as f,r as p,s as m,t as h,u as g}from"./dist-BQ8xVCRD.js";import{r as _,t as v}from"./button-DzX7GYk6.js";function y({...e}){return(0,O.jsx)(h,{"data-slot":`drawer`,...e})}function b({...e}){return(0,O.jsx)(l,{"data-slot":`drawer-trigger`,...e})}function x({...e}){return(0,O.jsx)(f,{"data-slot":`drawer-portal`,...e})}function S({className:e,...t}){return(0,O.jsx)(c,{"data-slot":`drawer-overlay`,className:r(`fixed inset-0 z-50 bg-black/10 duration-200 supports-backdrop-filter:backdrop-blur-xs data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0`,e),...t})}function C({className:e,children:t,side:n=`right`,showCloseButton:i=!0,...o}){return(0,O.jsxs)(x,{children:[(0,O.jsx)(S,{}),(0,O.jsxs)(p,{"data-slot":`drawer-content`,"data-side":n,className:r(k({side:n}),`p-4`,e),...o,children:[t,i&&(0,O.jsx)(d,{"data-slot":`drawer-close`,asChild:!0,children:(0,O.jsxs)(v,{variant:`ghost`,className:`absolute top-2 right-2`,size:`icon-sm`,children:[(0,O.jsx)(a,{}),(0,O.jsx)(`span`,{className:`sr-only`,children:`Close`})]})})]})]})}function w({className:e,...t}){return(0,O.jsx)(`div`,{"data-slot":`drawer-header`,className:r(`flex flex-col gap-1.5`,e),...t})}function T({className:e,...t}){return(0,O.jsx)(`div`,{"data-slot":`drawer-footer`,className:r(`mt-auto flex flex-col-reverse gap-2 sm:flex-row sm:justify-end`,e),...t})}function E({className:e,...t}){return(0,O.jsx)(m,{"data-slot":`drawer-title`,className:r(`font-heading text-base font-medium`,e),...t})}function D({className:e,...t}){return(0,O.jsx)(u,{"data-slot":`drawer-description`,className:r(`text-muted-foreground *:[a]:underline *:[a]:underline-offset-3`,e),...t})}var O,k;function A(){return(A=e((()=>{g(),i(),o(),_(),n(),O=t(),k=s(`fixed z-50 flex flex-col gap-4 bg-popover text-sm text-popover-foreground shadow-lg ring-1 ring-foreground/10 outline-none ease-drawer data-open:animate-in data-closed:animate-out data-closed:duration-200 data-open:duration-400`,{variants:{side:{right:`inset-y-0 right-0 h-full w-full max-w-sm data-closed:slide-out-to-right data-open:slide-in-from-right`,left:`inset-y-0 left-0 h-full w-full max-w-sm data-closed:slide-out-to-left data-open:slide-in-from-left`,top:`inset-x-0 top-0 w-full max-h-[80vh] rounded-b-xl data-closed:slide-out-to-top data-open:slide-in-from-top`,bottom:`inset-x-0 bottom-0 w-full max-h-[80vh] rounded-t-xl data-closed:slide-out-to-bottom data-open:slide-in-from-bottom`}},defaultVariants:{side:`right`}}),y.__docgenInfo={description:`Panel that slides in from an edge of the screen (\`side\`: right/left/top/
bottom) for supplementary content or forms, without leaving the page
context. Compose with DrawerTrigger, DrawerContent, DrawerHeader/Footer.

A11y: traps focus while open and closes on Escape/overlay click (via Radix
Dialog primitive under the hood).`,methods:[],displayName:`Drawer`},C.__docgenInfo={description:``,methods:[],displayName:`DrawerContent`,props:{showCloseButton:{required:!1,tsType:{name:`boolean`},description:``,defaultValue:{value:`true`,computed:!1}},side:{defaultValue:{value:`"right"`,computed:!1},required:!1}}},D.__docgenInfo={description:``,methods:[],displayName:`DrawerDescription`},T.__docgenInfo={description:``,methods:[],displayName:`DrawerFooter`},w.__docgenInfo={description:``,methods:[],displayName:`DrawerHeader`},S.__docgenInfo={description:``,methods:[],displayName:`DrawerOverlay`},x.__docgenInfo={description:``,methods:[],displayName:`DrawerPortal`},E.__docgenInfo={description:``,methods:[],displayName:`DrawerTitle`},b.__docgenInfo={description:``,methods:[],displayName:`DrawerTrigger`}})))()}var j,M,N,P,F;function I(){return(I=e((()=>{A(),_(),j=t(),M={title:`UI/Drawer`,component:y,tags:[`autodocs`]},N={render:()=>(0,j.jsxs)(y,{children:[(0,j.jsx)(b,{asChild:!0,children:(0,j.jsx)(v,{variant:`outline`,children:`Open drawer`})}),(0,j.jsxs)(C,{children:[(0,j.jsxs)(w,{children:[(0,j.jsx)(E,{children:`Drawer title`}),(0,j.jsx)(D,{children:`Slides in from the right by default.`})]}),(0,j.jsx)(T,{children:(0,j.jsx)(v,{children:`Confirm`})})]})]})},P={render:()=>(0,j.jsxs)(y,{children:[(0,j.jsx)(b,{asChild:!0,children:(0,j.jsx)(v,{variant:`outline`,children:`Open from bottom`})}),(0,j.jsx)(C,{side:`bottom`,children:(0,j.jsxs)(w,{children:[(0,j.jsx)(E,{children:`Bottom sheet`}),(0,j.jsx)(D,{children:`side="bottom" for a mobile-style sheet.`})]})})]})},F=[`Default`,`Bottom`],N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  render: () => <Drawer>
      <DrawerTrigger asChild>
        <Button variant="outline">Open drawer</Button>
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Drawer title</DrawerTitle>
          <DrawerDescription>Slides in from the right by default.</DrawerDescription>
        </DrawerHeader>
        <DrawerFooter>
          <Button>Confirm</Button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  render: () => <Drawer>
      <DrawerTrigger asChild>
        <Button variant="outline">Open from bottom</Button>
      </DrawerTrigger>
      <DrawerContent side="bottom">
        <DrawerHeader>
          <DrawerTitle>Bottom sheet</DrawerTitle>
          <DrawerDescription>side="bottom" for a mobile-style sheet.</DrawerDescription>
        </DrawerHeader>
      </DrawerContent>
    </Drawer>
}`,...P.parameters?.docs?.source}}}})))()}I();export{P as Bottom,N as Default,F as __namedExportsOrder,M as default};