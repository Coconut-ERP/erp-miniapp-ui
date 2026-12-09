import preview from "../../../.storybook/preview"
import { expect, fn, waitFor } from "storybook/test"
import {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoiceDescription,
  QuestionnaireChoices,
  QuestionnaireDescription,
  QuestionnaireError,
  QuestionnaireInput,
  QuestionnaireItem,
  QuestionnaireNext,
  QuestionnairePrevious,
  QuestionnaireProgress,
  QuestionnaireSkip,
  QuestionnaireSubmit,
  QuestionnaireTitle,
} from "@/components/ui/questionnaire"

/**
 * Questionnaire asks the user a few questions one at a time, for example when an AI assistant needs
 * details before it can act. It is a `form`: each `QuestionnaireItem` (a fieldset with a `name`) holds a
 * `QuestionnaireTitle`, optional `QuestionnaireDescription`, and either `QuestionnaireChoices` of
 * `QuestionnaireChoice` (radio, or checkboxes with `multiple`) or a `QuestionnaireInput`.
 * `QuestionnaireActions` holds Previous, Skip, Next and Submit, which show only when they apply;
 * `QuestionnaireProgress` reads "Question 1 of 3". Handle `onSubmit` (call `preventDefault` and read
 * `FormData`). `required` items cannot be skipped and show `QuestionnaireError`; `shortcuts` adds key
 * hints. For a regular form use [Field](?path=/docs/ui-field--docs) with
 * [Radio Group](?path=/docs/ui-radio-group--docs).
 *
 * @summary a step-by-step set of questions an assistant asks before it acts
 */
const meta = preview.meta({
  title: "UI/Questionnaire",
  component: Questionnaire,
  subcomponents: {
    QuestionnaireProgress,
    QuestionnaireItem,
    QuestionnaireTitle,
    QuestionnaireDescription,
    QuestionnaireChoices,
    QuestionnaireChoice,
    QuestionnaireChoiceDescription,
    QuestionnaireInput,
    QuestionnaireError,
    QuestionnaireActions,
    QuestionnairePrevious,
    QuestionnaireSkip,
    QuestionnaireNext,
    QuestionnaireSubmit,
  },
})

/**
 * The assistant needs a few answers before it plans a trip. Questions show one at a time; the last
 * step submits the form.
 *
 * @summary when the assistant needs a few answers before it can act
 */
export const Default = meta.story({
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
})

/**
 * Let the user pick several answers with `multiple`; the choices become checkboxes.
 *
 * @summary when several answers can apply to one question
 */
export const MultipleChoice = meta.story({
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
})

/**
 * Explain each option in a second line when the label alone is not enough to choose.
 *
 * @summary when a label alone is not enough to choose
 */
export const WithChoiceDescriptions = meta.story({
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
})

/**
 * A free-text answer when the options cannot be listed, such as a name or a date.
 *
 * @summary when the possible answers cannot be listed, such as a name
 */
export const TextInput = meta.story({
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
})

/**
 * An answer the assistant cannot work without. A `required` item hides Skip, and moving on without an
 * answer shows `QuestionnaireError`.
 *
 * @summary for an answer the assistant cannot work without
 */
export const Required = meta.story({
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
})

/**
 * Keyboard hints for fast answers: `shortcuts="letters"` labels choices A, B, C and the keys pick them.
 *
 * @summary for keyboard users who answer quickly with letters
 */
export const Shortcuts = meta.story({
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
})

/**
 * An option that does not apply right now stays visible but cannot be picked.
 *
 * @summary when an option does not apply right now
 */
export const DisabledChoice = meta.story({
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
})

// shortcut: Storybook 11.0.3 reads the meta JSDoc only through a default export; drop once CSF factories pick it up
export default meta
