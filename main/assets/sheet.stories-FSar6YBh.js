import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./jsx-runtime-DeHZSEgm.js";import{r as n,t as r}from"./button-DzX7GYk6.js";import{a as i,c as a,i as o,n as s,o as c,r as l,s as u,t as d}from"./sheet-BcOFLO27.js";var f,p,m,h,g;function _(){return(_=e((()=>{a(),n(),f=t(),p={title:`UI/Sheet`,component:d,tags:[`autodocs`]},m={render:()=>(0,f.jsxs)(d,{children:[(0,f.jsx)(u,{asChild:!0,children:(0,f.jsx)(r,{variant:`outline`,children:`Open sheet`})}),(0,f.jsxs)(s,{children:[(0,f.jsxs)(i,{children:[(0,f.jsx)(c,{children:`Sheet title`}),(0,f.jsx)(l,{children:`Slides in from the right by default.`})]}),(0,f.jsx)(o,{children:(0,f.jsx)(r,{children:`Save`})})]})]})},h={render:()=>(0,f.jsxs)(d,{children:[(0,f.jsx)(u,{asChild:!0,children:(0,f.jsx)(r,{variant:`outline`,children:`Open from left`})}),(0,f.jsx)(s,{side:`left`,children:(0,f.jsxs)(i,{children:[(0,f.jsx)(c,{children:`Left sheet`}),(0,f.jsx)(l,{children:`side="left" flips the entry edge.`})]})})]})},g=[`Default`,`Left`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline">Open sheet</Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Sheet title</SheetTitle>
          <SheetDescription>Slides in from the right by default.</SheetDescription>
        </SheetHeader>
        <SheetFooter>
          <Button>Save</Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () => <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline">Open from left</Button>
      </SheetTrigger>
      <SheetContent side="left">
        <SheetHeader>
          <SheetTitle>Left sheet</SheetTitle>
          <SheetDescription>side="left" flips the entry edge.</SheetDescription>
        </SheetHeader>
      </SheetContent>
    </Sheet>
}`,...h.parameters?.docs?.source}}}})))()}_();export{m as Default,h as Left,g as __namedExportsOrder,p as default};