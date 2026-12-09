import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{B as t,S as n,V as r,n as i,r as a}from"./iframe-jjVPm5WF.js";import{a as o,c as s,d as c,f as l,g as u,h as d,i as f,l as p,m,n as h,o as g,p as _,r as v,s as y,t as b,u as x}from"./questionnaire-BGmZwAe8.js";var S,C,w,T,E,D,O,k,A,j,M,N,P;function F(){return(F=e((()=>{t(),i(),u(),S=n(),r(),{expect:C,fn:w,waitFor:T}=__STORYBOOK_MODULE_TEST__,E=a.meta({title:`UI/Questionnaire`,component:b,subcomponents:{QuestionnaireProgress:l,QuestionnaireItem:p,QuestionnaireTitle:d,QuestionnaireDescription:g,QuestionnaireChoices:o,QuestionnaireChoice:v,QuestionnaireChoiceDescription:f,QuestionnaireInput:s,QuestionnaireError:y,QuestionnaireActions:h,QuestionnairePrevious:c,QuestionnaireSkip:_,QuestionnaireNext:x,QuestionnaireSubmit:m},parameters:{docs:{description:{component:'Questionnaire asks the user a few questions one at a time, for example when an AI assistant needs\ndetails before it can act. It is a `form`: each `QuestionnaireItem` (a fieldset with a `name`) holds a\n`QuestionnaireTitle`, optional `QuestionnaireDescription`, and either `QuestionnaireChoices` of\n`QuestionnaireChoice` (radio, or checkboxes with `multiple`) or a `QuestionnaireInput`.\n`QuestionnaireActions` holds Previous, Skip, Next and Submit, which show only when they apply;\n`QuestionnaireProgress` reads "Question 1 of 3". Handle `onSubmit` (call `preventDefault` and read\n`FormData`). `required` items cannot be skipped and show `QuestionnaireError`; `shortcuts` adds key\nhints. For a regular form use [Field](?path=/docs/ui-field--docs) with\n[Radio Group](?path=/docs/ui-radio-group--docs).\n\n@summary a step-by-step set of questions an assistant asks before it acts'}}}}),D=E.story({name:`Default`,args:{onSubmit:w(e=>e.preventDefault())},render:e=>(0,S.jsxs)(b,{...e,className:`w-96`,children:[(0,S.jsx)(l,{}),(0,S.jsxs)(p,{name:`destination`,children:[(0,S.jsx)(d,{children:`Where do you want to go?`}),(0,S.jsxs)(o,{children:[(0,S.jsx)(v,{value:`lisbon`,children:`Lisbon`}),(0,S.jsx)(v,{value:`kyoto`,children:`Kyoto`}),(0,S.jsx)(v,{value:`mexico-city`,children:`Mexico City`})]})]}),(0,S.jsxs)(p,{name:`length`,children:[(0,S.jsx)(d,{children:`How long is the trip?`}),(0,S.jsxs)(o,{children:[(0,S.jsx)(v,{value:`weekend`,children:`A weekend`}),(0,S.jsx)(v,{value:`week`,children:`One week`}),(0,S.jsx)(v,{value:`two-weeks`,children:`Two weeks`})]})]}),(0,S.jsxs)(p,{name:`budget`,children:[(0,S.jsx)(d,{children:`What is your budget per night?`}),(0,S.jsxs)(o,{children:[(0,S.jsx)(v,{value:`low`,children:`Under €100`}),(0,S.jsx)(v,{value:`mid`,children:`€100–200`}),(0,S.jsx)(v,{value:`high`,children:`Over €200`})]})]}),(0,S.jsxs)(h,{children:[(0,S.jsx)(c,{}),(0,S.jsx)(_,{}),(0,S.jsx)(x,{}),(0,S.jsx)(m,{})]})]}),play:async({canvas:e,userEvent:t,args:n})=>{await C(e.getByRole(`progressbar`)).toHaveTextContent(`Question 1 of 3`),await t.click(e.getByRole(`radio`,{name:`Kyoto`})),await t.click(e.getByRole(`button`,{name:`Next`})),await T(()=>C(e.getByRole(`progressbar`)).toHaveTextContent(`Question 2 of 3`)),await t.click(e.getByRole(`radio`,{name:`One week`})),await t.click(e.getByRole(`button`,{name:`Next`})),await T(()=>C(e.getByRole(`progressbar`)).toHaveTextContent(`Question 3 of 3`)),await t.click(e.getByRole(`radio`,{name:`€100–200`})),await t.click(e.getByRole(`button`,{name:`Submit`})),await C(n.onSubmit).toHaveBeenCalledOnce()}}),O=E.story({name:`Multiple Choice`,render:e=>(0,S.jsxs)(b,{...e,className:`w-96`,onSubmit:e=>e.preventDefault(),children:[(0,S.jsxs)(p,{name:`interests`,multiple:!0,children:[(0,S.jsx)(d,{children:`What do you enjoy on a trip?`}),(0,S.jsx)(g,{children:`Pick all that apply.`}),(0,S.jsxs)(o,{children:[(0,S.jsx)(v,{value:`food`,children:`Food and markets`}),(0,S.jsx)(v,{value:`museums`,children:`Museums`}),(0,S.jsx)(v,{value:`hiking`,children:`Hiking`}),(0,S.jsx)(v,{value:`nightlife`,children:`Nightlife`})]})]}),(0,S.jsxs)(h,{children:[(0,S.jsx)(_,{}),(0,S.jsx)(m,{})]})]}),play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`checkbox`,{name:`Food and markets`})),await t.click(e.getByRole(`checkbox`,{name:`Hiking`})),await C(e.getByRole(`checkbox`,{name:`Food and markets`})).toBeChecked(),await C(e.getByRole(`checkbox`,{name:`Hiking`})).toBeChecked()}}),k=E.story({name:`With Choice Descriptions`,render:e=>(0,S.jsxs)(b,{...e,className:`w-96`,onSubmit:e=>e.preventDefault(),children:[(0,S.jsxs)(p,{name:`tone`,children:[(0,S.jsx)(d,{children:`Which tone should the reply have?`}),(0,S.jsxs)(o,{children:[(0,S.jsxs)(v,{value:`formal`,children:[`Formal`,(0,S.jsx)(f,{children:`For clients and leadership.`})]}),(0,S.jsxs)(v,{value:`friendly`,children:[`Friendly`,(0,S.jsx)(f,{children:`For teammates you work with every day.`})]})]})]}),(0,S.jsx)(h,{children:(0,S.jsx)(m,{})})]})}),A=E.story({name:`Text Input`,render:e=>(0,S.jsxs)(b,{...e,className:`w-96`,onSubmit:e=>e.preventDefault(),children:[(0,S.jsxs)(p,{name:`company`,children:[(0,S.jsx)(d,{children:`What is your company called?`}),(0,S.jsx)(s,{"aria-label":`Company name`,placeholder:`Acme Inc.`})]}),(0,S.jsx)(h,{children:(0,S.jsx)(m,{})})]}),play:async({canvas:e,userEvent:t})=>{let n=e.getByRole(`textbox`,{name:`Company name`});await t.type(n,`Northwind`),await C(n).toHaveValue(`Northwind`)}}),j=E.story({name:`Required`,render:e=>(0,S.jsxs)(b,{...e,className:`w-96`,onSubmit:e=>e.preventDefault(),children:[(0,S.jsxs)(p,{name:`environment`,required:!0,children:[(0,S.jsx)(d,{children:`Which environment should I deploy to?`}),(0,S.jsxs)(o,{children:[(0,S.jsx)(v,{value:`staging`,children:`Staging`}),(0,S.jsx)(v,{value:`production`,children:`Production`})]}),(0,S.jsx)(y,{})]}),(0,S.jsxs)(h,{children:[(0,S.jsx)(_,{}),(0,S.jsx)(m,{})]})]}),play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`Submit`})),await C(await e.findByRole(`alert`)).toHaveTextContent(`Choose an answer to continue.`)}}),M=E.story({name:`Shortcuts`,render:e=>(0,S.jsxs)(b,{...e,shortcuts:`letters`,className:`w-96`,onSubmit:e=>e.preventDefault(),children:[(0,S.jsxs)(p,{name:`format`,children:[(0,S.jsx)(d,{children:`How should I send the summary?`}),(0,S.jsxs)(o,{children:[(0,S.jsx)(v,{value:`email`,children:`Email`}),(0,S.jsx)(v,{value:`slack`,children:`Slack message`}),(0,S.jsx)(v,{value:`doc`,children:`Shared document`})]})]}),(0,S.jsx)(h,{children:(0,S.jsx)(m,{})})]})}),N=E.story({name:`Disabled Choice`,render:e=>(0,S.jsxs)(b,{...e,className:`w-96`,onSubmit:e=>e.preventDefault(),children:[(0,S.jsxs)(p,{name:`plan`,children:[(0,S.jsx)(d,{children:`Which plan should I quote?`}),(0,S.jsxs)(o,{children:[(0,S.jsx)(v,{value:`starter`,children:`Starter`}),(0,S.jsx)(v,{value:`team`,children:`Team`}),(0,S.jsxs)(v,{value:`enterprise`,disabled:!0,children:[`Enterprise`,(0,S.jsx)(f,{children:`Contact sales for a quote.`})]})]})]}),(0,S.jsx)(h,{children:(0,S.jsx)(m,{})})]}),play:async({canvas:e})=>{await C(e.getByRole(`radio`,{name:/Enterprise/})).toBeDisabled()}}),P=[`Default`,`MultipleChoice`,`WithChoiceDescriptions`,`TextInput`,`Required`,`Shortcuts`,`DisabledChoice`],D.input.parameters={...D.input.parameters,docs:{...D.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Default",
  args: {
    onSubmit: fn((event: { preventDefault(): void }) => event.preventDefault()),
  },
  render: (args) => (
    <Questionnaire {...args} className="w-96">
      <QuestionnaireProgress />
      <QuestionnaireItem name="destination">
        <QuestionnaireTitle>Where do you want to go?</QuestionnaireTitle>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="lisbon">Lisbon</QuestionnaireChoice>
          <QuestionnaireChoice value="kyoto">Kyoto</QuestionnaireChoice>
          <QuestionnaireChoice value="mexico-city">
            Mexico City
          </QuestionnaireChoice>
        </QuestionnaireChoices>
      </QuestionnaireItem>
      <QuestionnaireItem name="length">
        <QuestionnaireTitle>How long is the trip?</QuestionnaireTitle>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="weekend">A weekend</QuestionnaireChoice>
          <QuestionnaireChoice value="week">One week</QuestionnaireChoice>
          <QuestionnaireChoice value="two-weeks">Two weeks</QuestionnaireChoice>
        </QuestionnaireChoices>
      </QuestionnaireItem>
      <QuestionnaireItem name="budget">
        <QuestionnaireTitle>What is your budget per night?</QuestionnaireTitle>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="low">Under €100</QuestionnaireChoice>
          <QuestionnaireChoice value="mid">€100–200</QuestionnaireChoice>
          <QuestionnaireChoice value="high">Over €200</QuestionnaireChoice>
        </QuestionnaireChoices>
      </QuestionnaireItem>
      <QuestionnaireActions>
        <QuestionnairePrevious />
        <QuestionnaireSkip />
        <QuestionnaireNext />
        <QuestionnaireSubmit />
      </QuestionnaireActions>
    </Questionnaire>
  ),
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
    await userEvent.click(canvas.getByRole("radio", { name: "One week" }))
    await userEvent.click(canvas.getByRole("button", { name: "Next" }))
    await waitFor(() =>
      expect(canvas.getByRole("progressbar")).toHaveTextContent(
        "Question 3 of 3"
      )
    )
    await userEvent.click(canvas.getByRole("radio", { name: "€100–200" }))
    await userEvent.click(canvas.getByRole("button", { name: "Submit" }))
    await expect(args.onSubmit).toHaveBeenCalledOnce()
  },
})`,...D.input.parameters?.docs?.source},description:{story:`The assistant needs a few answers before it plans a trip. Questions show one at a time; the last
step submits the form.

@summary when the assistant needs a few answers before it can act`,...D.input.parameters?.docs?.description}}},O.input.parameters={...O.input.parameters,docs:{...O.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Multiple Choice",
  render: (args) => (
    <Questionnaire
      {...args}
      className="w-96"
      onSubmit={(event) => event.preventDefault()}
    >
      <QuestionnaireItem name="interests" multiple>
        <QuestionnaireTitle>What do you enjoy on a trip?</QuestionnaireTitle>
        <QuestionnaireDescription>
          Pick all that apply.
        </QuestionnaireDescription>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="food">
            Food and markets
          </QuestionnaireChoice>
          <QuestionnaireChoice value="museums">Museums</QuestionnaireChoice>
          <QuestionnaireChoice value="hiking">Hiking</QuestionnaireChoice>
          <QuestionnaireChoice value="nightlife">Nightlife</QuestionnaireChoice>
        </QuestionnaireChoices>
      </QuestionnaireItem>
      <QuestionnaireActions>
        <QuestionnaireSkip />
        <QuestionnaireSubmit />
      </QuestionnaireActions>
    </Questionnaire>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole("checkbox", { name: "Food and markets" })
    )
    await userEvent.click(canvas.getByRole("checkbox", { name: "Hiking" }))
    await expect(
      canvas.getByRole("checkbox", { name: "Food and markets" })
    ).toBeChecked()
    await expect(canvas.getByRole("checkbox", { name: "Hiking" })).toBeChecked()
  },
})`,...O.input.parameters?.docs?.source},description:{story:`Let the user pick several answers with \`multiple\`; the choices become checkboxes.

@summary when several answers can apply to one question`,...O.input.parameters?.docs?.description}}},k.input.parameters={...k.input.parameters,docs:{...k.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "With Choice Descriptions",
  render: (args) => (
    <Questionnaire
      {...args}
      className="w-96"
      onSubmit={(event) => event.preventDefault()}
    >
      <QuestionnaireItem name="tone">
        <QuestionnaireTitle>
          Which tone should the reply have?
        </QuestionnaireTitle>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="formal">
            Formal
            <QuestionnaireChoiceDescription>
              For clients and leadership.
            </QuestionnaireChoiceDescription>
          </QuestionnaireChoice>
          <QuestionnaireChoice value="friendly">
            Friendly
            <QuestionnaireChoiceDescription>
              For teammates you work with every day.
            </QuestionnaireChoiceDescription>
          </QuestionnaireChoice>
        </QuestionnaireChoices>
      </QuestionnaireItem>
      <QuestionnaireActions>
        <QuestionnaireSubmit />
      </QuestionnaireActions>
    </Questionnaire>
  ),
})`,...k.input.parameters?.docs?.source},description:{story:`Explain each option in a second line when the label alone is not enough to choose.

@summary when a label alone is not enough to choose`,...k.input.parameters?.docs?.description}}},A.input.parameters={...A.input.parameters,docs:{...A.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Text Input",
  render: (args) => (
    <Questionnaire
      {...args}
      className="w-96"
      onSubmit={(event) => event.preventDefault()}
    >
      <QuestionnaireItem name="company">
        <QuestionnaireTitle>What is your company called?</QuestionnaireTitle>
        <QuestionnaireInput aria-label="Company name" placeholder="Acme Inc." />
      </QuestionnaireItem>
      <QuestionnaireActions>
        <QuestionnaireSubmit />
      </QuestionnaireActions>
    </Questionnaire>
  ),
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: "Company name" })
    await userEvent.type(input, "Northwind")
    await expect(input).toHaveValue("Northwind")
  },
})`,...A.input.parameters?.docs?.source},description:{story:`A free-text answer when the options cannot be listed, such as a name or a date.

@summary when the possible answers cannot be listed, such as a name`,...A.input.parameters?.docs?.description}}},j.input.parameters={...j.input.parameters,docs:{...j.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Required",
  render: (args) => (
    <Questionnaire
      {...args}
      className="w-96"
      onSubmit={(event) => event.preventDefault()}
    >
      <QuestionnaireItem name="environment" required>
        <QuestionnaireTitle>
          Which environment should I deploy to?
        </QuestionnaireTitle>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="staging">Staging</QuestionnaireChoice>
          <QuestionnaireChoice value="production">
            Production
          </QuestionnaireChoice>
        </QuestionnaireChoices>
        <QuestionnaireError />
      </QuestionnaireItem>
      <QuestionnaireActions>
        <QuestionnaireSkip />
        <QuestionnaireSubmit />
      </QuestionnaireActions>
    </Questionnaire>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Submit" }))
    await expect(await canvas.findByRole("alert")).toHaveTextContent(
      "Choose an answer to continue."
    )
  },
})`,...j.input.parameters?.docs?.source},description:{story:"An answer the assistant cannot work without. A `required` item hides Skip, and moving on without an\nanswer shows `QuestionnaireError`.\n\n@summary for an answer the assistant cannot work without",...j.input.parameters?.docs?.description}}},M.input.parameters={...M.input.parameters,docs:{...M.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Shortcuts",
  render: (args) => (
    <Questionnaire
      {...args}
      shortcuts="letters"
      className="w-96"
      onSubmit={(event) => event.preventDefault()}
    >
      <QuestionnaireItem name="format">
        <QuestionnaireTitle>How should I send the summary?</QuestionnaireTitle>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="email">Email</QuestionnaireChoice>
          <QuestionnaireChoice value="slack">Slack message</QuestionnaireChoice>
          <QuestionnaireChoice value="doc">Shared document</QuestionnaireChoice>
        </QuestionnaireChoices>
      </QuestionnaireItem>
      <QuestionnaireActions>
        <QuestionnaireSubmit />
      </QuestionnaireActions>
    </Questionnaire>
  ),
})`,...M.input.parameters?.docs?.source},description:{story:`Keyboard hints for fast answers: \`shortcuts="letters"\` labels choices A, B, C and the keys pick them.

@summary for keyboard users who answer quickly with letters`,...M.input.parameters?.docs?.description}}},N.input.parameters={...N.input.parameters,docs:{...N.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Disabled Choice",
  render: (args) => (
    <Questionnaire
      {...args}
      className="w-96"
      onSubmit={(event) => event.preventDefault()}
    >
      <QuestionnaireItem name="plan">
        <QuestionnaireTitle>Which plan should I quote?</QuestionnaireTitle>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="starter">Starter</QuestionnaireChoice>
          <QuestionnaireChoice value="team">Team</QuestionnaireChoice>
          <QuestionnaireChoice value="enterprise" disabled>
            Enterprise
            <QuestionnaireChoiceDescription>
              Contact sales for a quote.
            </QuestionnaireChoiceDescription>
          </QuestionnaireChoice>
        </QuestionnaireChoices>
      </QuestionnaireItem>
      <QuestionnaireActions>
        <QuestionnaireSubmit />
      </QuestionnaireActions>
    </Questionnaire>
  ),
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("radio", { name: /Enterprise/ })
    ).toBeDisabled()
  },
})`,...N.input.parameters?.docs?.source},description:{story:`An option that does not apply right now stays visible but cannot be picked.

@summary when an option does not apply right now`,...N.input.parameters?.docs?.description}}}})))()}F();export{D as Default,N as DisabledChoice,O as MultipleChoice,j as Required,M as Shortcuts,A as TextInput,k as WithChoiceDescriptions,P as __namedExportsOrder,E as default};