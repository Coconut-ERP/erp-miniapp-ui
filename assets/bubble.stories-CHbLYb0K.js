import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{B as t,S as n,V as r,n as i,r as a}from"./iframe-pYbByW2k.js";import{a as o,i as s,n as c,r as l,t as u}from"./bubble-QwQPtjQ-.js";var d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E;function D(){return(D=e((()=>{t(),i(),o(),d=n(),r(),{expect:f,fn:p}=__STORYBOOK_MODULE_TEST__,m=a.meta({title:`UI/Bubble`,component:u,subcomponents:{BubbleContent:c,BubbleGroup:l,BubbleReactions:s},parameters:{docs:{description:{component:"Bubble is the colored surface of one chat message. `Bubble` sets the color (`variant`) and side\n(`align`); `BubbleContent` holds the text and can render as a button or link through `render`.\nWrap it in [Message](?path=/docs/ui-message--docs) for the avatar, name and timestamp, stack\nconsecutive bubbles in `BubbleGroup`, and pin emoji reactions with `BubbleReactions`.\nFor files sent in a chat use [Attachment](?path=/docs/ui-attachment--docs); for code use\n[Code Block](?path=/docs/ui-code-block--docs).\n\n@summary the colored surface of one chat message, with variants and reactions"}}}}),h=m.story({name:`Default`,render:e=>(0,d.jsx)(u,{...e,align:`end`,children:(0,d.jsx)(c,{children:`Can you summarize the Q3 report in three bullet points?`})})}),g=m.story({name:`Conversation`,render:e=>(0,d.jsxs)(`div`,{className:`flex w-96 flex-col gap-3`,children:[(0,d.jsx)(u,{...e,align:`end`,children:(0,d.jsx)(c,{children:`What's the weather in Lisbon tomorrow?`})}),(0,d.jsx)(u,{...e,variant:`muted`,children:(0,d.jsx)(c,{children:`Sunny with a high of 24°C and a light breeze from the north-west.`})})]})}),_=m.story({name:`Group`,render:e=>(0,d.jsxs)(l,{className:`w-96`,children:[(0,d.jsx)(u,{...e,variant:`muted`,children:(0,d.jsx)(c,{children:`I found three flights that match.`})}),(0,d.jsx)(u,{...e,variant:`muted`,children:(0,d.jsx)(c,{children:`The cheapest leaves at 07:15 and costs €84.`})}),(0,d.jsx)(u,{...e,variant:`muted`,children:(0,d.jsx)(c,{children:`Want me to hold a seat?`})})]})}),v=m.story({name:`Secondary`,render:e=>(0,d.jsx)(u,{...e,variant:`secondary`,children:(0,d.jsx)(c,{children:`Sure, I'll send the invite for Thursday at 10.`})})}),y=m.story({name:`Muted`,render:e=>(0,d.jsx)(u,{...e,variant:`muted`,children:(0,d.jsx)(c,{children:`Here's a draft reply you can edit before sending.`})})}),b=m.story({name:`Tinted`,render:e=>(0,d.jsx)(u,{...e,variant:`tinted`,align:`end`,children:(0,d.jsx)(c,{children:`Let's go with the second option.`})})}),x=m.story({name:`Outline`,render:e=>(0,d.jsx)(u,{...e,variant:`outline`,children:(0,d.jsx)(c,{children:`I've attached the signed contract below.`})})}),S=m.story({name:`Ghost`,render:e=>(0,d.jsx)(u,{...e,variant:`ghost`,className:`w-96`,children:(0,d.jsx)(c,{children:`Revenue grew 12% quarter over quarter, driven mostly by the new enterprise plan. Churn held steady at 2.1%, and the support backlog fell by a third after the help-center relaunch.`})})}),C=m.story({name:`Destructive`,render:e=>(0,d.jsx)(u,{...e,variant:`destructive`,children:(0,d.jsx)(c,{children:`Something went wrong while generating a response. Try again.`})})}),w=m.story({name:`With Reactions`,render:e=>(0,d.jsxs)(`div`,{className:`flex w-96 flex-col gap-10 py-4`,children:[(0,d.jsxs)(u,{...e,variant:`muted`,children:[(0,d.jsx)(c,{children:`The deploy finished, all checks are green.`}),(0,d.jsx)(s,{children:`🎉 2`})]}),(0,d.jsxs)(u,{...e,align:`end`,children:[(0,d.jsx)(c,{children:`Great, merging now.`}),(0,d.jsx)(s,{side:`top`,align:`start`,children:`👍`})]})]})}),T=m.story({name:`Clickable`,args:{onClick:p()},render:({onClick:e,...t})=>(0,d.jsx)(u,{...t,variant:`outline`,children:(0,d.jsx)(c,{render:(0,d.jsx)(`button`,{type:`button`}),onClick:e,children:`Draft a follow-up email to the client`})}),play:async({canvas:e,userEvent:t,args:n})=>{await t.click(e.getByRole(`button`,{name:`Draft a follow-up email to the client`})),await f(n.onClick).toHaveBeenCalledOnce()}}),E=[`Default`,`Conversation`,`Group`,`Secondary`,`Muted`,`Tinted`,`Outline`,`Ghost`,`Destructive`,`WithReactions`,`Clickable`],h.input.parameters={...h.input.parameters,docs:{...h.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Default",
  render: (args) => (
    <Bubble {...args} align="end">
      <BubbleContent>
        Can you summarize the Q3 report in three bullet points?
      </BubbleContent>
    </Bubble>
  ),
})`,...h.input.parameters?.docs?.source},description:{story:`The message the current user sent. The primary color marks it as theirs; pair with \`align="end"\`
inside a conversation.

@summary for messages the current user sent`,...h.input.parameters?.docs?.description}}},g.input.parameters={...g.input.parameters,docs:{...g.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Conversation",
  render: (args) => (
    <div className="flex w-96 flex-col gap-3">
      <Bubble {...args} align="end">
        <BubbleContent>What's the weather in Lisbon tomorrow?</BubbleContent>
      </Bubble>
      <Bubble {...args} variant="muted">
        <BubbleContent>
          Sunny with a high of 24°C and a light breeze from the north-west.
        </BubbleContent>
      </Bubble>
    </div>
  ),
})`,...g.input.parameters?.docs?.source},description:{story:`A two-sided conversation: the user's bubbles on the end side, the assistant's on the start side in a
quieter color so the two speakers are easy to tell apart.

@summary for a chat where users must tell the two speakers apart at a glance`,...g.input.parameters?.docs?.description}}},_.input.parameters={..._.input.parameters,docs:{..._.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Group",
  render: (args) => (
    <BubbleGroup className="w-96">
      <Bubble {...args} variant="muted">
        <BubbleContent>I found three flights that match.</BubbleContent>
      </Bubble>
      <Bubble {...args} variant="muted">
        <BubbleContent>
          The cheapest leaves at 07:15 and costs €84.
        </BubbleContent>
      </Bubble>
      <Bubble {...args} variant="muted">
        <BubbleContent>Want me to hold a seat?</BubbleContent>
      </Bubble>
    </BubbleGroup>
  ),
})`,..._.input.parameters?.docs?.source},description:{story:`Several messages sent in a row by the same speaker. \`BubbleGroup\` keeps them close together so they
read as one turn.

@summary when one speaker sends several messages in a row`,..._.input.parameters?.docs?.description}}},v.input.parameters={...v.input.parameters,docs:{...v.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Secondary",
  render: (args) => (
    <Bubble {...args} variant="secondary">
      <BubbleContent>
        Sure, I'll send the invite for Thursday at 10.
      </BubbleContent>
    </Bubble>
  ),
})`,...v.input.parameters?.docs?.source},description:{story:`A neutral filled bubble for the other speaker when the primary color is taken by the user.

@summary for the other speaker when the primary color belongs to the user`,...v.input.parameters?.docs?.description}}},y.input.parameters={...y.input.parameters,docs:{...y.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Muted",
  render: (args) => (
    <Bubble {...args} variant="muted">
      <BubbleContent>
        Here's a draft reply you can edit before sending.
      </BubbleContent>
    </Bubble>
  ),
})`,...y.input.parameters?.docs?.source},description:{story:`The quietest filled bubble, the usual choice for assistant replies.

@summary for assistant replies, the usual quiet choice`,...y.input.parameters?.docs?.description}}},b.input.parameters={...b.input.parameters,docs:{...b.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Tinted",
  render: (args) => (
    <Bubble {...args} variant="tinted" align="end">
      <BubbleContent>Let's go with the second option.</BubbleContent>
    </Bubble>
  ),
})`,...b.input.parameters?.docs?.source},description:{story:`A light tint of the primary color: ties the bubble to the brand without the weight of a solid fill.

@summary to tie a bubble to the brand without the weight of a solid fill`,...b.input.parameters?.docs?.description}}},x.input.parameters={...x.input.parameters,docs:{...x.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Outline",
  render: (args) => (
    <Bubble {...args} variant="outline">
      <BubbleContent>I've attached the signed contract below.</BubbleContent>
    </Bubble>
  ),
})`,...x.input.parameters?.docs?.source},description:{story:`A bordered bubble for chats on a colored or busy background, where a fill would blend in.

@summary for chats on a colored or busy background where a fill would blend in`,...x.input.parameters?.docs?.description}}},S.input.parameters={...S.input.parameters,docs:{...S.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Ghost",
  render: (args) => (
    <Bubble {...args} variant="ghost" className="w-96">
      <BubbleContent>
        Revenue grew 12% quarter over quarter, driven mostly by the new
        enterprise plan. Churn held steady at 2.1%, and the support backlog fell
        by a third after the help-center relaunch.
      </BubbleContent>
    </Bubble>
  ),
})`,...S.input.parameters?.docs?.source},description:{story:`No surface and full width: long assistant answers that read like a document rather than a chat
message.

@summary for long assistant answers that read like a document`,...S.input.parameters?.docs?.description}}},C.input.parameters={...C.input.parameters,docs:{...C.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Destructive",
  render: (args) => (
    <Bubble {...args} variant="destructive">
      <BubbleContent>
        Something went wrong while generating a response. Try again.
      </BubbleContent>
    </Bubble>
  ),
})`,...C.input.parameters?.docs?.source},description:{story:`A message that failed: the assistant hit an error or the user's message could not be sent.

@summary when a message failed to send or the assistant hit an error`,...C.input.parameters?.docs?.description}}},w.input.parameters={...w.input.parameters,docs:{...w.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "With Reactions",
  render: (args) => (
    <div className="flex w-96 flex-col gap-10 py-4">
      <Bubble {...args} variant="muted">
        <BubbleContent>
          The deploy finished, all checks are green.
        </BubbleContent>
        <BubbleReactions>🎉 2</BubbleReactions>
      </Bubble>
      <Bubble {...args} align="end">
        <BubbleContent>Great, merging now.</BubbleContent>
        <BubbleReactions side="top" align="start">
          👍
        </BubbleReactions>
      </Bubble>
    </div>
  ),
})`,...w.input.parameters?.docs?.source},description:{story:"Emoji reactions pinned to the bubble edge. `side` and `align` move them to any corner.\n\n@summary when users react to a message with emoji",...w.input.parameters?.docs?.description}}},T.input.parameters={...T.input.parameters,docs:{...T.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Clickable",
  args: { onClick: fn() },
  render: ({ onClick, ...args }) => (
    <Bubble {...args} variant="outline">
      <BubbleContent render={<button type="button" />} onClick={onClick}>
        Draft a follow-up email to the client
      </BubbleContent>
    </Bubble>
  ),
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(
      canvas.getByRole("button", {
        name: "Draft a follow-up email to the client",
      })
    )
    await expect(args.onClick).toHaveBeenCalledOnce()
  },
})`,...T.input.parameters?.docs?.source},description:{story:`A bubble the user can act on, such as a suggested prompt. \`render={<button />}\` makes the surface
focusable and adds a hover color.

@summary for suggested prompts the user can send with one click`,...T.input.parameters?.docs?.description}}}})))()}D();export{T as Clickable,g as Conversation,h as Default,C as Destructive,S as Ghost,_ as Group,y as Muted,x as Outline,v as Secondary,b as Tinted,w as WithReactions,E as __namedExportsOrder,m as default};