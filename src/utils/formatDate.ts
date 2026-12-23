// src/utils/formatDate.ts
type DateStyle = "long" | "compact"

const dateStyles: Record<DateStyle, Intl.DateTimeFormatOptions> = {
  long: { dateStyle: "long" },
  compact: { year: "numeric", month: "2-digit" },
}

export function formatDate(date: Date, style: DateStyle = "long") {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: "UTC",
    ...dateStyles[style],
  }).format(date)
}
