import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{B as t,S as n,V as r,n as i,r as a}from"./iframe-DaeI-I_N.js";import{r as o,t as s}from"./button-BCLSeW1Q.js";import{a as c,d as l,o as u,t as d}from"./field-De0DzjYF.js";import{n as f,t as p}from"./input-CHOCQEe1.js";import{a as m,c as h,i as g,l as _,n as v,o as y,r as b,s as x,t as S}from"./dialog-e--GoOz_.js";var C,w,T,E,D,O,k,A,j,M;function N(){return(N=e((()=>{t(),i(),o(),_(),l(),f(),C=n(),r(),{expect:w,screen:T,waitFor:E}=__STORYBOOK_MODULE_TEST__,D=a.meta({title:`UI/Dialog`,component:S,subcomponents:{DialogTrigger:h,DialogContent:b,DialogHeader:y,DialogTitle:x,DialogDescription:g,DialogFooter:m,DialogClose:v},parameters:{docs:{description:{component:"Dialog opens a modal window over the page for a focused task the user can cancel: edit a record,\nfill a short form, read details. Compose `Dialog` > `DialogTrigger` + `DialogContent` with\n`DialogHeader` (`DialogTitle`, `DialogDescription`) and `DialogFooter`. Always give it a `DialogTitle`.\nTo confirm a destructive or irreversible action use [Alert Dialog](?path=/docs/ui-alert-dialog--docs);\nfor a panel from a screen edge use [Sheet](?path=/docs/ui-sheet--docs) or, on touch,\n[Drawer](?path=/docs/ui-drawer--docs); for small non-modal content next to a control use\n[Popover](?path=/docs/ui-popover--docs).\n\n@summary a modal window for a focused task the user can cancel"}}}}),O=D.story({name:`Default`,render:e=>(0,C.jsxs)(S,{...e,children:[(0,C.jsx)(h,{render:(0,C.jsx)(s,{variant:`outline`}),children:`Share project`}),(0,C.jsxs)(b,{children:[(0,C.jsxs)(y,{children:[(0,C.jsx)(x,{children:`Share project`}),(0,C.jsx)(g,{children:`Anyone with the link can view this project.`})]}),(0,C.jsxs)(m,{children:[(0,C.jsx)(v,{render:(0,C.jsx)(s,{variant:`outline`}),children:`Cancel`}),(0,C.jsx)(s,{children:`Copy link`})]})]})]}),play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`Share project`}));let n=await T.findByRole(`dialog`,{name:`Share project`});await E(()=>w(n).toBeVisible()),await t.click(T.getByRole(`button`,{name:`Close`})),await E(()=>w(T.queryByRole(`dialog`)).not.toBeInTheDocument())}}),k=D.story({name:`With Form`,render:e=>(0,C.jsxs)(S,{...e,children:[(0,C.jsx)(h,{render:(0,C.jsx)(s,{variant:`outline`}),children:`Edit profile`}),(0,C.jsxs)(b,{children:[(0,C.jsxs)(y,{children:[(0,C.jsx)(x,{children:`Edit profile`}),(0,C.jsx)(g,{children:`Changes are visible to your team after you save.`})]}),(0,C.jsxs)(c,{children:[(0,C.jsxs)(d,{children:[(0,C.jsx)(u,{htmlFor:`dialog-form-name`,children:`Name`}),(0,C.jsx)(p,{id:`dialog-form-name`,defaultValue:`Ada Lovelace`})]}),(0,C.jsxs)(d,{children:[(0,C.jsx)(u,{htmlFor:`dialog-form-username`,children:`Username`}),(0,C.jsx)(p,{id:`dialog-form-username`,defaultValue:`@ada`})]})]}),(0,C.jsxs)(m,{children:[(0,C.jsx)(v,{render:(0,C.jsx)(s,{variant:`outline`}),children:`Cancel`}),(0,C.jsx)(s,{type:`submit`,children:`Save changes`})]})]})]}),play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`Edit profile`}));let n=await T.findByLabelText(`Name`);await E(()=>w(n).toBeVisible()),await w(n).toHaveValue(`Ada Lovelace`),await t.click(T.getByRole(`button`,{name:`Cancel`})),await E(()=>w(T.queryByRole(`dialog`)).not.toBeInTheDocument())}}),A=D.story({name:`Footer Close Button`,render:e=>(0,C.jsxs)(S,{...e,children:[(0,C.jsx)(h,{render:(0,C.jsx)(s,{variant:`outline`}),children:`View release notes`}),(0,C.jsxs)(b,{children:[(0,C.jsxs)(y,{children:[(0,C.jsx)(x,{children:`Release notes`}),(0,C.jsx)(g,{children:`Version 2.4 adds dark mode and faster search.`})]}),(0,C.jsx)(m,{showCloseButton:!0})]})]}),play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`View release notes`}));let n=await T.findByRole(`dialog`,{name:`Release notes`});await E(()=>w(n).toBeVisible()),await t.click(T.getAllByRole(`button`,{name:`Close`})[0]),await E(()=>w(T.queryByRole(`dialog`)).not.toBeInTheDocument())}}),j=D.story({name:`Without Close Button`,render:e=>(0,C.jsxs)(S,{...e,children:[(0,C.jsx)(h,{render:(0,C.jsx)(s,{variant:`outline`}),children:`Rename file`}),(0,C.jsxs)(b,{showCloseButton:!1,children:[(0,C.jsxs)(y,{children:[(0,C.jsx)(x,{children:`Rename file`}),(0,C.jsx)(g,{children:`The new name applies to every shared link.`})]}),(0,C.jsxs)(d,{children:[(0,C.jsx)(u,{htmlFor:`dialog-no-close-name`,children:`File name`}),(0,C.jsx)(p,{id:`dialog-no-close-name`,defaultValue:`report.pdf`})]}),(0,C.jsxs)(m,{children:[(0,C.jsx)(v,{render:(0,C.jsx)(s,{variant:`outline`}),children:`Cancel`}),(0,C.jsx)(s,{children:`Rename`})]})]})]}),play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`Rename file`}));let n=await T.findByRole(`dialog`,{name:`Rename file`});await E(()=>w(n).toBeVisible()),await w(T.queryByRole(`button`,{name:`Close`})).not.toBeInTheDocument(),await t.keyboard(`{Escape}`),await E(()=>w(T.queryByRole(`dialog`)).not.toBeInTheDocument())}}),M=[`Default`,`WithForm`,`FooterCloseButton`,`WithoutCloseButton`],O.input.parameters={...O.input.parameters,docs:{...O.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Default",
  render: (args) => (
    <Dialog {...args}>
      <DialogTrigger render={<Button variant="outline" />}>
        Share project
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Share project</DialogTitle>
          <DialogDescription>
            Anyone with the link can view this project.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose render={<Button variant="outline" />}>
            Cancel
          </DialogClose>
          <Button>Copy link</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Share project" }))
    const dialog = await screen.findByRole("dialog", { name: "Share project" })
    await waitFor(() => expect(dialog).toBeVisible())
    await userEvent.click(screen.getByRole("button", { name: "Close" }))
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )
  },
})`,...O.input.parameters?.docs?.source},description:{story:`A short task in a modal, opened from a Button. The corner X and Escape close it without saving.

@summary for a short task that needs the user's full attention`,...O.input.parameters?.docs?.description}}},k.input.parameters={...k.input.parameters,docs:{...k.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "With Form",
  render: (args) => (
    <Dialog {...args}>
      <DialogTrigger render={<Button variant="outline" />}>
        Edit profile
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit profile</DialogTitle>
          <DialogDescription>
            Changes are visible to your team after you save.
          </DialogDescription>
        </DialogHeader>
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="dialog-form-name">Name</FieldLabel>
            <Input id="dialog-form-name" defaultValue="Ada Lovelace" />
          </Field>
          <Field>
            <FieldLabel htmlFor="dialog-form-username">Username</FieldLabel>
            <Input id="dialog-form-username" defaultValue="@ada" />
          </Field>
        </FieldGroup>
        <DialogFooter>
          <DialogClose render={<Button variant="outline" />}>
            Cancel
          </DialogClose>
          <Button type="submit">Save changes</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Edit profile" }))
    const name = await screen.findByLabelText("Name")
    await waitFor(() => expect(name).toBeVisible())
    await expect(name).toHaveValue("Ada Lovelace")
    await userEvent.click(screen.getByRole("button", { name: "Cancel" }))
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )
  },
})`,...k.input.parameters?.docs?.source},description:{story:"Edit a few fields without leaving the page. Put the inputs in a `Field` with a `FieldLabel`.\n\n@summary to edit a few fields without leaving the page",...k.input.parameters?.docs?.description}}},A.input.parameters={...A.input.parameters,docs:{...A.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Footer Close Button",
  render: (args) => (
    <Dialog {...args}>
      <DialogTrigger render={<Button variant="outline" />}>
        View release notes
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Release notes</DialogTitle>
          <DialogDescription>
            Version 2.4 adds dark mode and faster search.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter showCloseButton />
      </DialogContent>
    </Dialog>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: "View release notes" })
    )
    const dialog = await screen.findByRole("dialog", { name: "Release notes" })
    await waitFor(() => expect(dialog).toBeVisible())
    // the footer Close comes before the corner X in the DOM
    await userEvent.click(screen.getAllByRole("button", { name: "Close" })[0])
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )
  },
})`,...A.input.parameters?.docs?.source},description:{story:"Read-only content needs no primary action: `showCloseButton` on `DialogFooter` adds a Close button.\n\n@summary for read-only content that needs no primary action",...A.input.parameters?.docs?.description}}},j.input.parameters={...j.input.parameters,docs:{...j.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Without Close Button",
  render: (args) => (
    <Dialog {...args}>
      <DialogTrigger render={<Button variant="outline" />}>
        Rename file
      </DialogTrigger>
      <DialogContent showCloseButton={false}>
        <DialogHeader>
          <DialogTitle>Rename file</DialogTitle>
          <DialogDescription>
            The new name applies to every shared link.
          </DialogDescription>
        </DialogHeader>
        <Field>
          <FieldLabel htmlFor="dialog-no-close-name">File name</FieldLabel>
          <Input id="dialog-no-close-name" defaultValue="report.pdf" />
        </Field>
        <DialogFooter>
          <DialogClose render={<Button variant="outline" />}>
            Cancel
          </DialogClose>
          <Button>Rename</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Rename file" }))
    const dialog = await screen.findByRole("dialog", { name: "Rename file" })
    await waitFor(() => expect(dialog).toBeVisible())
    await expect(
      screen.queryByRole("button", { name: "Close" })
    ).not.toBeInTheDocument()
    await userEvent.keyboard("{Escape}")
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )
  },
})`,...j.input.parameters?.docs?.source},description:{story:`Hide the corner X with \`showCloseButton={false}\` when the footer already offers a way out.
Escape still closes the dialog.

@summary when the footer already offers the way out`,...j.input.parameters?.docs?.description}}}})))()}N();export{O as Default,A as FooterCloseButton,k as WithForm,j as WithoutCloseButton,M as __namedExportsOrder,D as default};