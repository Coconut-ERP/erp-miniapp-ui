import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{B as t,S as n,V as r,n as i,r as a,z as o}from"./iframe-kAvd67qV.js";import{D as s,Dt as c,ln as l,s as u,t as d}from"./lucide-react-CL9LHT-7.js";import{r as f,t as p}from"./button-BAlMaQ4r.js";import{n as m,r as h,t as g}from"./kbd-DG4Q1x5X.js";import{a as _,c as v,i as y,l as b,n as x,o as S,r as C,s as w,t as T,u as E}from"./command-MpM0Cd-a.js";var D,O,k,A,j,M,N,P,F,I,L,R;function z(){return(z=e((()=>{t(),i(),D=o(),d(),f(),E(),h(),O=n(),r(),{expect:k,screen:A,waitFor:j}=__STORYBOOK_MODULE_TEST__,M=a.meta({title:`UI/Command`,component:T,subcomponents:{CommandDialog:x,CommandInput:_,CommandList:w,CommandEmpty:C,CommandGroup:y,CommandItem:S,CommandShortcut:b,CommandSeparator:v},parameters:{docs:{description:{component:"Command is a searchable list of actions or destinations (built on cmdk): the user types to filter,\nthen runs an item with Enter or a click (`onSelect`). Compose `Command` > `CommandInput` +\n`CommandList` > `CommandGroup` > `CommandItem`, with `CommandEmpty` for no match. Show it inline,\nor as a ⌘K palette with `CommandDialog`.\nTo pick a form value use [Combobox](?path=/docs/ui-combobox--docs) or\n[Select](?path=/docs/ui-select--docs) instead.\n\n@summary a searchable list of commands, inline or as a ⌘K palette"}}}}),N=M.story({name:`Default`,args:{label:`Command menu`},render:e=>(0,O.jsxs)(T,{...e,className:`w-80 rounded-lg border`,children:[(0,O.jsx)(_,{placeholder:`Type a command or search...`}),(0,O.jsxs)(w,{children:[(0,O.jsx)(C,{children:`No results found.`}),(0,O.jsxs)(y,{heading:`Suggestions`,children:[(0,O.jsxs)(S,{children:[(0,O.jsx)(l,{}),`Calendar`]}),(0,O.jsxs)(S,{children:[(0,O.jsx)(c,{}),`Search emoji`]})]}),(0,O.jsx)(v,{}),(0,O.jsxs)(y,{heading:`Settings`,children:[(0,O.jsxs)(S,{children:[(0,O.jsx)(u,{}),`Profile`,(0,O.jsx)(b,{children:`⌘P`})]}),(0,O.jsxs)(S,{children:[(0,O.jsx)(s,{}),`Settings`,(0,O.jsx)(b,{children:`⌘S`})]})]})]})]}),play:async({canvas:e,userEvent:t})=>{await t.type(e.getByRole(`combobox`),`prof`),await j(()=>k(e.queryByRole(`option`,{name:/Calendar/})).not.toBeInTheDocument()),await k(e.getByRole(`option`,{name:/Profile/})).toBeVisible()}}),P=M.story({name:`In Dialog`,render:function(){let[e,t]=(0,D.useState)(!1);return(0,O.jsxs)(O.Fragment,{children:[(0,O.jsxs)(p,{variant:`outline`,onClick:()=>t(!0),children:[`Search`,(0,O.jsxs)(m,{children:[(0,O.jsx)(g,{children:`⌘`}),(0,O.jsx)(g,{children:`K`})]})]}),(0,O.jsx)(x,{open:e,onOpenChange:t,title:`Command palette`,description:`Search for a command to run`,children:(0,O.jsxs)(T,{children:[(0,O.jsx)(_,{placeholder:`Type a command or search...`}),(0,O.jsxs)(w,{children:[(0,O.jsx)(C,{children:`No results found.`}),(0,O.jsxs)(y,{heading:`Pages`,children:[(0,O.jsx)(S,{onSelect:()=>t(!1),children:`Dashboard`}),(0,O.jsx)(S,{onSelect:()=>t(!1),children:`Billing`})]})]})]})})]})},play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:/Search/}));let n=await A.findByRole(`dialog`,{name:`Command palette`});await j(()=>k(n).toBeVisible()),await t.type(A.getByRole(`combobox`),`bill`),await t.click(A.getByRole(`option`,{name:`Billing`})),await j(()=>k(A.queryByRole(`dialog`)).not.toBeInTheDocument())}}),F=M.story({name:`Checked Item`,render:()=>(0,O.jsx)(T,{label:`Theme`,className:`w-64 rounded-lg border`,children:(0,O.jsx)(w,{children:(0,O.jsxs)(y,{heading:`Theme`,children:[(0,O.jsx)(S,{children:`Light`}),(0,O.jsx)(S,{"data-checked":`true`,children:`Dark`}),(0,O.jsx)(S,{children:`System`})]})})})}),I=M.story({name:`Disabled Item`,render:()=>(0,O.jsxs)(T,{label:`Project actions`,className:`w-64 rounded-lg border`,children:[(0,O.jsx)(_,{placeholder:`Search actions...`}),(0,O.jsx)(w,{children:(0,O.jsxs)(y,{heading:`Project`,children:[(0,O.jsx)(S,{children:`Rename`}),(0,O.jsx)(S,{disabled:!0,children:`Delete`})]})})]}),play:async({canvas:e})=>{await k(e.getByRole(`option`,{name:`Delete`})).toHaveAttribute(`aria-disabled`,`true`)}}),L=M.story({name:`Empty`,render:()=>(0,O.jsxs)(T,{label:`Search files`,className:`w-64 rounded-lg border`,children:[(0,O.jsx)(_,{placeholder:`Search files...`}),(0,O.jsxs)(w,{children:[(0,O.jsx)(C,{children:`No files found.`}),(0,O.jsxs)(y,{heading:`Recent`,children:[(0,O.jsx)(S,{children:`report.pdf`}),(0,O.jsx)(S,{children:`budget.xlsx`})]})]})]}),play:async({canvas:e,userEvent:t})=>{await t.type(e.getByRole(`combobox`),`zzz`),await k(await e.findByText(`No files found.`)).toBeVisible()}}),R=[`Default`,`InDialog`,`CheckedItem`,`DisabledItem`,`Empty`],N.input.parameters={...N.input.parameters,docs:{...N.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Default",
  args: { label: "Command menu" },
  render: (args) => (
    <Command {...args} className="w-80 rounded-lg border">
      <CommandInput placeholder="Type a command or search..." />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="Suggestions">
          <CommandItem>
            <CalendarIcon />
            Calendar
          </CommandItem>
          <CommandItem>
            <SmileIcon />
            Search emoji
          </CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Settings">
          <CommandItem>
            <UserIcon />
            Profile
            <CommandShortcut>⌘P</CommandShortcut>
          </CommandItem>
          <CommandItem>
            <SettingsIcon />
            Settings
            <CommandShortcut>⌘S</CommandShortcut>
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByRole("combobox"), "prof")
    await waitFor(() =>
      expect(
        canvas.queryByRole("option", { name: /Calendar/ })
      ).not.toBeInTheDocument()
    )
    await expect(canvas.getByRole("option", { name: /Profile/ })).toBeVisible()
  },
})`,...N.input.parameters?.docs?.source},description:{story:`An inline command menu, such as a search panel in a sidebar. Group related commands and show
their keyboard shortcut with \`CommandShortcut\`.

@summary for an inline searchable list of commands, such as in a side panel`,...N.input.parameters?.docs?.description}}},P.input.parameters={...P.input.parameters,docs:{...P.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "In Dialog",
  render: function InDialogRender() {
    const [open, setOpen] = useState(false)
    return (
      <>
        <Button variant="outline" onClick={() => setOpen(true)}>
          Search
          <KbdGroup>
            <Kbd>⌘</Kbd>
            <Kbd>K</Kbd>
          </KbdGroup>
        </Button>
        <CommandDialog
          open={open}
          onOpenChange={setOpen}
          title="Command palette"
          description="Search for a command to run"
        >
          <Command>
            <CommandInput placeholder="Type a command or search..." />
            <CommandList>
              <CommandEmpty>No results found.</CommandEmpty>
              <CommandGroup heading="Pages">
                <CommandItem onSelect={() => setOpen(false)}>
                  Dashboard
                </CommandItem>
                <CommandItem onSelect={() => setOpen(false)}>
                  Billing
                </CommandItem>
              </CommandGroup>
            </CommandList>
          </Command>
        </CommandDialog>
      </>
    )
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: /Search/ }))
    const dialog = await screen.findByRole("dialog", {
      name: "Command palette",
    })
    await waitFor(() => expect(dialog).toBeVisible())
    await userEvent.type(screen.getByRole("combobox"), "bill")
    await userEvent.click(screen.getByRole("option", { name: "Billing" }))
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )
  },
})`,...P.input.parameters?.docs?.source},description:{story:"The app-wide ⌘K palette: a button (or the shortcut) opens `CommandDialog`, choosing an item\nruns it and closes the dialog. `title` and `description` name the dialog for screen readers.\n\n@summary for the app-wide ⌘K command palette",...P.input.parameters?.docs?.description}}},F.input.parameters={...F.input.parameters,docs:{...F.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Checked Item",
  render: () => (
    <Command label="Theme" className="w-64 rounded-lg border">
      <CommandList>
        <CommandGroup heading="Theme">
          <CommandItem>Light</CommandItem>
          <CommandItem data-checked="true">Dark</CommandItem>
          <CommandItem>System</CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  ),
})`,...F.input.parameters?.docs?.source},description:{story:`Mark the current choice with \`data-checked\`, for example the active theme in a settings menu.

@summary to mark the current choice, such as the active theme`,...F.input.parameters?.docs?.description}}},I.input.parameters={...I.input.parameters,docs:{...I.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Disabled Item",
  render: () => (
    <Command label="Project actions" className="w-64 rounded-lg border">
      <CommandInput placeholder="Search actions..." />
      <CommandList>
        <CommandGroup heading="Project">
          <CommandItem>Rename</CommandItem>
          <CommandItem disabled>Delete</CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  ),
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("option", { name: "Delete" })
    ).toHaveAttribute("aria-disabled", "true")
  },
})`,...I.input.parameters?.docs?.source},description:{story:`A command that exists but cannot run now, such as Delete without permission. It is skipped by
keyboard navigation.

@summary when a command exists but cannot run now, such as without permission`,...I.input.parameters?.docs?.description}}},L.input.parameters={...L.input.parameters,docs:{...L.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Empty",
  render: () => (
    <Command label="Search files" className="w-64 rounded-lg border">
      <CommandInput placeholder="Search files..." />
      <CommandList>
        <CommandEmpty>No files found.</CommandEmpty>
        <CommandGroup heading="Recent">
          <CommandItem>report.pdf</CommandItem>
          <CommandItem>budget.xlsx</CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByRole("combobox"), "zzz")
    await expect(await canvas.findByText("No files found.")).toBeVisible()
  },
})`,...L.input.parameters?.docs?.source},description:{story:`When nothing matches the search, \`CommandEmpty\` tells the user so instead of an empty box.

@summary to tell users their search matched nothing`,...L.input.parameters?.docs?.description}}}})))()}z();export{F as CheckedItem,N as Default,I as DisabledItem,L as Empty,P as InDialog,R as __namedExportsOrder,M as default};