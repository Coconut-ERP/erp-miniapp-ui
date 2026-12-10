import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{B as t,S as n,V as r,n as i,r as a}from"./iframe-pYbByW2k.js";import{G as o,Ln as s,h as c,t as l}from"./lucide-react-D6Q_jQuL.js";import{r as u,t as d}from"./button-CZcxCGx-.js";import{n as f,t as p}from"./spinner-ymgJ2cju.js";var m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k;function A(){return(A=e((()=>{t(),i(),l(),u(),f(),m=n(),r(),{expect:h,fn:g}=__STORYBOOK_MODULE_TEST__,_=a.meta({title:`UI/Button`,component:d,parameters:{docs:{description:{component:`Button triggers an action in place: submit a form, open a dialog, save, delete.
It is not for navigation: to move between pages use a link, or
[Breadcrumb](?path=/docs/ui-breadcrumb--docs) and [Pagination](?path=/docs/ui-pagination--docs).
If you must style a link as a button, use the \`link\` variant or \`render={<a href="…" />}\`.
For a static status label use [Badge](?path=/docs/ui-badge--docs); for an on/off state use [Toggle](?path=/docs/ui-toggle--docs).

@summary for user actions that do not navigate to another route`}}}}),v=_.story({name:`Default`,args:{children:`Save changes`,onClick:g()},play:async({canvas:e,userEvent:t,args:n})=>{await t.click(e.getByRole(`button`,{name:`Save changes`})),await h(n.onClick).toHaveBeenCalledOnce()}}),y=_.story({name:`Outline`,args:{variant:`outline`,children:`Cancel`}}),b=_.story({name:`With Icon`,render:e=>(0,m.jsxs)(`div`,{className:`flex gap-2`,children:[(0,m.jsxs)(d,{...e,children:[(0,m.jsx)(o,{"data-icon":`inline-start`}),`New project`]}),(0,m.jsxs)(d,{...e,variant:`outline`,children:[`Next`,(0,m.jsx)(s,{"data-icon":`inline-end`})]})]})}),x=_.story({name:`Secondary`,args:{variant:`secondary`,children:`Duplicate`}}),S=_.story({name:`Ghost`,args:{variant:`ghost`,children:`Edit`}}),C=_.story({name:`Destructive`,render:e=>(0,m.jsxs)(d,{...e,variant:`destructive`,children:[(0,m.jsx)(c,{"data-icon":`inline-start`}),`Delete project`]})}),w=_.story({name:`Link`,args:{variant:`link`,children:`Learn more`}}),T=_.story({name:`Sizes`,render:e=>(0,m.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,m.jsx)(d,{...e,size:`xs`,children:`Extra small`}),(0,m.jsx)(d,{...e,size:`sm`,children:`Small`}),(0,m.jsx)(d,{...e,size:`default`,children:`Default`}),(0,m.jsx)(d,{...e,size:`lg`,children:`Large`})]})}),E=_.story({name:`Icon Sizes`,render:e=>(0,m.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,m.jsx)(d,{...e,size:`icon-xs`,variant:`outline`,"aria-label":`Add item`,children:(0,m.jsx)(o,{})}),(0,m.jsx)(d,{...e,size:`icon-sm`,variant:`outline`,"aria-label":`Add item`,children:(0,m.jsx)(o,{})}),(0,m.jsx)(d,{...e,size:`icon`,variant:`outline`,"aria-label":`Add item`,children:(0,m.jsx)(o,{})}),(0,m.jsx)(d,{...e,size:`icon-lg`,variant:`outline`,"aria-label":`Add item`,children:(0,m.jsx)(o,{})})]})}),D=_.story({name:`Loading`,render:e=>(0,m.jsxs)(d,{...e,disabled:!0,children:[(0,m.jsx)(p,{"data-icon":`inline-start`}),`Saving`]})}),O=_.story({name:`Disabled`,args:{disabled:!0,children:`Save changes`},play:async({canvas:e})=>{await h(e.getByRole(`button`,{name:`Save changes`})).toBeDisabled()}}),k=[`Default`,`Outline`,`WithIcon`,`Secondary`,`Ghost`,`Destructive`,`Link`,`Sizes`,`IconSizes`,`Loading`,`Disabled`],v.input.parameters={...v.input.parameters,docs:{...v.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Default",
  args: { children: "Save changes", onClick: fn() },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Save changes" }))
    await expect(args.onClick).toHaveBeenCalledOnce()
  },
})`,...v.input.parameters?.docs?.source},description:{story:`The primary action of a view, such as Save or Continue. Keep one per view.

@summary for the main action in a view`,...v.input.parameters?.docs?.description}}},y.input.parameters={...y.input.parameters,docs:{...y.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Outline",
  args: { variant: "outline", children: "Cancel" },
})`,...y.input.parameters?.docs?.source},description:{story:`Secondary actions beside the primary one, such as Cancel next to Save.

@summary for a secondary action next to the primary one, such as Cancel`,...y.input.parameters?.docs?.description}}},b.input.parameters={...b.input.parameters,docs:{...b.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "With Icon",
  render: (args) => (
    <div className="flex gap-2">
      <Button {...args}>
        <PlusIcon data-icon="inline-start" />
        New project
      </Button>
      <Button {...args} variant="outline">
        Next
        <ArrowRightIcon data-icon="inline-end" />
      </Button>
    </div>
  ),
})`,...b.input.parameters?.docs?.source},description:{story:`An icon makes the action scannable. Mark the icon with \`data-icon\` so the padding adjusts.

@summary when an icon makes the action quicker to scan`,...b.input.parameters?.docs?.description}}},x.input.parameters={...x.input.parameters,docs:{...x.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Secondary",
  args: { variant: "secondary", children: "Duplicate" },
})`,...x.input.parameters?.docs?.source},description:{story:`A neutral filled action that should not compete with the primary button.

@summary for a filled action that should not compete with the primary one`,...x.input.parameters?.docs?.description}}},S.input.parameters={...S.input.parameters,docs:{...S.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Ghost",
  args: { variant: "ghost", children: "Edit" },
})`,...S.input.parameters?.docs?.source},description:{story:`Toolbars and dense rows where a border or fill would add noise.

@summary for toolbars and dense rows where a border or fill adds noise`,...S.input.parameters?.docs?.description}}},C.input.parameters={...C.input.parameters,docs:{...C.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Destructive",
  render: (args) => (
    <Button {...args} variant="destructive">
      <TrashIcon data-icon="inline-start" />
      Delete project
    </Button>
  ),
})`,...C.input.parameters?.docs?.source},description:{story:`Actions that delete or cannot be undone. Pair with a confirmation such as Alert Dialog.

@summary for actions that delete or cannot be undone`,...C.input.parameters?.docs?.description}}},w.input.parameters={...w.input.parameters,docs:{...w.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Link",
  args: { variant: "link", children: "Learn more" },
})`,...w.input.parameters?.docs?.source},description:{story:`An action inside running text. For real navigation prefer a link element.

@summary for an action inside running text`,...w.input.parameters?.docs?.description}}},T.input.parameters={...T.input.parameters,docs:{...T.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Sizes",
  render: (args) => (
    <div className="flex items-center gap-2">
      <Button {...args} size="xs">
        Extra small
      </Button>
      <Button {...args} size="sm">
        Small
      </Button>
      <Button {...args} size="default">
        Default
      </Button>
      <Button {...args} size="lg">
        Large
      </Button>
    </div>
  ),
})`,...T.input.parameters?.docs?.source},description:{story:"Pick the size by density: `xs`/`sm` in tables and toolbars, `lg` for hero or touch layouts.\n\n@summary to match the density: xs/sm in tables and toolbars, lg for touch",...T.input.parameters?.docs?.description}}},E.input.parameters={...E.input.parameters,docs:{...E.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Icon Sizes",
  render: (args) => (
    <div className="flex items-center gap-2">
      <Button {...args} size="icon-xs" variant="outline" aria-label="Add item">
        <PlusIcon />
      </Button>
      <Button {...args} size="icon-sm" variant="outline" aria-label="Add item">
        <PlusIcon />
      </Button>
      <Button {...args} size="icon" variant="outline" aria-label="Add item">
        <PlusIcon />
      </Button>
      <Button {...args} size="icon-lg" variant="outline" aria-label="Add item">
        <PlusIcon />
      </Button>
    </div>
  ),
})`,...E.input.parameters?.docs?.source},description:{story:`Square icon-only buttons for compact toolbars. Always give them an \`aria-label\`.

@summary for compact toolbars where an icon names the action`,...E.input.parameters?.docs?.description}}},D.input.parameters={...D.input.parameters,docs:{...D.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Loading",
  render: (args) => (
    <Button {...args} disabled>
      <Spinner data-icon="inline-start" />
      Saving
    </Button>
  ),
})`,...D.input.parameters?.docs?.source},description:{story:`While a request runs, disable the button and show a Spinner so it cannot be sent twice.

@summary while a request runs, so the action cannot be sent twice`,...D.input.parameters?.docs?.description}}},O.input.parameters={...O.input.parameters,docs:{...O.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Disabled",
  args: { disabled: true, children: "Save changes" },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("button", { name: "Save changes" })
    ).toBeDisabled()
  },
})`,...O.input.parameters?.docs?.source},description:{story:`The action is unavailable, for example until a form is valid. It cannot be clicked.

@summary when the action is unavailable, such as until a form is valid`,...O.input.parameters?.docs?.description}}}})))()}A();export{v as Default,C as Destructive,O as Disabled,S as Ghost,E as IconSizes,w as Link,D as Loading,y as Outline,x as Secondary,T as Sizes,b as WithIcon,k as __namedExportsOrder,_ as default};