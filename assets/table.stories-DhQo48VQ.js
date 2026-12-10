import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{S as t,n,r}from"./iframe-pYbByW2k.js";import{n as i,t as a}from"./badge-_EOqwRSN.js";import{n as o,t as s}from"./checkbox-a9yreapD.js";import{a as c,c as l,i as u,l as d,n as f,o as p,r as m,s as h,t as g}from"./table-D6j3BMPh.js";var _,v,y,b,x,S,C;function w(){return(w=e((()=>{n(),i(),o(),d(),_=t(),v=r.meta({title:`UI/Table`,component:g,subcomponents:{TableHeader:h,TableBody:f,TableFooter:c,TableRow:l,TableHead:p,TableCell:u,TableCaption:m},parameters:{docs:{description:{component:`Table shows records in rows and columns so users can compare values, such as invoices or orders.
It is a styled native \`<table>\` that scrolls horizontally when it does not fit. Sorting, filtering
and paging are up to you; add [Pagination](?path=/docs/ui-pagination--docs) below long tables.
For a list of rows without columns use [Item](?path=/docs/ui-item--docs).

Props: every native \`<table>\` attribute (plus \`className\`, merged with the default classes); there are no custom props.

@summary rows and columns of records to compare values`}}}}),y=v.story({name:`Default`,render:e=>(0,_.jsxs)(g,{...e,children:[(0,_.jsx)(m,{children:`Recent invoices`}),(0,_.jsx)(h,{children:(0,_.jsxs)(l,{children:[(0,_.jsx)(p,{children:`Invoice`}),(0,_.jsx)(p,{children:`Status`}),(0,_.jsx)(p,{children:`Method`}),(0,_.jsx)(p,{className:`text-right`,children:`Amount`})]})}),(0,_.jsxs)(f,{children:[(0,_.jsxs)(l,{children:[(0,_.jsx)(u,{className:`font-medium`,children:`INV001`}),(0,_.jsx)(u,{children:`Paid`}),(0,_.jsx)(u,{children:`Credit card`}),(0,_.jsx)(u,{className:`text-right`,children:`$250.00`})]}),(0,_.jsxs)(l,{children:[(0,_.jsx)(u,{className:`font-medium`,children:`INV002`}),(0,_.jsx)(u,{children:`Pending`}),(0,_.jsx)(u,{children:`PayPal`}),(0,_.jsx)(u,{className:`text-right`,children:`$150.00`})]}),(0,_.jsxs)(l,{children:[(0,_.jsx)(u,{className:`font-medium`,children:`INV003`}),(0,_.jsx)(u,{children:`Unpaid`}),(0,_.jsx)(u,{children:`Bank transfer`}),(0,_.jsx)(u,{className:`text-right`,children:`$350.00`})]})]})]})}),b=v.story({name:`With Footer`,render:e=>(0,_.jsxs)(g,{...e,children:[(0,_.jsx)(h,{children:(0,_.jsxs)(l,{children:[(0,_.jsx)(p,{children:`Item`}),(0,_.jsx)(p,{className:`text-right`,children:`Qty`}),(0,_.jsx)(p,{className:`text-right`,children:`Price`})]})}),(0,_.jsxs)(f,{children:[(0,_.jsxs)(l,{children:[(0,_.jsx)(u,{children:`Pro plan (monthly)`}),(0,_.jsx)(u,{className:`text-right`,children:`3`}),(0,_.jsx)(u,{className:`text-right`,children:`$60.00`})]}),(0,_.jsxs)(l,{children:[(0,_.jsx)(u,{children:`Extra storage 100 GB`}),(0,_.jsx)(u,{className:`text-right`,children:`1`}),(0,_.jsx)(u,{className:`text-right`,children:`$5.00`})]})]}),(0,_.jsx)(c,{children:(0,_.jsxs)(l,{children:[(0,_.jsx)(u,{colSpan:2,children:`Total`}),(0,_.jsx)(u,{className:`text-right`,children:`$65.00`})]})})]})}),x=v.story({name:`Selectable Rows`,render:e=>(0,_.jsxs)(g,{...e,children:[(0,_.jsx)(h,{children:(0,_.jsxs)(l,{children:[(0,_.jsx)(p,{children:(0,_.jsx)(s,{"aria-label":`Select all`})}),(0,_.jsx)(p,{children:`Email`}),(0,_.jsx)(p,{children:`Status`})]})}),(0,_.jsxs)(f,{children:[(0,_.jsxs)(l,{"data-state":`selected`,children:[(0,_.jsx)(u,{children:(0,_.jsx)(s,{"aria-label":`Select ken@example.com`,defaultChecked:!0})}),(0,_.jsx)(u,{children:`ken@example.com`}),(0,_.jsx)(u,{children:(0,_.jsx)(a,{variant:`secondary`,children:`Active`})})]}),(0,_.jsxs)(l,{children:[(0,_.jsx)(u,{children:(0,_.jsx)(s,{"aria-label":`Select abe@example.com`})}),(0,_.jsx)(u,{children:`abe@example.com`}),(0,_.jsx)(u,{children:(0,_.jsx)(a,{variant:`outline`,children:`Invited`})})]})]})]})}),S=v.story({name:`Empty`,render:e=>(0,_.jsxs)(g,{...e,children:[(0,_.jsx)(h,{children:(0,_.jsxs)(l,{children:[(0,_.jsx)(p,{children:`Invoice`}),(0,_.jsx)(p,{children:`Status`}),(0,_.jsx)(p,{className:`text-right`,children:`Amount`})]})}),(0,_.jsx)(f,{children:(0,_.jsx)(l,{children:(0,_.jsx)(u,{colSpan:3,className:`h-24 text-center text-muted-foreground`,children:`No invoices yet.`})})})]})}),C=[`Default`,`WithFooter`,`SelectableRows`,`EmptyState`],y.input.parameters={...y.input.parameters,docs:{...y.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Default",
  render: (args) => (
    <Table {...args}>
      <TableCaption>Recent invoices</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>Invoice</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Method</TableHead>
          <TableHead className="text-right">Amount</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell className="font-medium">INV001</TableCell>
          <TableCell>Paid</TableCell>
          <TableCell>Credit card</TableCell>
          <TableCell className="text-right">$250.00</TableCell>
        </TableRow>
        <TableRow>
          <TableCell className="font-medium">INV002</TableCell>
          <TableCell>Pending</TableCell>
          <TableCell>PayPal</TableCell>
          <TableCell className="text-right">$150.00</TableCell>
        </TableRow>
        <TableRow>
          <TableCell className="font-medium">INV003</TableCell>
          <TableCell>Unpaid</TableCell>
          <TableCell>Bank transfer</TableCell>
          <TableCell className="text-right">$350.00</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  ),
})`,...y.input.parameters?.docs?.source},description:{story:`Records with a header row and a caption that names the table for screen readers.

@summary to show records that users compare across columns`,...y.input.parameters?.docs?.description}}},b.input.parameters={...b.input.parameters,docs:{...b.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "With Footer",
  render: (args) => (
    <Table {...args}>
      <TableHeader>
        <TableRow>
          <TableHead>Item</TableHead>
          <TableHead className="text-right">Qty</TableHead>
          <TableHead className="text-right">Price</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell>Pro plan (monthly)</TableCell>
          <TableCell className="text-right">3</TableCell>
          <TableCell className="text-right">$60.00</TableCell>
        </TableRow>
        <TableRow>
          <TableCell>Extra storage 100 GB</TableCell>
          <TableCell className="text-right">1</TableCell>
          <TableCell className="text-right">$5.00</TableCell>
        </TableRow>
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell colSpan={2}>Total</TableCell>
          <TableCell className="text-right">$65.00</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  ),
})`,...b.input.parameters?.docs?.source},description:{story:`\`TableFooter\` holds totals or summaries under the body.

@summary when the data needs totals or a summary row`,...b.input.parameters?.docs?.description}}},x.input.parameters={...x.input.parameters,docs:{...x.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Selectable Rows",
  render: (args) => (
    <Table {...args}>
      <TableHeader>
        <TableRow>
          <TableHead>
            <Checkbox aria-label="Select all" />
          </TableHead>
          <TableHead>Email</TableHead>
          <TableHead>Status</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow data-state="selected">
          <TableCell>
            <Checkbox aria-label="Select ken@example.com" defaultChecked />
          </TableCell>
          <TableCell>ken@example.com</TableCell>
          <TableCell>
            <Badge variant="secondary">Active</Badge>
          </TableCell>
        </TableRow>
        <TableRow>
          <TableCell>
            <Checkbox aria-label="Select abe@example.com" />
          </TableCell>
          <TableCell>abe@example.com</TableCell>
          <TableCell>
            <Badge variant="outline">Invited</Badge>
          </TableCell>
        </TableRow>
      </TableBody>
    </Table>
  ),
})`,...x.input.parameters?.docs?.source},description:{story:`Rows the user picked for a bulk action. Set \`data-state="selected"\` on the row to highlight it.

@summary when users pick rows for a bulk action`,...x.input.parameters?.docs?.description}}},S.input.parameters={...S.input.parameters,docs:{...S.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Empty",
  render: (args) => (
    <Table {...args}>
      <TableHeader>
        <TableRow>
          <TableHead>Invoice</TableHead>
          <TableHead>Status</TableHead>
          <TableHead className="text-right">Amount</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell
            colSpan={3}
            className="h-24 text-center text-muted-foreground"
          >
            No invoices yet.
          </TableCell>
        </TableRow>
      </TableBody>
    </Table>
  ),
})`,...S.input.parameters?.docs?.source},description:{story:`A query returned no rows: keep the header and say so in one full-width cell.

@summary when a query returned no rows`,...S.input.parameters?.docs?.description}}}})))()}w();export{y as Default,S as EmptyState,x as SelectableRows,b as WithFooter,C as __namedExportsOrder,v as default};