import { useState, useCallback, useMemo } from "react"
import { CalendarEvent } from "@/types/calendar"
import { isSameDay } from "date-fns"

export function useEvents() {
  const [events, setEvents] = useState<CalendarEvent[]>([])

  const addEvent = useCallback((event: Omit<CalendarEvent, "id">) => {
    const newEvent: CalendarEvent = {
      ...event,
      id: crypto.randomUUID(),
    }
    setEvents((prev) => [...prev, newEvent])
    return newEvent
  }, [])

  const updateEvent = useCallback((id: string, updates: Partial<CalendarEvent>) => {
    setEvents((prev) =>
      prev.map((event) => (event.id === id ? { ...event, ...updates } : event))
    )
  }, [])

  const deleteEvent = useCallback((id: string) => {
    setEvents((prev) => prev.filter((event) => event.id !== id))
  }, [])

  const getEventsForDate = useCallback(
    (date: Date) => {
      return events.filter((event) => isSameDay(event.date, date))
    },
    [events]
  )

  const getEventsForMonth = useMemo(() => {
    return events.reduce((acc, event) => {
      const monthKey = `${event.date.getFullYear()}-${event.date.getMonth()}`
      if (!acc[monthKey]) {
        acc[monthKey] = []
      }
      acc[monthKey].push(event)
      return acc
    }, {} as Record<string, CalendarEvent[]>)
  }, [events])

  return {
    events,
    addEvent,
    updateEvent,
    deleteEvent,
    getEventsForDate,
    getEventsForMonth,
  }
}
