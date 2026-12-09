import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{B as t,S as n,V as r,n as i,r as a,z as o}from"./iframe-kAvd67qV.js";import{a as s,d as c,f as l,g as u,h as d,i as f,l as p,m,n as h,o as g,p as _,r as v,t as y,u as b}from"./questionnaire-Bkd7MoY8.js";function x({questions:e,onSubmit:t,item:n,defaultItem:r,onItemChange:i,previousLabel:a,skipLabel:o,nextLabel:u,submitLabel:x,className:C}){return(0,S.jsxs)(y,{item:n,defaultItem:r,onItemChange:i,onSubmit:n=>{n.preventDefault();let r=new FormData(n.currentTarget),i={};for(let t of e)i[t.name]=t.multiple?r.getAll(t.name).map(String):r.get(t.name)??null;t?.(i)},className:C,children:[e.length>1&&(0,S.jsx)(l,{}),e.map(e=>(0,S.jsxs)(p,{name:e.name,multiple:e.multiple,children:[(0,S.jsx)(d,{children:e.title}),e.description!==void 0&&(0,S.jsx)(g,{children:e.description}),(0,S.jsx)(s,{children:e.choices.map(e=>(0,S.jsxs)(v,{value:e.value,disabled:e.disabled,children:[e.label,e.description!==void 0&&(0,S.jsx)(f,{children:e.description})]},e.value))})]},e.name)),(0,S.jsxs)(h,{children:[(0,S.jsx)(c,{children:a}),(0,S.jsx)(_,{children:o}),(0,S.jsx)(b,{children:u}),(0,S.jsx)(m,{children:x})]})]})}var S;function C(){return(C=e((()=>{o(),u(),S=n()})))()}var w,T,E,D,O,k,A,j,M,N,P,F;function I(){return(I=e((()=>{t(),i(),w=o(),C(),T=n(),r(),{expect:E,fn:D,waitFor:O}=__STORYBOOK_MODULE_TEST__,k=a.meta({title:`Composed/QuestionnaireForm`,component:x,parameters:{docs:{description:{component:"QuestionnaireForm renders a Questionnaire from a `questions` list, so each question, its choices\nand the Previous/Skip/Next/Submit row are declared once. `onSubmit` receives the answers by\nquestion `name` instead of a form event. Use when the questions come from data; for custom\nlayouts or text answers use [Questionnaire](?path=/docs/ui-questionnaire--docs).\n\n@summary a step-by-step questionnaire built from a questions list"}}}}),A=[{name:`destination`,title:`Where do you want to go?`,choices:[{value:`lisbon`,label:`Lisbon`},{value:`kyoto`,label:`Kyoto`},{value:`mexico-city`,label:`Mexico City`}]},{name:`length`,title:`How long is the trip?`,choices:[{value:`weekend`,label:`A weekend`},{value:`week`,label:`One week`},{value:`two-weeks`,label:`Two weeks`}]},{name:`budget`,title:`What is your budget per night?`,description:`Per room, taxes included.`,choices:[{value:`low`,label:`Under €100`},{value:`mid`,label:`€100–200`,description:`Most hotels in the centre.`},{value:`high`,label:`Over €200`}]}],j=k.story({name:`Default`,args:{questions:A,className:`w-96`,onSubmit:D()},play:async({canvas:e,userEvent:t,args:n})=>{await E(e.getByRole(`progressbar`)).toHaveTextContent(`Question 1 of 3`),await t.click(e.getByRole(`radio`,{name:`Kyoto`})),await t.click(e.getByRole(`button`,{name:`Next`})),await O(()=>E(e.getByRole(`progressbar`)).toHaveTextContent(`Question 2 of 3`)),await t.click(e.getByRole(`button`,{name:`Skip`})),await O(()=>E(e.getByRole(`progressbar`)).toHaveTextContent(`Question 3 of 3`)),await t.click(e.getByRole(`radio`,{name:/€100–200/})),await t.click(e.getByRole(`button`,{name:`Submit`})),await E(n.onSubmit).toHaveBeenCalledWith({destination:`kyoto`,length:null,budget:`mid`})}}),M=k.story({name:`Multiple Choice`,args:{className:`w-96`,onSubmit:D(),questions:[{name:`interests`,title:`What do you enjoy on a trip?`,description:`Pick all that apply.`,multiple:!0,choices:[{value:`food`,label:`Food and markets`},{value:`museums`,label:`Museums`},{value:`hiking`,label:`Hiking`},{value:`nightlife`,label:`Nightlife`,disabled:!0}]}]},play:async({canvas:e,userEvent:t,args:n})=>{await t.click(e.getByRole(`checkbox`,{name:`Food and markets`})),await t.click(e.getByRole(`checkbox`,{name:`Hiking`})),await E(e.getByRole(`checkbox`,{name:`Nightlife`})).toBeDisabled(),await t.click(e.getByRole(`button`,{name:`Submit`})),await E(n.onSubmit).toHaveBeenCalledWith({interests:[`food`,`hiking`]})}}),N=k.story({name:`Controlled`,args:{questions:A,className:`w-96`,onItemChange:D(),onSubmit:D()},render:function(e){let[t,n]=(0,w.useState)(`destination`);return(0,T.jsxs)(`div`,{className:`flex flex-col gap-2`,children:[(0,T.jsx)(x,{...e,item:t,onItemChange:t=>{n(t),e.onItemChange?.(t)}}),(0,T.jsxs)(`p`,{className:`text-sm text-muted-foreground`,children:[`Showing: `,t]})]})},play:async({canvas:e,userEvent:t,args:n})=>{await t.click(e.getByRole(`radio`,{name:`Lisbon`})),await t.click(e.getByRole(`button`,{name:`Next`})),await O(()=>E(e.getByText(`Showing: length`)).toBeInTheDocument()),await E(n.onItemChange).toHaveBeenCalledWith(`length`),await t.click(e.getByRole(`radio`,{name:`Two weeks`})),await t.click(e.getByRole(`button`,{name:`Next`})),await O(()=>E(e.getByText(`Showing: budget`)).toBeInTheDocument()),await t.click(e.getByRole(`radio`,{name:`Over €200`})),await t.click(e.getByRole(`button`,{name:`Submit`})),await E(n.onSubmit).toHaveBeenCalledWith({destination:`lisbon`,length:`two-weeks`,budget:`high`})}}),P=k.story({name:`Custom Labels`,args:{questions:A,className:`w-96`,previousLabel:`Zurück`,skipLabel:`Überspringen`,nextLabel:`Weiter`,submitLabel:`Absenden`},play:async({canvas:e,userEvent:t})=>{await E(e.getByRole(`button`,{name:`Überspringen`})).toBeVisible(),await t.click(e.getByRole(`radio`,{name:`Kyoto`})),await t.click(e.getByRole(`button`,{name:`Weiter`})),await O(()=>E(e.getByRole(`button`,{name:`Zurück`})).toBeVisible())}}),F=[`Default`,`MultipleChoice`,`Controlled`,`CustomLabels`],j.input.parameters={...j.input.parameters,docs:{...j.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Default",
  args: { questions: trip, className: "w-96", onSubmit: fn() },
  play: async ({ canvas, userEvent, args }) => {
    await expect(canvas.getByRole("progressbar")).toHaveTextContent(
      "Question 1 of 3"
    )
    await userEvent.click(canvas.getByRole("radio", { name: "Kyoto" }))
    await userEvent.click(canvas.getByRole("button", { name: "Next" }))
    await waitFor(() =>
      expect(canvas.getByRole("progressbar")).toHaveTextContent(
        "Question 2 of 3"
      )
    )
    await userEvent.click(canvas.getByRole("button", { name: "Skip" }))
    await waitFor(() =>
      expect(canvas.getByRole("progressbar")).toHaveTextContent(
        "Question 3 of 3"
      )
    )
    await userEvent.click(canvas.getByRole("radio", { name: /€100–200/ }))
    await userEvent.click(canvas.getByRole("button", { name: "Submit" }))
    await expect(args.onSubmit).toHaveBeenCalledWith({
      destination: "kyoto",
      length: null,
      budget: "mid",
    })
  },
})`,...j.input.parameters?.docs?.source},description:{story:`Three questions, one at a time; the last step submits and \`onSubmit\` gets the answers.

@summary when the assistant needs a few answers before it can act`,...j.input.parameters?.docs?.description}}},M.input.parameters={...M.input.parameters,docs:{...M.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Multiple Choice",
  args: {
    className: "w-96",
    onSubmit: fn(),
    questions: [
      {
        name: "interests",
        title: "What do you enjoy on a trip?",
        description: "Pick all that apply.",
        multiple: true,
        choices: [
          { value: "food", label: "Food and markets" },
          { value: "museums", label: "Museums" },
          { value: "hiking", label: "Hiking" },
          { value: "nightlife", label: "Nightlife", disabled: true },
        ],
      },
    ],
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(
      canvas.getByRole("checkbox", { name: "Food and markets" })
    )
    await userEvent.click(canvas.getByRole("checkbox", { name: "Hiking" }))
    await expect(
      canvas.getByRole("checkbox", { name: "Nightlife" })
    ).toBeDisabled()
    await userEvent.click(canvas.getByRole("button", { name: "Submit" }))
    await expect(args.onSubmit).toHaveBeenCalledWith({
      interests: ["food", "hiking"],
    })
  },
})`,...M.input.parameters?.docs?.source},description:{story:`A \`multiple\` question shows checkboxes; its answer is a list.

@summary when several answers can apply to one question`,...M.input.parameters?.docs?.description}}},N.input.parameters={...N.input.parameters,docs:{...N.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Controlled",
  args: {
    questions: trip,
    className: "w-96",
    onItemChange: fn(),
    onSubmit: fn(),
  },
  render: function ControlledRender(args) {
    const [item, setItem] = useState("destination")
    return (
      <div className="flex flex-col gap-2">
        <QuestionnaireForm
          {...args}
          item={item}
          onItemChange={(next) => {
            setItem(next)
            args.onItemChange?.(next)
          }}
        />
        <p className="text-sm text-muted-foreground">Showing: {item}</p>
      </div>
    )
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("radio", { name: "Lisbon" }))
    await userEvent.click(canvas.getByRole("button", { name: "Next" }))
    await waitFor(() =>
      expect(canvas.getByText("Showing: length")).toBeInTheDocument()
    )
    await expect(args.onItemChange).toHaveBeenCalledWith("length")
    await userEvent.click(canvas.getByRole("radio", { name: "Two weeks" }))
    await userEvent.click(canvas.getByRole("button", { name: "Next" }))
    await waitFor(() =>
      expect(canvas.getByText("Showing: budget")).toBeInTheDocument()
    )
    await userEvent.click(canvas.getByRole("radio", { name: "Over €200" }))
    await userEvent.click(canvas.getByRole("button", { name: "Submit" }))
    await expect(args.onSubmit).toHaveBeenCalledWith({
      destination: "lisbon",
      length: "two-weeks",
      budget: "high",
    })
  },
})`,...N.input.parameters?.docs?.source},description:{story:"The parent owns the shown question through `item` and `onItemChange`, for example to jump back\nto a question from a summary.\n\n@summary when the parent owns which question is shown",...N.input.parameters?.docs?.description}}},P.input.parameters={...P.input.parameters,docs:{...P.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Custom Labels",
  args: {
    questions: trip,
    className: "w-96",
    previousLabel: "Zurück",
    skipLabel: "Überspringen",
    nextLabel: "Weiter",
    submitLabel: "Absenden",
  },
  play: async ({ canvas, userEvent }) => {
    await expect(
      canvas.getByRole("button", { name: "Überspringen" })
    ).toBeVisible()
    await userEvent.click(canvas.getByRole("radio", { name: "Kyoto" }))
    await userEvent.click(canvas.getByRole("button", { name: "Weiter" }))
    await waitFor(() =>
      expect(canvas.getByRole("button", { name: "Zurück" })).toBeVisible()
    )
  },
})`,...P.input.parameters?.docs?.source},description:{story:"`previousLabel`, `skipLabel`, `nextLabel` and `submitLabel` replace the button texts, such as for\nanother language.\n\n@summary when the button texts must change",...P.input.parameters?.docs?.description}}}})))()}I();export{N as Controlled,P as CustomLabels,j as Default,M as MultipleChoice,F as __namedExportsOrder,k as default};