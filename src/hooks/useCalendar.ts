import { useState, useMemo } from "react"
import { startOfMonth, endOfMonth, startOfWeek, endOfWeek, eachDayOfInterval, isSameMonth, isSameDay, addMonths, subMonths, format } from "date-fns"
import { CalendarEvent } from "@/types/calendar"

export function useCalendar(initialDate = new Date()) {
  const [currentDate, setCurrentDate] = useState(initialDate)
  const [selectedDate, setSelectedDate] = useState<Date | null>(null)

  const monthStart = startOfMonth(currentDate)
  const monthEnd = endOfMonth(currentDate)
  const calendarStart = startOfWeek(monthStart, { weekStartsOn: 0 })
  const calendarEnd = endOfWeek(monthEnd, { weekStartsOn: 0 })

  const calendarDays = useMemo(() => {
    return eachDayOfInterval({ start: calendarStart, end: calendarEnd })
  }, [calendarStart, calendarEnd])

  const nextMonth = () => {
    setCurrentDate(addMonths(currentDate, 1))
  }

  const previousMonth = () => {
    setCurrentDate(subMonths(currentDate, 1))
  }

  const goToToday = () => {
    const today = new Date()
    setCurrentDate(today)
    setSelectedDate(today)
  }

  const monthYear = format(currentDate, "MMMM yyyy")

  return {
    currentDate,
    selectedDate,
    setSelectedDate,
    calendarDays,
    monthStart,
    monthEnd,
    nextMonth,
    previousMonth,
    goToToday,
    monthYear,
    isSameMonth,
    isSameDay,
  }
}
