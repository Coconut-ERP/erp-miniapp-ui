import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{B as t,S as n,V as r,n as i,r as a,z as o}from"./iframe-pYbByW2k.js";import{n as s,t as c}from"./menu-entries-CP5dWrk3.js";import{a as l,c as u,d,f,g as p,h as m,i as h,l as g,m as _,n as v,o as y,p as b,r as x,s as S,t as C,u as w}from"./menubar-Bg4sBPz1.js";function T({menus:e,className:t}){return(0,E.jsx)(C,{className:t,children:e.map((e,t)=>(0,E.jsxs)(S,{children:[(0,E.jsx)(m,{children:e.label}),(0,E.jsx)(x,{children:s(e.items,D)})]},t))})}var E,D;function O(){return(O=e((()=>{o(),p(),c(),E=n(),D={Item:l,CheckboxItem:v,RadioGroup:u,RadioItem:g,Separator:w,Group:h,Label:y,Shortcut:d,Sub:f,SubTrigger:_,SubContent:b}})))()}var k,A,j,M,N,P,F,I,L,R,z,B;function V(){return(V=e((()=>{t(),i(),k=o(),O(),A=n(),r(),{expect:j,fn:M,screen:N,waitFor:P}=__STORYBOOK_MODULE_TEST__,F=a.meta({title:`Composed/MenubarView`,component:T,parameters:{docs:{description:{component:`MenubarView renders a Menubar from a \`menus\` list; each menu has a \`label\` for its trigger and the same
\`items\` as [ActionMenu](?path=/docs/composed-actionmenu--docs). Once one menu is open, the arrow
keys and hover move between menus.
Use when a desktop-style app needs a File/Edit/View bar; for custom layouts use
[Menubar](?path=/docs/ui-menubar--docs).

@summary a bar of File/Edit/View menus built from a menus list`}}}}),I=F.story({name:`Default`,args:{menus:[{label:`File`,items:[{label:`New file`,shortcut:`⌘N`,onSelect:M()},{label:`Open…`,shortcut:`⌘O`},{type:`separator`},{label:`Save`,shortcut:`⌘S`}]},{label:`Edit`,items:[{label:`Undo`,shortcut:`⌘Z`},{label:`Redo`,shortcut:`⇧⌘Z`,disabled:!0}]}]},play:async({canvas:e,userEvent:t,args:n})=>{await t.click(e.getByRole(`menuitem`,{name:`File`}));let r=await N.findByRole(`menuitem`,{name:/New file/});await P(()=>j(r).toBeVisible()),await t.click(r),await j(n.menus[0].items[0].onSelect).toHaveBeenCalledOnce(),await P(()=>j(N.queryByRole(`menu`)).not.toBeInTheDocument())}}),L=F.story({name:`Checkbox And Radio`,args:{menus:[]},render:function(e){let[t,n]=(0,k.useState)(!0),[r,i]=(0,k.useState)(`work`);return(0,A.jsx)(T,{...e,menus:[{label:`View`,items:[{type:`checkbox`,label:`Status bar`,checked:t,onCheckedChange:n},{type:`separator`},{type:`group`,heading:`Profile`,items:[{type:`radio-group`,value:r,onValueChange:i,items:[{value:`work`,label:`Work`},{value:`personal`,label:`Personal`}]}]}]}]})},play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`menuitem`,{name:`View`}));let n=await N.findByRole(`menuitemcheckbox`,{name:`Status bar`});await P(()=>j(n).toBeVisible()),await t.click(n),await P(()=>j(n).toHaveAttribute(`aria-checked`,`false`)),await t.click(N.getByRole(`menuitemradio`,{name:`Personal`})),await P(()=>j(N.getByRole(`menuitemradio`,{name:`Personal`})).toHaveAttribute(`aria-checked`,`true`))}}),R=F.story({name:`Submenu`,args:{menus:[{label:`File`,items:[{label:`Save`},{type:`submenu`,label:`Export as`,items:[{label:`PDF`,onSelect:M()},{label:`HTML`}]}]}]},play:async({canvas:e,userEvent:t,args:n})=>{await t.click(e.getByRole(`menuitem`,{name:`File`}));let r=await N.findByRole(`menuitem`,{name:`Export as`});await P(()=>j(r).toBeVisible()),await t.click(r);let i=await N.findByRole(`menuitem`,{name:`PDF`});await P(()=>j(i).toBeVisible()),await t.keyboard(`{ArrowRight}`),await P(()=>j(i).toHaveFocus()),await t.keyboard(`{Enter}`);let a=n.menus[0].items[1];await j(a.items[0].onSelect).toHaveBeenCalledOnce()}}),z=F.story({name:`Destructive`,args:{menus:[{label:`Project`,items:[{label:`Rename…`},{type:`separator`},{label:`Delete project`,destructive:!0,onSelect:M()}]}]},play:async({canvas:e,userEvent:t,args:n})=>{await t.click(e.getByRole(`menuitem`,{name:`Project`}));let r=await N.findByRole(`menuitem`,{name:`Delete project`});await P(()=>j(r).toBeVisible()),await j(r).toHaveAttribute(`data-variant`,`destructive`),await t.click(r),await j(n.menus[0].items[2].onSelect).toHaveBeenCalledOnce()}}),B=[`Default`,`CheckboxAndRadio`,`Submenu`,`Destructive`],I.input.parameters={...I.input.parameters,docs:{...I.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Default",
  args: {
    menus: [
      {
        label: "File",
        items: [
          { label: "New file", shortcut: "⌘N", onSelect: fn() },
          { label: "Open…", shortcut: "⌘O" },
          { type: "separator" },
          { label: "Save", shortcut: "⌘S" },
        ],
      },
      {
        label: "Edit",
        items: [
          { label: "Undo", shortcut: "⌘Z" },
          { label: "Redo", shortcut: "⇧⌘Z", disabled: true },
        ],
      },
    ],
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("menuitem", { name: "File" }))
    const item = await screen.findByRole("menuitem", { name: /New file/ })
    await waitFor(() => expect(item).toBeVisible())
    await userEvent.click(item)
    await expect(
      (args.menus[0].items[0] as MenuActionEntry).onSelect
    ).toHaveBeenCalledOnce()
    await waitFor(() =>
      expect(screen.queryByRole("menu")).not.toBeInTheDocument()
    )
  },
})`,...I.input.parameters?.docs?.source},description:{story:`A File and an Edit menu with shortcut hints. Picking a command calls its \`onSelect\` and closes the menu.

@summary for the top bar of a desktop-style editor`,...I.input.parameters?.docs?.description}}},L.input.parameters={...L.input.parameters,docs:{...L.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Checkbox And Radio",
  args: { menus: [] },
  render: function CheckboxAndRadioRender(args) {
    const [statusBar, setStatusBar] = useState(true)
    const [profile, setProfile] = useState("work")
    return (
      <MenubarView
        {...args}
        menus={[
          {
            label: "View",
            items: [
              {
                type: "checkbox",
                label: "Status bar",
                checked: statusBar,
                onCheckedChange: setStatusBar,
              },
              { type: "separator" },
              {
                type: "group",
                heading: "Profile",
                items: [
                  {
                    type: "radio-group",
                    value: profile,
                    onValueChange: setProfile,
                    items: [
                      { value: "work", label: "Work" },
                      { value: "personal", label: "Personal" },
                    ],
                  },
                ],
              },
            ],
          },
        ]}
      />
    )
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("menuitem", { name: "View" }))
    const statusBar = await screen.findByRole("menuitemcheckbox", {
      name: "Status bar",
    })
    await waitFor(() => expect(statusBar).toBeVisible())
    await userEvent.click(statusBar)
    await waitFor(() =>
      expect(statusBar).toHaveAttribute("aria-checked", "false")
    )
    await userEvent.click(
      screen.getByRole("menuitemradio", { name: "Personal" })
    )
    await waitFor(() =>
      expect(
        screen.getByRole("menuitemradio", { name: "Personal" })
      ).toHaveAttribute("aria-checked", "true")
    )
  },
})`,...L.input.parameters?.docs?.source},description:{story:"A View menu with `checkbox` toggles and a `radio-group`; the menu stays open and the parent holds\nthe state.\n\n@summary for view toggles and a single choice",...L.input.parameters?.docs?.description}}},R.input.parameters={...R.input.parameters,docs:{...R.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Submenu",
  args: {
    menus: [
      {
        label: "File",
        items: [
          { label: "Save" },
          {
            type: "submenu",
            label: "Export as",
            items: [{ label: "PDF", onSelect: fn() }, { label: "HTML" }],
          },
        ],
      },
    ],
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("menuitem", { name: "File" }))
    const exportAs = await screen.findByRole("menuitem", { name: "Export as" })
    await waitFor(() => expect(exportAs).toBeVisible())
    await userEvent.click(exportAs)
    const pdf = await screen.findByRole("menuitem", { name: "PDF" })
    await waitFor(() => expect(pdf).toBeVisible())
    // a pointer click right after opening races the submenu animation (pointer-events: none); use the keyboard
    await userEvent.keyboard("{ArrowRight}")
    await waitFor(() => expect(pdf).toHaveFocus())
    await userEvent.keyboard("{Enter}")
    const submenu = args.menus[0].items[1] as {
      items: readonly MenuActionEntry[]
    }
    await expect(submenu.items[0].onSelect).toHaveBeenCalledOnce()
  },
})`,...R.input.parameters?.docs?.source},description:{story:`A \`submenu\` entry nests related commands, such as export formats.

@summary to nest related commands`,...R.input.parameters?.docs?.description}}},z.input.parameters={...z.input.parameters,docs:{...z.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Destructive",
  args: {
    menus: [
      {
        label: "Project",
        items: [
          { label: "Rename…" },
          { type: "separator" },
          { label: "Delete project", destructive: true, onSelect: fn() },
        ],
      },
    ],
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("menuitem", { name: "Project" }))
    const item = await screen.findByRole("menuitem", { name: "Delete project" })
    await waitFor(() => expect(item).toBeVisible())
    await expect(item).toHaveAttribute("data-variant", "destructive")
    await userEvent.click(item)
    await expect(
      (args.menus[0].items[2] as MenuActionEntry).onSelect
    ).toHaveBeenCalledOnce()
  },
})`,...z.input.parameters?.docs?.source},description:{story:`Mark delete and other irreversible commands \`destructive\`, last and after a separator.

@summary for an irreversible command in a menu`,...z.input.parameters?.docs?.description}}}})))()}V();export{L as CheckboxAndRadio,I as Default,z as Destructive,R as Submenu,B as __namedExportsOrder,F as default};