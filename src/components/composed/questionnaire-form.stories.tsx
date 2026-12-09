import preview from "../../../.storybook/preview"
import { useState } from "react"
import { expect, fn, waitFor } from "storybook/test"
import {
  QuestionnaireForm,
  type QuestionnaireFormQuestion,
} from "./questionnaire-form"

/**
 * QuestionnaireForm renders a Questionnaire from a `questions` list, so each question, its choices
 * and the Previous/Skip/Next/Submit row are declared once. `onSubmit` receives the answers by
 * question `name` instead of a form event. Use when the questions come from data; for custom
 * layouts or text answers use [Questionnaire](?path=/docs/ui-questionnaire--docs).
 *
 * @summary a step-by-step questionnaire built from a questions list
 */
const meta = preview.meta({
  title: "Composed/QuestionnaireForm",
  component: QuestionnaireForm,
})

export default meta

const trip: QuestionnaireFormQuestion[] = [
  {
    name: "destination",
    title: "Where do you want to go?",
    choices: [
      { value: "lisbon", label: "Lisbon" },
      { value: "kyoto", label: "Kyoto" },
      { value: "mexico-city", label: "Mexico City" },
    ],
  },
  {
    name: "length",
    title: "How long is the trip?",
    choices: [
      { value: "weekend", label: "A weekend" },
      { value: "week", label: "One week" },
      { value: "two-weeks", label: "Two weeks" },
    ],
  },
  {
    name: "budget",
    title: "What is your budget per night?",
    description: "Per room, taxes included.",
    choices: [
      { value: "low", label: "Under €100" },
      {
        value: "mid",
        label: "€100–200",
        description: "Most hotels in the centre.",
      },
      { value: "high", label: "Over €200" },
    ],
  },
]

/**
 * Three questions, one at a time; the last step submits and `onSubmit` gets the answers.
 *
 * @summary when the assistant needs a few answers before it can act
 */
export const Default = meta.story({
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
})

/**
 * A `multiple` question shows checkboxes; its answer is a list.
 *
 * @summary when several answers can apply to one question
 */
export const MultipleChoice = meta.story({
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
})

/**
 * The parent owns the shown question through `item` and `onItemChange`, for example to jump back
 * to a question from a summary.
 *
 * @summary when the parent owns which question is shown
 */
export const Controlled = meta.story({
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
})

/**
 * `previousLabel`, `skipLabel`, `nextLabel` and `submitLabel` replace the button texts, such as for
 * another language.
 *
 * @summary when the button texts must change
 */
export const CustomLabels = meta.story({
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
})
