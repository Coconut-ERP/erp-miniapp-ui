import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{B as t,S as n,V as r,n as i,r as a}from"./iframe-DaeI-I_N.js";import{r as o,t as s}from"./button-BCLSeW1Q.js";import{a as c,d as l,o as u,t as d}from"./field-De0DzjYF.js";import{n as f,t as p}from"./input-CHOCQEe1.js";import{a as m,c as h,i as g,l as _,n as v,o as y,r as b,s as x,t as S}from"./sheet-B4RUaJUr.js";var C,w,T,E,D,O,k,A,j;function M(){return(M=e((()=>{t(),i(),o(),l(),f(),_(),C=n(),r(),{expect:w,screen:T,waitFor:E}=__STORYBOOK_MODULE_TEST__,D=a.meta({title:`UI/Sheet`,component:S,subcomponents:{SheetTrigger:h,SheetContent:b,SheetHeader:y,SheetTitle:x,SheetDescription:g,SheetFooter:m,SheetClose:v},parameters:{docs:{description:{component:`Sheet is a modal panel that slides in from a screen edge (\`side\`: right by default, left, top, bottom).
Use it for secondary content that needs more room than a [Dialog](?path=/docs/ui-dialog--docs) but should
keep the page in view: filters, settings, a record's details, mobile navigation. For a touch panel the user
can swipe away use [Drawer](?path=/docs/ui-drawer--docs). Always give it a \`SheetTitle\`.

@summary a modal side panel for settings, filters or details`}}}}),O=D.story({name:`Default`,render:e=>(0,C.jsxs)(S,{...e,children:[(0,C.jsx)(h,{render:(0,C.jsx)(s,{variant:`outline`}),children:`Edit profile`}),(0,C.jsxs)(b,{children:[(0,C.jsxs)(y,{children:[(0,C.jsx)(x,{children:`Edit profile`}),(0,C.jsx)(g,{children:`Changes are visible to your team after you save.`})]}),(0,C.jsxs)(c,{className:`px-4`,children:[(0,C.jsxs)(d,{children:[(0,C.jsx)(u,{htmlFor:`sheet-default-name`,children:`Name`}),(0,C.jsx)(p,{id:`sheet-default-name`,defaultValue:`Ada Lovelace`})]}),(0,C.jsxs)(d,{children:[(0,C.jsx)(u,{htmlFor:`sheet-default-email`,children:`Email`}),(0,C.jsx)(p,{id:`sheet-default-email`,type:`email`,defaultValue:`ada@example.com`})]})]}),(0,C.jsxs)(m,{children:[(0,C.jsx)(s,{type:`submit`,children:`Save changes`}),(0,C.jsx)(v,{render:(0,C.jsx)(s,{variant:`outline`}),children:`Cancel`})]})]})]}),play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`Edit profile`}));let n=await T.findByRole(`dialog`,{name:`Edit profile`});await E(()=>w(n).toBeVisible()),await t.click(T.getByRole(`button`,{name:`Close`})),await E(()=>w(T.queryByRole(`dialog`)).not.toBeInTheDocument())}}),k=D.story({name:`Sides`,render:e=>(0,C.jsxs)(`div`,{className:`flex gap-2`,children:[(0,C.jsxs)(S,{...e,children:[(0,C.jsx)(h,{render:(0,C.jsx)(s,{variant:`outline`}),children:`Top`}),(0,C.jsx)(b,{side:`top`,children:(0,C.jsxs)(y,{children:[(0,C.jsx)(x,{children:`Top sheet`}),(0,C.jsx)(g,{children:`For a short full-width panel.`})]})})]}),(0,C.jsxs)(S,{...e,children:[(0,C.jsx)(h,{render:(0,C.jsx)(s,{variant:`outline`}),children:`Right`}),(0,C.jsx)(b,{side:`right`,children:(0,C.jsxs)(y,{children:[(0,C.jsx)(x,{children:`Right sheet`}),(0,C.jsx)(g,{children:`For details of the selected item.`})]})})]}),(0,C.jsxs)(S,{...e,children:[(0,C.jsx)(h,{render:(0,C.jsx)(s,{variant:`outline`}),children:`Bottom`}),(0,C.jsx)(b,{side:`bottom`,children:(0,C.jsxs)(y,{children:[(0,C.jsx)(x,{children:`Bottom sheet`}),(0,C.jsx)(g,{children:`For quick actions on small screens.`})]})})]}),(0,C.jsxs)(S,{...e,children:[(0,C.jsx)(h,{render:(0,C.jsx)(s,{variant:`outline`}),children:`Left`}),(0,C.jsx)(b,{side:`left`,children:(0,C.jsxs)(y,{children:[(0,C.jsx)(x,{children:`Left sheet`}),(0,C.jsx)(g,{children:`For navigation menus.`})]})})]})]}),play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`Left`}));let n=await T.findByRole(`dialog`,{name:`Left sheet`});await E(()=>w(n).toBeVisible()),await t.keyboard(`{Escape}`),await E(()=>w(T.queryByRole(`dialog`)).not.toBeInTheDocument())}}),A=D.story({name:`Without Close Button`,render:e=>(0,C.jsxs)(S,{...e,children:[(0,C.jsx)(h,{render:(0,C.jsx)(s,{variant:`outline`}),children:`Filters`}),(0,C.jsxs)(b,{showCloseButton:!1,children:[(0,C.jsxs)(y,{children:[(0,C.jsx)(x,{children:`Filters`}),(0,C.jsx)(g,{children:`Narrow the list of orders.`})]}),(0,C.jsxs)(d,{className:`px-4`,children:[(0,C.jsx)(u,{htmlFor:`sheet-no-close-customer`,children:`Customer`}),(0,C.jsx)(p,{id:`sheet-no-close-customer`,placeholder:`Search customers`})]}),(0,C.jsx)(m,{children:(0,C.jsx)(v,{render:(0,C.jsx)(s,{}),children:`Apply filters`})})]})]}),play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`Filters`}));let n=await T.findByRole(`dialog`,{name:`Filters`});await E(()=>w(n).toBeVisible()),await w(T.queryByRole(`button`,{name:`Close`})).not.toBeInTheDocument(),await t.click(T.getByRole(`button`,{name:`Apply filters`})),await E(()=>w(T.queryByRole(`dialog`)).not.toBeInTheDocument())}}),j=[`Default`,`Sides`,`WithoutCloseButton`],O.input.parameters={...O.input.parameters,docs:{...O.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Default",
  render: (args) => (
    <Sheet {...args}>
      <SheetTrigger render={<Button variant="outline" />}>
        Edit profile
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Edit profile</SheetTitle>
          <SheetDescription>
            Changes are visible to your team after you save.
          </SheetDescription>
        </SheetHeader>
        <FieldGroup className="px-4">
          <Field>
            <FieldLabel htmlFor="sheet-default-name">Name</FieldLabel>
            <Input id="sheet-default-name" defaultValue="Ada Lovelace" />
          </Field>
          <Field>
            <FieldLabel htmlFor="sheet-default-email">Email</FieldLabel>
            <Input
              id="sheet-default-email"
              type="email"
              defaultValue="ada@example.com"
            />
          </Field>
        </FieldGroup>
        <SheetFooter>
          <Button type="submit">Save changes</Button>
          <SheetClose render={<Button variant="outline" />}>Cancel</SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Edit profile" }))
    const sheet = await screen.findByRole("dialog", { name: "Edit profile" })
    await waitFor(() => expect(sheet).toBeVisible())
    await userEvent.click(screen.getByRole("button", { name: "Close" }))
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )
  },
})`,...O.input.parameters?.docs?.source},description:{story:`Edit settings in a panel on the right while the page stays visible. The corner X closes it.

@summary to edit details in a side panel while the page stays visible`,...O.input.parameters?.docs?.description}}},k.input.parameters={...k.input.parameters,docs:{...k.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Sides",
  render: (args) => (
    <div className="flex gap-2">
      <Sheet {...args}>
        <SheetTrigger render={<Button variant="outline" />}>Top</SheetTrigger>
        <SheetContent side="top">
          <SheetHeader>
            <SheetTitle>Top sheet</SheetTitle>
            <SheetDescription>For a short full-width panel.</SheetDescription>
          </SheetHeader>
        </SheetContent>
      </Sheet>
      <Sheet {...args}>
        <SheetTrigger render={<Button variant="outline" />}>Right</SheetTrigger>
        <SheetContent side="right">
          <SheetHeader>
            <SheetTitle>Right sheet</SheetTitle>
            <SheetDescription>
              For details of the selected item.
            </SheetDescription>
          </SheetHeader>
        </SheetContent>
      </Sheet>
      <Sheet {...args}>
        <SheetTrigger render={<Button variant="outline" />}>
          Bottom
        </SheetTrigger>
        <SheetContent side="bottom">
          <SheetHeader>
            <SheetTitle>Bottom sheet</SheetTitle>
            <SheetDescription>
              For quick actions on small screens.
            </SheetDescription>
          </SheetHeader>
        </SheetContent>
      </Sheet>
      <Sheet {...args}>
        <SheetTrigger render={<Button variant="outline" />}>Left</SheetTrigger>
        <SheetContent side="left">
          <SheetHeader>
            <SheetTitle>Left sheet</SheetTitle>
            <SheetDescription>For navigation menus.</SheetDescription>
          </SheetHeader>
        </SheetContent>
      </Sheet>
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Left" }))
    const sheet = await screen.findByRole("dialog", { name: "Left sheet" })
    await waitFor(() => expect(sheet).toBeVisible())
    await userEvent.keyboard("{Escape}")
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )
  },
})`,...k.input.parameters?.docs?.source},description:{story:"Pick the edge by content: `left` for navigation, `right` for details, `top`/`bottom` for short\nfull-width panels such as a banner or quick actions.\n\n@summary to pick the edge by content: left for navigation, right for details",...k.input.parameters?.docs?.description}}},A.input.parameters={...A.input.parameters,docs:{...A.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Without Close Button",
  render: (args) => (
    <Sheet {...args}>
      <SheetTrigger render={<Button variant="outline" />}>Filters</SheetTrigger>
      <SheetContent showCloseButton={false}>
        <SheetHeader>
          <SheetTitle>Filters</SheetTitle>
          <SheetDescription>Narrow the list of orders.</SheetDescription>
        </SheetHeader>
        <Field className="px-4">
          <FieldLabel htmlFor="sheet-no-close-customer">Customer</FieldLabel>
          <Input id="sheet-no-close-customer" placeholder="Search customers" />
        </Field>
        <SheetFooter>
          <SheetClose render={<Button />}>Apply filters</SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Filters" }))
    const sheet = await screen.findByRole("dialog", { name: "Filters" })
    await waitFor(() => expect(sheet).toBeVisible())
    await expect(
      screen.queryByRole("button", { name: "Close" })
    ).not.toBeInTheDocument()
    await userEvent.click(screen.getByRole("button", { name: "Apply filters" }))
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )
  },
})`,...A.input.parameters?.docs?.source},description:{story:`Hide the corner X with \`showCloseButton={false}\` when footer buttons already close the sheet.

@summary when footer buttons already close the sheet`,...A.input.parameters?.docs?.description}}}})))()}M();export{O as Default,k as Sides,A as WithoutCloseButton,j as __namedExportsOrder,D as default};