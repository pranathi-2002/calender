import { useState } from "react"
import { useCalendar } from "@/hooks/useCalendar"
import { useEvents } from "@/hooks/useEvents"
import { CalendarHeader } from "./CalendarHeader"
import { CalendarGrid } from "./CalendarGrid"
import { EventDialog } from "./EventDialog"
import { EventList } from "./EventList"
import { CalendarEvent } from "@/types/calendar"

export function Calendar() {
  const calendar = useCalendar()
  const events = useEvents()
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingEvent, setEditingEvent] = useState<CalendarEvent | null>(null)

  const handleDateSelect = (date: Date) => {
    calendar.setSelectedDate(date)
    setEditingEvent(null)
    setDialogOpen(true)
  }

  const handleEventClick = (event: CalendarEvent) => {
    setEditingEvent(event)
    calendar.setSelectedDate(event.date)
    setDialogOpen(true)
  }

  const handleSave = (eventData: Omit<CalendarEvent, "id">) => {
    if (editingEvent) {
      events.updateEvent(editingEvent.id, eventData)
    } else {
      events.addEvent(eventData)
    }
    setEditingEvent(null)
  }

  const handleDelete = (id: string) => {
    events.deleteEvent(id)
    setEditingEvent(null)
  }

  const selectedDateEvents = calendar.selectedDate
    ? events.getEventsForDate(calendar.selectedDate)
    : []

  return (
    <div className="container mx-auto p-6 max-w-7xl">
      <CalendarHeader
        monthYear={calendar.monthYear}
        onPrevious={calendar.previousMonth}
        onNext={calendar.nextMonth}
        onToday={calendar.goToToday}
      />
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <CalendarGrid
            days={calendar.calendarDays}
            currentMonth={calendar.currentDate}
            selectedDate={calendar.selectedDate}
            onDateSelect={handleDateSelect}
            events={events.events}
          />
        </div>
        <div className="lg:col-span-1">
          {calendar.selectedDate && (
            <EventList
              events={selectedDateEvents}
              onEdit={handleEventClick}
              onDelete={handleDelete}
            />
          )}
        </div>
      </div>
      <EventDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        date={calendar.selectedDate}
        event={editingEvent}
        onSave={handleSave}
        onDelete={handleDelete}
      />
    </div>
  )
}
