import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{B as n,S as r,V as i,n as a,r as o,z as s}from"./iframe-pYbByW2k.js";import{n as c,t as l}from"./DirectionContext-NuNrd6XZ.js";import{a as u,i as d,n as f,r as p,t as m}from"./tabs-B89Lp65G.js";import{n as h,t as g}from"./slider-Ce-DaPqt.js";var _,v,y;function b(){return(b=t((()=>{_=e(s(),1),c(),v=r(),y=function(e){let{direction:t=`ltr`}=e,n=_.useMemo(()=>({direction:t}),[t]);return(0,v.jsx)(l.Provider,{value:n,children:e.children})}})))()}var x,S,C,w,T,E,D;function O(){return(O=t((()=>{n(),a(),b(),h(),u(),x=r(),i(),{expect:S}=__STORYBOOK_MODULE_TEST__,C=o.meta({title:`UI/Direction`,component:y,parameters:{docs:{description:{component:`DirectionProvider tells Base UI components the reading direction, so keyboard navigation, sliders
and popup placement follow right-to-left languages such as Arabic or Hebrew. It only sets behavior:
also set \`dir="rtl"\` on an element (usually \`<html>\`) so the browser lays out text and CSS
logical properties right to left. Wrap the app once, near the root. It renders no element.

@summary sets right-to-left behavior for the components inside it`}}}}),w=C.story({name:`Default`,args:{direction:`rtl`},render:e=>(0,x.jsx)(y,{...e,children:(0,x.jsx)(`div`,{dir:`rtl`,lang:`ar`,className:`w-80`,children:(0,x.jsxs)(m,{defaultValue:`account`,children:[(0,x.jsxs)(p,{children:[(0,x.jsx)(d,{value:`account`,children:`الحساب`}),(0,x.jsx)(d,{value:`password`,children:`كلمة المرور`})]}),(0,x.jsx)(f,{value:`account`,children:`غيّر اسمك وبريدك الإلكتروني.`}),(0,x.jsx)(f,{value:`password`,children:`غيّر كلمة المرور.`})]})})}),play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`tab`,{name:`الحساب`})),await t.keyboard(`{ArrowLeft}`),await S(e.getByRole(`tab`,{name:`كلمة المرور`})).toHaveFocus()}}),T=C.story({name:`Right to Left Slider`,args:{direction:`rtl`},render:e=>(0,x.jsx)(y,{...e,children:(0,x.jsxs)(`div`,{dir:`rtl`,lang:`he`,className:`flex w-64 flex-col gap-2`,children:[(0,x.jsx)(`span`,{id:`direction-slider-label`,children:`עוצמת קול`}),(0,x.jsx)(g,{defaultValue:[30],"aria-labelledby":`direction-slider-label`})]})})}),E=C.story({name:`Left to Right`,args:{direction:`ltr`},render:e=>(0,x.jsx)(y,{...e,children:(0,x.jsx)(`div`,{dir:`ltr`,className:`w-80`,children:(0,x.jsxs)(m,{defaultValue:`account`,children:[(0,x.jsxs)(p,{children:[(0,x.jsx)(d,{value:`account`,children:`Account`}),(0,x.jsx)(d,{value:`password`,children:`Password`})]}),(0,x.jsx)(f,{value:`account`,children:`Change your name and email.`}),(0,x.jsx)(f,{value:`password`,children:`Change your password.`})]})})})}),D=[`Default`,`RightToLeftSlider`,`LeftToRight`],w.input.parameters={...w.input.parameters,docs:{...w.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Default",
  args: { direction: "rtl" },
  render: (args) => (
    <DirectionProvider {...args}>
      <div dir="rtl" lang="ar" className="w-80">
        <Tabs defaultValue="account">
          <TabsList>
            <TabsTrigger value="account">الحساب</TabsTrigger>
            <TabsTrigger value="password">كلمة المرور</TabsTrigger>
          </TabsList>
          <TabsContent value="account">غيّر اسمك وبريدك الإلكتروني.</TabsContent>
          <TabsContent value="password">غيّر كلمة المرور.</TabsContent>
        </Tabs>
      </div>
    </DirectionProvider>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("tab", { name: "الحساب" }))
    await userEvent.keyboard("{ArrowLeft}")
    await expect(canvas.getByRole("tab", { name: "كلمة المرور" })).toHaveFocus()
  },
})`,...w.input.parameters?.docs?.source},description:{story:'The typical use: wrap an Arabic or Hebrew page. An RTL page: `direction="rtl"` on the provider and `dir="rtl"` on the layout. Arrow keys follow the\nreading direction, so ArrowLeft moves to the next tab.\n\n@summary for apps in right-to-left languages such as Arabic or Hebrew',...w.input.parameters?.docs?.description}}},T.input.parameters={...T.input.parameters,docs:{...T.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Right to Left Slider",
  args: { direction: "rtl" },
  render: (args) => (
    <DirectionProvider {...args}>
      <div dir="rtl" lang="he" className="flex w-64 flex-col gap-2">
        <span id="direction-slider-label">עוצמת קול</span>
        <Slider defaultValue={[30]} aria-labelledby="direction-slider-label" />
      </div>
    </DirectionProvider>
  ),
})`,...T.input.parameters?.docs?.source},description:{story:`A slider in RTL fills from the right, matching how the user reads the scale.

@summary for sliders in a right-to-left layout, which fill from the right`,...T.input.parameters?.docs?.description}}},E.input.parameters={...E.input.parameters,docs:{...E.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Left to Right",
  args: { direction: "ltr" },
  render: (args) => (
    <DirectionProvider {...args}>
      <div dir="ltr" className="w-80">
        <Tabs defaultValue="account">
          <TabsList>
            <TabsTrigger value="account">Account</TabsTrigger>
            <TabsTrigger value="password">Password</TabsTrigger>
          </TabsList>
          <TabsContent value="account">Change your name and email.</TabsContent>
          <TabsContent value="password">Change your password.</TabsContent>
        </Tabs>
      </div>
    </DirectionProvider>
  ),
})`,...E.input.parameters?.docs?.source},description:{story:`The default left-to-right direction, for comparison: ArrowRight moves to the next tab.

@summary for left-to-right languages, the default when no provider is set`,...E.input.parameters?.docs?.description}}}})))()}O();export{w as Default,E as LeftToRight,T as RightToLeftSlider,D as __namedExportsOrder,C as default};