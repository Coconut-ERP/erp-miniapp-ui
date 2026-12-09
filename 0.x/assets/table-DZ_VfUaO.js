import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./jsx-runtime-DeHZSEgm.js";import{i as n,r}from"./react-BH_1_7GR.js";import{a as i,o as a}from"./blocks-BgenbRM4.js";function o(e){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...n(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(i,{title:`Patterns/Table`}),`
`,(0,c.jsx)(t.h1,{id:`table`,children:`Table`}),`
`,(0,c.jsx)(t.h2,{id:`when`,children:`When`}),`
`,(0,c.jsx)(t.p,{children:`Dense tabular data with clear columns.`}),`
`,(0,c.jsx)(t.h2,{id:`composition`,children:`Composition`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`Table`}),` primitives + optional `,(0,c.jsx)(t.code,{children:`Pagination`}),` below.`]}),`
`,(0,c.jsx)(t.h2,{id:`do`,children:`Do`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Keep header sticky only when the scroll container is intentional (`,(0,c.jsx)(t.code,{children:`ScrollArea`}),`).`]}),`
`,(0,c.jsxs)(t.li,{children:[`Align numeric columns right with `,(0,c.jsx)(t.code,{children:`tabular-nums`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`dont`,children:`Don't`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`Don't put primary navigation inside table cells without clear affordance.`}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`sorting`,children:`Sorting`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`TableHead`}),` is controlled: pass `,(0,c.jsx)(t.code,{children:`sortable`}),`, `,(0,c.jsx)(t.code,{children:`sortDirection`}),` (`,(0,c.jsx)(t.code,{children:`"asc" | "desc" | null`}),`) and
`,(0,c.jsx)(t.code,{children:`onSortChange`}),`. The library keeps no state, so the app can sort on the server. Whitelist the
sortable fields server-side — never put a client string into `,(0,c.jsx)(t.code,{children:`ORDER BY`}),`.`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-tsx`,children:`<TableHead sortable sortDirection={sort.field === "date" ? sort.dir : null} onSortChange={() => onSort("date")}>
  Ngày
</TableHead>
`})}),`
`,(0,c.jsx)(t.h2,{id:`cells-and-rows`,children:`Cells and rows`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`numeric`}),` on `,(0,c.jsx)(t.code,{children:`TableHead`}),`/`,(0,c.jsx)(t.code,{children:`TableCell`}),` — right-aligned, tabular figures.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`fallback="—"`}),` on `,(0,c.jsx)(t.code,{children:`TableCell`}),` — shown for `,(0,c.jsx)(t.code,{children:`null`}),`/`,(0,c.jsx)(t.code,{children:`undefined`}),`/`,(0,c.jsx)(t.code,{children:`""`}),` (not for `,(0,c.jsx)(t.code,{children:`0`}),`).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`truncate`}),` on `,(0,c.jsx)(t.code,{children:`TableCell`}),` — one line, full text in `,(0,c.jsx)(t.code,{children:`title`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`pinned="left|right"`}),` + `,(0,c.jsx)(t.code,{children:`pinOffset`}),` — freeze a column; set it on header and body cells alike.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`state="warning|error|selected"`}),` on `,(0,c.jsx)(t.code,{children:`TableRow`}),` — flag a row; pair with text, not colour alone.
Prefer it over a `,(0,c.jsx)(t.code,{children:`bg-*`}),` class: pinned cells repaint with it and it beats the zebra stripe.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`row-styles`,children:`Row styles`}),`
`,(0,c.jsxs)(t.p,{children:[`Set on `,(0,c.jsx)(t.code,{children:`Table`}),` or `,(0,c.jsx)(t.code,{children:`DataTable`}),` — the library paints rows and pinned cells, so don't
stripe rows or make pinned cells opaque yourself.`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`division="lines"`}),` (default) — a border under each row. `,(0,c.jsx)(t.code,{children:`"zebra"`}),` — no borders,
every other row striped, hover in primary. `,(0,c.jsx)(t.code,{children:`"cards"`}),` — each row a rounded card with a
4px gap on a muted backdrop. `,(0,c.jsx)(t.code,{children:`"plain"`}),` — no separators.
`,(0,c.jsx)(t.code,{children:`DataTable`}),` stripes by position in the row model (holds through sorting and
`,(0,c.jsx)(t.code,{children:`virtualize`}),`); with bare `,(0,c.jsx)(t.code,{children:`Table`}),`, set `,(0,c.jsx)(t.code,{children:`striped`}),` on every other body `,(0,c.jsx)(t.code,{children:`TableRow`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`density="compact"`}),` (32px rows) or `,(0,c.jsx)(t.code,{children:`"default"`}),` (40px), per Carbon. Omitted: rows are
sized by padding (about 37px with `,(0,c.jsx)(t.code,{children:`text-sm`}),`). Font size stays the app's choice.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`stickyFooter`}),` — the totals row stays at the bottom of the scroll area. Like
`,(0,c.jsx)(t.code,{children:`stickyHeader`}),`, give the table a height-bounded parent. Don't add `,(0,c.jsx)(t.code,{children:`sticky bottom-0`}),`
to footer cells.`]}),`
`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-tsx`,children:`<DataTable
  table={table}
  stickyHeader
  stickyFooter
  division="zebra"
  density="compact"
  getRowProps={(row) => ({ state: row.original.mismatch ? "error" : undefined })}
/>
`})}),`
`,(0,c.jsxs)(t.h2,{id:`large-tables-datatable`,children:[`Large tables (`,(0,c.jsx)(t.code,{children:`DataTable`}),`)`]}),`
`,(0,c.jsxs)(t.p,{children:[`From about 1,000 rows, rendering every row makes first paint and scrolling sluggish —
worse with many columns. Pass `,(0,c.jsx)(t.code,{children:`virtualize`}),` to `,(0,c.jsx)(t.code,{children:`DataTable`}),`: above `,(0,c.jsx)(t.code,{children:`threshold`}),` rows
(default `,(0,c.jsx)(t.code,{children:`100`}),`) only the rows near the viewport are in the DOM and spacer rows keep the
scroll height. The viewport is the nearest scrolling ancestor (the `,(0,c.jsx)(t.code,{children:`stickyHeader`}),`
container when its height is bounded), else the window. Each row is memoised, so
scrolling only mounts the rows that come into view.`]}),`
`,(0,c.jsxs)(t.p,{children:[`Wide tables (more than `,(0,c.jsx)(t.code,{children:`columnThreshold`}),` unpinned columns, default `,(0,c.jsx)(t.code,{children:`40`}),`, with
`,(0,c.jsx)(t.code,{children:`columnSizingFeature`}),`) also render only the unpinned columns near the visible width;
the rest of each body row collapses into spacer cells. Header and footer keep every
column, so their cells stay reachable.`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-tsx`,children:`const api = useRef<DataTableApi>(null);
<DataTable table={table} stickyHeader virtualize={{ estimateRowHeight: 33 }} apiRef={api} />;
api.current?.scrollToRow(rowId, { align: "center" });
`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Rows off screen aren't in the DOM: browser find (Ctrl+F) and `,(0,c.jsx)(t.code,{children:`getElementById`}),` don't
reach them — offer a search field, and scroll with `,(0,c.jsx)(t.code,{children:`apiRef.scrollToRow`}),` first.`]}),`
`,(0,c.jsx)(t.li,{children:`The same goes for body cells of columns scrolled out horizontally: scroll the column's
header into view first, then look the cell up on the next frame.`}),`
`,(0,c.jsxs)(t.li,{children:[`Rows are measured as they render, so mixed heights work; a close `,(0,c.jsx)(t.code,{children:`estimateRowHeight`}),`
keeps the scrollbar steady.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Keep `,(0,c.jsx)(t.code,{children:`columns`}),` and `,(0,c.jsx)(t.code,{children:`data`}),` stable (module scope or `,(0,c.jsx)(t.code,{children:`useMemo`}),`), as for resizing.`]}),`
`]})]})}function s(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),r(),a()})))()}l();export{s as default};