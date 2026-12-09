import preview from "../../../.storybook/preview"
import { expect } from "storybook/test"
import { REGEXP_ONLY_DIGITS } from "input-otp"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field"
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/components/ui/input-otp"

/**
 * Input OTP enters a short one-time code (2FA, email verification) as a row of boxes. It is one
 * real `<input>` behind the slots, so paste and autofill (`autoComplete="one-time-code"`) work.
 * Set `maxLength` to the number of `InputOTPSlot`s and label it with `FieldLabel`
 * (see [Field](?path=/docs/ui-field--docs)). For any other text use
 * [Input](?path=/docs/ui-input--docs).
 *
 * @summary a row of boxes for entering a one-time code
 */
const meta = preview.meta({
  title: "UI/Input OTP",
  component: InputOTP,
  subcomponents: { InputOTPGroup, InputOTPSlot, InputOTPSeparator },
})

/**
 * A 6-digit code split into two groups of three, the common 2FA layout. `onComplete` fires when
 * the last box is filled, for example to submit automatically.
 *
 * @summary for a 6-digit sign-in or 2FA code
 */
export const Default = meta.story({
  name: "Default",
  render: () => (
    <Field className="w-fit">
      <FieldLabel htmlFor="input-otp-default-code">
        Verification code
      </FieldLabel>
      <InputOTP id="input-otp-default-code" maxLength={6}>
        <InputOTPGroup>
          <InputOTPSlot index={0} />
          <InputOTPSlot index={1} />
          <InputOTPSlot index={2} />
        </InputOTPGroup>
        <InputOTPSeparator />
        <InputOTPGroup>
          <InputOTPSlot index={3} />
          <InputOTPSlot index={4} />
          <InputOTPSlot index={5} />
        </InputOTPGroup>
      </InputOTP>
    </Field>
  ),
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByLabelText("Verification code")
    await userEvent.click(input)
    await userEvent.keyboard("123456")
    await expect(input).toHaveValue("123456")
  },
})

/**
 * `pattern={REGEXP_ONLY_DIGITS}` rejects letters, for numeric codes sent by SMS.
 *
 * @summary for numeric codes sent by SMS
 */
export const DigitsOnly = meta.story({
  name: "Digits Only",
  render: () => (
    <Field className="w-fit">
      <FieldLabel htmlFor="input-otp-digits-code">SMS code</FieldLabel>
      <InputOTP
        id="input-otp-digits-code"
        maxLength={4}
        pattern={REGEXP_ONLY_DIGITS}
        inputMode="numeric"
        autoComplete="one-time-code"
        aria-describedby="input-otp-digits-code-help"
      >
        <InputOTPGroup>
          <InputOTPSlot index={0} />
          <InputOTPSlot index={1} />
          <InputOTPSlot index={2} />
          <InputOTPSlot index={3} />
        </InputOTPGroup>
      </InputOTP>
      <FieldDescription id="input-otp-digits-code-help">
        We sent a 4-digit code to your phone.
      </FieldDescription>
    </Field>
  ),
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByLabelText("SMS code")
    await userEvent.click(input)
    await userEvent.keyboard("1a2b")
    await expect(input).toHaveValue("12")
  },
})

/**
 * A wrong code: set `aria-invalid` on every slot to outline the group, and explain in a
 * `FieldError`.
 *
 * @summary when the code was wrong and users must enter it again
 */
export const Invalid = meta.story({
  name: "Invalid",
  render: () => (
    <Field className="w-fit" data-invalid>
      <FieldLabel htmlFor="input-otp-invalid-code">
        Verification code
      </FieldLabel>
      <InputOTP
        id="input-otp-invalid-code"
        maxLength={4}
        defaultValue="1234"
        aria-invalid
        aria-describedby="input-otp-invalid-code-error"
      >
        <InputOTPGroup>
          <InputOTPSlot index={0} aria-invalid />
          <InputOTPSlot index={1} aria-invalid />
          <InputOTPSlot index={2} aria-invalid />
          <InputOTPSlot index={3} aria-invalid />
        </InputOTPGroup>
      </InputOTP>
      <FieldError id="input-otp-invalid-code-error">
        This code is wrong or has expired.
      </FieldError>
    </Field>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByLabelText("Verification code")).toHaveAttribute(
      "aria-invalid",
      "true"
    )
    await expect(canvas.getByRole("alert")).toHaveTextContent(
      "This code is wrong or has expired."
    )
  },
})

/**
 * While the code is being checked, disable the field so it cannot be changed.
 *
 * @summary while the code is being checked
 */
export const Disabled = meta.story({
  name: "Disabled",
  render: () => (
    <Field className="w-fit" data-disabled>
      <FieldLabel htmlFor="input-otp-disabled-code">
        Verification code
      </FieldLabel>
      <InputOTP
        id="input-otp-disabled-code"
        maxLength={4}
        defaultValue="1234"
        disabled
      >
        <InputOTPGroup>
          <InputOTPSlot index={0} />
          <InputOTPSlot index={1} />
          <InputOTPSlot index={2} />
          <InputOTPSlot index={3} />
        </InputOTPGroup>
      </InputOTP>
    </Field>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByLabelText("Verification code")).toBeDisabled()
  },
})

// shortcut: Storybook 11.0.3 reads the meta JSDoc only through a default export; drop once CSF factories pick it up
export default meta
