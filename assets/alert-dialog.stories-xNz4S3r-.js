import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{B as t,S as n,V as r,n as i,r as a}from"./iframe-pYbByW2k.js";import{h as o,t as s}from"./lucide-react-D6Q_jQuL.js";import{r as c,t as l}from"./button-CZcxCGx-.js";import{a as u,c as d,d as f,i as p,l as m,n as h,o as g,r as _,s as v,t as y,u as b}from"./alert-dialog-BqTtpGZh.js";var x,S,C,w,T,E,D,O,k,A,j;function M(){return(M=e((()=>{t(),i(),s(),f(),c(),x=n(),r(),{expect:S,fn:C,screen:w,waitFor:T}=__STORYBOOK_MODULE_TEST__,E=a.meta({title:`UI/Alert Dialog`,component:y,subcomponents:{AlertDialogTrigger:b,AlertDialogContent:p,AlertDialogHeader:v,AlertDialogMedia:d,AlertDialogTitle:m,AlertDialogDescription:u,AlertDialogFooter:g,AlertDialogCancel:_,AlertDialogAction:h},parameters:{docs:{description:{component:"Alert Dialog interrupts the user to confirm an action that is destructive or cannot be undone,\nsuch as deleting a project or discarding changes. Unlike [Dialog](?path=/docs/ui-dialog--docs) it has no\ncorner X and does not close on an outside click: the user must pick `AlertDialogCancel` or\n`AlertDialogAction`. `AlertDialogAction` is a plain [Button](?path=/docs/ui-button--docs): close the\ndialog yourself (controlled `open`) when its work is done. For a non-blocking notice use\n[Toast](?path=/docs/ui-toast--docs).\n\n@summary a blocking confirmation before a destructive or irreversible action"}}}}),D=E.story({name:`Default`,render:e=>(0,x.jsxs)(y,{...e,children:[(0,x.jsx)(b,{render:(0,x.jsx)(l,{variant:`outline`}),children:`Reset settings`}),(0,x.jsxs)(p,{children:[(0,x.jsxs)(v,{children:[(0,x.jsx)(m,{children:`Reset all settings?`}),(0,x.jsx)(u,{children:`Your preferences return to their defaults. Your projects are not affected.`})]}),(0,x.jsxs)(g,{children:[(0,x.jsx)(_,{children:`Cancel`}),(0,x.jsx)(h,{children:`Continue`})]})]})]}),play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`Reset settings`}));let n=await w.findByRole(`alertdialog`,{name:`Reset all settings?`});await T(()=>S(n).toBeVisible()),await t.click(w.getByRole(`button`,{name:`Cancel`})),await T(()=>S(w.queryByRole(`alertdialog`)).not.toBeInTheDocument())}}),O=E.story({name:`Destructive`,args:{onOpenChange:C()},render:e=>(0,x.jsxs)(y,{...e,children:[(0,x.jsx)(b,{render:(0,x.jsx)(l,{variant:`destructive`}),children:`Delete project`}),(0,x.jsxs)(p,{children:[(0,x.jsxs)(v,{children:[(0,x.jsx)(m,{children:`Delete “Website redesign”?`}),(0,x.jsx)(u,{children:`This permanently deletes the project and its 24 files. This cannot be undone.`})]}),(0,x.jsxs)(g,{children:[(0,x.jsx)(_,{children:`Cancel`}),(0,x.jsx)(h,{variant:`destructive`,children:`Delete`})]})]})]}),play:async({canvas:e,userEvent:t,args:n})=>{await t.click(e.getByRole(`button`,{name:`Delete project`}));let r=await w.findByRole(`alertdialog`);await T(()=>S(r).toBeVisible()),await S(n.onOpenChange).toHaveBeenLastCalledWith(!0,S.anything()),await t.keyboard(`{Escape}`),await T(()=>S(w.queryByRole(`alertdialog`)).not.toBeInTheDocument())}}),k=E.story({name:`With Media`,render:e=>(0,x.jsxs)(y,{...e,children:[(0,x.jsx)(b,{render:(0,x.jsx)(l,{variant:`outline`}),children:`Remove member`}),(0,x.jsxs)(p,{children:[(0,x.jsxs)(v,{children:[(0,x.jsx)(d,{children:(0,x.jsx)(o,{})}),(0,x.jsx)(m,{children:`Remove Ada from the team?`}),(0,x.jsx)(u,{children:`She loses access to all team projects.`})]}),(0,x.jsxs)(g,{children:[(0,x.jsx)(_,{children:`Cancel`}),(0,x.jsx)(h,{variant:`destructive`,children:`Remove`})]})]})]}),play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`Remove member`}));let n=await w.findByRole(`alertdialog`,{name:`Remove Ada from the team?`});await T(()=>S(n).toBeVisible()),await t.click(w.getByRole(`button`,{name:`Cancel`})),await T(()=>S(w.queryByRole(`alertdialog`)).not.toBeInTheDocument())}}),A=E.story({name:`Small`,render:e=>(0,x.jsxs)(y,{...e,children:[(0,x.jsx)(b,{render:(0,x.jsx)(l,{variant:`outline`}),children:`Log out`}),(0,x.jsxs)(p,{size:`sm`,children:[(0,x.jsxs)(v,{children:[(0,x.jsx)(m,{children:`Log out?`}),(0,x.jsx)(u,{children:`You will need to sign in again.`})]}),(0,x.jsxs)(g,{children:[(0,x.jsx)(_,{children:`Cancel`}),(0,x.jsx)(h,{children:`Log out`})]})]})]}),play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`Log out`}));let n=await w.findByRole(`alertdialog`,{name:`Log out?`});await T(()=>S(n).toBeVisible()),await t.click(w.getByRole(`button`,{name:`Cancel`})),await T(()=>S(w.queryByRole(`alertdialog`)).not.toBeInTheDocument())}}),j=[`Default`,`Destructive`,`WithMedia`,`Small`],D.input.parameters={...D.input.parameters,docs:{...D.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Default",
  render: (args) => (
    <AlertDialog {...args}>
      <AlertDialogTrigger render={<Button variant="outline" />}>
        Reset settings
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Reset all settings?</AlertDialogTitle>
          <AlertDialogDescription>
            Your preferences return to their defaults. Your projects are not
            affected.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction>Continue</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: "Reset settings" })
    )
    const dialog = await screen.findByRole("alertdialog", {
      name: "Reset all settings?",
    })
    await waitFor(() => expect(dialog).toBeVisible())
    await userEvent.click(screen.getByRole("button", { name: "Cancel" }))
    await waitFor(() =>
      expect(screen.queryByRole("alertdialog")).not.toBeInTheDocument()
    )
  },
})`,...D.input.parameters?.docs?.source},description:{story:`Confirm before an irreversible change. Say what will happen in the description; Cancel closes it.

@summary to confirm before a change that cannot be undone`,...D.input.parameters?.docs?.description}}},O.input.parameters={...O.input.parameters,docs:{...O.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Destructive",
  args: { onOpenChange: fn() },
  render: (args) => (
    <AlertDialog {...args}>
      <AlertDialogTrigger render={<Button variant="destructive" />}>
        Delete project
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete “Website redesign”?</AlertDialogTitle>
          <AlertDialogDescription>
            This permanently deletes the project and its 24 files. This cannot
            be undone.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction variant="destructive">Delete</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  ),
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: "Delete project" })
    )
    const dialog = await screen.findByRole("alertdialog")
    await waitFor(() => expect(dialog).toBeVisible())
    await expect(args.onOpenChange).toHaveBeenLastCalledWith(
      true,
      expect.anything()
    )
    await userEvent.keyboard("{Escape}")
    await waitFor(() =>
      expect(screen.queryByRole("alertdialog")).not.toBeInTheDocument()
    )
  },
})`,...O.input.parameters?.docs?.source},description:{story:`Deleting data: make the action \`variant="destructive"\` and name what is lost in the title.

@summary before deleting data, naming exactly what will be lost`,...O.input.parameters?.docs?.description}}},k.input.parameters={...k.input.parameters,docs:{...k.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "With Media",
  render: (args) => (
    <AlertDialog {...args}>
      <AlertDialogTrigger render={<Button variant="outline" />}>
        Remove member
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogMedia>
            <TrashIcon />
          </AlertDialogMedia>
          <AlertDialogTitle>Remove Ada from the team?</AlertDialogTitle>
          <AlertDialogDescription>
            She loses access to all team projects.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction variant="destructive">Remove</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Remove member" }))
    const dialog = await screen.findByRole("alertdialog", {
      name: "Remove Ada from the team?",
    })
    await waitFor(() => expect(dialog).toBeVisible())
    await userEvent.click(screen.getByRole("button", { name: "Cancel" }))
    await waitFor(() =>
      expect(screen.queryByRole("alertdialog")).not.toBeInTheDocument()
    )
  },
})`,...k.input.parameters?.docs?.source},description:{story:`An icon in \`AlertDialogMedia\` makes the kind of risk recognisable before the text is read.

@summary when an icon helps users recognise the kind of risk before reading`,...k.input.parameters?.docs?.description}}},A.input.parameters={...A.input.parameters,docs:{...A.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Small",
  render: (args) => (
    <AlertDialog {...args}>
      <AlertDialogTrigger render={<Button variant="outline" />}>
        Log out
      </AlertDialogTrigger>
      <AlertDialogContent size="sm">
        <AlertDialogHeader>
          <AlertDialogTitle>Log out?</AlertDialogTitle>
          <AlertDialogDescription>
            You will need to sign in again.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction>Log out</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Log out" }))
    const dialog = await screen.findByRole("alertdialog", { name: "Log out?" })
    await waitFor(() => expect(dialog).toBeVisible())
    await userEvent.click(screen.getByRole("button", { name: "Cancel" }))
    await waitFor(() =>
      expect(screen.queryByRole("alertdialog")).not.toBeInTheDocument()
    )
  },
})`,...A.input.parameters?.docs?.source},description:{story:`\`size="sm"\` centers the text and puts the two actions side by side, for short questions.

@summary for a short yes/no question that needs no long explanation`,...A.input.parameters?.docs?.description}}}})))()}M();export{D as Default,O as Destructive,A as Small,k as WithMedia,j as __namedExportsOrder,E as default};