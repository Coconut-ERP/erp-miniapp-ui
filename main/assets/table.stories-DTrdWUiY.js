import{a as e,n as t}from"./rolldown-runtime-DkW27tQK.js";import{f as n}from"./iframe-B59rrrgC.js";import{t as r}from"./jsx-runtime-DeHZSEgm.js";import{c as i,i as a,l as o,n as s,o as c,r as l,s as u,t as d}from"./table-CLkUd4m7.js";var f,p,m,h,g,_,v,y,b,x,S,C,w,T,E;function D(){return(D=t((()=>{f=e(n(),1),o(),p=r(),{expect:m,waitFor:h,within:g}=__STORYBOOK_MODULE_TEST__,_={title:`UI/Table`,component:d,tags:[`autodocs`]},v=[{id:`1`,name:`Alice`,role:`Admin`},{id:`2`,name:`Bob`,role:`Member`}],y=Array.from({length:14},(e,t)=>`Column ${t+1}`),b=Array.from({length:60},(e,t)=>t+1),x={render:()=>(0,p.jsxs)(d,{children:[(0,p.jsx)(l,{children:`A list of users.`}),(0,p.jsx)(u,{children:(0,p.jsxs)(i,{children:[(0,p.jsx)(c,{children:`Name`}),(0,p.jsx)(c,{children:`Role`})]})}),(0,p.jsx)(s,{children:v.map(e=>(0,p.jsxs)(i,{children:[(0,p.jsx)(a,{children:e.name}),(0,p.jsx)(a,{children:e.role})]},e.id))})]})},S={render:()=>(0,p.jsx)(`div`,{className:`h-72 w-full rounded-md border`,children:(0,p.jsxs)(d,{stickyHeader:!0,stickyHorizontalScrollbar:!0,children:[(0,p.jsx)(u,{children:(0,p.jsx)(i,{children:y.map(e=>(0,p.jsx)(c,{className:`min-w-40`,children:e},e))})}),(0,p.jsx)(s,{children:b.map(e=>(0,p.jsx)(i,{children:y.map(t=>(0,p.jsx)(a,{children:`${t} – row ${e}`},t))},e))})]})}),play:async({canvasElement:e})=>{let t=g(e).getByRole(`table`),n=t.parentElement;m(e.querySelector(`[data-slot="table-sticky-scrollbar"]`)).toBeNull(),m(getComputedStyle(n).scrollbarWidth).not.toBe(`none`);let r=t.querySelector(`thead`);m(getComputedStyle(n).overflowY).toBe(`auto`),m(getComputedStyle(r).position).toBe(`sticky`),n.scrollTop=400,await h(()=>m(r.getBoundingClientRect().top).toBeCloseTo(n.getBoundingClientRect().top,0))}},C={render:()=>(0,p.jsx)(`div`,{className:`h-72 w-full overflow-y-auto rounded-md border`,children:(0,p.jsxs)(d,{stickyHorizontalScrollbar:!0,children:[(0,p.jsx)(u,{children:(0,p.jsx)(i,{children:y.map(e=>(0,p.jsx)(c,{className:`min-w-40`,children:e},e))})}),(0,p.jsx)(s,{children:b.map(e=>(0,p.jsx)(i,{children:y.map(t=>(0,p.jsx)(a,{children:`${t} \u2013 row ${e}`},t))},e))})]})}),play:async({canvasElement:e})=>{let t=g(e).getByRole(`table`).parentElement,n=e.querySelector(`[data-slot="table-sticky-scrollbar"]`);await h(()=>m(n.scrollWidth).toBe(t.scrollWidth)),n.scrollLeft=120,n.dispatchEvent(new Event(`scroll`,{bubbles:!0})),await h(()=>m(t.scrollLeft).toBe(120)),t.scrollLeft=40,t.dispatchEvent(new Event(`scroll`,{bubbles:!0})),await h(()=>m(n.scrollLeft).toBe(40))}},w={render:function(){let[e,t]=f.useState(`asc`),n=[{id:`1`,name:`A very long product name that gets clipped`,qty:1200,note:null},{id:`2`,name:`Bob`,qty:0,note:`ok`}],r=e===`desc`?[...n].reverse():n;return(0,p.jsxs)(d,{children:[(0,p.jsx)(u,{children:(0,p.jsxs)(i,{children:[(0,p.jsx)(c,{pinned:`left`,children:`Name`}),(0,p.jsx)(c,{numeric:!0,sortable:!0,sortDirection:e,onSortChange:()=>t(e===`asc`?`desc`:`asc`),children:`Qty`}),(0,p.jsx)(c,{children:`Note`})]})}),(0,p.jsx)(s,{children:r.map(e=>(0,p.jsxs)(i,{state:e.qty===0?`warning`:void 0,children:[(0,p.jsx)(a,{pinned:`left`,truncate:!0,children:e.name}),(0,p.jsx)(a,{numeric:!0,children:e.qty}),(0,p.jsx)(a,{fallback:`—`,children:e.note})]},e.id))})]})}},T={render:function(){let[e,t]=f.useState(220);return(0,p.jsxs)(`div`,{className:`space-y-2`,children:[(0,p.jsxs)(d,{layout:`fixed`,children:[(0,p.jsx)(u,{children:(0,p.jsxs)(i,{children:[(0,p.jsx)(c,{resizable:!0,width:e,onWidthChange:t,minWidth:80,children:`Name`}),(0,p.jsx)(c,{resizable:!0,defaultWidth:140,children:`SKU`}),(0,p.jsx)(c,{resizable:!0,defaultWidth:100,numeric:!0,children:`Qty`})]})}),(0,p.jsx)(s,{children:[{id:`1`,name:`A very long product name that gets clipped`,sku:`SKU-0001`,qty:1200},{id:`2`,name:`Bob`,sku:`SKU-0002`,qty:0}].map(e=>(0,p.jsxs)(i,{children:[(0,p.jsx)(a,{title:e.name,children:e.name}),(0,p.jsx)(a,{children:e.sku}),(0,p.jsx)(a,{numeric:!0,children:e.qty})]},e.id))})]}),(0,p.jsxs)(`p`,{className:`text-xs text-muted-foreground`,children:[`Name width: `,e,`px`]})]})},play:async({canvasElement:e})=>{let t=g(e),n=t.getByRole(`separator`,{name:`Resize Name`});n.focus(),n.dispatchEvent(new KeyboardEvent(`keydown`,{bubbles:!0,key:`ArrowRight`,shiftKey:!0})),await h(()=>m(n).toHaveAttribute(`aria-valuenow`,`270`)),m(t.getByText(`Name width: 270px`)).toBeInTheDocument()}},E=[`Default`,`StickyHeaderAndScrollbar`,`StickyScrollbarInScrollingPage`,`SortableAndSmartCells`,`ResizableColumns`],x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () => <Table>
      <TableCaption>A list of users.</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>Name</TableHead>
          <TableHead>Role</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map(row => <TableRow key={row.id}>
            <TableCell>{row.name}</TableCell>
            <TableCell>{row.role}</TableCell>
          </TableRow>)}
      </TableBody>
    </Table>
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () => <div className="h-72 w-full rounded-md border">
      <Table stickyHeader stickyHorizontalScrollbar>
        <TableHeader>
          <TableRow>
            {wideColumns.map(column => <TableHead key={column} className="min-w-40">
                {column}
              </TableHead>)}
          </TableRow>
        </TableHeader>
        <TableBody>
          {manyRows.map(row => <TableRow key={row}>
              {wideColumns.map(column => <TableCell key={column}>{\`\${column} – row \${row}\`}</TableCell>)}
            </TableRow>)}
        </TableBody>
      </Table>
    </div>,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const table = canvas.getByRole("table");
    const viewport = table.parentElement as HTMLElement;

    // Native scrollbars stay: hiding them would hide the vertical one too.
    expect(canvasElement.querySelector('[data-slot="table-sticky-scrollbar"]')).toBeNull();
    expect(getComputedStyle(viewport).scrollbarWidth).not.toBe("none");

    // The header stays pinned: the table container owns the vertical scroll.
    const thead = table.querySelector("thead") as HTMLElement;
    expect(getComputedStyle(viewport).overflowY).toBe("auto");
    expect(getComputedStyle(thead).position).toBe("sticky");
    viewport.scrollTop = 400;
    await waitFor(() => expect(thead.getBoundingClientRect().top).toBeCloseTo(viewport.getBoundingClientRect().top, 0));
  }
}`,...S.parameters?.docs?.source},description:{story:"`stickyHeader` keeps `<thead>` pinned while the body scrolls. The table\ncontainer owns both scroll directions, so its native scrollbars — vertical,\nand horizontal at the bottom of the visible area — stay reachable at any\nscroll position (`stickyHorizontalScrollbar` adds nothing here). The parent\nonly needs a bounded height.",...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () => <div className="h-72 w-full overflow-y-auto rounded-md border">
      <Table stickyHorizontalScrollbar>
        <TableHeader>
          <TableRow>
            {wideColumns.map(column => <TableHead key={column} className="min-w-40">
                {column}
              </TableHead>)}
          </TableRow>
        </TableHeader>
        <TableBody>
          {manyRows.map(row => <TableRow key={row}>
              {wideColumns.map(column => <TableCell key={column}>{\`\${column} \\u2013 row \${row}\`}</TableCell>)}
            </TableRow>)}
        </TableBody>
      </Table>
    </div>,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const table = canvas.getByRole("table");
    const viewport = table.parentElement as HTMLElement;
    const bar = canvasElement.querySelector<HTMLElement>('[data-slot="table-sticky-scrollbar"]') as HTMLElement;

    // The proxy bar is as wide as the real scrollable content.
    await waitFor(() => expect(bar.scrollWidth).toBe(viewport.scrollWidth));

    // Sticky bar -> table viewport.
    bar.scrollLeft = 120;
    bar.dispatchEvent(new Event("scroll", {
      bubbles: true
    }));
    await waitFor(() => expect(viewport.scrollLeft).toBe(120));

    // Table viewport -> sticky bar.
    viewport.scrollLeft = 40;
    viewport.dispatchEvent(new Event("scroll", {
      bubbles: true
    }));
    await waitFor(() => expect(bar.scrollLeft).toBe(40));
  }
}`,...C.parameters?.docs?.source},description:{story:"Without `stickyHeader` the page (here: a scrolling parent) scrolls vertically, and\n`stickyHorizontalScrollbar` keeps a proxy horizontal bar at the bottom of the\nvisible area instead of the end of the table.",...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const [dir, setDir] = React.useState<"asc" | "desc" | null>("asc");
    const data = [{
      id: "1",
      name: "A very long product name that gets clipped",
      qty: 1200,
      note: null
    }, {
      id: "2",
      name: "Bob",
      qty: 0,
      note: "ok"
    }];
    const sorted = dir === "desc" ? [...data].reverse() : data;
    return <Table>
        <TableHeader>
          <TableRow>
            <TableHead pinned="left">Name</TableHead>
            <TableHead numeric sortable sortDirection={dir} onSortChange={() => setDir(dir === "asc" ? "desc" : "asc")}>
              Qty
            </TableHead>
            <TableHead>Note</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {sorted.map(row => <TableRow key={row.id} state={row.qty === 0 ? "warning" : undefined}>
              <TableCell pinned="left" truncate>{row.name}</TableCell>
              <TableCell numeric>{row.qty}</TableCell>
              <TableCell fallback="—">{row.note}</TableCell>
            </TableRow>)}
        </TableBody>
      </Table>;
  }
}`,...w.parameters?.docs?.source},description:{story:"Controlled sorting + `numeric`, `fallback`, `truncate`, `pinned` and row `state`.",...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const [nameWidth, setNameWidth] = React.useState(220);
    const data = [{
      id: "1",
      name: "A very long product name that gets clipped",
      sku: "SKU-0001",
      qty: 1200
    }, {
      id: "2",
      name: "Bob",
      sku: "SKU-0002",
      qty: 0
    }];
    return <div className="space-y-2">
        <Table layout="fixed">
          <TableHeader>
            <TableRow>
              <TableHead resizable width={nameWidth} onWidthChange={setNameWidth} minWidth={80}>
                Name
              </TableHead>
              <TableHead resizable defaultWidth={140}>SKU</TableHead>
              <TableHead resizable defaultWidth={100} numeric>Qty</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.map(row => <TableRow key={row.id}>
                <TableCell title={row.name}>{row.name}</TableCell>
                <TableCell>{row.sku}</TableCell>
                <TableCell numeric>{row.qty}</TableCell>
              </TableRow>)}
          </TableBody>
        </Table>
        <p className="text-xs text-muted-foreground">Name width: {nameWidth}px</p>
      </div>;
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const handle = canvas.getByRole("separator", {
      name: "Resize Name"
    });
    handle.focus();
    handle.dispatchEvent(new KeyboardEvent("keydown", {
      bubbles: true,
      key: "ArrowRight",
      shiftKey: true
    }));
    // Spare table width is shared across columns, so assert the requested width, not pixels.
    await waitFor(() => expect(handle).toHaveAttribute("aria-valuenow", "270"));
    expect(canvas.getByText("Name width: 270px")).toBeInTheDocument();
  }
}`,...T.parameters?.docs?.source},description:{story:'`resizable` headers: drag the right edge (or focus it and use ←/→, Shift\nfor 50px steps). `layout="fixed"` lets a column shrink below its content and\nclips the overflow with an ellipsis. "Name" is controlled — the app owns the\nwidth and could persist it; the others are uncontrolled via `defaultWidth`.',...T.parameters?.docs?.description}}}})))()}D();export{x as Default,T as ResizableColumns,w as SortableAndSmartCells,S as StickyHeaderAndScrollbar,C as StickyScrollbarInScrollingPage,E as __namedExportsOrder,_ as default};