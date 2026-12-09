import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./jsx-runtime-DeHZSEgm.js";import{i as n,r}from"./react-BH_1_7GR.js";import{a as i,o as a}from"./blocks-BgenbRM4.js";function o(e){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...n(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(i,{title:`Foundations/Accessibility`}),`
`,(0,c.jsx)(t.h1,{id:`accessibility`,children:`Accessibility`}),`
`,(0,c.jsx)(t.h2,{id:`purpose`,children:`Purpose`}),`
`,(0,c.jsx)(t.p,{children:`Mini apps must be usable with a keyboard, a screen reader, and sufficient contrast in a
light-only portal.`}),`
`,(0,c.jsx)(t.h2,{id:`rules-mandatory`,children:`Rules (mandatory)`}),`
`,(0,c.jsx)(t.h3,{id:`keyboard`,children:`Keyboard`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`Every interactive control is focusable in a sensible order.`}),`
`,(0,c.jsx)(t.li,{children:`Dialogs / menus use Radix focus trap + Esc to dismiss.`}),`
`,(0,c.jsxs)(t.li,{children:[`Do not remove focus outlines — library uses `,(0,c.jsx)(t.code,{children:`focus-visible:ring-*`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.h3,{id:`labels`,children:`Labels`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Inputs have visible `,(0,c.jsx)(t.code,{children:`<Label>`}),` or `,(0,c.jsx)(t.code,{children:`aria-label`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Icon-only buttons require `,(0,c.jsx)(t.code,{children:`aria-label`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Error text is linked via `,(0,c.jsx)(t.code,{children:`aria-invalid`}),` / describedby patterns (Field component).`]}),`
`]}),`
`,(0,c.jsx)(t.h3,{id:`contrast`,children:`Contrast`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Prefer token pairs (`,(0,c.jsx)(t.code,{children:`primary`}),` + `,(0,c.jsx)(t.code,{children:`primary-foreground`}),`, `,(0,c.jsx)(t.code,{children:`muted-foreground`}),` on `,(0,c.jsx)(t.code,{children:`background`}),`).`]}),`
`,(0,c.jsxs)(t.li,{children:[`Do not place `,(0,c.jsx)(t.code,{children:`muted-foreground`}),` on `,(0,c.jsx)(t.code,{children:`muted`}),` for critical information.`]}),`
`]}),`
`,(0,c.jsx)(t.h3,{id:`semantics`,children:`Semantics`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Use correct elements (`,(0,c.jsx)(t.code,{children:`button`}),`, `,(0,c.jsx)(t.code,{children:`a`}),`, headings) — don't fake buttons with `,(0,c.jsx)(t.code,{children:`div`}),` + onClick.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Status messages: `,(0,c.jsx)(t.code,{children:`role="status"`}),` / `,(0,c.jsx)(t.code,{children:`role="alert"`}),` where appropriate (Alert, toast).`]}),`
`]}),`
`,(0,c.jsx)(t.h3,{id:`motion`,children:`Motion`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Respect `,(0,c.jsx)(t.code,{children:`prefers-reduced-motion`}),` for decorative motion.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`component-expectations`,children:`Component expectations`}),`
`,(0,c.jsxs)(t.p,{children:[`Every component doc must include an `,(0,c.jsx)(t.strong,{children:`Accessibility`}),` section covering keyboard, ARIA, and focus.`]}),`
`,(0,c.jsx)(t.h2,{id:`do`,children:`Do`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`Keep hit areas adequate on mobile.`}),`
`,(0,c.jsx)(t.li,{children:`Announce async results via toast/live regions when the UI changes out of view.`}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`dont`,children:`Don't`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Don't use `,(0,c.jsx)(t.code,{children:`outline-none`}),` without a visible replacement ring.`]}),`
`,(0,c.jsx)(t.li,{children:`Don't rely on color alone for status (pair with text/icon).`}),`
`,(0,c.jsxs)(t.li,{children:[`Don't disable scrolling on `,(0,c.jsx)(t.code,{children:`body`}),` without restoring it after overlays close (Radix handles this when used correctly).`]}),`
`]})]})}function s(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),r(),a()})))()}l();export{s as default};