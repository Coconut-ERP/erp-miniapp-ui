"use client"

import * as React from "react"
import {
  useController,
  type Control,
  type ControllerFieldState,
  type ControllerRenderProps,
  type FieldPath,
  type FieldValues,
} from "react-hook-form"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field"
import { FieldLabelContext } from "./internal/field-label-context"
import type { ComposedFieldProps } from "./shared"

/** What `FormField` passes to `render`. */
export type FormFieldRenderProps<
  T extends FieldValues,
  N extends FieldPath<T>,
> = {
  /** RHF field props (`value`, `onChange`, `onBlur`, `name`, `ref`, `disabled`); spread on the control. */
  field: ControllerRenderProps<T, N>
  /** RHF field state (`invalid`, `isTouched`, `isDirty`, `error`). */
  fieldState: ControllerFieldState
  /** Id the label points at; set it on the control. */
  id: string
  /** True when the field has a validation error; set it as `aria-invalid` (or `invalid`) on the control. */
  invalid: boolean
  /** Ids of the description and the shown error, `undefined` without either; set it as `aria-describedby` on the control. */
  describedBy: string | undefined
}

export type FormFieldProps<
  T extends FieldValues,
  N extends FieldPath<T> = FieldPath<T>,
  TTransformed = T,
> = Pick<ComposedFieldProps, "label" | "description" | "className"> & {
  /** `control` from `useForm`; types `name` against the form values. */
  control: Control<T, any, TTransformed>
  /** Path of the form value this field edits. */
  name: N
  /** Renders the control with the RHF field props, the id to link the label and the invalid state. */
  render: (props: FormFieldRenderProps<T, N>) => React.ReactNode
}

/**
 * One react-hook-form field laid out with its label, help text and the validation error from RHF.
 */
export function FormField<
  T extends FieldValues,
  N extends FieldPath<T> = FieldPath<T>,
  TTransformed = T,
>({
  control,
  name,
  label,
  description,
  className,
  render,
}: FormFieldProps<T, N, TTransformed>) {
  const id = React.useId()
  const { field, fieldState } = useController({ control, name })
  const invalid = fieldState.invalid
  const descriptionId =
    description !== undefined ? `${id}-description` : undefined
  // FieldError renders nothing without a message, so link it only when one shows
  const errorId =
    invalid && fieldState.error?.message ? `${id}-error` : undefined
  const describedBy =
    [descriptionId, errorId].filter(Boolean).join(" ") || undefined
  return (
    <Field className={className} data-invalid={invalid || undefined}>
      {label !== undefined && <FieldLabel htmlFor={id}>{label}</FieldLabel>}
      <FieldLabelContext value={label}>
        {render({ field, fieldState, id, invalid, describedBy })}
      </FieldLabelContext>
      {description !== undefined && (
        <FieldDescription id={descriptionId}>{description}</FieldDescription>
      )}
      <FieldError id={errorId} errors={[fieldState.error]} />
    </Field>
  )
}
