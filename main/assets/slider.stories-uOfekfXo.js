import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{B as t,S as n,V as r,n as i,r as a}from"./iframe-kAvd67qV.js";import{d as o,o as s,r as c,t as l}from"./field-L2buKNsP.js";import{n as u,t as d}from"./slider-CKQJdUDh.js";var f,p,m,h,g,_,v,y,b,x;function S(){return(S=e((()=>{t(),i(),o(),u(),f=n(),r(),{expect:p,fn:m}=__STORYBOOK_MODULE_TEST__,h=a.meta({title:`UI/Slider`,component:d,parameters:{docs:{description:{component:"Slider picks a number, or a range with two thumbs, where the rough position matters more than\nthe exact value: volume, price range, zoom. Name it with a `FieldLabel` that has an `id` and\npass that id as `aria-labelledby` (see [Field](?path=/docs/ui-field--docs)). When the exact\nnumber matters, use a number [Input](?path=/docs/ui-input--docs). For a read-only bar use\n[Progress](?path=/docs/ui-progress--docs). Always pass `value`/`defaultValue` as an array\n(`[50]`): a plain number renders two thumbs.\n\n@summary picks a number or a range by dragging a thumb"}}}}),g=h.story({name:`Default`,args:{onValueChange:m()},render:e=>(0,f.jsxs)(l,{className:`w-64`,children:[(0,f.jsx)(s,{id:`slider-default-label`,children:`Volume`}),(0,f.jsx)(d,{defaultValue:[50],max:100,"aria-labelledby":`slider-default-label`,...e})]}),play:async({canvas:e,userEvent:t,args:n})=>{let r=e.getByRole(`slider`,{name:`Volume`});await p(r).toHaveAttribute(`aria-valuenow`,`50`),r.focus(),await t.keyboard(`{ArrowRight}`),await p(r).toHaveAttribute(`aria-valuenow`,`51`),await p(n.onValueChange).toHaveBeenCalledOnce()}}),_=h.story({name:`Range`,render:()=>(0,f.jsxs)(l,{className:`w-64`,children:[(0,f.jsx)(s,{id:`slider-range-label`,children:`Price`}),(0,f.jsx)(d,{defaultValue:[20,80],max:100,"aria-labelledby":`slider-range-label`}),(0,f.jsx)(c,{children:`From $20 to $80.`})]}),play:async({canvas:e})=>{let t=e.getAllByRole(`slider`,{name:`Price`});await p(t).toHaveLength(2),await p(t[0]).toHaveAttribute(`aria-valuenow`,`20`),await p(t[1]).toHaveAttribute(`aria-valuenow`,`80`)}}),v=h.story({name:`Step`,render:()=>(0,f.jsxs)(l,{className:`w-64`,children:[(0,f.jsx)(s,{id:`slider-step-label`,children:`Zoom`}),(0,f.jsx)(d,{defaultValue:[100],min:50,max:200,step:10,"aria-labelledby":`slider-step-label`})]}),play:async({canvas:e,userEvent:t})=>{let n=e.getByRole(`slider`,{name:`Zoom`});n.focus(),await t.keyboard(`{ArrowRight}`),await p(n).toHaveAttribute(`aria-valuenow`,`110`)}}),y=h.story({name:`Vertical`,render:()=>(0,f.jsxs)(`div`,{className:`flex h-48 flex-col items-center gap-2`,children:[(0,f.jsx)(d,{defaultValue:[30],orientation:`vertical`,"aria-labelledby":`slider-vertical-label`}),(0,f.jsx)(s,{id:`slider-vertical-label`,children:`Bass`})]})}),b=h.story({name:`Disabled`,render:()=>(0,f.jsxs)(l,{className:`w-64`,"data-disabled":!0,children:[(0,f.jsx)(s,{id:`slider-disabled-label`,children:`Brightness`}),(0,f.jsx)(d,{defaultValue:[70],disabled:!0,"aria-labelledby":`slider-disabled-label`})]}),play:async({canvas:e})=>{await p(e.getByRole(`slider`,{name:`Brightness`})).toBeDisabled()}}),x=[`Default`,`Range`,`Step`,`Vertical`,`Disabled`],g.input.parameters={...g.input.parameters,docs:{...g.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Default",
  args: { onValueChange: fn() },
  render: (args) => (
    <Field className="w-64">
      <FieldLabel id="slider-default-label">Volume</FieldLabel>
      <Slider
        defaultValue={[50]}
        max={100}
        aria-labelledby="slider-default-label"
        {...args}
      />
    </Field>
  ),
  play: async ({ canvas, userEvent, args }) => {
    const thumb = canvas.getByRole("slider", { name: "Volume" })
    await expect(thumb).toHaveAttribute("aria-valuenow", "50")
    thumb.focus()
    await userEvent.keyboard("{ArrowRight}")
    await expect(thumb).toHaveAttribute("aria-valuenow", "51")
    await expect(args.onValueChange).toHaveBeenCalledOnce()
  },
})`,...g.input.parameters?.docs?.source},description:{story:`A single value with one thumb. Arrow keys step the value; Page Up/Down step faster.

@summary to pick one value on a scale, such as volume`,...g.input.parameters?.docs?.description}}},_.input.parameters={..._.input.parameters,docs:{..._.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Range",
  render: () => (
    <Field className="w-64">
      <FieldLabel id="slider-range-label">Price</FieldLabel>
      <Slider
        defaultValue={[20, 80]}
        max={100}
        aria-labelledby="slider-range-label"
      />
      <FieldDescription>From $20 to $80.</FieldDescription>
    </Field>
  ),
  play: async ({ canvas }) => {
    const thumbs = canvas.getAllByRole("slider", { name: "Price" })
    await expect(thumbs).toHaveLength(2)
    await expect(thumbs[0]).toHaveAttribute("aria-valuenow", "20")
    await expect(thumbs[1]).toHaveAttribute("aria-valuenow", "80")
  },
})`,..._.input.parameters?.docs?.source},description:{story:"Pass an array as `defaultValue` (or `value`) to get one thumb per entry, for a min/max filter.\n\n@summary to filter by a minimum and maximum, such as a price range",..._.input.parameters?.docs?.description}}},v.input.parameters={...v.input.parameters,docs:{...v.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Step",
  render: () => (
    <Field className="w-64">
      <FieldLabel id="slider-step-label">Zoom</FieldLabel>
      <Slider
        defaultValue={[100]}
        min={50}
        max={200}
        step={10}
        aria-labelledby="slider-step-label"
      />
    </Field>
  ),
  play: async ({ canvas, userEvent }) => {
    const thumb = canvas.getByRole("slider", { name: "Zoom" })
    thumb.focus()
    await userEvent.keyboard("{ArrowRight}")
    await expect(thumb).toHaveAttribute("aria-valuenow", "110")
  },
})`,...v.input.parameters?.docs?.source},description:{story:`\`step\` snaps the value to fixed increments, such as 10% zoom levels.

@summary when only fixed increments make sense, such as zoom levels`,...v.input.parameters?.docs?.description}}},y.input.parameters={...y.input.parameters,docs:{...y.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Vertical",
  render: () => (
    <div className="flex h-48 flex-col items-center gap-2">
      <Slider
        defaultValue={[30]}
        orientation="vertical"
        aria-labelledby="slider-vertical-label"
      />
      <FieldLabel id="slider-vertical-label">Bass</FieldLabel>
    </div>
  ),
})`,...y.input.parameters?.docs?.source},description:{story:`\`orientation="vertical"\` for equalizers or a narrow side panel. The slider fills the height of
its container (at least 10rem).

@summary for equalizers or a narrow side panel`,...y.input.parameters?.docs?.description}}},b.input.parameters={...b.input.parameters,docs:{...b.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Disabled",
  render: () => (
    <Field className="w-64" data-disabled>
      <FieldLabel id="slider-disabled-label">Brightness</FieldLabel>
      <Slider
        defaultValue={[70]}
        disabled
        aria-labelledby="slider-disabled-label"
      />
    </Field>
  ),
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("slider", { name: "Brightness" })
    ).toBeDisabled()
  },
})`,...b.input.parameters?.docs?.source},description:{story:`A value the user cannot change right now.

@summary when the value is locked, such as by plan or role`,...b.input.parameters?.docs?.description}}}})))()}S();export{g as Default,b as Disabled,_ as Range,v as Step,y as Vertical,x as __namedExportsOrder,h as default};