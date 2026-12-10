import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{S as t,n,r}from"./iframe-pYbByW2k.js";import{r as i,t as a}from"./button-CZcxCGx-.js";import{n as o,t as s}from"./input-BEUX3oUE.js";import{n as c,t as l}from"./label-BVcqkDgh.js";import{a as u,c as d,i as f,n as p,o as m,r as h,s as g,t as _}from"./card-B9E-JEG_.js";var v,y,b,x,S,C,w;function T(){return(T=e((()=>{n(),i(),d(),o(),c(),v=t(),y=r.meta({title:`UI/Card`,component:_,subcomponents:{CardHeader:m,CardTitle:g,CardDescription:f,CardAction:p,CardContent:h,CardFooter:u},parameters:{docs:{description:{component:"Card groups one piece of content and its actions on a raised surface: a settings section, a plan,\na summary tile on a dashboard. Compose `CardHeader` (title, description, optional `CardAction`),\n`CardContent` and `CardFooter`. For a row in a list use [Item](?path=/docs/ui-item--docs); for a\nmessage that interrupts the flow use [Alert](?path=/docs/ui-alert--docs).\n\n@summary a surface that groups related content and its actions"}}}}),b=y.story({name:`Default`,render:e=>(0,v.jsxs)(_,{...e,className:`w-80`,children:[(0,v.jsxs)(m,{children:[(0,v.jsx)(g,{children:`Create project`}),(0,v.jsx)(f,{children:`Deploy your new project in one click.`})]}),(0,v.jsx)(h,{children:(0,v.jsxs)(`div`,{className:`flex flex-col gap-2`,children:[(0,v.jsx)(l,{htmlFor:`card-default-name`,children:`Name`}),(0,v.jsx)(s,{id:`card-default-name`,placeholder:`my-app`})]})}),(0,v.jsxs)(u,{className:`justify-end gap-2`,children:[(0,v.jsx)(a,{variant:`outline`,children:`Cancel`}),(0,v.jsx)(a,{children:`Deploy`})]})]})}),x=y.story({name:`With Action`,render:e=>(0,v.jsxs)(_,{...e,className:`w-80`,children:[(0,v.jsxs)(m,{children:[(0,v.jsx)(g,{children:`Recent sales`}),(0,v.jsx)(f,{children:`You made 265 sales this month.`}),(0,v.jsx)(p,{children:(0,v.jsx)(a,{variant:`link`,size:`sm`,children:`View all`})})]}),(0,v.jsx)(h,{children:(0,v.jsx)(`p`,{children:`Olivia Martin bought the Pro plan for $1,999.00.`})})]})}),S=y.story({name:`Small`,render:e=>(0,v.jsxs)(_,{...e,size:`sm`,className:`w-56`,children:[(0,v.jsxs)(m,{children:[(0,v.jsx)(f,{children:`Total revenue`}),(0,v.jsx)(g,{className:`text-2xl tabular-nums`,children:`$45,231.89`})]}),(0,v.jsx)(h,{className:`text-muted-foreground`,children:`+20.1% from last month`})]})}),C=y.story({name:`With Image`,render:e=>(0,v.jsxs)(_,{...e,className:`w-72`,children:[(0,v.jsx)(`img`,{src:`data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 9'%3E%3Crect width='16' height='9' fill='%23d4d4d8'/%3E%3C/svg%3E`,alt:`Mountain lake at sunrise`,className:`aspect-video w-full object-cover`}),(0,v.jsxs)(m,{children:[(0,v.jsx)(g,{children:`Lake Louise`}),(0,v.jsx)(f,{children:`A 3-day guided hike in Banff National Park.`})]})]})}),w=[`Default`,`WithAction`,`Small`,`WithImage`],b.input.parameters={...b.input.parameters,docs:{...b.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Default",
  render: (args) => (
    <Card {...args} className="w-80">
      <CardHeader>
        <CardTitle>Create project</CardTitle>
        <CardDescription>Deploy your new project in one click.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-2">
          <Label htmlFor="card-default-name">Name</Label>
          <Input id="card-default-name" placeholder="my-app" />
        </div>
      </CardContent>
      <CardFooter className="justify-end gap-2">
        <Button variant="outline">Cancel</Button>
        <Button>Deploy</Button>
      </CardFooter>
    </Card>
  ),
})`,...b.input.parameters?.docs?.source},description:{story:`A self-contained section with a heading, its body and the actions that apply to it.

@summary for a self-contained section with its own heading and actions`,...b.input.parameters?.docs?.description}}},x.input.parameters={...x.input.parameters,docs:{...x.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "With Action",
  render: (args) => (
    <Card {...args} className="w-80">
      <CardHeader>
        <CardTitle>Recent sales</CardTitle>
        <CardDescription>You made 265 sales this month.</CardDescription>
        <CardAction>
          <Button variant="link" size="sm">
            View all
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <p>Olivia Martin bought the Pro plan for $1,999.00.</p>
      </CardContent>
    </Card>
  ),
})`,...x.input.parameters?.docs?.source},description:{story:`\`CardAction\` pins a control to the top-right of the header, such as a link to see all or a menu.

@summary when a section needs one control in its corner, such as "See all"`,...x.input.parameters?.docs?.description}}},S.input.parameters={...S.input.parameters,docs:{...S.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Small",
  render: (args) => (
    <Card {...args} size="sm" className="w-56">
      <CardHeader>
        <CardDescription>Total revenue</CardDescription>
        <CardTitle className="text-2xl tabular-nums">$45,231.89</CardTitle>
      </CardHeader>
      <CardContent className="text-muted-foreground">
        +20.1% from last month
      </CardContent>
    </Card>
  ),
})`,...S.input.parameters?.docs?.source},description:{story:`\`size="sm"\` tightens the spacing for dense grids such as dashboard stat tiles.

@summary for dense grids such as dashboard stat tiles`,...S.input.parameters?.docs?.description}}},C.input.parameters={...C.input.parameters,docs:{...C.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "With Image",
  render: (args) => (
    <Card {...args} className="w-72">
      <img
        src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 9'%3E%3Crect width='16' height='9' fill='%23d4d4d8'/%3E%3C/svg%3E"
        alt="Mountain lake at sunrise"
        className="aspect-video w-full object-cover"
      />
      <CardHeader>
        <CardTitle>Lake Louise</CardTitle>
        <CardDescription>
          A 3-day guided hike in Banff National Park.
        </CardDescription>
      </CardHeader>
    </Card>
  ),
})`,...C.input.parameters?.docs?.source},description:{story:`An image as the first child goes edge to edge at the top, for products or articles.

@summary for products or articles led by a picture`,...C.input.parameters?.docs?.description}}}})))()}T();export{b as Default,S as Small,x as WithAction,C as WithImage,w as __namedExportsOrder,y as default};