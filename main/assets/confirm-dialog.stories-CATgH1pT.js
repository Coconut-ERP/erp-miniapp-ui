import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{B as n,S as r,V as i,n as a,r as o,z as s}from"./iframe-kAvd67qV.js";import{a as c,t as l}from"./lucide-react-CL9LHT-7.js";import{r as u,t as d}from"./button-BAlMaQ4r.js";import{n as f,t as p}from"./input--s4UZLU1.js";import{n as m,t as h}from"./spinner-DBebb5zE.js";import{a as g,d as _,i as v,l as y,n as b,o as x,r as S,s as C,t as w,u as T}from"./alert-dialog-DI809C3Z.js";function E({title:e,description:t,confirmLabel:n,cancelLabel:r,destructive:i,confirmDisabled:a,loading:o,onConfirm:s,trigger:l,open:u,onOpenChange:d,showCloseButton:f,closeLabel:p=`Close`,children:m,className:_}){let[E,k]=D.useState(!1),[A,j]=D.useState(!1),M=o||A,N=u??E,P=e=>{u===void 0&&k(e),d?.(e)};return(0,O.jsxs)(w,{open:N,onOpenChange:e=>M&&!e?void 0:P(e),children:[l&&(0,O.jsx)(T,{render:l}),(0,O.jsxs)(v,{className:_,children:[(0,O.jsxs)(C,{children:[(0,O.jsx)(y,{children:e}),t!==void 0&&(0,O.jsx)(g,{children:t})]}),m,(0,O.jsxs)(x,{children:[(0,O.jsx)(S,{disabled:M,children:r}),(0,O.jsxs)(b,{variant:i?`destructive`:`default`,disabled:a||M,onClick:async()=>{let e=s();if(!e)return P(!1);j(!0);try{await e,P(!1)}catch{}finally{j(!1)}},children:[M&&(0,O.jsx)(h,{"data-icon":`inline-start`}),n]})]}),f&&(0,O.jsxs)(S,{variant:`ghost`,size:`icon-sm`,className:`absolute top-2 right-2`,disabled:M,children:[(0,O.jsx)(c,{}),(0,O.jsx)(`span`,{className:`sr-only`,children:p})]})]})]})}var D,O;function k(){return(k=t((()=>{D=e(s(),1),l(),_(),m(),O=r()})))()}function A(e){let[t,n]=(0,j.useState)(``);return(0,M.jsx)(E,{...e,confirmDisabled:t!==`website`,children:(0,M.jsx)(p,{"aria-label":`Project name`,placeholder:`website`,value:t,onChange:e=>n(e.target.value)})})}var j,M,N,P,F,I,L,R,z,B,V,H,U,W,G;function K(){return(K=t((()=>{n(),a(),j=s(),u(),f(),k(),M=r(),i(),{expect:N,fn:P,screen:F,waitFor:I}=__STORYBOOK_MODULE_TEST__,L=o.meta({title:`Composed/ConfirmDialog`,component:E,parameters:{docs:{description:{component:"ConfirmDialog renders an AlertDialog with a title, description, Cancel and Confirm. `onConfirm`\nmay return a Promise: the dialog shows a spinner, blocks its buttons and closes once it resolves,\nor stays open if it rejects. Open it with `trigger`, or own it with `open`/`onOpenChange`.\nUse when the user must confirm one action; for custom layouts use\n[AlertDialog](?path=/docs/ui-alert-dialog--docs).\n\n@summary a confirm or cancel dialog before an irreversible action"}}}}),R=()=>I(()=>N(F.queryByRole(`alertdialog`)).not.toBeInTheDocument()),z=L.story({name:`Default`,args:{trigger:(0,M.jsx)(d,{variant:`outline`,children:`Reset settings`}),title:`Reset all settings?`,description:`Your preferences return to their defaults. Your projects are not affected.`,confirmLabel:`Reset`,cancelLabel:`Cancel`,onConfirm:P()},play:async({canvas:e,userEvent:t,args:n})=>{await t.click(e.getByRole(`button`,{name:`Reset settings`}));let r=await F.findByRole(`alertdialog`);await I(()=>N(r).toBeVisible()),await t.click(F.getByRole(`button`,{name:`Reset`})),await N(n.onConfirm).toHaveBeenCalledTimes(1),await R()}}),B=L.story({name:`Destructive`,args:{trigger:(0,M.jsx)(d,{variant:`destructive`,children:`Delete project`}),title:`Delete “website”?`,description:`This permanently deletes the project and its 24 files. Type its name to confirm.`,confirmLabel:`Delete`,cancelLabel:`Cancel`,destructive:!0,onConfirm:P()},render:e=>(0,M.jsx)(A,{...e}),play:async({canvas:e,userEvent:t,args:n})=>{await t.click(e.getByRole(`button`,{name:`Delete project`})),await I(()=>N(F.getByRole(`alertdialog`)).toBeVisible());let r=F.getByRole(`button`,{name:`Delete`});await N(r).toBeDisabled(),await t.type(F.getByRole(`textbox`,{name:`Project name`}),`website`),await N(r).toBeEnabled(),await t.click(F.getByRole(`button`,{name:`Cancel`})),await R(),await N(n.onConfirm).not.toHaveBeenCalled()}}),V=L.story({name:`Async Confirm`,args:{trigger:(0,M.jsx)(d,{variant:`outline`,children:`Archive project`}),title:`Archive this project?`,description:`It moves to the archive and becomes read-only.`,confirmLabel:`Archive`,cancelLabel:`Cancel`,onConfirm:P(()=>new Promise(e=>setTimeout(e,500)))},play:async({canvas:e,userEvent:t,args:n})=>{await t.click(e.getByRole(`button`,{name:`Archive project`})),await I(()=>N(F.getByRole(`alertdialog`)).toBeVisible()),await t.click(F.getByRole(`button`,{name:`Archive`})),await N(n.onConfirm).toHaveBeenCalledTimes(1),await N(await F.findByRole(`status`,{name:`Loading`})).toBeInTheDocument(),await N(F.getByRole(`button`,{name:`Cancel`})).toBeDisabled(),await R()}}),H=L.story({name:`Rejected Confirm`,args:{trigger:(0,M.jsx)(d,{variant:`outline`,children:`Publish site`}),title:`Publish the site?`,description:`The current draft goes live for every visitor.`,confirmLabel:`Publish`,cancelLabel:`Cancel`,onConfirm:P(()=>new Promise((e,t)=>setTimeout(()=>t(Error(`Network error`)),300)))},play:async({canvas:e,userEvent:t,args:n})=>{await t.click(e.getByRole(`button`,{name:`Publish site`})),await I(()=>N(F.getByRole(`alertdialog`)).toBeVisible());let r=F.getByRole(`button`,{name:`Publish`});await t.click(r),await N(n.onConfirm).toHaveBeenCalledTimes(1),await I(()=>N(r).toBeEnabled()),await N(F.getByRole(`alertdialog`)).toBeVisible(),await N(F.queryByRole(`status`,{name:`Loading`})).not.toBeInTheDocument()}}),U=L.story({name:`Controlled`,args:{title:`Discard changes?`,description:`Your unsaved edits are lost.`,confirmLabel:`Discard`,cancelLabel:`Keep editing`,destructive:!0,onConfirm:P(),onOpenChange:P()},render:function(e){let[t,n]=(0,j.useState)(!1);return(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)(d,{variant:`outline`,onClick:()=>n(!0),children:`Close editor`}),(0,M.jsx)(E,{...e,open:t,onOpenChange:t=>{n(t),e.onOpenChange?.(t)}})]})},play:async({canvas:e,userEvent:t,args:n})=>{await t.click(e.getByRole(`button`,{name:`Close editor`})),await I(()=>N(F.getByRole(`alertdialog`)).toBeVisible()),await t.click(F.getByRole(`button`,{name:`Discard`})),await N(n.onConfirm).toHaveBeenCalledTimes(1),await N(n.onOpenChange).toHaveBeenCalledWith(!1),await R()}}),W=L.story({name:`With Close Button`,args:{trigger:(0,M.jsx)(d,{variant:`outline`,children:`Leave team`}),title:`Leave “Design”?`,description:`You lose access to its projects until someone invites you again.`,confirmLabel:`Leave`,cancelLabel:`Cancel`,showCloseButton:!0,onConfirm:P()},play:async({canvas:e,userEvent:t,args:n})=>{await t.click(e.getByRole(`button`,{name:`Leave team`})),await I(()=>N(F.getByRole(`alertdialog`)).toBeVisible()),await t.click(F.getByRole(`button`,{name:`Close`})),await R(),await N(n.onConfirm).not.toHaveBeenCalled()}}),G=[`Default`,`Destructive`,`AsyncConfirm`,`RejectedConfirm`,`Controlled`,`WithCloseButton`],z.input.parameters={...z.input.parameters,docs:{...z.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Default",
  args: {
    trigger: <Button variant="outline">Reset settings</Button>,
    title: "Reset all settings?",
    description:
      "Your preferences return to their defaults. Your projects are not affected.",
    confirmLabel: "Reset",
    cancelLabel: "Cancel",
    onConfirm: fn(),
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: "Reset settings" })
    )
    const dialog = await screen.findByRole("alertdialog")
    await waitFor(() => expect(dialog).toBeVisible())
    await userEvent.click(screen.getByRole("button", { name: "Reset" }))
    await expect(args.onConfirm).toHaveBeenCalledTimes(1)
    await waitClosed()
  },
})`,...z.input.parameters?.docs?.source},description:{story:"The `trigger` opens the dialog; Confirm calls `onConfirm` and closes it.\n\n@summary to confirm a change from a button",...z.input.parameters?.docs?.description}}},B.input.parameters={...B.input.parameters,docs:{...B.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Destructive",
  args: {
    trigger: <Button variant="destructive">Delete project</Button>,
    title: "Delete “website”?",
    description:
      "This permanently deletes the project and its 24 files. Type its name to confirm.",
    confirmLabel: "Delete",
    cancelLabel: "Cancel",
    destructive: true,
    onConfirm: fn(),
  },
  render: (args) => <DeleteProject {...args} />,
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: "Delete project" })
    )
    await waitFor(() => expect(screen.getByRole("alertdialog")).toBeVisible())
    const confirm = screen.getByRole("button", { name: "Delete" })
    await expect(confirm).toBeDisabled()
    await userEvent.type(
      screen.getByRole("textbox", { name: "Project name" }),
      "website"
    )
    await expect(confirm).toBeEnabled()
    await userEvent.click(screen.getByRole("button", { name: "Cancel" }))
    await waitClosed()
    await expect(args.onConfirm).not.toHaveBeenCalled()
  },
})`,...B.input.parameters?.docs?.source},description:{story:"`destructive` makes Confirm red. Here `children` adds a name field and `confirmDisabled` blocks\nDelete until it matches; Cancel closes without calling `onConfirm`.\n\n@summary when the action deletes data",...B.input.parameters?.docs?.description}}},V.input.parameters={...V.input.parameters,docs:{...V.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Async Confirm",
  args: {
    trigger: <Button variant="outline">Archive project</Button>,
    title: "Archive this project?",
    description: "It moves to the archive and becomes read-only.",
    confirmLabel: "Archive",
    cancelLabel: "Cancel",
    onConfirm: fn(
      () => new Promise<void>((resolve) => setTimeout(resolve, 500))
    ),
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: "Archive project" })
    )
    await waitFor(() => expect(screen.getByRole("alertdialog")).toBeVisible())
    await userEvent.click(screen.getByRole("button", { name: "Archive" }))
    await expect(args.onConfirm).toHaveBeenCalledTimes(1)
    await expect(
      await screen.findByRole("status", { name: "Loading" })
    ).toBeInTheDocument()
    await expect(screen.getByRole("button", { name: "Cancel" })).toBeDisabled()
    await waitClosed()
  },
})`,...V.input.parameters?.docs?.source},description:{story:`\`onConfirm\` returns a Promise: Confirm shows a spinner and both buttons are blocked until it
resolves, then the dialog closes.

@summary when confirming runs a request`,...V.input.parameters?.docs?.description}}},H.input.parameters={...H.input.parameters,docs:{...H.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Rejected Confirm",
  args: {
    trigger: <Button variant="outline">Publish site</Button>,
    title: "Publish the site?",
    description: "The current draft goes live for every visitor.",
    confirmLabel: "Publish",
    cancelLabel: "Cancel",
    onConfirm: fn(
      () =>
        new Promise<void>((_, reject) =>
          setTimeout(() => reject(new Error("Network error")), 300)
        )
    ),
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Publish site" }))
    await waitFor(() => expect(screen.getByRole("alertdialog")).toBeVisible())
    const publish = screen.getByRole("button", { name: "Publish" })
    await userEvent.click(publish)
    await expect(args.onConfirm).toHaveBeenCalledTimes(1)
    await waitFor(() => expect(publish).toBeEnabled())
    await expect(screen.getByRole("alertdialog")).toBeVisible()
    await expect(
      screen.queryByRole("status", { name: "Loading" })
    ).not.toBeInTheDocument()
  },
})`,...H.input.parameters?.docs?.source},description:{story:"`onConfirm` rejects, such as a failed request: the spinner goes away and the dialog stays open so\nthe user can retry or cancel. Report the error inside `onConfirm`, such as with a toast.\n\n@summary when the confirmed request fails",...H.input.parameters?.docs?.description}}},U.input.parameters={...U.input.parameters,docs:{...U.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Controlled",
  args: {
    title: "Discard changes?",
    description: "Your unsaved edits are lost.",
    confirmLabel: "Discard",
    cancelLabel: "Keep editing",
    destructive: true,
    onConfirm: fn(),
    onOpenChange: fn(),
  },
  render: function ControlledRender(args) {
    const [open, setOpen] = useState(false)
    return (
      <>
        <Button variant="outline" onClick={() => setOpen(true)}>
          Close editor
        </Button>
        <ConfirmDialog
          {...args}
          open={open}
          onOpenChange={(next) => {
            setOpen(next)
            args.onOpenChange?.(next)
          }}
        />
      </>
    )
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Close editor" }))
    await waitFor(() => expect(screen.getByRole("alertdialog")).toBeVisible())
    await userEvent.click(screen.getByRole("button", { name: "Discard" }))
    await expect(args.onConfirm).toHaveBeenCalledTimes(1)
    await expect(args.onOpenChange).toHaveBeenCalledWith(false)
    await waitClosed()
  },
})`,...U.input.parameters?.docs?.source},description:{story:"The parent owns `open` through `onOpenChange`, such as opening it from a menu item or a\nkeyboard shortcut instead of a trigger.\n\n@summary when the parent opens the dialog",...U.input.parameters?.docs?.description}}},W.input.parameters={...W.input.parameters,docs:{...W.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "With Close Button",
  args: {
    trigger: <Button variant="outline">Leave team</Button>,
    title: "Leave “Design”?",
    description:
      "You lose access to its projects until someone invites you again.",
    confirmLabel: "Leave",
    cancelLabel: "Cancel",
    showCloseButton: true,
    onConfirm: fn(),
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Leave team" }))
    await waitFor(() => expect(screen.getByRole("alertdialog")).toBeVisible())
    await userEvent.click(screen.getByRole("button", { name: "Close" }))
    await waitClosed()
    await expect(args.onConfirm).not.toHaveBeenCalled()
  },
})`,...W.input.parameters?.docs?.source},description:{story:`\`showCloseButton\` adds an X in the corner that cancels, for dialogs users expect to dismiss.

@summary when the dialog should also close from the corner`,...W.input.parameters?.docs?.description}}}})))()}K();export{V as AsyncConfirm,U as Controlled,z as Default,B as Destructive,H as RejectedConfirm,W as WithCloseButton,G as __namedExportsOrder,L as default};