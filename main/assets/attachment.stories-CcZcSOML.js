import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{B as t,S as n,V as r,n as i,r as a,z as o}from"./iframe-DaeI-I_N.js";import{U as s,a as c,qt as l,t as u,xt as d}from"./lucide-react-B_Evnmej.js";import{n as f,t as p}from"./spinner-BjTuF09-.js";import{a as m,c as h,i as g,l as _,n as v,o as y,r as b,s as x,t as S,u as C}from"./attachment-CepYRSd-.js";var w,T,E,D,O,k,A,j,M,N,P,F,I,L;function R(){return(R=e((()=>{t(),i(),w=o(),u(),C(),f(),T=n(),r(),{expect:E}=__STORYBOOK_MODULE_TEST__,D=a.meta({title:`UI/Attachment`,component:S,subcomponents:{AttachmentMedia:x,AttachmentContent:g,AttachmentTitle:h,AttachmentDescription:m,AttachmentActions:b,AttachmentAction:v,AttachmentTrigger:_,AttachmentGroup:y},parameters:{docs:{description:{component:"Attachment shows a file added to a chat message or a composer: an icon or thumbnail in\n`AttachmentMedia`, name and details in `AttachmentContent`, and actions such as remove in\n`AttachmentActions`. `state` tracks the upload (`idle`, `uploading`, `processing`, `error`, `done`),\n`size` and `orientation` fit it to the space. `AttachmentTrigger` makes the whole card open a preview.\nPlace it inside a [Message](?path=/docs/ui-message--docs) next to a [Bubble](?path=/docs/ui-bubble--docs);\nline several up in `AttachmentGroup`. For a generic list row use [Item](?path=/docs/ui-item--docs).\n\n@summary a file in a chat message or composer, with upload state and actions"}}}}),O=D.story({name:`Default`,render:function(e){let[t,n]=(0,w.useState)(!0);return t?(0,T.jsxs)(S,{...e,children:[(0,T.jsx)(x,{children:(0,T.jsx)(d,{})}),(0,T.jsxs)(g,{children:[(0,T.jsx)(h,{children:`q3-report.pdf`}),(0,T.jsx)(m,{children:`PDF · 2.4 MB`})]}),(0,T.jsx)(b,{children:(0,T.jsx)(v,{"aria-label":`Remove q3-report.pdf`,onClick:()=>n(!1),children:(0,T.jsx)(c,{})})})]}):(0,T.jsx)(`p`,{className:`text-sm text-muted-foreground`,children:`No files attached`})},play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`Remove q3-report.pdf`})),await E(e.queryByText(`q3-report.pdf`)).not.toBeInTheDocument(),await E(e.getByText(`No files attached`)).toBeInTheDocument()}}),k=D.story({name:`Image`,render:e=>(0,T.jsxs)(S,{...e,orientation:`vertical`,children:[(0,T.jsx)(x,{variant:`image`,children:(0,T.jsx)(`img`,{src:`/favicon.svg`,alt:``})}),(0,T.jsxs)(g,{children:[(0,T.jsx)(h,{children:`logo.svg`}),(0,T.jsx)(m,{children:`SVG · 4 KB`})]})]})}),A=D.story({name:`Uploading`,render:e=>(0,T.jsxs)(S,{...e,state:`uploading`,children:[(0,T.jsx)(x,{children:(0,T.jsx)(p,{})}),(0,T.jsxs)(g,{children:[(0,T.jsx)(h,{children:`meeting-notes.docx`}),(0,T.jsx)(m,{children:`Uploading · 45%`})]}),(0,T.jsx)(b,{children:(0,T.jsx)(v,{"aria-label":`Cancel upload`,children:(0,T.jsx)(c,{})})})]})}),j=D.story({name:`Processing`,render:e=>(0,T.jsxs)(S,{...e,state:`processing`,children:[(0,T.jsx)(x,{children:(0,T.jsx)(p,{})}),(0,T.jsxs)(g,{children:[(0,T.jsx)(h,{children:`contract-v2.pdf`}),(0,T.jsx)(m,{children:`Reading document…`})]})]})}),M=D.story({name:`Error`,render:e=>(0,T.jsxs)(S,{...e,state:`error`,children:[(0,T.jsx)(x,{children:(0,T.jsx)(l,{})}),(0,T.jsxs)(g,{children:[(0,T.jsx)(h,{children:`recording.mov`}),(0,T.jsx)(m,{children:`File is larger than 25 MB`})]}),(0,T.jsx)(b,{children:(0,T.jsx)(v,{"aria-label":`Remove recording.mov`,children:(0,T.jsx)(c,{})})})]})}),N=D.story({name:`Idle`,render:e=>(0,T.jsxs)(S,{...e,state:`idle`,children:[(0,T.jsx)(x,{children:(0,T.jsx)(s,{})}),(0,T.jsxs)(g,{children:[(0,T.jsx)(h,{children:`No file selected`}),(0,T.jsx)(m,{children:`PDF or DOCX, up to 25 MB`})]})]})}),P=D.story({name:`Sizes`,render:e=>(0,T.jsxs)(`div`,{className:`flex flex-col items-start gap-3`,children:[(0,T.jsxs)(S,{...e,size:`default`,children:[(0,T.jsx)(x,{children:(0,T.jsx)(d,{})}),(0,T.jsxs)(g,{children:[(0,T.jsx)(h,{children:`brief.pdf`}),(0,T.jsx)(m,{children:`Default`})]})]}),(0,T.jsxs)(S,{...e,size:`sm`,children:[(0,T.jsx)(x,{children:(0,T.jsx)(d,{})}),(0,T.jsxs)(g,{children:[(0,T.jsx)(h,{children:`brief.pdf`}),(0,T.jsx)(m,{children:`Small`})]})]}),(0,T.jsxs)(S,{...e,size:`xs`,children:[(0,T.jsx)(x,{children:(0,T.jsx)(d,{})}),(0,T.jsx)(g,{children:(0,T.jsx)(h,{children:`brief.pdf`})})]})]})}),F=D.story({name:`Group`,render:e=>(0,T.jsxs)(y,{className:`w-96`,children:[(0,T.jsxs)(S,{...e,orientation:`vertical`,children:[(0,T.jsx)(x,{children:(0,T.jsx)(d,{})}),(0,T.jsxs)(g,{children:[(0,T.jsx)(h,{children:`invoice-001.pdf`}),(0,T.jsx)(m,{children:`120 KB`})]})]}),(0,T.jsxs)(S,{...e,orientation:`vertical`,children:[(0,T.jsx)(x,{children:(0,T.jsx)(d,{})}),(0,T.jsxs)(g,{children:[(0,T.jsx)(h,{children:`invoice-002.pdf`}),(0,T.jsx)(m,{children:`98 KB`})]})]}),(0,T.jsxs)(S,{...e,orientation:`vertical`,children:[(0,T.jsx)(x,{variant:`image`,children:(0,T.jsx)(`img`,{src:`/favicon.svg`,alt:``})}),(0,T.jsxs)(g,{children:[(0,T.jsx)(h,{children:`receipt.png`}),(0,T.jsx)(m,{children:`310 KB`})]})]})]})}),I=D.story({name:`Clickable`,render:e=>(0,T.jsxs)(S,{...e,children:[(0,T.jsx)(_,{"aria-label":`Open q3-report.pdf`}),(0,T.jsx)(x,{children:(0,T.jsx)(d,{})}),(0,T.jsxs)(g,{children:[(0,T.jsx)(h,{children:`q3-report.pdf`}),(0,T.jsx)(m,{children:`PDF · 2.4 MB`})]})]}),play:async({canvas:e,userEvent:t})=>{await t.tab(),await E(e.getByRole(`button`,{name:`Open q3-report.pdf`})).toHaveFocus()}}),L=[`Default`,`ImageAttachment`,`Uploading`,`Processing`,`ErrorState`,`Idle`,`Sizes`,`Group`,`Clickable`],O.input.parameters={...O.input.parameters,docs:{...O.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Default",
  render: function DefaultRender(args) {
    const [attached, setAttached] = useState(true)
    if (!attached)
      return <p className="text-sm text-muted-foreground">No files attached</p>
    return (
      <Attachment {...args}>
        <AttachmentMedia>
          <FileTextIcon />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>q3-report.pdf</AttachmentTitle>
          <AttachmentDescription>PDF · 2.4 MB</AttachmentDescription>
        </AttachmentContent>
        <AttachmentActions>
          <AttachmentAction
            aria-label="Remove q3-report.pdf"
            onClick={() => setAttached(false)}
          >
            <XIcon />
          </AttachmentAction>
        </AttachmentActions>
      </Attachment>
    )
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: "Remove q3-report.pdf" })
    )
    await expect(canvas.queryByText("q3-report.pdf")).not.toBeInTheDocument()
    await expect(canvas.getByText("No files attached")).toBeInTheDocument()
  },
})`,...O.input.parameters?.docs?.source},description:{story:`A file that finished uploading in the composer, with a button to remove it before sending.

@summary for a file added to the composer that users may remove before sending`,...O.input.parameters?.docs?.description}}},k.input.parameters={...k.input.parameters,docs:{...k.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Image",
  render: (args) => (
    <Attachment {...args} orientation="vertical">
      <AttachmentMedia variant="image">
        <img src="/favicon.svg" alt="" />
      </AttachmentMedia>
      <AttachmentContent>
        <AttachmentTitle>logo.svg</AttachmentTitle>
        <AttachmentDescription>SVG · 4 KB</AttachmentDescription>
      </AttachmentContent>
    </Attachment>
  ),
})`,...k.input.parameters?.docs?.source},description:{story:`An image shown as a thumbnail. Vertical orientation gives the picture more room.

@summary when the file is an image users recognise by its picture`,...k.input.parameters?.docs?.description}}},A.input.parameters={...A.input.parameters,docs:{...A.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Uploading",
  render: (args) => (
    <Attachment {...args} state="uploading">
      <AttachmentMedia>
        <Spinner />
      </AttachmentMedia>
      <AttachmentContent>
        <AttachmentTitle>meeting-notes.docx</AttachmentTitle>
        <AttachmentDescription>Uploading · 45%</AttachmentDescription>
      </AttachmentContent>
      <AttachmentActions>
        <AttachmentAction aria-label="Cancel upload">
          <XIcon />
        </AttachmentAction>
      </AttachmentActions>
    </Attachment>
  ),
})`,...A.input.parameters?.docs?.source},description:{story:`While the file uploads: a spinner replaces the icon and the title shimmers. Show progress in the
description and let the user cancel.

@summary while a file uploads, so users can follow progress or cancel`,...A.input.parameters?.docs?.description}}},j.input.parameters={...j.input.parameters,docs:{...j.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Processing",
  render: (args) => (
    <Attachment {...args} state="processing">
      <AttachmentMedia>
        <Spinner />
      </AttachmentMedia>
      <AttachmentContent>
        <AttachmentTitle>contract-v2.pdf</AttachmentTitle>
        <AttachmentDescription>Reading document…</AttachmentDescription>
      </AttachmentContent>
    </Attachment>
  ),
})`,...j.input.parameters?.docs?.source},description:{story:`The upload is done but the server is still reading the file, for example extracting text before the
assistant can use it.

@summary when the server still reads the file before the assistant can use it`,...j.input.parameters?.docs?.description}}},M.input.parameters={...M.input.parameters,docs:{...M.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Error",
  render: (args) => (
    <Attachment {...args} state="error">
      <AttachmentMedia>
        <AlertCircleIcon />
      </AttachmentMedia>
      <AttachmentContent>
        <AttachmentTitle>recording.mov</AttachmentTitle>
        <AttachmentDescription>File is larger than 25 MB</AttachmentDescription>
      </AttachmentContent>
      <AttachmentActions>
        <AttachmentAction aria-label="Remove recording.mov">
          <XIcon />
        </AttachmentAction>
      </AttachmentActions>
    </Attachment>
  ),
})`,...M.input.parameters?.docs?.source},description:{story:`The upload failed. Say why in the description and offer to remove the file.

@summary when an upload failed, to say why and let users remove the file`,...M.input.parameters?.docs?.description}}},N.input.parameters={...N.input.parameters,docs:{...N.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Idle",
  render: (args) => (
    <Attachment {...args} state="idle">
      <AttachmentMedia>
        <PaperclipIcon />
      </AttachmentMedia>
      <AttachmentContent>
        <AttachmentTitle>No file selected</AttachmentTitle>
        <AttachmentDescription>PDF or DOCX, up to 25 MB</AttachmentDescription>
      </AttachmentContent>
    </Attachment>
  ),
})`,...N.input.parameters?.docs?.source},description:{story:`A dashed placeholder before a file is chosen, such as a slot the assistant asked the user to fill.

@summary for an empty slot the assistant asked the user to fill with a file`,...N.input.parameters?.docs?.description}}},P.input.parameters={...P.input.parameters,docs:{...P.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Sizes",
  render: (args) => (
    <div className="flex flex-col items-start gap-3">
      <Attachment {...args} size="default">
        <AttachmentMedia>
          <FileTextIcon />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>brief.pdf</AttachmentTitle>
          <AttachmentDescription>Default</AttachmentDescription>
        </AttachmentContent>
      </Attachment>
      <Attachment {...args} size="sm">
        <AttachmentMedia>
          <FileTextIcon />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>brief.pdf</AttachmentTitle>
          <AttachmentDescription>Small</AttachmentDescription>
        </AttachmentContent>
      </Attachment>
      <Attachment {...args} size="xs">
        <AttachmentMedia>
          <FileTextIcon />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>brief.pdf</AttachmentTitle>
        </AttachmentContent>
      </Attachment>
    </div>
  ),
})`,...P.input.parameters?.docs?.source},description:{story:"Smaller sizes for dense places: `sm` in the composer, `xs` inline in a sent message.\n\n@summary to fit dense places: sm in the composer, xs inline in a sent message",...P.input.parameters?.docs?.description}}},F.input.parameters={...F.input.parameters,docs:{...F.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Group",
  render: (args) => (
    <AttachmentGroup className="w-96">
      <Attachment {...args} orientation="vertical">
        <AttachmentMedia>
          <FileTextIcon />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>invoice-001.pdf</AttachmentTitle>
          <AttachmentDescription>120 KB</AttachmentDescription>
        </AttachmentContent>
      </Attachment>
      <Attachment {...args} orientation="vertical">
        <AttachmentMedia>
          <FileTextIcon />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>invoice-002.pdf</AttachmentTitle>
          <AttachmentDescription>98 KB</AttachmentDescription>
        </AttachmentContent>
      </Attachment>
      <Attachment {...args} orientation="vertical">
        <AttachmentMedia variant="image">
          <img src="/favicon.svg" alt="" />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>receipt.png</AttachmentTitle>
          <AttachmentDescription>310 KB</AttachmentDescription>
        </AttachmentContent>
      </Attachment>
    </AttachmentGroup>
  ),
})`,...F.input.parameters?.docs?.source},description:{story:`Several files in one message. \`AttachmentGroup\` lays them out in a row that scrolls sideways when it
overflows.

@summary when one message carries several files`,...F.input.parameters?.docs?.description}}},I.input.parameters={...I.input.parameters,docs:{...I.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Clickable",
  render: (args) => (
    <Attachment {...args}>
      <AttachmentTrigger aria-label="Open q3-report.pdf" />
      <AttachmentMedia>
        <FileTextIcon />
      </AttachmentMedia>
      <AttachmentContent>
        <AttachmentTitle>q3-report.pdf</AttachmentTitle>
        <AttachmentDescription>PDF · 2.4 MB</AttachmentDescription>
      </AttachmentContent>
    </Attachment>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab()
    await expect(
      canvas.getByRole("button", { name: "Open q3-report.pdf" })
    ).toHaveFocus()
  },
})`,...I.input.parameters?.docs?.source},description:{story:"The whole card opens a preview. `AttachmentTrigger` covers the card with one button; actions stay\nclickable above it. Give the trigger an `aria-label` that names the file.\n\n@summary when users should open a preview of the file",...I.input.parameters?.docs?.description}}}})))()}R();export{I as Clickable,O as Default,M as ErrorState,F as Group,N as Idle,k as ImageAttachment,j as Processing,P as Sizes,A as Uploading,L as __namedExportsOrder,D as default};