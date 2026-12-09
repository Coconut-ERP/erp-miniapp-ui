import{a as e,n as t}from"./rolldown-runtime-DkW27tQK.js";import{f as n}from"./iframe-B59rrrgC.js";import{t as r}from"./jsx-runtime-DeHZSEgm.js";import{r as i,t as a}from"./dist-Der9vUxw.js";var o,s,c,l,u,d;function f(){return(f=t((()=>{o=e(n(),1),i(),s=r(),c=Object.defineProperty,l=(e,t)=>c(e,`name`,{value:t,configurable:!0}),u=o.forwardRef(l(function(e,t){let{ratio:n=1,style:r,...i}=e;return(0,s.jsx)(`div`,{style:{position:`relative`,width:`100%`,paddingBottom:`${100/n}%`},"data-radix-aspect-ratio-wrapper":``,children:(0,s.jsx)(a.div,{...i,ref:t,style:{...r,position:`absolute`,top:0,right:0,bottom:0,left:0}})})},`AspectRatio`)),d=u})))()}function p({...e}){return(0,m.jsx)(d,{"data-slot":`aspect-ratio`,...e})}var m;function h(){return(h=t((()=>{f(),m=r(),p.__docgenInfo={description:"Constrains a child (typically an image or video) to a fixed width/height\nratio via the `ratio` prop, avoiding layout shift while content loads.",methods:[],displayName:`AspectRatio`}})))()}var g,_,v,y,b;function x(){return(x=t((()=>{h(),g=r(),_={title:`UI/AspectRatio`,component:p,tags:[`autodocs`]},v={render:()=>(0,g.jsx)(`div`,{className:`w-80`,children:(0,g.jsx)(p,{ratio:16/9,className:`flex items-center justify-center rounded-md bg-muted`,children:(0,g.jsx)(`span`,{className:`text-sm text-muted-foreground`,children:`16:9`})})})},y={render:()=>(0,g.jsx)(`div`,{className:`w-40`,children:(0,g.jsx)(p,{ratio:1,className:`flex items-center justify-center rounded-md bg-muted`,children:(0,g.jsx)(`span`,{className:`text-sm text-muted-foreground`,children:`1:1`})})})},b=[`Default`,`Square`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => <div className="w-80">
      <AspectRatio ratio={16 / 9} className="flex items-center justify-center rounded-md bg-muted">
        <span className="text-sm text-muted-foreground">16:9</span>
      </AspectRatio>
    </div>
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () => <div className="w-40">
      <AspectRatio ratio={1} className="flex items-center justify-center rounded-md bg-muted">
        <span className="text-sm text-muted-foreground">1:1</span>
      </AspectRatio>
    </div>
}`,...y.parameters?.docs?.source}}}})))()}x();export{v as Default,y as Square,b as __namedExportsOrder,_ as default};