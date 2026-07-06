import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"
import dayjs from "dayjs"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Format closing date - handle Unix timestamp (seconds or ms) or ISO string using dayjs
export function formatClosingDate(dateValue: string): string {
  if (!dateValue) return 'N/A'

  const numValue = Number(dateValue)

  // Check if it's a Unix timestamp (seconds if < 10^12, milliseconds if >= 10^12)
  if (!isNaN(numValue)) {
    const date = numValue < 1000000000000
      ? dayjs(numValue * 1000) // seconds
      : dayjs(numValue) // milliseconds
    if (date.isValid()) {
      return date.format('MMM D, YYYY')
    }
  }

  // Try as ISO string
  const isoDate = dayjs(dateValue)
  if (isoDate.isValid()) {
    return isoDate.format('MMM D, YYYY')
  }

  return 'N/A'
}