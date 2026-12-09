import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./jsx-runtime-DeHZSEgm.js";import{n,t as r}from"./utils-Dm4OyE3Q.js";import{n as i,t as a}from"./x-Nnnls8Se.js";import{a as o,c as s,i as c,n as l,o as u,r as d,s as f,t as p,u as m}from"./dist-BQ8xVCRD.js";import{r as h,t as g}from"./button-DzX7GYk6.js";function _({...e}){return(0,E.jsx)(p,{"data-slot":`dialog`,...e})}function v({...e}){return(0,E.jsx)(s,{"data-slot":`dialog-trigger`,...e})}function y({...e}){return(0,E.jsx)(u,{"data-slot":`dialog-portal`,...e})}function b({className:e,...t}){return(0,E.jsx)(o,{"data-slot":`dialog-overlay`,className:r(`fixed inset-0 isolate z-50 bg-black/10 duration-200 supports-backdrop-filter:backdrop-blur-xs data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0`,e),...t})}function x({className:e,children:t,showCloseButton:n=!0,...i}){return(0,E.jsxs)(y,{children:[(0,E.jsx)(b,{}),(0,E.jsxs)(d,{"data-slot":`dialog-content`,className:r(`fixed top-1/2 left-1/2 z-50 grid w-full max-w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 gap-4 rounded-xl bg-popover p-4 text-sm text-popover-foreground ring-1 ring-foreground/10 outline-none data-open:duration-200 data-closed:duration-150 sm:max-w-sm data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95`,e),...i,children:[t,n&&(0,E.jsx)(l,{"data-slot":`dialog-close`,asChild:!0,children:(0,E.jsxs)(g,{variant:`ghost`,className:`absolute top-2 right-2`,size:`icon-sm`,children:[(0,E.jsx)(a,{}),(0,E.jsx)(`span`,{className:`sr-only`,children:`Close`})]})})]})]})}function S({className:e,...t}){return(0,E.jsx)(`div`,{"data-slot":`dialog-header`,className:r(`flex flex-col gap-2`,e),...t})}function C({className:e,showCloseButton:t=!1,children:n,...i}){return(0,E.jsxs)(`div`,{"data-slot":`dialog-footer`,className:r(`-mx-4 -mb-4 flex flex-col-reverse gap-2 rounded-b-xl border-t bg-muted/50 p-4 sm:flex-row sm:justify-end`,e),...i,children:[n,t&&(0,E.jsx)(l,{asChild:!0,children:(0,E.jsx)(g,{variant:`outline`,children:`Close`})})]})}function w({className:e,...t}){return(0,E.jsx)(f,{"data-slot":`dialog-title`,className:r(`font-heading text-base leading-none font-medium`,e),...t})}function T({className:e,...t}){return(0,E.jsx)(c,{"data-slot":`dialog-description`,className:r(`text-sm text-muted-foreground *:[a]:underline *:[a]:underline-offset-3 *:[a]:hover:text-foreground`,e),...t})}var E;function D(){return(D=e((()=>{i(),m(),h(),n(),E=t(),_.__docgenInfo={description:`Modal overlay for focused tasks or content that interrupts the current
flow. Compose with DialogTrigger, DialogContent, DialogHeader/Footer,
DialogTitle/Description.

A11y: traps focus while open, closes on Escape/overlay click, and returns
focus to the trigger on close (all via Radix). DialogTitle is required for
screen readers even if visually hidden.

Don't: use for destructive-action confirmation — prefer AlertDialog.`,methods:[],displayName:`Dialog`},x.__docgenInfo={description:``,methods:[],displayName:`DialogContent`,props:{showCloseButton:{required:!1,tsType:{name:`boolean`},description:``,defaultValue:{value:`true`,computed:!1}}}},T.__docgenInfo={description:``,methods:[],displayName:`DialogDescription`},C.__docgenInfo={description:``,methods:[],displayName:`DialogFooter`,props:{showCloseButton:{required:!1,tsType:{name:`boolean`},description:``,defaultValue:{value:`false`,computed:!1}}}},S.__docgenInfo={description:``,methods:[],displayName:`DialogHeader`},b.__docgenInfo={description:``,methods:[],displayName:`DialogOverlay`},y.__docgenInfo={description:``,methods:[],displayName:`DialogPortal`},w.__docgenInfo={description:``,methods:[],displayName:`DialogTitle`},v.__docgenInfo={description:``,methods:[],displayName:`DialogTrigger`}})))()}var O,k,A,j,M;function N(){return(N=e((()=>{D(),h(),O=t(),k={title:`UI/Dialog`,component:_,tags:[`autodocs`]},A={render:()=>(0,O.jsxs)(_,{children:[(0,O.jsx)(v,{asChild:!0,children:(0,O.jsx)(g,{variant:`outline`,children:`Edit profile`})}),(0,O.jsxs)(x,{children:[(0,O.jsxs)(S,{children:[(0,O.jsx)(w,{children:`Edit profile`}),(0,O.jsx)(T,{children:`Make changes to your profile here.`})]}),(0,O.jsx)(C,{showCloseButton:!0,children:(0,O.jsx)(g,{children:`Save`})})]})]})},j={render:()=>(0,O.jsxs)(_,{children:[(0,O.jsx)(v,{asChild:!0,children:(0,O.jsx)(g,{variant:`outline`,children:`Open`})}),(0,O.jsxs)(x,{showCloseButton:!1,children:[(0,O.jsxs)(S,{children:[(0,O.jsx)(w,{children:`No close button`}),(0,O.jsx)(T,{children:`Use the footer action to dismiss instead.`})]}),(0,O.jsx)(C,{showCloseButton:!0,children:(0,O.jsx)(g,{children:`Got it`})})]})]})},M=[`Default`,`NoCloseButton`],A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  render: () => <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">Edit profile</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit profile</DialogTitle>
          <DialogDescription>Make changes to your profile here.</DialogDescription>
        </DialogHeader>
        <DialogFooter showCloseButton>
          <Button>Save</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  render: () => <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">Open</Button>
      </DialogTrigger>
      <DialogContent showCloseButton={false}>
        <DialogHeader>
          <DialogTitle>No close button</DialogTitle>
          <DialogDescription>Use the footer action to dismiss instead.</DialogDescription>
        </DialogHeader>
        <DialogFooter showCloseButton>
          <Button>Got it</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
}`,...j.parameters?.docs?.source}}}})))()}N();export{A as Default,j as NoCloseButton,M as __namedExportsOrder,k as default};