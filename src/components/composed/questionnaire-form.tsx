"use client"

import * as React from "react"
import {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoiceDescription,
  QuestionnaireChoices,
  QuestionnaireDescription,
  QuestionnaireItem,
  QuestionnaireNext,
  QuestionnairePrevious,
  QuestionnaireProgress,
  QuestionnaireSkip,
  QuestionnaireSubmit,
  QuestionnaireTitle,
} from "@/components/ui/questionnaire"
import type { ComposedItem } from "./shared"

/** One answer of a `QuestionnaireFormQuestion`. */
export type QuestionnaireFormChoice = ComposedItem & {
  /** Help text shown under the choice label. */
  description?: React.ReactNode
}

/** One question of `QuestionnaireForm`, shown one at a time. */
export type QuestionnaireFormQuestion = {
  /** Key of the answer in `onSubmit`, and the item id for `item`/`onItemChange`. */
  name: string
  /** The question itself. */
  title: React.ReactNode
  /** Help text shown under the question. */
  description?: React.ReactNode
  /** Lets the user pick several choices (checkboxes); the answer is then a list. */
  multiple?: boolean
  /** Answers, rendered in this order. */
  choices: readonly QuestionnaireFormChoice[]
}

/** Answers by question `name`: a value, `null` when skipped, or a list for `multiple` questions. */
export type QuestionnaireFormAnswers = Record<string, string | string[] | null>

export type QuestionnaireFormProps = {
  /** Questions, asked in this order. */
  questions: readonly QuestionnaireFormQuestion[]
  /** Called with the answers when the user submits the last question. */
  onSubmit?: (answers: QuestionnaireFormAnswers) => void
  /** `name` of the question shown. Use when controlled. */
  item?: string
  /** `name` of the question shown first. Use when uncontrolled. */
  defaultItem?: string
  /** Called with the `name` of the question the user moves to. */
  onItemChange?: (item: string) => void
  /** Text of the Previous button. */
  previousLabel?: React.ReactNode
  /** Text of the Skip button. */
  skipLabel?: React.ReactNode
  /** Text of the Next button. */
  nextLabel?: React.ReactNode
  /** Text of the Submit button. */
  submitLabel?: React.ReactNode
  /** Classes for the root form. */
  className?: string
}

/**
 * A step-by-step questionnaire built from a `questions` list, with progress and Previous/Skip/Next/Submit.
 */
export function QuestionnaireForm({
  questions,
  onSubmit,
  item,
  defaultItem,
  onItemChange,
  previousLabel,
  skipLabel,
  nextLabel,
  submitLabel,
  className,
}: QuestionnaireFormProps) {
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const answers: QuestionnaireFormAnswers = {}
    for (const question of questions) {
      answers[question.name] = question.multiple
        ? data.getAll(question.name).map(String)
        : ((data.get(question.name) as string | null) ?? null)
    }
    onSubmit?.(answers)
  }

  return (
    <Questionnaire
      item={item}
      defaultItem={defaultItem}
      onItemChange={onItemChange}
      onSubmit={handleSubmit}
      className={className}
    >
      {questions.length > 1 && <QuestionnaireProgress />}
      {questions.map((question) => (
        <QuestionnaireItem
          key={question.name}
          name={question.name}
          multiple={question.multiple}
        >
          <QuestionnaireTitle>{question.title}</QuestionnaireTitle>
          {question.description !== undefined && (
            <QuestionnaireDescription>
              {question.description}
            </QuestionnaireDescription>
          )}
          <QuestionnaireChoices>
            {question.choices.map((choice) => (
              <QuestionnaireChoice
                key={choice.value}
                value={choice.value}
                disabled={choice.disabled}
              >
                {choice.label}
                {choice.description !== undefined && (
                  <QuestionnaireChoiceDescription>
                    {choice.description}
                  </QuestionnaireChoiceDescription>
                )}
              </QuestionnaireChoice>
            ))}
          </QuestionnaireChoices>
        </QuestionnaireItem>
      ))}
      <QuestionnaireActions>
        <QuestionnairePrevious>{previousLabel}</QuestionnairePrevious>
        <QuestionnaireSkip>{skipLabel}</QuestionnaireSkip>
        <QuestionnaireNext>{nextLabel}</QuestionnaireNext>
        <QuestionnaireSubmit>{submitLabel}</QuestionnaireSubmit>
      </QuestionnaireActions>
    </Questionnaire>
  )
}
