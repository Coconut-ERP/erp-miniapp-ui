import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{B as t,S as n,V as r,n as i,r as a,z as o}from"./iframe-DaeI-I_N.js";import{n as s,t as c}from"./dist-B1ljAZPu.js";import{Ct as l,Gt as u,a as d,ht as f,sn as p,t as m,tn as h,x as g}from"./lucide-react-B_Evnmej.js";import{n as _,t as v}from"./spinner-BjTuF09-.js";import{i as y,n as b,r as x,t as S}from"./collapsible-DlISDwsY.js";function C({className:e,...t}){return(0,j.jsx)(`div`,{"data-slot":`trace`,className:c(`flex w-full min-w-0 flex-col gap-2 *:has-[>[data-slot=trace-line]]:flex *:has-[>[data-slot=trace-line]]:w-fit *:has-[>[data-slot=trace-line]]:max-w-full *:has-[>[data-slot=trace-line]]:min-w-0 *:has-[>[data-slot=trace-line]]:rounded-md *:has-[>[data-slot=trace-line]]:text-left *:has-[>[data-slot=trace-line]]:outline-none *:has-[>[data-slot=trace-line]]:focus-visible:ring-3 *:has-[>[data-slot=trace-line]]:focus-visible:ring-ring/50`,e),...t})}function w({className:e,status:t,...n}){return(0,j.jsx)(`span`,{"data-slot":`trace-line`,"data-status":t,className:c(`flex w-fit max-w-full min-w-0 items-center gap-2 text-sm text-muted-foreground transition-colors in-[a,button]:cursor-pointer in-[a:hover,button:hover]:text-foreground data-[status=error]:text-destructive data-[status=error]:in-[a:hover,button:hover]:text-destructive data-[status=pending]:opacity-60 data-[status=running]:*:data-[slot=trace-title]:shimmer`,e),...n})}function T({className:e,...t}){return(0,j.jsx)(`span`,{"data-slot":`trace-icon`,"aria-hidden":`true`,className:c(`flex size-4 shrink-0 items-center justify-center [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 [[data-slot=trace-title]~&]:-ml-1`,e),...t})}function E({className:e,...t}){return(0,j.jsx)(`span`,{"data-slot":`trace-title`,className:c(`min-w-0 truncate motion-reduce:shimmer-none`,e),...t})}function D({className:e,...t}){return(0,j.jsx)(`span`,{"data-slot":`trace-description`,className:c(`shrink-0 text-muted-foreground/70 tabular-nums`,e),...t})}function O({className:e,...t}){return(0,j.jsx)(S,{"data-slot":`trace-collapsible`,className:c(`flex w-full min-w-0 flex-col`,e),...t})}function k({className:e,children:t,...n}){return(0,j.jsxs)(x,{"data-slot":`trace-collapsible-trigger`,className:c(`group/trace-collapsible-trigger flex w-fit max-w-full min-w-0 cursor-pointer items-center gap-1 rounded-md text-left text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 has-[[data-status=error]]:text-destructive`,e),...n,children:[t,(0,j.jsx)(T,{className:`transition-transform group-aria-expanded/trace-collapsible-trigger:rotate-90`,children:(0,j.jsx)(h,{})})]})}function A({className:e,children:t,...n}){return(0,j.jsx)(b,{"data-slot":`trace-collapsible-content`,className:`h-(--collapsible-panel-height) min-w-0 overflow-hidden transition-[height] duration-200 data-ending-style:h-0 data-starting-style:h-0`,...n,children:(0,j.jsx)(`div`,{"data-slot":`trace-collapsible-content-inner`,className:c(`mt-2 mb-1 ml-[calc(--spacing(2)-1px)] min-w-0 border-l pr-1 pl-4 leading-relaxed wrap-break-word text-muted-foreground`,e),children:t})})}var j;function M(){return(M=e((()=>{o(),s(),y(),m(),j=n()})))()}var N,P,F,I,L,R,z,B,V,H,U;function W(){return(W=e((()=>{t(),i(),m(),_(),M(),N=n(),r(),{expect:P,waitFor:F}=__STORYBOOK_MODULE_TEST__,I=a.meta({title:`UI/Trace`,component:C,subcomponents:{TraceLine:w,TraceIcon:T,TraceTitle:E,TraceDescription:D,TraceCollapsible:O,TraceCollapsibleTrigger:k,TraceCollapsibleContent:A},parameters:{docs:{description:{component:"Trace lists the steps an AI agent took to answer: tool calls, searches, file reads. Each `TraceLine`\nholds a `TraceIcon`, a `TraceTitle` and an optional `TraceDescription` (count or duration), and its\n`status` marks a step as `running`, `pending` or `error`. `TraceCollapsible` folds a step's details\nunder it. Show it above the answer inside a [Message](?path=/docs/ui-message--docs); put command\noutput in a [Code Block](?path=/docs/ui-code-block--docs).\n\nProps: every native `<div>` attribute (plus `className`, merged with the default classes); there are no custom props.\n\n@summary the steps an AI agent took, with status and expandable details"}}}}),L=I.story({name:`Default`,render:e=>(0,N.jsxs)(C,{...e,className:`w-96`,children:[(0,N.jsxs)(w,{children:[(0,N.jsx)(T,{children:(0,N.jsx)(f,{})}),(0,N.jsx)(E,{children:`Searched the web for "Lisbon weather"`}),(0,N.jsx)(D,{children:`6 results`})]}),(0,N.jsxs)(w,{children:[(0,N.jsx)(T,{children:(0,N.jsx)(l,{})}),(0,N.jsx)(E,{children:`Read forecast.json`}),(0,N.jsx)(D,{children:`0.4s`})]}),(0,N.jsxs)(w,{children:[(0,N.jsx)(T,{children:(0,N.jsx)(p,{})}),(0,N.jsx)(E,{children:`Done`})]})]})}),R=I.story({name:`Collapsible`,render:e=>(0,N.jsx)(C,{...e,className:`w-96`,children:(0,N.jsxs)(O,{children:[(0,N.jsx)(k,{children:(0,N.jsxs)(w,{children:[(0,N.jsx)(T,{children:(0,N.jsx)(g,{})}),(0,N.jsx)(E,{children:`Ran npm test`}),(0,N.jsx)(D,{children:`12s`})]})}),(0,N.jsx)(A,{children:`48 tests passed, 0 failed.`})]})}),play:async({canvas:e,userEvent:t})=>{let n=e.getByRole(`button`,{name:/Ran npm test/});await P(n).toHaveAttribute(`aria-expanded`,`false`),await t.click(n),await P(n).toHaveAttribute(`aria-expanded`,`true`),await F(()=>P(e.getByText(`48 tests passed, 0 failed.`)).toBeVisible())}}),z=I.story({name:`Running`,render:e=>(0,N.jsxs)(C,{...e,className:`w-96`,children:[(0,N.jsxs)(w,{children:[(0,N.jsx)(T,{children:(0,N.jsx)(p,{})}),(0,N.jsx)(E,{children:`Read package.json`})]}),(0,N.jsxs)(w,{status:`running`,children:[(0,N.jsx)(T,{children:(0,N.jsx)(v,{})}),(0,N.jsx)(E,{children:`Installing dependencies`})]})]})}),B=I.story({name:`Pending`,render:e=>(0,N.jsxs)(C,{...e,className:`w-96`,children:[(0,N.jsxs)(w,{status:`pending`,children:[(0,N.jsx)(T,{children:(0,N.jsx)(u,{})}),(0,N.jsx)(E,{children:`Run the test suite`})]}),(0,N.jsxs)(w,{status:`pending`,children:[(0,N.jsx)(T,{children:(0,N.jsx)(u,{})}),(0,N.jsx)(E,{children:`Open a pull request`})]})]})}),V=I.story({name:`Error`,render:e=>(0,N.jsx)(C,{...e,className:`w-96`,children:(0,N.jsxs)(w,{status:`error`,children:[(0,N.jsx)(T,{children:(0,N.jsx)(d,{})}),(0,N.jsx)(E,{children:`Could not reach api.example.com`}),(0,N.jsx)(D,{children:`timeout`})]})})}),H=I.story({name:`Clickable`,render:e=>(0,N.jsx)(C,{...e,className:`w-96`,children:(0,N.jsx)(`button`,{type:`button`,children:(0,N.jsxs)(w,{children:[(0,N.jsx)(T,{children:(0,N.jsx)(l,{})}),(0,N.jsx)(E,{children:`Read src/app.tsx`}),(0,N.jsx)(D,{children:`214 lines`})]})})}),play:async({canvas:e,userEvent:t})=>{await t.tab(),await P(e.getByRole(`button`,{name:/Read src\/app\.tsx/})).toHaveFocus()}}),U=[`Default`,`Collapsible`,`Running`,`Pending`,`ErrorState`,`Clickable`],L.input.parameters={...L.input.parameters,docs:{...L.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Default",
  render: (args) => (
    <Trace {...args} className="w-96">
      <TraceLine>
        <TraceIcon>
          <GlobeIcon />
        </TraceIcon>
        <TraceTitle>Searched the web for "Lisbon weather"</TraceTitle>
        <TraceDescription>6 results</TraceDescription>
      </TraceLine>
      <TraceLine>
        <TraceIcon>
          <FileSearchIcon />
        </TraceIcon>
        <TraceTitle>Read forecast.json</TraceTitle>
        <TraceDescription>0.4s</TraceDescription>
      </TraceLine>
      <TraceLine>
        <TraceIcon>
          <CheckIcon />
        </TraceIcon>
        <TraceTitle>Done</TraceTitle>
      </TraceLine>
    </Trace>
  ),
})`,...L.input.parameters?.docs?.source},description:{story:`Steps the agent finished before answering, so the user can see what the answer is based on.

@summary to show the steps an answer is based on`,...L.input.parameters?.docs?.description}}},R.input.parameters={...R.input.parameters,docs:{...R.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Collapsible",
  render: (args) => (
    <Trace {...args} className="w-96">
      <TraceCollapsible>
        <TraceCollapsibleTrigger>
          <TraceLine>
            <TraceIcon>
              <TerminalIcon />
            </TraceIcon>
            <TraceTitle>Ran npm test</TraceTitle>
            <TraceDescription>12s</TraceDescription>
          </TraceLine>
        </TraceCollapsibleTrigger>
        <TraceCollapsibleContent>
          48 tests passed, 0 failed.
        </TraceCollapsibleContent>
      </TraceCollapsible>
    </Trace>
  ),
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: /Ran npm test/ })
    await expect(trigger).toHaveAttribute("aria-expanded", "false")
    await userEvent.click(trigger)
    await expect(trigger).toHaveAttribute("aria-expanded", "true")
    await waitFor(() =>
      expect(canvas.getByText("48 tests passed, 0 failed.")).toBeVisible()
    )
  },
})`,...R.input.parameters?.docs?.source},description:{story:`A step with details the user may want to check, such as the command and its output. It starts folded
so the trace stays short.

@summary when users may want to check a step's details, such as its output`,...R.input.parameters?.docs?.description}}},z.input.parameters={...z.input.parameters,docs:{...z.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Running",
  render: (args) => (
    <Trace {...args} className="w-96">
      <TraceLine>
        <TraceIcon>
          <CheckIcon />
        </TraceIcon>
        <TraceTitle>Read package.json</TraceTitle>
      </TraceLine>
      <TraceLine status="running">
        <TraceIcon>
          <Spinner />
        </TraceIcon>
        <TraceTitle>Installing dependencies</TraceTitle>
      </TraceLine>
    </Trace>
  ),
})`,...z.input.parameters?.docs?.source},description:{story:`The step in progress. The title shimmers and a spinner replaces the icon until it finishes.

@summary while the agent works on a step`,...z.input.parameters?.docs?.description}}},B.input.parameters={...B.input.parameters,docs:{...B.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Pending",
  render: (args) => (
    <Trace {...args} className="w-96">
      <TraceLine status="pending">
        <TraceIcon>
          <CircleIcon />
        </TraceIcon>
        <TraceTitle>Run the test suite</TraceTitle>
      </TraceLine>
      <TraceLine status="pending">
        <TraceIcon>
          <CircleIcon />
        </TraceIcon>
        <TraceTitle>Open a pull request</TraceTitle>
      </TraceLine>
    </Trace>
  ),
})`,...B.input.parameters?.docs?.source},description:{story:`Steps the agent plans to take but has not started. They are dimmed so the current step stands out.

@summary to show what the agent plans to do next`,...B.input.parameters?.docs?.description}}},V.input.parameters={...V.input.parameters,docs:{...V.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Error",
  render: (args) => (
    <Trace {...args} className="w-96">
      <TraceLine status="error">
        <TraceIcon>
          <XIcon />
        </TraceIcon>
        <TraceTitle>Could not reach api.example.com</TraceTitle>
        <TraceDescription>timeout</TraceDescription>
      </TraceLine>
    </Trace>
  ),
})`,...V.input.parameters?.docs?.source},description:{story:`A step that failed. Say what failed in the title; put the error output in a collapsible below it.

@summary when a step failed and users need to know why`,...V.input.parameters?.docs?.description}}},H.input.parameters={...H.input.parameters,docs:{...H.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Clickable",
  render: (args) => (
    <Trace {...args} className="w-96">
      <button type="button">
        <TraceLine>
          <TraceIcon>
            <FileSearchIcon />
          </TraceIcon>
          <TraceTitle>Read src/app.tsx</TraceTitle>
          <TraceDescription>214 lines</TraceDescription>
        </TraceLine>
      </button>
    </Trace>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab()
    await expect(
      canvas.getByRole("button", { name: /Read src\\/app\\.tsx/ })
    ).toHaveFocus()
  },
})`,...H.input.parameters?.docs?.source},description:{story:`A step that links to its result, such as opening the file the agent read. Wrap the line in a button
or link; it gets a hover color and a focus ring.

@summary when a step leads to its result, such as the file the agent read`,...H.input.parameters?.docs?.description}}}})))()}W();export{H as Clickable,R as Collapsible,L as Default,V as ErrorState,B as Pending,z as Running,U as __namedExportsOrder,I as default};