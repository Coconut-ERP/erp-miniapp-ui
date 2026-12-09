import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./jsx-runtime-DeHZSEgm.js";import{n,t as r}from"./utils-Dm4OyE3Q.js";import{n as i,t as a}from"./chevron-left-fMJJTxQ-.js";import{n as o,t as s}from"./chevron-right-BHEIQkco.js";import{n as c,t as l}from"./ellipsis-BRA9Tg97.js";import{r as u,t as d}from"./button-DzX7GYk6.js";function f({className:e,...t}){return(0,y.jsx)(`nav`,{"data-slot":`pagination`,"aria-label":`pagination`,className:r(`mx-auto flex w-full justify-center`,e),...t})}function p({className:e,...t}){return(0,y.jsx)(`ul`,{"data-slot":`pagination-content`,className:r(`flex flex-row items-center gap-1`,e),...t})}function m({...e}){return(0,y.jsx)(`li`,{"data-slot":`pagination-item`,...e})}function h({className:e,isActive:t,size:n=`icon`,...i}){return(0,y.jsx)(d,{variant:t?`outline`:`ghost`,size:n,className:r(e),asChild:!0,children:(0,y.jsx)(`a`,{"aria-current":t?`page`:void 0,"data-slot":`pagination-link`,"data-active":t,...i})})}function g({className:e,...t}){return(0,y.jsxs)(h,{"aria-label":`Go to previous page`,size:`default`,className:r(`gap-1 px-2.5`,e),...t,children:[(0,y.jsx)(a,{}),(0,y.jsx)(`span`,{className:`hidden sm:inline`,children:`Previous`})]})}function _({className:e,...t}){return(0,y.jsxs)(h,{"aria-label":`Go to next page`,size:`default`,className:r(`gap-1 px-2.5`,e),...t,children:[(0,y.jsx)(`span`,{className:`hidden sm:inline`,children:`Next`}),(0,y.jsx)(s,{})]})}function v({className:e,...t}){return(0,y.jsxs)(`span`,{"data-slot":`pagination-ellipsis`,"aria-hidden":!0,className:r(`flex size-8 items-center justify-center`,e),...t,children:[(0,y.jsx)(l,{className:`size-4`}),(0,y.jsx)(`span`,{className:`sr-only`,children:`More pages`})]})}var y;function b(){return(b=e((()=>{i(),o(),c(),u(),n(),y=t(),f.__docgenInfo={description:'Page-number navigation for splitting long lists across pages. Compose\nwith PaginationContent, PaginationItem, PaginationLink (mark the current\npage with `isActive`), PaginationPrevious/Next, and PaginationEllipsis.\n\nA11y: rendered in a `<nav aria-label="pagination">`; the active link gets\n`aria-current="page"`.',methods:[],displayName:`Pagination`},p.__docgenInfo={description:``,methods:[],displayName:`PaginationContent`},v.__docgenInfo={description:``,methods:[],displayName:`PaginationEllipsis`},m.__docgenInfo={description:``,methods:[],displayName:`PaginationItem`},h.__docgenInfo={description:``,methods:[],displayName:`PaginationLink`,props:{isActive:{required:!1,tsType:{name:`boolean`},description:``},size:{defaultValue:{value:`"icon"`,computed:!1},required:!1}}},_.__docgenInfo={description:``,methods:[],displayName:`PaginationNext`},g.__docgenInfo={description:``,methods:[],displayName:`PaginationPrevious`}})))()}var x,S,C,w;function T(){return(T=e((()=>{b(),x=t(),S={title:`UI/Pagination`,component:f,tags:[`autodocs`]},C={render:()=>(0,x.jsx)(f,{children:(0,x.jsxs)(p,{children:[(0,x.jsx)(m,{children:(0,x.jsx)(g,{href:`#`})}),(0,x.jsx)(m,{children:(0,x.jsx)(h,{href:`#`,children:`1`})}),(0,x.jsx)(m,{children:(0,x.jsx)(h,{href:`#`,isActive:!0,children:`2`})}),(0,x.jsx)(m,{children:(0,x.jsx)(h,{href:`#`,children:`3`})}),(0,x.jsx)(m,{children:(0,x.jsx)(v,{})}),(0,x.jsx)(m,{children:(0,x.jsx)(_,{href:`#`})})]})})},w=[`Default`],C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () => <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious href="#" />
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#">1</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#" isActive>
            2
          </PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#">3</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationEllipsis />
        </PaginationItem>
        <PaginationItem>
          <PaginationNext href="#" />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
}`,...C.parameters?.docs?.source}}}})))()}T();export{C as Default,w as __namedExportsOrder,S as default};