import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./jsx-runtime-DeHZSEgm.js";import{n,t as r}from"./utils-Dm4OyE3Q.js";import{n as i,t as a}from"./chevron-right-BHEIQkco.js";import{n as o,t as s}from"./ellipsis-BRA9Tg97.js";import{i as c,t as l}from"./dist-DapUcqAm.js";function u({...e}){return(0,_.jsx)(`nav`,{"aria-label":`breadcrumb`,"data-slot":`breadcrumb`,...e})}function d({className:e,...t}){return(0,_.jsx)(`ol`,{"data-slot":`breadcrumb-list`,className:r(`flex flex-wrap items-center gap-1.5 text-sm break-words text-muted-foreground sm:gap-2.5`,e),...t})}function f({className:e,...t}){return(0,_.jsx)(`li`,{"data-slot":`breadcrumb-item`,className:r(`inline-flex items-center gap-1.5`,e),...t})}function p({asChild:e,className:t,...n}){let i=e?l:`a`;return(0,_.jsx)(i,{"data-slot":`breadcrumb-link`,className:r(`transition-colors hover:text-foreground`,t),...n})}function m({className:e,...t}){return(0,_.jsx)(`span`,{"data-slot":`breadcrumb-page`,role:`link`,"aria-disabled":`true`,"aria-current":`page`,className:r(`font-normal text-foreground`,e),...t})}function h({children:e,className:t,...n}){return(0,_.jsx)(`li`,{"data-slot":`breadcrumb-separator`,role:`presentation`,"aria-hidden":`true`,className:r(`[&>svg]:size-3.5`,t),...n,children:e??(0,_.jsx)(a,{})})}function g({className:e,...t}){return(0,_.jsxs)(`span`,{"data-slot":`breadcrumb-ellipsis`,role:`presentation`,"aria-hidden":`true`,className:r(`flex size-9 items-center justify-center`,e),...t,children:[(0,_.jsx)(s,{className:`size-4`}),(0,_.jsx)(`span`,{className:`sr-only`,children:`More`})]})}var _;function v(){return(v=e((()=>{i(),o(),c(),n(),_=t(),u.__docgenInfo={description:`Trail of links showing the user's location in a hierarchy. Compose with
BreadcrumbList/BreadcrumbItem/BreadcrumbLink/BreadcrumbPage/BreadcrumbSeparator.

A11y: rendered in a \`<nav aria-label="breadcrumb">\`; the current page uses
BreadcrumbPage with \`aria-current="page"\` instead of a link.`,methods:[],displayName:`Breadcrumb`},g.__docgenInfo={description:``,methods:[],displayName:`BreadcrumbEllipsis`},f.__docgenInfo={description:``,methods:[],displayName:`BreadcrumbItem`},p.__docgenInfo={description:``,methods:[],displayName:`BreadcrumbLink`,props:{asChild:{required:!1,tsType:{name:`boolean`},description:``}}},d.__docgenInfo={description:``,methods:[],displayName:`BreadcrumbList`},m.__docgenInfo={description:``,methods:[],displayName:`BreadcrumbPage`},h.__docgenInfo={description:``,methods:[],displayName:`BreadcrumbSeparator`}})))()}var y,b,x,S,C;function w(){return(w=e((()=>{v(),y=t(),b={title:`UI/Breadcrumb`,component:u,tags:[`autodocs`]},x={render:()=>(0,y.jsx)(u,{children:(0,y.jsxs)(d,{children:[(0,y.jsx)(f,{children:(0,y.jsx)(p,{href:`#`,children:`Home`})}),(0,y.jsx)(h,{}),(0,y.jsx)(f,{children:(0,y.jsx)(p,{href:`#`,children:`Settings`})}),(0,y.jsx)(h,{}),(0,y.jsx)(f,{children:(0,y.jsx)(m,{children:`Profile`})})]})})},S={render:()=>(0,y.jsx)(u,{children:(0,y.jsxs)(d,{children:[(0,y.jsx)(f,{children:(0,y.jsx)(p,{href:`#`,children:`Home`})}),(0,y.jsx)(h,{}),(0,y.jsx)(f,{children:(0,y.jsx)(g,{})}),(0,y.jsx)(h,{}),(0,y.jsx)(f,{children:(0,y.jsx)(m,{children:`Current`})})]})})},C=[`Default`,`WithEllipsis`],x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () => <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="#">Home</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink href="#">Settings</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>Profile</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () => <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="#">Home</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbEllipsis />
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>Current</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
}`,...S.parameters?.docs?.source}}}})))()}w();export{x as Default,S as WithEllipsis,C as __namedExportsOrder,b as default};