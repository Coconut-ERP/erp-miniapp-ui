"use client"

import * as React from "react"
import { cn } from "cn"
import {
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from "lucide-react"
import {
  getDefaultClassNames,
  useDayPicker,
  type ChevronProps,
  type DayButtonProps,
  type DropdownProps,
  type Locale,
  type RootProps,
} from "react-day-picker"
import { CalendarDayButton } from "@/components/ui/calendar"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

// `ui/calendar` builds these on every render, which remounts the calendar; ours keep their identity
function Root({ rootRef, ...props }: RootProps) {
  return <div data-slot="calendar" ref={rootRef} {...props} />
}

function Chevron({ className, orientation, ...props }: ChevronProps) {
  const Icon =
    orientation === "left"
      ? ChevronLeftIcon
      : orientation === "right"
        ? ChevronRightIcon
        : ChevronDownIcon
  return <Icon className={cn("size-4", className)} {...props} />
}

function DayButton(props: DayButtonProps) {
  const { dayPickerProps } = useDayPicker()
  const ref = React.useRef<HTMLButtonElement>(null)
  // `CalendarDayButton` never attaches its own ref, so arrow keys would not move the focus
  React.useEffect(() => {
    if (props.modifiers.focused) ref.current?.focus()
  }, [props.modifiers.focused])
  const withRef = { ...props, ref }
  return <CalendarDayButton locale={dayPickerProps.locale} {...withRef} />
}

function MenuSelect({
  options = [],
  value,
  onChange,
  disabled,
  "aria-label": ariaLabel,
}: DropdownProps) {
  return (
    <Select
      items={options}
      value={Number(value)}
      disabled={disabled}
      onValueChange={(next) =>
        onChange?.({
          target: { value: String(next) },
        } as React.ChangeEvent<HTMLSelectElement>)
      }
    >
      <SelectTrigger
        size="sm"
        aria-label={ariaLabel}
        // tight, so "Tháng 12" fits between the arrows and the popover keeps its width
        className="gap-0.5 pr-0.5 pl-1.5 [&_svg]:size-3.5"
      >
        <SelectValue />
      </SelectTrigger>
      <SelectContent
        data-calendar-menu=""
        alignItemWithTrigger={false}
        className="max-h-64 min-w-24"
      >
        {options.map((option) => (
          <SelectItem
            key={option.value}
            value={option.value}
            disabled={option.disabled}
            // opens with the years on both sides of the current one in view; on the other items the
            // margin would scroll the list under the mouse
            className={cn(option.value === Number(value) && "scroll-my-28")}
          >
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

function PhoneSelect({
  options = [],
  value,
  onChange,
  disabled,
  "aria-label": ariaLabel,
}: DropdownProps) {
  return (
    <NativeSelect
      // below 16px iOS zooms into the control
      className="*:data-[slot=native-select]:text-base"
      aria-label={ariaLabel}
      value={value}
      onChange={onChange}
      disabled={disabled}
    >
      {options.map((option) => (
        <NativeSelectOption
          key={option.value}
          value={option.value}
          disabled={option.disabled}
        >
          {option.label}
        </NativeSelectOption>
      ))}
    </NativeSelect>
  )
}

const desktopComponents = { Root, Chevron, DayButton, Dropdown: MenuSelect }
const phoneComponents = { Root, Chevron, DayButton, Dropdown: PhoneSelect }

/** `Calendar` props for a heading of previous arrow, month menu, year menu and next arrow. */
export function calendarCaptionProps(isMobile: boolean, locale?: Locale) {
  const defaults = getDefaultClassNames()
  return {
    captionLayout: "dropdown" as const,
    // puts the arrows before and after the menus in the DOM too, for the Tab order
    navLayout: "around" as const,
    components: isMobile ? phoneComponents : desktopComponents,
    formatters: {
      formatMonthDropdown: (month: Date) =>
        month.toLocaleString(locale?.code ?? "en-US", { month: "short" }),
    },
    classNames: {
      month: cn(
        "grid w-full grid-cols-[var(--cell-size)_1fr_var(--cell-size)] content-start gap-y-4",
        defaults.month
      ),
      month_caption: cn(
        "col-start-2 flex h-(--cell-size) items-center justify-center",
        defaults.month_caption
      ),
      month_grid: cn("col-span-3 w-full border-collapse", defaults.month_grid),
    },
  }
}

/**
 * First and last month of the menus and arrows: `min`/`max`, else 100 years back and 10 ahead,
 * widened to hold the selected days.
 */
export function calendarRange(
  min: Date | undefined,
  max: Date | undefined,
  ...selected: (Date | undefined)[]
) {
  const year = new Date().getFullYear()
  const days = [min, max, ...selected].filter((day) => day !== undefined)
  const years = days.map((day) => day.getFullYear())
  const start = min ?? new Date(Math.min(year - 100, ...years), 0)
  const end = max ?? new Date(Math.max(year + 10, ...years), 11)
  return {
    startMonth: new Date(Math.min(+start, ...days.map(Number))),
    endMonth: new Date(Math.max(+end, ...days.map(Number))),
  }
}
