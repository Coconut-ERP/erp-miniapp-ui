import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./jsx-runtime-DeHZSEgm.js";import{i as n,r}from"./react-BH_1_7GR.js";import{a as i,o as a}from"./blocks-BgenbRM4.js";function o(e){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...n(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(i,{title:`Foundations/Typography`}),`
`,(0,c.jsx)(t.h1,{id:`typography`,children:`Typography`}),`
`,(0,c.jsx)(t.h2,{id:`purpose`,children:`Purpose`}),`
`,(0,c.jsx)(t.p,{children:`A unified type system that reads well across the ERP portal (desktop + mobile webview).`}),`
`,(0,c.jsx)(t.h2,{id:`font-stack`,children:`Font stack`}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-css`,children:`--font-sans: ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto,
  "Helvetica Neue", Arial, "Noto Sans", sans-serif;
--font-heading: var(--font-sans);
`})}),`
`,(0,c.jsxs)(t.p,{children:[`Mapped as Tailwind `,(0,c.jsx)(t.code,{children:`font-sans`}),` / heading via `,(0,c.jsx)(t.code,{children:`--font-heading`}),`. Base: `,(0,c.jsx)(t.code,{children:`antialiased`}),` on `,(0,c.jsx)(t.code,{children:`html`}),`.`]}),`
`,(0,c.jsx)(t.h2,{id:`scale-recommended`,children:`Scale (recommended)`}),`
`,(0,c.jsxs)(t.table,{children:[(0,c.jsx)(t.thead,{children:(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.th,{children:`Role`}),(0,c.jsx)(t.th,{children:`Classes`}),(0,c.jsx)(t.th,{children:`Notes`})]})}),(0,c.jsxs)(t.tbody,{children:[(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`Page title`}),(0,c.jsx)(t.td,{children:(0,c.jsx)(t.code,{children:`text-xl font-semibold tracking-tight`})}),(0,c.jsx)(t.td,{children:`One per view`})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`Section title`}),(0,c.jsx)(t.td,{children:(0,c.jsx)(t.code,{children:`text-base font-semibold`})}),(0,c.jsx)(t.td,{children:`Card / panel headers`})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`Body`}),(0,c.jsx)(t.td,{children:(0,c.jsx)(t.code,{children:`text-sm`})}),(0,c.jsxs)(t.td,{children:[`Default UI text (controls use `,(0,c.jsx)(t.code,{children:`text-sm`}),`)`]})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`Helper`}),(0,c.jsx)(t.td,{children:(0,c.jsx)(t.code,{children:`text-xs text-muted-foreground`})}),(0,c.jsx)(t.td,{children:`Hints, captions`})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`Label`}),(0,c.jsx)(t.td,{children:(0,c.jsx)(t.code,{children:`text-sm font-medium`})}),(0,c.jsx)(t.td,{children:`Form labels`})]})]})]}),`
`,(0,c.jsxs)(t.p,{children:[`Buttons / inputs in the library default to `,(0,c.jsx)(t.code,{children:`text-sm`}),` (and smaller for `,(0,c.jsx)(t.code,{children:`xs`}),`/`,(0,c.jsx)(t.code,{children:`sm`}),` sizes).`]}),`
`,(0,c.jsx)(t.h2,{id:`do`,children:`Do`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Keep body UI at `,(0,c.jsx)(t.code,{children:`text-sm`}),` unless the screen is content-heavy reading.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Use `,(0,c.jsx)(t.code,{children:`text-muted-foreground`}),` for secondary copy.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Prefer weight `,(0,c.jsx)(t.code,{children:`medium`}),` / `,(0,c.jsx)(t.code,{children:`semibold`}),` for hierarchy instead of oversized display fonts.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`dont`,children:`Don't`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`Don't load decorative display fonts that break ERP shell consistency.`}),`
`,(0,c.jsx)(t.li,{children:`Don't mix more than two weights in one dense form.`}),`
`,(0,c.jsx)(t.li,{children:`Don't use all-caps for long labels (hurts scanability).`}),`
`]})]})}function s(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),r(),a()})))()}l();export{s as default};