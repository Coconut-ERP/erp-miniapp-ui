import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{S as t,n,r}from"./iframe-jjVPm5WF.js";import{Nt as i,V as a,Yt as o,t as s}from"./lucide-react-DNzH74PT.js";import{r as c,t as l}from"./button-Cx_8OPrE.js";import{r as u,s as d,t as f}from"./avatar-B0FJ4kUZ.js";import{a as p,c as m,i as h,s as g,t as _,u as v}from"./attachment-Cv2fvoZv.js";import{a as y,n as b,t as x}from"./bubble-BRtxdiHo.js";import{a as S,i as C,n as w,o as T,r as E,s as D,t as O}from"./message-BhvRiXrj.js";var k,A,j,M,N,P,F,I,L;function R(){return(R=e((()=>{n(),s(),v(),d(),y(),c(),D(),k=t(),A=r.meta({title:`UI/Message`,component:O,subcomponents:{MessageGroup:S,MessageAvatar:w,MessageContent:E,MessageHeader:T,MessageFooter:C},parameters:{docs:{description:{component:'Message lays out one turn of a chat: `MessageAvatar` beside `MessageContent`, with an optional\n`MessageHeader` (sender name) and `MessageFooter` (time, actions). `align="end"` mirrors the row for\nthe current user. Put the text in a [Bubble](?path=/docs/ui-bubble--docs) and files in an\n[Attachment](?path=/docs/ui-attachment--docs); stack turns in `MessageGroup`, and scroll a long\nconversation with [Message Scroller](?path=/docs/ui-message-scroller--docs).\n\n@summary the layout of one chat turn: avatar, name, bubbles and footer'}}}}),j=A.story({name:`Default`,render:e=>(0,k.jsxs)(O,{...e,className:`w-96`,children:[(0,k.jsx)(w,{children:(0,k.jsx)(f,{children:(0,k.jsx)(u,{children:`AI`})})}),(0,k.jsxs)(E,{children:[(0,k.jsx)(T,{children:`Assistant`}),(0,k.jsx)(x,{variant:`muted`,children:(0,k.jsx)(b,{children:`I booked the meeting room for Thursday at 10:00.`})})]})]})}),M=A.story({name:`Align End`,render:e=>(0,k.jsxs)(O,{...e,align:`end`,className:`w-96`,children:[(0,k.jsx)(w,{children:(0,k.jsx)(f,{children:(0,k.jsx)(u,{children:`JD`})})}),(0,k.jsx)(E,{children:(0,k.jsx)(x,{children:(0,k.jsx)(b,{children:`Can you move it to Friday instead?`})})})]})}),N=A.story({name:`Conversation`,render:e=>(0,k.jsxs)(S,{className:`w-96`,children:[(0,k.jsx)(O,{...e,align:`end`,children:(0,k.jsx)(E,{children:(0,k.jsx)(x,{children:(0,k.jsx)(b,{children:`What's on my calendar today?`})})})}),(0,k.jsxs)(O,{...e,children:[(0,k.jsx)(w,{children:(0,k.jsx)(f,{children:(0,k.jsx)(u,{children:`AI`})})}),(0,k.jsx)(E,{children:(0,k.jsx)(x,{variant:`muted`,children:(0,k.jsx)(b,{children:`A design review at 11:00 and a 1:1 with Sam at 15:30.`})})})]}),(0,k.jsx)(O,{...e,align:`end`,children:(0,k.jsx)(E,{children:(0,k.jsx)(x,{children:(0,k.jsx)(b,{children:`Thanks!`})})})})]})}),P=A.story({name:`With Footer`,render:e=>(0,k.jsxs)(O,{...e,className:`w-96`,children:[(0,k.jsx)(w,{children:(0,k.jsx)(f,{children:(0,k.jsx)(u,{children:`AI`})})}),(0,k.jsxs)(E,{children:[(0,k.jsx)(x,{variant:`muted`,children:(0,k.jsx)(b,{children:`The build failed on the lint step. Want me to fix the warnings?`})}),(0,k.jsxs)(C,{className:`gap-1`,children:[(0,k.jsx)(`span`,{className:`me-1`,children:`10:42`}),(0,k.jsx)(l,{variant:`ghost`,size:`icon-xs`,"aria-label":`Copy message`,children:(0,k.jsx)(o,{})}),(0,k.jsx)(l,{variant:`ghost`,size:`icon-xs`,"aria-label":`Regenerate response`,children:(0,k.jsx)(a,{})})]})]})]})}),F=A.story({name:`Ghost Answer`,render:e=>(0,k.jsx)(O,{...e,className:`w-96`,children:(0,k.jsxs)(E,{children:[(0,k.jsx)(T,{children:`Assistant`}),(0,k.jsx)(x,{variant:`ghost`,children:(0,k.jsx)(b,{children:`The contract renews automatically on March 1 unless either party gives 30 days' written notice. The price rises 4% on renewal.`})}),(0,k.jsx)(C,{children:`Answered in 2.3s`})]})})}),I=A.story({name:`With Attachment`,render:e=>(0,k.jsx)(O,{...e,align:`end`,className:`w-96`,children:(0,k.jsxs)(E,{children:[(0,k.jsxs)(_,{children:[(0,k.jsx)(g,{children:(0,k.jsx)(i,{})}),(0,k.jsxs)(h,{children:[(0,k.jsx)(m,{children:`q3-report.pdf`}),(0,k.jsx)(p,{children:`PDF · 2.4 MB`})]})]}),(0,k.jsx)(x,{children:(0,k.jsx)(b,{children:`Summarize this for the board meeting.`})})]})})}),L=[`Default`,`AlignEnd`,`Conversation`,`WithFooter`,`GhostAnswer`,`WithAttachment`],j.input.parameters={...j.input.parameters,docs:{...j.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Default",
  render: (args) => (
    <Message {...args} className="w-96">
      <MessageAvatar>
        <Avatar>
          <AvatarFallback>AI</AvatarFallback>
        </Avatar>
      </MessageAvatar>
      <MessageContent>
        <MessageHeader>Assistant</MessageHeader>
        <Bubble variant="muted">
          <BubbleContent>
            I booked the meeting room for Thursday at 10:00.
          </BubbleContent>
        </Bubble>
      </MessageContent>
    </Message>
  ),
})`,...j.input.parameters?.docs?.source},description:{story:`A reply from another speaker: avatar on the start side, their name above the bubble.

@summary for a reply from another speaker`,...j.input.parameters?.docs?.description}}},M.input.parameters={...M.input.parameters,docs:{...M.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Align End",
  render: (args) => (
    <Message {...args} align="end" className="w-96">
      <MessageAvatar>
        <Avatar>
          <AvatarFallback>JD</AvatarFallback>
        </Avatar>
      </MessageAvatar>
      <MessageContent>
        <Bubble>
          <BubbleContent>Can you move it to Friday instead?</BubbleContent>
        </Bubble>
      </MessageContent>
    </Message>
  ),
})`,...M.input.parameters?.docs?.source},description:{story:`The current user's message. \`align="end"\` moves the avatar and the bubbles to the end side.

@summary for the current user's own messages`,...M.input.parameters?.docs?.description}}},N.input.parameters={...N.input.parameters,docs:{...N.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Conversation",
  render: (args) => (
    <MessageGroup className="w-96">
      <Message {...args} align="end">
        <MessageContent>
          <Bubble>
            <BubbleContent>What's on my calendar today?</BubbleContent>
          </Bubble>
        </MessageContent>
      </Message>
      <Message {...args}>
        <MessageAvatar>
          <Avatar>
            <AvatarFallback>AI</AvatarFallback>
          </Avatar>
        </MessageAvatar>
        <MessageContent>
          <Bubble variant="muted">
            <BubbleContent>
              A design review at 11:00 and a 1:1 with Sam at 15:30.
            </BubbleContent>
          </Bubble>
        </MessageContent>
      </Message>
      <Message {...args} align="end">
        <MessageContent>
          <Bubble>
            <BubbleContent>Thanks!</BubbleContent>
          </Bubble>
        </MessageContent>
      </Message>
    </MessageGroup>
  ),
})`,...N.input.parameters?.docs?.source},description:{story:`A short back-and-forth. \`MessageGroup\` spaces the turns evenly.

@summary for a back-and-forth of several turns`,...N.input.parameters?.docs?.description}}},P.input.parameters={...P.input.parameters,docs:{...P.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "With Footer",
  render: (args) => (
    <Message {...args} className="w-96">
      <MessageAvatar>
        <Avatar>
          <AvatarFallback>AI</AvatarFallback>
        </Avatar>
      </MessageAvatar>
      <MessageContent>
        <Bubble variant="muted">
          <BubbleContent>
            The build failed on the lint step. Want me to fix the warnings?
          </BubbleContent>
        </Bubble>
        <MessageFooter className="gap-1">
          <span className="me-1">10:42</span>
          <Button variant="ghost" size="icon-xs" aria-label="Copy message">
            <CopyIcon />
          </Button>
          <Button
            variant="ghost"
            size="icon-xs"
            aria-label="Regenerate response"
          >
            <RotateCcwIcon />
          </Button>
        </MessageFooter>
      </MessageContent>
    </Message>
  ),
})`,...P.input.parameters?.docs?.source},description:{story:`A footer for the send time or actions on the reply such as copy and retry. The avatar shifts up to
stay level with the bubble. Icon-only actions need an \`aria-label\`.

@summary for the send time or actions on a reply, such as copy and retry`,...P.input.parameters?.docs?.description}}},F.input.parameters={...F.input.parameters,docs:{...F.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Ghost Answer",
  render: (args) => (
    <Message {...args} className="w-96">
      <MessageContent>
        <MessageHeader>Assistant</MessageHeader>
        <Bubble variant="ghost">
          <BubbleContent>
            The contract renews automatically on March 1 unless either party
            gives 30 days' written notice. The price rises 4% on renewal.
          </BubbleContent>
        </Bubble>
        <MessageFooter>Answered in 2.3s</MessageFooter>
      </MessageContent>
    </Message>
  ),
})`,...F.input.parameters?.docs?.source},description:{story:`An assistant answer without a bubble surface. With a ghost bubble the header and footer drop their
inset to line up with the text.

@summary for long assistant answers without a bubble`,...F.input.parameters?.docs?.description}}},I.input.parameters={...I.input.parameters,docs:{...I.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "With Attachment",
  render: (args) => (
    <Message {...args} align="end" className="w-96">
      <MessageContent>
        <Attachment>
          <AttachmentMedia>
            <FileTextIcon />
          </AttachmentMedia>
          <AttachmentContent>
            <AttachmentTitle>q3-report.pdf</AttachmentTitle>
            <AttachmentDescription>PDF · 2.4 MB</AttachmentDescription>
          </AttachmentContent>
        </Attachment>
        <Bubble>
          <BubbleContent>Summarize this for the board meeting.</BubbleContent>
        </Bubble>
      </MessageContent>
    </Message>
  ),
})`,...I.input.parameters?.docs?.source},description:{story:`A message that carries a file. The attachment sits in the content column next to the text bubble.

@summary when a message carries a file`,...I.input.parameters?.docs?.description}}}})))()}R();export{M as AlignEnd,N as Conversation,j as Default,F as GhostAnswer,I as WithAttachment,P as WithFooter,L as __namedExportsOrder,A as default};