import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{B as t,S as n,V as r,n as i,r as a,z as o}from"./iframe-kAvd67qV.js";import{Lt as s,V as c,p as l,t as u}from"./lucide-react-CL9LHT-7.js";import{n as d,t as f}from"./menu-entries-DxYp8l-D.js";import{a as p,c as m,d as h,f as g,h as _,i as v,l as y,m as b,n as x,o as S,p as C,r as w,s as T,t as E,u as D}from"./context-menu-BvfjrdUy.js";function O({children:e,items:t,className:n}){return(0,k.jsxs)(E,{children:[(0,k.jsx)(b,{className:n,children:e}),(0,k.jsx)(w,{children:d(t,A)})]})}var k,A;function j(){return(j=e((()=>{o(),_(),f(),k=n(),A={Item:p,CheckboxItem:x,RadioGroup:T,RadioItem:m,Separator:y,Group:v,Label:S,Shortcut:D,Sub:h,SubTrigger:C,SubContent:g}})))()}var M,N,P,F,I,L,R,z,B,V,H,U,W;function G(){return(G=e((()=>{t(),i(),M=o(),u(),j(),N=n(),r(),{expect:P,fn:F,screen:I,waitFor:L}=__STORYBOOK_MODULE_TEST__,R=a.meta({title:`Composed/ContextActionMenu`,component:O,parameters:{docs:{description:{component:`ContextActionMenu renders a ContextMenu from an \`items\` list, opened by right-clicking (or
long-pressing) the \`children\` area. It takes the same \`items\` as
[ActionMenu](?path=/docs/composed-actionmenu--docs); every action in it must also be reachable
another way, such as an ActionMenu on a "more" button.
Use when a file, row or canvas object needs right-click actions; for custom layouts use
[ContextMenu](?path=/docs/ui-context-menu--docs).

@summary a right-click menu of actions built from an items list`}}}}),z=`flex h-36 w-72 items-center justify-center rounded-lg border border-dashed text-sm`,B=R.story({name:`Default`,args:{children:`Right-click report.pdf`,className:z,items:[{label:`Rename`,icon:(0,N.jsx)(c,{}),shortcut:`F2`,onSelect:F()},{label:`Duplicate`,icon:(0,N.jsx)(s,{}),shortcut:`⌘D`}]},play:async({canvas:e,userEvent:t,args:n})=>{await t.pointer({keys:`[MouseRight]`,target:e.getByText(`Right-click report.pdf`)});let r=await I.findByRole(`menuitem`,{name:/Rename/});await L(()=>P(r).toBeVisible()),await t.click(r),await P(n.items[0].onSelect).toHaveBeenCalledOnce(),await L(()=>P(I.queryByRole(`menu`)).not.toBeInTheDocument())}}),V=R.story({name:`Checkbox And Radio`,args:{children:`Right-click the canvas`,className:z,items:[]},render:function(e){let[t,n]=(0,M.useState)(!1),[r,i]=(0,M.useState)(`fit`);return(0,N.jsx)(O,{...e,items:[{type:`checkbox`,label:`Grid`,checked:t,onCheckedChange:n},{type:`separator`},{type:`label`,label:`Zoom`},{type:`radio-group`,value:r,onValueChange:i,items:[{value:`fit`,label:`Fit to screen`},{value:`100`,label:`100%`}]}]})},play:async({canvas:e,userEvent:t})=>{await t.pointer({keys:`[MouseRight]`,target:e.getByText(`Right-click the canvas`)});let n=await I.findByRole(`menuitemcheckbox`,{name:`Grid`});await L(()=>P(n).toBeVisible()),await t.click(n),await L(()=>P(n).toHaveAttribute(`aria-checked`,`true`)),await t.click(I.getByRole(`menuitemradio`,{name:`100%`})),await L(()=>P(I.getByRole(`menuitemradio`,{name:`100%`})).toHaveAttribute(`aria-checked`,`true`))}}),H=R.story({name:`Submenu`,args:{children:`Right-click the image`,className:z,items:[{label:`Copy`,icon:(0,N.jsx)(s,{})},{type:`submenu`,label:`Copy as`,items:[{label:`PNG`,onSelect:F()},{label:`SVG`}]}]},play:async({canvas:e,userEvent:t,args:n})=>{await t.pointer({keys:`[MouseRight]`,target:e.getByText(`Right-click the image`)});let r=await I.findByRole(`menuitem`,{name:`Copy as`});await L(()=>P(r).toBeVisible()),await t.click(r);let i=await I.findByRole(`menuitem`,{name:`PNG`});await L(()=>P(i).toBeVisible()),await t.keyboard(`{ArrowRight}`),await L(()=>P(i).toHaveFocus()),await t.keyboard(`{Enter}`);let a=n.items[1];await P(a.items[0].onSelect).toHaveBeenCalledOnce()}}),U=R.story({name:`Destructive`,args:{children:`Right-click the message`,className:z,items:[{label:`Edit`,icon:(0,N.jsx)(c,{})},{type:`separator`},{label:`Delete`,icon:(0,N.jsx)(l,{}),destructive:!0,onSelect:F()}]},play:async({canvas:e,userEvent:t,args:n})=>{await t.pointer({keys:`[MouseRight]`,target:e.getByText(`Right-click the message`)});let r=await I.findByRole(`menuitem`,{name:`Delete`});await L(()=>P(r).toBeVisible()),await P(r).toHaveAttribute(`data-variant`,`destructive`),await t.click(r),await P(n.items[2].onSelect).toHaveBeenCalledOnce()}}),W=[`Default`,`CheckboxAndRadio`,`Submenu`,`Destructive`],B.input.parameters={...B.input.parameters,docs:{...B.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Default",
  args: {
    children: "Right-click report.pdf",
    className: area,
    items: [
      { label: "Rename", icon: <PencilIcon />, shortcut: "F2", onSelect: fn() },
      { label: "Duplicate", icon: <CopyIcon />, shortcut: "⌘D" },
    ],
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.pointer({
      keys: "[MouseRight]",
      target: canvas.getByText("Right-click report.pdf"),
    })
    const item = await screen.findByRole("menuitem", { name: /Rename/ })
    await waitFor(() => expect(item).toBeVisible())
    await userEvent.click(item)
    await expect(
      (args.items[0] as MenuActionEntry).onSelect
    ).toHaveBeenCalledOnce()
    await waitFor(() =>
      expect(screen.queryByRole("menu")).not.toBeInTheDocument()
    )
  },
})`,...B.input.parameters?.docs?.source},description:{story:`Right-click the area to open the menu; picking an action calls its \`onSelect\` and closes the menu.

@summary for right-click actions on a file or row`,...B.input.parameters?.docs?.description}}},V.input.parameters={...V.input.parameters,docs:{...V.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Checkbox And Radio",
  args: { children: "Right-click the canvas", className: area, items: [] },
  render: function CheckboxAndRadioRender(args) {
    const [grid, setGrid] = useState(false)
    const [zoom, setZoom] = useState("fit")
    return (
      <ContextActionMenu
        {...args}
        items={[
          {
            type: "checkbox",
            label: "Grid",
            checked: grid,
            onCheckedChange: setGrid,
          },
          { type: "separator" },
          { type: "label", label: "Zoom" },
          {
            type: "radio-group",
            value: zoom,
            onValueChange: setZoom,
            items: [
              { value: "fit", label: "Fit to screen" },
              { value: "100", label: "100%" },
            ],
          },
        ]}
      />
    )
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.pointer({
      keys: "[MouseRight]",
      target: canvas.getByText("Right-click the canvas"),
    })
    const grid = await screen.findByRole("menuitemcheckbox", { name: "Grid" })
    await waitFor(() => expect(grid).toBeVisible())
    await userEvent.click(grid)
    await waitFor(() => expect(grid).toHaveAttribute("aria-checked", "true"))
    await userEvent.click(screen.getByRole("menuitemradio", { name: "100%" }))
    await waitFor(() =>
      expect(
        screen.getByRole("menuitemradio", { name: "100%" })
      ).toHaveAttribute("aria-checked", "true")
    )
  },
})`,...V.input.parameters?.docs?.source},description:{story:"`checkbox` entries toggle a setting and `radio-group` entries pick one option; the menu stays open\nand the parent holds the state.\n\n@summary for view options on a canvas",...V.input.parameters?.docs?.description}}},H.input.parameters={...H.input.parameters,docs:{...H.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Submenu",
  args: {
    children: "Right-click the image",
    className: area,
    items: [
      { label: "Copy", icon: <CopyIcon /> },
      {
        type: "submenu",
        label: "Copy as",
        items: [{ label: "PNG", onSelect: fn() }, { label: "SVG" }],
      },
    ],
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.pointer({
      keys: "[MouseRight]",
      target: canvas.getByText("Right-click the image"),
    })
    const copyAs = await screen.findByRole("menuitem", { name: "Copy as" })
    await waitFor(() => expect(copyAs).toBeVisible())
    await userEvent.click(copyAs)
    const png = await screen.findByRole("menuitem", { name: "PNG" })
    await waitFor(() => expect(png).toBeVisible())
    // a pointer click right after opening races the submenu animation (pointer-events: none); use the keyboard
    await userEvent.keyboard("{ArrowRight}")
    await waitFor(() => expect(png).toHaveFocus())
    await userEvent.keyboard("{Enter}")
    const submenu = args.items[1] as { items: readonly MenuActionEntry[] }
    await expect(submenu.items[0].onSelect).toHaveBeenCalledOnce()
  },
})`,...H.input.parameters?.docs?.source},description:{story:`A \`submenu\` entry keeps secondary actions, such as export formats, out of the top level.

@summary to tuck secondary actions into a nested menu`,...H.input.parameters?.docs?.description}}},U.input.parameters={...U.input.parameters,docs:{...U.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Destructive",
  args: {
    children: "Right-click the message",
    className: area,
    items: [
      { label: "Edit", icon: <PencilIcon /> },
      { type: "separator" },
      {
        label: "Delete",
        icon: <TrashIcon />,
        destructive: true,
        onSelect: fn(),
      },
    ],
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.pointer({
      keys: "[MouseRight]",
      target: canvas.getByText("Right-click the message"),
    })
    const item = await screen.findByRole("menuitem", { name: "Delete" })
    await waitFor(() => expect(item).toBeVisible())
    await expect(item).toHaveAttribute("data-variant", "destructive")
    await userEvent.click(item)
    await expect(
      (args.items[2] as MenuActionEntry).onSelect
    ).toHaveBeenCalledOnce()
  },
})`,...U.input.parameters?.docs?.source},description:{story:`Mark delete and other irreversible actions \`destructive\`, last and after a separator.

@summary for a right-click delete action`,...U.input.parameters?.docs?.description}}}})))()}G();export{V as CheckboxAndRadio,B as Default,U as Destructive,H as Submenu,W as __namedExportsOrder,R as default};