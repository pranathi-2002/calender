import { format, isSameMonth, isSameDay, isToday } from "date-fns"
import { CalendarEvent } from "@/types/calendar"
import { cn } from "@/lib/utils"

interface CalendarGridProps {
  days: Date[]
  currentMonth: Date
  selectedDate: Date | null
  onDateSelect: (date: Date) => void
  events: CalendarEvent[]
}

const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]

export function CalendarGrid({
  days,
  currentMonth,
  selectedDate,
  onDateSelect,
  events,
}: CalendarGridProps) {
  const getEventsForDate = (date: Date) => {
    return events.filter((event) => isSameDay(event.date, date))
  }

  return (
    <div className="grid grid-cols-7 gap-1">
      {weekDays.map((day) => (
        <div
          key={day}
          className="p-2 text-center text-sm font-medium text-muted-foreground"
        >
          {day}
        </div>
      ))}
      {days.map((day, idx) => {
        const dayEvents = getEventsForDate(day)
        const isCurrentMonth = isSameMonth(day, currentMonth)
        const isSelected = selectedDate && isSameDay(day, selectedDate)
        const isTodayDate = isToday(day)

        return (
          <button
            key={idx}
            onClick={() => onDateSelect(day)}
            className={cn(
              "relative min-h-[100px] p-2 text-left border rounded-md transition-colors hover:bg-accent",
              {
                "bg-muted/50": !isCurrentMonth,
                "bg-primary text-primary-foreground": isSelected,
                "border-primary": isTodayDate && !isSelected,
                "font-semibold": isTodayDate,
              }
            )}
          >
            <div
              className={cn("text-sm mb-1", {
                "text-muted-foreground": !isCurrentMonth && !isSelected,
              })}
            >
              {format(day, "d")}
            </div>
            <div className="space-y-1">
              {dayEvents.slice(0, 3).map((event) => (
                <div
                  key={event.id}
                  className={cn(
                    "text-xs px-1.5 py-0.5 rounded truncate",
                    isSelected
                      ? "bg-primary-foreground/20 text-primary-foreground"
                      : "bg-primary/10 text-primary"
                  )}
                  style={{
                    backgroundColor: event.color
                      ? `${event.color}20`
                      : undefined,
                    color: event.color && !isSelected ? event.color : undefined,
                  }}
                >
                  {event.title}
                </div>
              ))}
              {dayEvents.length > 3 && (
                <div
                  className={cn("text-xs px-1.5", {
                    "text-primary-foreground/70": isSelected,
                    "text-muted-foreground": !isSelected,
                  })}
                >
                  +{dayEvents.length - 3} more
                </div>
              )}
            </div>
          </button>
        )
      })}
    </div>
  )
}
