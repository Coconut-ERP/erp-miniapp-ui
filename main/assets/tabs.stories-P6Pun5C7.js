import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./jsx-runtime-DeHZSEgm.js";import{a as n,i as r,n as i,r as a,t as o}from"./tabs-cX_NgUe_.js";var s,c,l,u,d;function f(){return(f=e((()=>{n(),s=t(),c={title:`UI/Tabs`,component:o,tags:[`autodocs`]},l={render:()=>(0,s.jsxs)(o,{defaultValue:`account`,className:`w-80`,children:[(0,s.jsxs)(a,{children:[(0,s.jsx)(r,{value:`account`,children:`Account`}),(0,s.jsx)(r,{value:`password`,children:`Password`})]}),(0,s.jsx)(i,{value:`account`,children:`Account settings go here.`}),(0,s.jsx)(i,{value:`password`,children:`Password settings go here.`})]})},u={render:()=>(0,s.jsxs)(o,{defaultValue:`one`,className:`w-80`,children:[(0,s.jsxs)(a,{variant:`line`,children:[(0,s.jsx)(r,{value:`one`,children:`One`}),(0,s.jsx)(r,{value:`two`,children:`Two`})]}),(0,s.jsx)(i,{value:`one`,children:`First panel.`}),(0,s.jsx)(i,{value:`two`,children:`Second panel.`})]})},d=[`Default`,`LineVariant`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <Tabs defaultValue="account" className="w-80">
      <TabsList>
        <TabsTrigger value="account">Account</TabsTrigger>
        <TabsTrigger value="password">Password</TabsTrigger>
      </TabsList>
      <TabsContent value="account">Account settings go here.</TabsContent>
      <TabsContent value="password">Password settings go here.</TabsContent>
    </Tabs>
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: () => <Tabs defaultValue="one" className="w-80">
      <TabsList variant="line">
        <TabsTrigger value="one">One</TabsTrigger>
        <TabsTrigger value="two">Two</TabsTrigger>
      </TabsList>
      <TabsContent value="one">First panel.</TabsContent>
      <TabsContent value="two">Second panel.</TabsContent>
    </Tabs>
}`,...u.parameters?.docs?.source}}}})))()}f();export{l as Default,u as LineVariant,d as __namedExportsOrder,c as default};