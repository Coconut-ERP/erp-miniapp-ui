import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{B as t,S as n,V as r,n as i,r as a,z as o}from"./iframe-DL2-FMdO.js";import{r as s,t as c}from"./button-7iCSzUEG.js";import{n as l,t as u}from"./input-COZhwcAy.js";import{a as d,d as f,o as p,t as m}from"./field-P1BGnRSD.js";import{n as h,t as g}from"./responsive-dialog-BEfEX_7Z.js";import{n as _,t as v}from"./select-field-Dt98I6X4.js";var y,b,x,S,C,w,T,E,D,O,k,A,j,M;function N(){return(N=e((()=>{t(),i(),y=o(),s(),f(),l(),h(),_(),b=n(),r(),{expect:x,screen:S,waitFor:C}=__STORYBOOK_MODULE_TEST__,w=a.meta({title:`Composed/ResponsiveDialog`,component:g,parameters:{docs:{description:{component:`ResponsiveDialog is a modal for a form or a short task: a centered dialog from 768px up and a bottom
sheet that can be swiped away below. The content stays mounted when the screen size changes, so typed
text is kept. \`footer\` stays in place while the body scrolls.
Use it instead of [Dialog](?path=/docs/ui-dialog--docs) in views that people also open on a phone. To
confirm one action use [ConfirmDialog](?path=/docs/composed-confirmdialog--docs).

@summary a dialog that becomes a swipeable bottom sheet on small screens`}}}}),T=w.story({name:`Default`,args:{trigger:(0,b.jsx)(c,{children:`New supplier`}),title:`New supplier`,description:`Add a supplier to your purchase orders.`,footer:(0,b.jsx)(c,{children:`Save`}),children:(0,b.jsxs)(m,{children:[(0,b.jsx)(p,{htmlFor:`responsive-dialog-name`,children:`Name`}),(0,b.jsx)(u,{id:`responsive-dialog-name`,placeholder:`Acme Ltd.`})]})},play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`New supplier`}));let n=await S.findByRole(`dialog`,{name:`New supplier`});await C(()=>{let e=n.getBoundingClientRect();x(e.width).toBeLessThanOrEqual(448),x(Math.abs(e.top+e.height/2-window.innerHeight/2)).toBeLessThan(2)}),await t.click(S.getByRole(`button`,{name:`Close`})),await C(()=>x(S.queryByRole(`dialog`)).not.toBeInTheDocument())}}),E=w.story({name:`Mobile`,globals:{viewport:{value:`mobile2`,isRotated:!1}},args:{trigger:(0,b.jsx)(c,{children:`New supplier`}),title:`New supplier`,description:`Add a supplier to your purchase orders.`,footer:(0,b.jsx)(c,{children:`Save`}),children:(0,b.jsxs)(d,{children:[(0,b.jsxs)(m,{children:[(0,b.jsx)(p,{htmlFor:`responsive-dialog-mobile`,children:`Name`}),(0,b.jsx)(u,{id:`responsive-dialog-mobile`,placeholder:`Acme Ltd.`})]}),(0,b.jsx)(v,{label:`Payment terms`,placeholder:`Select terms`,items:[{value:`now`,label:`Due on receipt`},{value:`net30`,label:`Net 30`}]})]})},play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`New supplier`}));let n=await S.findByRole(`dialog`,{name:`New supplier`});await C(()=>{let e=n.getBoundingClientRect();x(e.width).toBe(window.innerWidth),x(Math.abs(e.bottom-window.innerHeight)).toBeLessThan(1)}),await x(S.getByRole(`button`,{name:`Close`})).toBeVisible(),await t.type(S.getByLabelText(`Name`),`Acme`);let r=S.getByRole(`combobox`,{name:`Payment terms`});await t.click(r);let i=await S.findByRole(`option`,{name:`Net 30`});await C(()=>x(i).toBeVisible()),await t.click(i),await C(()=>x(r).toHaveTextContent(`Net 30`)),await x(n).toBeVisible(),await x(S.getByLabelText(`Name`)).toHaveValue(`Acme`)}}),D=w.story({name:`Long Form`,globals:{viewport:{value:`mobile2`,isRotated:!1}},args:{trigger:(0,b.jsx)(c,{children:`New order`}),title:`New order`,footer:(0,b.jsx)(c,{children:`Save`}),children:(0,b.jsx)(d,{children:Array.from({length:14},(e,t)=>(0,b.jsxs)(m,{children:[(0,b.jsxs)(p,{htmlFor:`responsive-dialog-line-${t}`,children:[`Line `,t+1]}),(0,b.jsx)(u,{id:`responsive-dialog-line-${t}`})]},t))})},play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`New order`}));let n=await S.findByRole(`dialog`,{name:`New order`}),r=S.getByRole(`button`,{name:`Save`});await C(()=>x(r.getBoundingClientRect().bottom).toBeLessThan(window.innerHeight));let i=n.querySelector(`[data-slot=responsive-dialog-body]`);await x(i.scrollHeight).toBeGreaterThan(i.clientHeight);let a=n.parentElement;a.style.setProperty(`--drawer-keyboard-inset`,`300px`),await C(()=>x(r.getBoundingClientRect().bottom).toBeLessThanOrEqual(window.innerHeight-300)),a.style.removeProperty(`--drawer-keyboard-inset`)}}),O=w.story({name:`Form Submit`,args:{title:`New supplier`},render:function(){let[e,t]=(0,y.useState)(!1),[n,r]=(0,y.useState)(``);return(0,b.jsxs)(`div`,{className:`flex flex-col items-start gap-2`,children:[(0,b.jsx)(g,{title:`New supplier`,trigger:(0,b.jsx)(c,{children:`New supplier`}),open:e,onOpenChange:t,footer:(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(c,{variant:`outline`,onClick:()=>t(!1),children:`Cancel`}),(0,b.jsx)(c,{type:`submit`,form:`supplier-form`,children:`Save`})]}),children:(0,b.jsx)(`form`,{id:`supplier-form`,onSubmit:e=>{e.preventDefault(),r(String(new FormData(e.currentTarget).get(`name`))),t(!1)},children:(0,b.jsxs)(m,{children:[(0,b.jsx)(p,{htmlFor:`supplier-form-name`,children:`Name`}),(0,b.jsx)(u,{id:`supplier-form-name`,name:`name`,required:!0})]})})}),(0,b.jsxs)(`p`,{className:`text-sm text-muted-foreground`,children:[`Saved: `,n]})]})},play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`New supplier`})),await t.type(await S.findByLabelText(`Name`),`Acme`),await t.click(S.getByRole(`button`,{name:`Save`})),await C(()=>x(S.queryByRole(`dialog`)).not.toBeInTheDocument()),await x(e.getByText(`Saved: Acme`)).toBeInTheDocument()}}),k=w.story({name:`Keep Open`,args:{title:`Add note`},render:function(){let[e,t]=(0,y.useState)(!1),[n,r]=(0,y.useState)(``);return(0,b.jsx)(g,{title:`Add note`,trigger:(0,b.jsx)(c,{children:`Add note`}),open:e,onOpenChange:e=>t(e||n!==``),footer:(0,b.jsx)(c,{onClick:()=>{r(``),t(!1)},children:`Save`}),children:(0,b.jsxs)(m,{children:[(0,b.jsx)(p,{htmlFor:`keep-open-note`,children:`Note`}),(0,b.jsx)(u,{id:`keep-open-note`,value:n,onChange:e=>r(e.target.value)})]})})},play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`Add note`}));let n=await S.findByLabelText(`Note`);await t.type(n,`Call back`),await t.keyboard(`{Escape}`),await new Promise(e=>setTimeout(e,600)),await x(S.getByRole(`dialog`)).toBeVisible(),await x(n).toHaveValue(`Call back`),await t.click(S.getByRole(`button`,{name:`Save`})),await C(()=>x(S.queryByRole(`dialog`)).not.toBeInTheDocument())}}),A=w.story({name:`Full Height On Mobile`,globals:{viewport:{value:`mobile2`,isRotated:!1}},args:{trigger:(0,b.jsx)(c,{children:`New supplier`}),title:`New supplier`,sheetHeight:`full`,footer:(0,b.jsx)(c,{children:`Save`}),children:(0,b.jsxs)(m,{children:[(0,b.jsx)(p,{htmlFor:`responsive-dialog-full`,children:`Name`}),(0,b.jsx)(u,{id:`responsive-dialog-full`,placeholder:`Acme Ltd.`})]})},play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`New supplier`}));let n=await S.findByRole(`dialog`,{name:`New supplier`});await C(()=>{let e=n.getBoundingClientRect();x(Math.abs(e.top)).toBeLessThan(1),x(e.height).toBe(window.innerHeight)});let r=S.getByRole(`button`,{name:`Close`});await x(r.getBoundingClientRect().width).toBeGreaterThan(20)}}),j=w.story({name:`Nested`,globals:{viewport:{value:`mobile2`,isRotated:!1}},args:{title:`New supplier`,trigger:(0,b.jsx)(c,{children:`New supplier`})},render:()=>(0,b.jsx)(g,{title:`New supplier`,trigger:(0,b.jsx)(c,{children:`New supplier`}),children:(0,b.jsxs)(d,{children:[(0,b.jsxs)(m,{children:[(0,b.jsx)(p,{htmlFor:`nested-supplier`,children:`Name`}),(0,b.jsx)(u,{id:`nested-supplier`})]}),(0,b.jsx)(g,{title:`Add contact`,trigger:(0,b.jsx)(c,{variant:`outline`,children:`Add contact`}),footer:(0,b.jsx)(c,{children:`Save`}),children:(0,b.jsxs)(m,{children:[(0,b.jsx)(p,{htmlFor:`nested-contact`,children:`Email`}),(0,b.jsx)(u,{id:`nested-contact`,type:`email`})]})})]})}),play:async({canvas:e,userEvent:t})=>{await C(()=>x(window.innerWidth).toBeLessThan(768)),await t.click(e.getByRole(`button`,{name:`New supplier`}));let n=await S.findByRole(`dialog`,{name:`New supplier`});await t.type(S.getByLabelText(`Name`),`Acme`),await C(()=>x(Math.abs(n.getBoundingClientRect().bottom-window.innerHeight)).toBeLessThan(1));let{width:r,height:i}=n.getBoundingClientRect();await t.click(S.getByRole(`button`,{name:`Add contact`}));let a=await S.findByRole(`dialog`,{name:`Add contact`});await new Promise(e=>setTimeout(e,600));let o=document.querySelectorAll(`[data-slot=drawer-overlay]`);await x(o).toHaveLength(2),await x(o[1]).toBeVisible(),await x(n.compareDocumentPosition(o[1])&Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy(),await x(n.getBoundingClientRect().width).toBeCloseTo(r,0),await x(n.getBoundingClientRect().height).toBeCloseTo(i,0),await x(n.querySelector(`[data-slot=drawer-content]`)).toHaveStyle({opacity:`1`}),await t.keyboard(`{Escape}`),await C(()=>x(a).not.toBeInTheDocument()),await x(S.getByLabelText(`Name`)).toHaveValue(`Acme`)}}),M=[`Default`,`Mobile`,`LongForm`,`FormSubmit`,`KeepOpen`,`FullHeightOnMobile`,`Nested`],T.input.parameters={...T.input.parameters,docs:{...T.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Default",
  args: {
    trigger: <Button>New supplier</Button>,
    title: "New supplier",
    description: "Add a supplier to your purchase orders.",
    footer: <Button>Save</Button>,
    children: (
      <Field>
        <FieldLabel htmlFor="responsive-dialog-name">Name</FieldLabel>
        <Input id="responsive-dialog-name" placeholder="Acme Ltd." />
      </Field>
    ),
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "New supplier" }))
    const dialog = await screen.findByRole("dialog", { name: "New supplier" })
    await waitFor(() => {
      const box = dialog.getBoundingClientRect()
      expect(box.width).toBeLessThanOrEqual(448)
      expect(
        Math.abs(box.top + box.height / 2 - window.innerHeight / 2)
      ).toBeLessThan(2)
    })
    await userEvent.click(screen.getByRole("button", { name: "Close" }))
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )
  },
})`,...T.input.parameters?.docs?.source},description:{story:"From 768px up: a centered box with an X button and the buttons at the right. Without `open` the\n`trigger` opens it.\n\n@summary for a form or a short task in a modal",...T.input.parameters?.docs?.description}}},E.input.parameters={...E.input.parameters,docs:{...E.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Mobile",
  globals: { viewport: { value: "mobile2", isRotated: false } },
  args: {
    trigger: <Button>New supplier</Button>,
    title: "New supplier",
    description: "Add a supplier to your purchase orders.",
    footer: <Button>Save</Button>,
    children: (
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="responsive-dialog-mobile">Name</FieldLabel>
          <Input id="responsive-dialog-mobile" placeholder="Acme Ltd." />
        </Field>
        <SelectField
          label="Payment terms"
          placeholder="Select terms"
          items={[
            { value: "now", label: "Due on receipt" },
            { value: "net30", label: "Net 30" },
          ]}
        />
      </FieldGroup>
    ),
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "New supplier" }))
    const dialog = await screen.findByRole("dialog", { name: "New supplier" })
    await waitFor(() => {
      const box = dialog.getBoundingClientRect()
      expect(box.width).toBe(window.innerWidth)
      expect(Math.abs(box.bottom - window.innerHeight)).toBeLessThan(1)
    })
    // for screen readers and keyboards the sheet has a close button too
    await expect(screen.getByRole("button", { name: "Close" })).toBeVisible()
    await userEvent.type(screen.getByLabelText("Name"), "Acme")
    const terms = screen.getByRole("combobox", { name: "Payment terms" })
    await userEvent.click(terms)
    const option = await screen.findByRole("option", { name: "Net 30" })
    await waitFor(() => expect(option).toBeVisible())
    await userEvent.click(option)
    await waitFor(() => expect(terms).toHaveTextContent("Net 30"))
    await expect(dialog).toBeVisible()
    await expect(screen.getByLabelText("Name")).toHaveValue("Acme")
  },
})`,...E.input.parameters?.docs?.source},description:{story:`Below 768px: a sheet on the bottom edge with a grab bar. A \`SelectField\` inside opens as its own sheet
on top.

@summary on small screens, where the dialog opens as a bottom sheet`,...E.input.parameters?.docs?.description}}},D.input.parameters={...D.input.parameters,docs:{...D.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Long Form",
  globals: { viewport: { value: "mobile2", isRotated: false } },
  args: {
    trigger: <Button>New order</Button>,
    title: "New order",
    footer: <Button>Save</Button>,
    children: (
      <FieldGroup>
        {Array.from({ length: 14 }, (_, i) => (
          <Field key={i}>
            <FieldLabel htmlFor={\`responsive-dialog-line-\${i}\`}>
              Line {i + 1}
            </FieldLabel>
            <Input id={\`responsive-dialog-line-\${i}\`} />
          </Field>
        ))}
      </FieldGroup>
    ),
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "New order" }))
    const dialog = await screen.findByRole("dialog", { name: "New order" })
    const save = screen.getByRole("button", { name: "Save" })
    await waitFor(() =>
      expect(save.getBoundingClientRect().bottom).toBeLessThan(
        window.innerHeight
      )
    )
    const body = dialog.querySelector("[data-slot=responsive-dialog-body]")!
    await expect(body.scrollHeight).toBeGreaterThan(body.clientHeight)
    // Base UI sets this on the viewport while a software keyboard is open
    const viewport = dialog.parentElement!
    viewport.style.setProperty("--drawer-keyboard-inset", "300px")
    await waitFor(() =>
      expect(save.getBoundingClientRect().bottom).toBeLessThanOrEqual(
        window.innerHeight - 300
      )
    )
    viewport.style.removeProperty("--drawer-keyboard-inset")
  },
})`,...D.input.parameters?.docs?.source},description:{story:`A body taller than the screen scrolls; the title and the footer stay in place. While the on-screen
keyboard is open the footer sits above it.

@summary for a form taller than the screen`,...D.input.parameters?.docs?.description}}},O.input.parameters={...O.input.parameters,docs:{...O.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Form Submit",
  args: { title: "New supplier" },
  render: function FormSubmitRender() {
    const [open, setOpen] = useState(false)
    const [saved, setSaved] = useState("")
    return (
      <div className="flex flex-col items-start gap-2">
        <ResponsiveDialog
          title="New supplier"
          trigger={<Button>New supplier</Button>}
          open={open}
          onOpenChange={setOpen}
          footer={
            <>
              <Button variant="outline" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" form="supplier-form">
                Save
              </Button>
            </>
          }
        >
          <form
            id="supplier-form"
            onSubmit={(event) => {
              event.preventDefault()
              setSaved(String(new FormData(event.currentTarget).get("name")))
              setOpen(false)
            }}
          >
            <Field>
              <FieldLabel htmlFor="supplier-form-name">Name</FieldLabel>
              <Input id="supplier-form-name" name="name" required />
            </Field>
          </form>
        </ResponsiveDialog>
        <p className="text-sm text-muted-foreground">Saved: {saved}</p>
      </div>
    )
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "New supplier" }))
    await userEvent.type(await screen.findByLabelText("Name"), "Acme")
    await userEvent.click(screen.getByRole("button", { name: "Save" }))
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )
    await expect(canvas.getByText("Saved: Acme")).toBeInTheDocument()
  },
})`,...O.input.parameters?.docs?.source},description:{story:"The footer sits outside a form in the body: give the form an `id` and point the submit button at it\nwith `form`. Own `open` to close after saving.\n\n@summary for a form whose submit button is in the footer",...O.input.parameters?.docs?.description}}},k.input.parameters={...k.input.parameters,docs:{...k.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Keep Open",
  args: { title: "Add note" },
  render: function KeepOpenRender() {
    const [open, setOpen] = useState(false)
    const [note, setNote] = useState("")
    return (
      <ResponsiveDialog
        title="Add note"
        trigger={<Button>Add note</Button>}
        open={open}
        onOpenChange={(next) => setOpen(next || note !== "")}
        footer={
          <Button
            onClick={() => {
              setNote("")
              setOpen(false)
            }}
          >
            Save
          </Button>
        }
      >
        <Field>
          <FieldLabel htmlFor="keep-open-note">Note</FieldLabel>
          <Input
            id="keep-open-note"
            value={note}
            onChange={(event) => setNote(event.target.value)}
          />
        </Field>
      </ResponsiveDialog>
    )
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Add note" }))
    const note = await screen.findByLabelText("Note")
    await userEvent.type(note, "Call back")
    await userEvent.keyboard("{Escape}")
    // long enough for a closing dialog to be gone
    await new Promise((resolve) => setTimeout(resolve, 600))
    await expect(screen.getByRole("dialog")).toBeVisible()
    await expect(note).toHaveValue("Call back")
    await userEvent.click(screen.getByRole("button", { name: "Save" }))
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )
  },
})`,...k.input.parameters?.docs?.source},description:{story:"Escape, a swipe, a press outside and the X button all call `onOpenChange(false)`. Keep `open` true\nthere to hold the dialog, such as while typed text is not saved.\n\n@summary to stop the dialog from closing over unsaved text",...k.input.parameters?.docs?.description}}},A.input.parameters={...A.input.parameters,docs:{...A.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Full Height On Mobile",
  globals: { viewport: { value: "mobile2", isRotated: false } },
  args: {
    trigger: <Button>New supplier</Button>,
    title: "New supplier",
    sheetHeight: "full",
    footer: <Button>Save</Button>,
    children: (
      <Field>
        <FieldLabel htmlFor="responsive-dialog-full">Name</FieldLabel>
        <Input id="responsive-dialog-full" placeholder="Acme Ltd." />
      </Field>
    ),
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "New supplier" }))
    const dialog = await screen.findByRole("dialog", { name: "New supplier" })
    await waitFor(() => {
      const box = dialog.getBoundingClientRect()
      expect(Math.abs(box.top)).toBeLessThan(1)
      expect(box.height).toBe(window.innerHeight)
    })
    const close = screen.getByRole("button", { name: "Close" })
    await expect(close.getBoundingClientRect().width).toBeGreaterThan(20)
  },
})`,...A.input.parameters?.docs?.source},description:{story:'`sheetHeight` fixes the height of the mobile sheet: `"full"` for the whole screen, or a CSS height such\nas `"60dvh"`. A full sheet leaves no backdrop to tap, so it shows the X button.\n\n@summary for a task that needs the whole screen on mobile',...A.input.parameters?.docs?.description}}},j.input.parameters={...j.input.parameters,docs:{...j.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Nested",
  globals: { viewport: { value: "mobile2", isRotated: false } },
  args: { title: "New supplier", trigger: <Button>New supplier</Button> },
  render: () => (
    <ResponsiveDialog
      title="New supplier"
      trigger={<Button>New supplier</Button>}
    >
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="nested-supplier">Name</FieldLabel>
          <Input id="nested-supplier" />
        </Field>
        <ResponsiveDialog
          title="Add contact"
          trigger={<Button variant="outline">Add contact</Button>}
          footer={<Button>Save</Button>}
        >
          <Field>
            <FieldLabel htmlFor="nested-contact">Email</FieldLabel>
            <Input id="nested-contact" type="email" />
          </Field>
        </ResponsiveDialog>
      </FieldGroup>
    </ResponsiveDialog>
  ),
  play: async ({ canvas, userEvent }) => {
    await waitFor(() => expect(window.innerWidth).toBeLessThan(768))
    await userEvent.click(canvas.getByRole("button", { name: "New supplier" }))
    const parent = await screen.findByRole("dialog", { name: "New supplier" })
    await userEvent.type(screen.getByLabelText("Name"), "Acme")
    await waitFor(() =>
      expect(
        Math.abs(parent.getBoundingClientRect().bottom - window.innerHeight)
      ).toBeLessThan(1)
    )
    const { width, height } = parent.getBoundingClientRect()
    await userEvent.click(screen.getByRole("button", { name: "Add contact" }))
    const child = await screen.findByRole("dialog", { name: "Add contact" })
    // the child's own backdrop lies over the parent, which keeps its size and content
    await new Promise((resolve) => setTimeout(resolve, 600))
    const overlays = document.querySelectorAll("[data-slot=drawer-overlay]")
    await expect(overlays).toHaveLength(2)
    await expect(overlays[1]).toBeVisible()
    await expect(
      parent.compareDocumentPosition(overlays[1]) &
        Node.DOCUMENT_POSITION_FOLLOWING
    ).toBeTruthy()
    await expect(parent.getBoundingClientRect().width).toBeCloseTo(width, 0)
    await expect(parent.getBoundingClientRect().height).toBeCloseTo(height, 0)
    await expect(
      parent.querySelector("[data-slot=drawer-content]")
    ).toHaveStyle({ opacity: "1" })
    await userEvent.keyboard("{Escape}")
    await waitFor(() => expect(child).not.toBeInTheDocument())
    await expect(screen.getByLabelText("Name")).toHaveValue("Acme")
  },
})`,...j.input.parameters?.docs?.source},description:{story:`A second dialog opened from inside the first one. On small screens it is a sheet on top, which dims
the first one; closing it leaves what was typed there.

@summary a short side task from inside a form`,...j.input.parameters?.docs?.description}}}})))()}N();export{T as Default,O as FormSubmit,A as FullHeightOnMobile,k as KeepOpen,D as LongForm,E as Mobile,j as Nested,M as __namedExportsOrder,w as default};