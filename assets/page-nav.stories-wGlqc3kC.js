import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{B as t,S as n,V as r,n as i,r as a,z as o}from"./iframe-jjVPm5WF.js";import{a as s,c,i as l,n as u,o as d,r as f,s as p,t as m}from"./pagination-9oR-Kqnh.js";function h(e,t,n=1){let r=(e,t)=>Array.from({length:t-e+1},(t,n)=>e+n),i=2*n+5;if(t<=i)return r(1,t);let a=Math.min(Math.max(e,1),t),o=Math.max(a-n,1),s=Math.min(a+n,t);return o<=3?[...r(1,i-2),`ellipsis`,t]:s>=t-2?[1,`ellipsis`,...r(t-i+3,t)]:[1,`ellipsis`,...r(o,s),`ellipsis`,t]}function g({page:e,pageCount:t,onPageChange:n,siblingCount:r=1,previousLabel:i=`Previous`,nextLabel:a=`Next`,pageLabel:o=e=>`Page ${e}`,className:c}){if(t<=1)return null;let g=e<=1,y=e>=t;return(0,_.jsx)(m,{className:c,children:(0,_.jsxs)(u,{children:[(0,_.jsx)(l,{children:(0,_.jsx)(p,{text:i,"aria-label":i,"aria-disabled":g||void 0,className:g?v:void 0,onClick:g?void 0:()=>n(e-1)})}),h(e,t,r).map((t,r)=>(0,_.jsx)(l,{children:t===`ellipsis`?(0,_.jsx)(f,{}):(0,_.jsx)(s,{isActive:t===e,"aria-label":o(t),onClick:()=>n(t),children:t})},t===`ellipsis`?`ellipsis-${r}`:t)),(0,_.jsx)(l,{children:(0,_.jsx)(d,{text:a,"aria-label":a,"aria-disabled":y||void 0,className:y?v:void 0,onClick:y?void 0:()=>n(e+1)})})]})})}var _,v;function y(){return(y=e((()=>{c(),_=n(),v=`pointer-events-none opacity-50`})))()}var b,x,S,C,w,T,E,D,O,k,A,j,M;function N(){return(N=e((()=>{t(),i(),b=o(),y(),x=n(),r(),{expect:S,fn:C,waitFor:w}=__STORYBOOK_MODULE_TEST__,T=a.meta({title:`Composed/PageNav`,component:g,parameters:{docs:{description:{component:"PageNav renders Pagination from a `page` and a `pageCount`: previous/next, the first and last\npage, `siblingCount` pages around the current one, and an ellipsis for each gap. Pages are\nbuttons that call `onPageChange`, so the parent keeps the page in state or the URL; nothing\nrenders for a single page.\nUse when a list or table loads one page at a time; for custom layouts use [Pagination](?path=/docs/ui-pagination--docs).\n\n@summary page buttons with previous/next and an ellipsis window"}}}}),E=T.story({name:`Default`,args:{page:1,pageCount:5,onPageChange:C()},play:async({canvas:e,userEvent:t,args:n})=>{await S(e.getByRole(`button`,{name:`Previous`})).toHaveAttribute(`aria-disabled`,`true`),await S(e.getByRole(`button`,{name:`Page 1`})).toHaveAttribute(`aria-current`,`page`),await t.click(e.getByRole(`button`,{name:`Next`})),await S(n.onPageChange).toHaveBeenCalledWith(2),await t.click(e.getByRole(`button`,{name:`Page 4`})),await S(n.onPageChange).toHaveBeenLastCalledWith(4)}}),D=T.story({name:`Many Pages`,args:{page:10,pageCount:20,onPageChange:C()},play:async({canvas:e,userEvent:t,args:n})=>{for(let t of[1,9,10,11,20])await S(e.getByRole(`button`,{name:`Page ${t}`})).toBeVisible();await S(e.queryByRole(`button`,{name:`Page 8`})).not.toBeInTheDocument(),await S(e.getAllByText(`More pages`)).toHaveLength(2),await t.click(e.getByRole(`button`,{name:`Previous`})),await S(n.onPageChange).toHaveBeenCalledWith(9)}}),O=T.story({name:`Last Page`,args:{page:20,pageCount:20,onPageChange:C()},play:async({canvas:e,userEvent:t,args:n})=>{let r=e.getByRole(`button`,{name:`Next`});await S(r).toHaveAttribute(`aria-disabled`,`true`),await t.click(e.getByRole(`button`,{name:`Page 19`})),await S(n.onPageChange).toHaveBeenCalledWith(19)}}),k=T.story({name:`Controlled`,args:{page:1,pageCount:12,onPageChange:C(),previousLabel:`Zurück`,nextLabel:`Weiter`,pageLabel:e=>`Seite ${e}`},render:function(e){let[t,n]=(0,b.useState)(e.page);return(0,x.jsxs)(`div`,{className:`flex flex-col items-center gap-2`,children:[(0,x.jsx)(g,{...e,page:t,onPageChange:t=>{n(t),e.onPageChange(t)}}),(0,x.jsxs)(`p`,{className:`text-sm text-muted-foreground`,children:[`Showing invoices `,(t-1)*25+1,`–`,t*25]})]})},play:async({canvas:e,userEvent:t,args:n})=>{await t.click(e.getByRole(`button`,{name:`Weiter`})),await w(()=>S(e.getByRole(`button`,{name:`Seite 2`})).toHaveAttribute(`aria-current`,`page`)),await S(n.onPageChange).toHaveBeenCalledWith(2),await t.click(e.getByRole(`button`,{name:`Seite 12`})),await w(()=>S(e.getByText(`Showing invoices 276–300`)).toBeVisible()),await S(e.getByRole(`button`,{name:`Weiter`})).toHaveAttribute(`aria-disabled`,`true`)}}),A=T.story({name:`Single Page`,args:{page:1,pageCount:1,onPageChange:C()},play:async({canvas:e})=>{await S(e.queryByRole(`navigation`)).not.toBeInTheDocument()}}),j=T.story({name:`Page Window`,tags:[`!dev`,`!autodocs`,`!manifest`],args:{page:1,pageCount:1,onPageChange:C()},play:async()=>{let e=`ellipsis`;await S(h(1,1)).toEqual([1]),await S(h(3,5)).toEqual([1,2,3,4,5]),await S(h(1,10)).toEqual([1,2,3,4,5,e,10]),await S(h(5,10)).toEqual([1,e,4,5,6,e,10]),await S(h(10,10)).toEqual([1,e,6,7,8,9,10]),await S(h(5,10,0)).toEqual([1,e,5,e,10]),await S(h(1,10,0)).toEqual([1,2,3,e,10]),await S(h(5,10,2)).toEqual([1,2,3,4,5,6,7,e,10]),await S(h(6,12,2)).toEqual([1,e,4,5,6,7,8,e,12]),await S(h(12,12,2)).toEqual([1,e,6,7,8,9,10,11,12])}}),M=[`Default`,`ManyPages`,`LastPage`,`Controlled`,`SinglePage`,`PageWindow`],E.input.parameters={...E.input.parameters,docs:{...E.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Default",
  args: { page: 1, pageCount: 5, onPageChange: fn() },
  play: async ({ canvas, userEvent, args }) => {
    await expect(
      canvas.getByRole("button", { name: "Previous" })
    ).toHaveAttribute("aria-disabled", "true")
    await expect(
      canvas.getByRole("button", { name: "Page 1" })
    ).toHaveAttribute("aria-current", "page")
    await userEvent.click(canvas.getByRole("button", { name: "Next" }))
    await expect(args.onPageChange).toHaveBeenCalledWith(2)
    await userEvent.click(canvas.getByRole("button", { name: "Page 4" }))
    await expect(args.onPageChange).toHaveBeenLastCalledWith(4)
  },
})`,...E.input.parameters?.docs?.source},description:{story:`A few pages all fit, so there is no ellipsis; previous is disabled on the first page.

@summary for a short list of pages`,...E.input.parameters?.docs?.description}}},D.input.parameters={...D.input.parameters,docs:{...D.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Many Pages",
  args: { page: 10, pageCount: 20, onPageChange: fn() },
  play: async ({ canvas, userEvent, args }) => {
    for (const page of [1, 9, 10, 11, 20])
      await expect(
        canvas.getByRole("button", { name: \`Page \${page}\` })
      ).toBeVisible()
    await expect(
      canvas.queryByRole("button", { name: "Page 8" })
    ).not.toBeInTheDocument()
    await expect(canvas.getAllByText("More pages")).toHaveLength(2)
    await userEvent.click(canvas.getByRole("button", { name: "Previous" }))
    await expect(args.onPageChange).toHaveBeenCalledWith(9)
  },
})`,...D.input.parameters?.docs?.source},description:{story:`With many pages only the first, the last and the neighbours of the current page show, with an
ellipsis for each gap; \`siblingCount\` sets how many neighbours.

@summary for long lists, such as search results`,...D.input.parameters?.docs?.description}}},O.input.parameters={...O.input.parameters,docs:{...O.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Last Page",
  args: { page: 20, pageCount: 20, onPageChange: fn() },
  play: async ({ canvas, userEvent, args }) => {
    const next = canvas.getByRole("button", { name: "Next" })
    await expect(next).toHaveAttribute("aria-disabled", "true")
    await userEvent.click(canvas.getByRole("button", { name: "Page 19" }))
    await expect(args.onPageChange).toHaveBeenCalledWith(19)
  },
})`,...O.input.parameters?.docs?.source},description:{story:`On the last page next is disabled and clicking it does nothing.

@summary the end of the list`,...O.input.parameters?.docs?.description}}},k.input.parameters={...k.input.parameters,docs:{...k.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Controlled",
  args: {
    page: 1,
    pageCount: 12,
    onPageChange: fn(),
    previousLabel: "Zurück",
    nextLabel: "Weiter",
    pageLabel: (page) => \`Seite \${page}\`,
  },
  render: function ControlledRender(args) {
    const [page, setPage] = useState(args.page)
    return (
      <div className="flex flex-col items-center gap-2">
        <PageNav
          {...args}
          page={page}
          onPageChange={(next) => {
            setPage(next)
            args.onPageChange(next)
          }}
        />
        <p className="text-sm text-muted-foreground">
          Showing invoices {(page - 1) * 25 + 1}–{page * 25}
        </p>
      </div>
    )
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Weiter" }))
    await waitFor(() =>
      expect(canvas.getByRole("button", { name: "Seite 2" })).toHaveAttribute(
        "aria-current",
        "page"
      )
    )
    await expect(args.onPageChange).toHaveBeenCalledWith(2)
    await userEvent.click(canvas.getByRole("button", { name: "Seite 12" }))
    await waitFor(() =>
      expect(canvas.getByText("Showing invoices 276–300")).toBeVisible()
    )
    await expect(
      canvas.getByRole("button", { name: "Weiter" })
    ).toHaveAttribute("aria-disabled", "true")
  },
})`,...k.input.parameters?.docs?.source},description:{story:"The parent owns `page` and updates it from `onPageChange`; `previousLabel`, `nextLabel` and\n`pageLabel` translate the buttons and their accessible names.\n\n@summary paging a table the parent loads",...k.input.parameters?.docs?.description}}},A.input.parameters={...A.input.parameters,docs:{...A.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Single Page",
  args: { page: 1, pageCount: 1, onPageChange: fn() },
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole("navigation")).not.toBeInTheDocument()
  },
})`,...A.input.parameters?.docs?.source},description:{story:`Nothing renders for a single page.

@summary a list that fits on one page`,...A.input.parameters?.docs?.description}}},j.input.parameters={...j.input.parameters,docs:{...j.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Page Window",
  tags: ["!dev", "!autodocs", "!manifest"],
  args: { page: 1, pageCount: 1, onPageChange: fn() },
  play: async () => {
    const E = "ellipsis"
    await expect(getPageWindow(1, 1)).toEqual([1])
    await expect(getPageWindow(3, 5)).toEqual([1, 2, 3, 4, 5])
    await expect(getPageWindow(1, 10)).toEqual([1, 2, 3, 4, 5, E, 10])
    await expect(getPageWindow(5, 10)).toEqual([1, E, 4, 5, 6, E, 10])
    await expect(getPageWindow(10, 10)).toEqual([1, E, 6, 7, 8, 9, 10])
    await expect(getPageWindow(5, 10, 0)).toEqual([1, E, 5, E, 10])
    await expect(getPageWindow(1, 10, 0)).toEqual([1, 2, 3, E, 10])
    await expect(getPageWindow(5, 10, 2)).toEqual([1, 2, 3, 4, 5, 6, 7, E, 10])
    await expect(getPageWindow(6, 12, 2)).toEqual([1, E, 4, 5, 6, 7, 8, E, 12])
    await expect(getPageWindow(12, 12, 2)).toEqual([
      1,
      E,
      6,
      7,
      8,
      9,
      10,
      11,
      12,
    ])
  },
})`,...j.input.parameters?.docs?.source}}}})))()}N();export{k as Controlled,E as Default,O as LastPage,D as ManyPages,j as PageWindow,A as SinglePage,M as __namedExportsOrder,T as default};