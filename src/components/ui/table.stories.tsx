import preview from "../../../.storybook/preview"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

/**
 * Table shows records in rows and columns so users can compare values, such as invoices or orders.
 * It is a styled native `<table>` that scrolls horizontally when it does not fit. Sorting, filtering
 * and paging are up to you; add [Pagination](?path=/docs/ui-pagination--docs) below long tables.
 * For a list of rows without columns use [Item](?path=/docs/ui-item--docs).
 *
 * Props: every native `<table>` attribute (plus `className`, merged with the default classes); there are no custom props.
 *
 * @summary rows and columns of records to compare values
 */
const meta = preview.meta({
  title: "UI/Table",
  component: Table,
  subcomponents: {
    TableHeader,
    TableBody,
    TableFooter,
    TableRow,
    TableHead,
    TableCell,
    TableCaption,
  },
})

/**
 * Records with a header row and a caption that names the table for screen readers.
 *
 * @summary to show records that users compare across columns
 */
export const Default = meta.story({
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
})

/**
 * `TableFooter` holds totals or summaries under the body.
 *
 * @summary when the data needs totals or a summary row
 */
export const WithFooter = meta.story({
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
})

/**
 * Rows the user picked for a bulk action. Set `data-state="selected"` on the row to highlight it.
 *
 * @summary when users pick rows for a bulk action
 */
export const SelectableRows = meta.story({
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
})

/**
 * A query returned no rows: keep the header and say so in one full-width cell.
 *
 * @summary when a query returned no rows
 */
export const EmptyState = meta.story({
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
})

// shortcut: Storybook 11.0.3 reads the meta JSDoc only through a default export; drop once CSF factories pick it up
export default meta
