import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{S as t,n,r}from"./iframe-pYbByW2k.js";import{n as i,t as a}from"./dist-B1ljAZPu.js";function o({ratio:e,className:t,...n}){return(0,s.jsx)(`div`,{"data-slot":`aspect-ratio`,style:{"--ratio":e},className:a(`relative aspect-(--ratio)`,t),...n})}var s;function c(){return(c=e((()=>{i(),s=t()})))()}var l,u,d,f,p,m;function h(){return(h=e((()=>{n(),c(),l=t(),u=r.meta({title:`UI/Aspect Ratio`,component:o,parameters:{docs:{description:{component:`AspectRatio keeps its content at a fixed width-to-height ratio (\`ratio={16 / 9}\`) as the width
changes, so images, videos and maps do not shift the layout while loading. Place the media
inside with \`size-full object-cover\`.

@summary keeps media at a fixed width-to-height ratio`}}}}),d=u.story({name:`Default`,render:()=>(0,l.jsx)(`div`,{className:`w-80`,children:(0,l.jsx)(o,{ratio:16/9,className:`rounded-lg bg-muted`,children:(0,l.jsx)(`img`,{src:`/favicon.svg`,alt:`Product preview`,className:`size-full rounded-lg object-contain`})})})}),f=u.story({name:`Square`,render:()=>(0,l.jsx)(`div`,{className:`w-40`,children:(0,l.jsx)(o,{ratio:1,className:`flex items-center justify-center rounded-lg bg-muted text-sm text-muted-foreground`,children:`1:1`})})}),p=u.story({name:`Portrait`,render:()=>(0,l.jsx)(`div`,{className:`w-40`,children:(0,l.jsx)(o,{ratio:9/16,className:`flex items-center justify-center rounded-lg bg-muted text-sm text-muted-foreground`,children:`9:16`})})}),m=[`Default`,`Square`,`Portrait`],d.input.parameters={...d.input.parameters,docs:{...d.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Default",
  render: () => (
    <div className="w-80">
      <AspectRatio ratio={16 / 9} className="rounded-lg bg-muted">
        <img
          src="/favicon.svg"
          alt="Product preview"
          className="size-full rounded-lg object-contain"
        />
      </AspectRatio>
    </div>
  ),
})`,...d.input.parameters?.docs?.source},description:{story:`Video thumbnails and hero images, the most common widescreen ratio.

@summary for video thumbnails and hero images in widescreen`,...d.input.parameters?.docs?.description}}},f.input.parameters={...f.input.parameters,docs:{...f.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Square",
  render: () => (
    <div className="w-40">
      <AspectRatio
        ratio={1}
        className="flex items-center justify-center rounded-lg bg-muted text-sm text-muted-foreground"
      >
        1:1
      </AspectRatio>
    </div>
  ),
})`,...f.input.parameters?.docs?.source},description:{story:`Avatars, product tiles and grid thumbnails that must line up.

@summary for tiles and thumbnails that must line up in a grid`,...f.input.parameters?.docs?.description}}},p.input.parameters={...p.input.parameters,docs:{...p.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Portrait",
  render: () => (
    <div className="w-40">
      <AspectRatio
        ratio={9 / 16}
        className="flex items-center justify-center rounded-lg bg-muted text-sm text-muted-foreground"
      >
        9:16
      </AspectRatio>
    </div>
  ),
})`,...p.input.parameters?.docs?.source},description:{story:`Portrait media such as phone screenshots or story cards.

@summary for phone screenshots and story cards`,...p.input.parameters?.docs?.description}}}})))()}h();export{d as Default,p as Portrait,f as Square,m as __namedExportsOrder,u as default};