import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./jsx-runtime-DeHZSEgm.js";import{i as n,r}from"./react-BH_1_7GR.js";import{a as i,o as a}from"./blocks-BgenbRM4.js";function o(e){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,strong:`strong`,ul:`ul`,...n(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(i,{title:`Foundations/Animation`}),`
`,(0,c.jsx)(t.h1,{id:`animation`,children:`Animation`}),`
`,(0,c.jsx)(t.h2,{id:`purpose`,children:`Purpose`}),`
`,(0,c.jsx)(t.p,{children:`Motion supports hierarchy and feedback, not decoration.`}),`
`,(0,c.jsx)(t.h2,{id:`principles`,children:`Principles`}),`
`,(0,c.jsxs)(t.ol,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Short`}),` — micro-interactions 150–250ms; overlays 200–300ms.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Purposeful`}),` — open/close, state change, progress — not perpetual decoration.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Respect reduced motion`}),` — honor `,(0,c.jsx)(t.code,{children:`prefers-reduced-motion`}),` for non-essential animation.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`library-defaults`,children:`Library defaults`}),`
`,(0,c.jsx)(t.p,{children:`Components from the shadcn/Radix lineage use:`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`transition-all`}),` / `,(0,c.jsx)(t.code,{children:`transition-colors`}),` on controls`]}),`
`,(0,c.jsx)(t.li,{children:`Focus ring transitions`}),`
`,(0,c.jsx)(t.li,{children:`Dialog/overlay enter-exit via Radix + CSS`}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`do`,children:`Do`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`Animate opacity/transform on overlays.`}),`
`,(0,c.jsxs)(t.li,{children:[`Keep button press feedback subtle (`,(0,c.jsx)(t.code,{children:`active:translate-y-px`}),` pattern already in Button).`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`dont`,children:`Don't`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`Don't add looping ambient animations on data screens.`}),`
`,(0,c.jsx)(t.li,{children:`Don't block interaction waiting for long entrance animations.`}),`
`,(0,c.jsx)(t.li,{children:`Don't animate layout width/height when transform/opacity suffice.`}),`
`]})]})}function s(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),r(),a()})))()}l();export{s as default};