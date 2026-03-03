import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export interface DayColumn {
  date: Date
  dateString: string
  dayOfWeek: string
  dayOfWeekShort: string
}

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatTimeStrict(dateString: string): string {
  const date = new Date(dateString)

  if (Number.isNaN(date.getTime())) {
    return ""
  }

  const hh = String(date.getHours()).padStart(2, "0")
  const mm = String(date.getMinutes()).padStart(2, "0")

  return `${hh}:${mm}`
}

export const getNext7Days = (currentDate: Date): DayColumn[] => {
  return Array.from({ length: 7 }, (_, i) => {
    const date = new Date(currentDate)
    date.setDate(currentDate.getDate() + i)

    return {
      date,
      dateString: date.toLocaleDateString("sv-SE"), // YYYY-MM-DD
      dayOfWeek: date.toLocaleDateString("uk-UA", { weekday: "long" }),
      dayOfWeekShort: date.toLocaleDateString("uk-UA", { weekday: "short" }),
    }
  })
}

export const getFormatDate = (date: Date | string) => {
  return new Date(date).toLocaleDateString("sv-SE")
}

export const timeToMinutes = (time: string) => {
  const [h, m] = time.split(":").map(Number)
  return h * 60 + m
}

export const toMinutes = (time: string) => {
  const [h, m] = time.split(":").map(Number)
  return h * 60 + m
}

export function hexToRgba(hex: string, alpha: number = 0.5) {
  const cleanHex = hex.replace("#", "")
  const bigint = parseInt(cleanHex, 16)

  const r = (bigint >> 16) & 255
  const g = (bigint >> 8) & 255
  const b = bigint & 255

  return `rgba(${r}, ${g}, ${b}, ${alpha})`
}
