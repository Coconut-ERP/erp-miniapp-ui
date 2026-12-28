/** Local midnight of a `"YYYY-MM-DD"` string; `undefined` when it is not a real date. */
export function parseIsoDate(text: string | null | undefined) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(text ?? "")
  if (!match) return undefined
  // `new Date(text)` reads it as UTC, which is the day before west of Greenwich
  const date = new Date(+match[1], +match[2] - 1, +match[3])
  return toIsoDate(date) === text ? date : undefined
}

/** `"YYYY-MM-DD"` of a date in the local time zone. */
export function toIsoDate(date: Date) {
  const pad = (part: number, length: number) =>
    String(part).padStart(length, "0")
  return `${pad(date.getFullYear(), 4)}-${pad(date.getMonth() + 1, 2)}-${pad(date.getDate(), 2)}`
}
