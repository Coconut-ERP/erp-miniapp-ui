import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./jsx-runtime-DeHZSEgm.js";import{i as n,r}from"./react-BH_1_7GR.js";import{a as i,o as a}from"./blocks-BgenbRM4.js";function o(e){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...n(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(i,{title:`Foundations/Elevation`}),`
`,(0,c.jsx)(t.h1,{id:`elevation`,children:`Elevation`}),`
`,(0,c.jsx)(t.h2,{id:`purpose`,children:`Purpose`}),`
`,(0,c.jsx)(t.p,{children:`Layer surfaces with color + border first; use shadow sparingly, for overlays only.`}),`
`,(0,c.jsx)(t.h2,{id:`layers`,children:`Layers`}),`
`,(0,c.jsxs)(t.table,{children:[(0,c.jsx)(t.thead,{children:(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.th,{children:`Level`}),(0,c.jsx)(t.th,{children:`Treatment`}),(0,c.jsx)(t.th,{children:`Use`})]})}),(0,c.jsxs)(t.tbody,{children:[(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`0 Canvas`}),(0,c.jsx)(t.td,{children:(0,c.jsx)(t.code,{children:`bg-surface`})}),(0,c.jsx)(t.td,{children:`App background`})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`1 Panel`}),(0,c.jsxs)(t.td,{children:[(0,c.jsx)(t.code,{children:`bg-background`}),` / `,(0,c.jsx)(t.code,{children:`bg-card`}),` + `,(0,c.jsx)(t.code,{children:`border-border`})]}),(0,c.jsx)(t.td,{children:`Cards, sections`})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`2 Overlay`}),(0,c.jsxs)(t.td,{children:[(0,c.jsx)(t.code,{children:`bg-popover`}),` + border + soft shadow`]}),(0,c.jsx)(t.td,{children:`Menus, popovers, dialogs`})]})]})]}),`
`,(0,c.jsx)(t.h2,{id:`shadow-guideline`,children:`Shadow guideline`}),`
`,(0,c.jsxs)(t.p,{children:[`ERP mini apps favor `,(0,c.jsx)(t.strong,{children:`flat + border`}),` (the portal already provides its own chrome).`]}),`
`,(0,c.jsx)(t.p,{children:`Recommended utilities when needed:`}),`
`,(0,c.jsxs)(t.table,{children:[(0,c.jsx)(t.thead,{children:(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.th,{children:`Context`}),(0,c.jsx)(t.th,{children:`Class hint`})]})}),(0,c.jsxs)(t.tbody,{children:[(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`Dropdown / popover`}),(0,c.jsx)(t.td,{children:(0,c.jsx)(t.code,{children:`shadow-md`})})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`Modal dialog`}),(0,c.jsx)(t.td,{children:(0,c.jsx)(t.code,{children:`shadow-lg`})})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`Sticky header`}),(0,c.jsxs)(t.td,{children:[(0,c.jsx)(t.code,{children:`shadow-sm`}),` optional`]})]})]})]}),`
`,(0,c.jsx)(t.p,{children:`No custom shadow tokens defined yet — use Tailwind defaults until there's a real brand need.`}),`
`,(0,c.jsx)(t.h2,{id:`do`,children:`Do`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Separate surfaces with `,(0,c.jsx)(t.code,{children:`border`}),` and background tokens first.`]}),`
`,(0,c.jsx)(t.li,{children:`Reserve stronger shadows for floating layers only.`}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`dont`,children:`Don't`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`Don't stack multi-layer glow shadows on cards in lists.`}),`
`,(0,c.jsx)(t.li,{children:`Don't use elevation to fake hierarchy that typography/spacing should provide.`}),`
`]})]})}function s(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),r(),a()})))()}l();export{s as default};