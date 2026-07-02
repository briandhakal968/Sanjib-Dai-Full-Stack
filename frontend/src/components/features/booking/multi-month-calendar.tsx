'use client'

import { useState, useMemo, type JSX } from 'react'
import {
  addMonths,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  addDays,
  format,
  isSameMonth,
  isSameDay,
  isBefore,
  isToday,
  isAfter,
} from 'date-fns'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/cn'

const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

function getMonthGrid(year: number, month: number) {
  const start = startOfWeek(startOfMonth(new Date(year, month)), { weekStartsOn: 1 })
  const end = endOfWeek(endOfMonth(new Date(year, month)), { weekStartsOn: 1 })
  const days: Date[] = []
  let d = start
  while (d <= end) {
    days.push(d)
    d = addDays(d, 1)
  }
  return days
}

export interface MultiMonthCalendarProps {
  value: string
  onChange: (value: string) => void
  monthsToShow?: number
  minDate?: Date
  className?: string
}

export function MultiMonthCalendar({
  value,
  onChange,
  monthsToShow = 1,
  minDate,
  className,
}: MultiMonthCalendarProps): JSX.Element {
  const today = new Date()
  const effectiveMin = minDate ?? today
  const selectedDate = value ? new Date(value + 'T00:00:00') : null

  const [startMonth, setStartMonth] = useState(() => {
    if (selectedDate) {
      const m = selectedDate.getMonth()
      const y = selectedDate.getFullYear()
      return new Date(y, m, 1)
    }
    return startOfMonth(today)
  })

  const months = useMemo(() => {
    return Array.from({ length: monthsToShow }, (_, i) => addMonths(startMonth, i))
  }, [startMonth, monthsToShow])

  const canGoPrev = !isBefore(addMonths(startMonth, -1), startOfMonth(effectiveMin))

  const handleDayClick = (day: Date) => {
    if (isBefore(day, effectiveMin) && !isSameDay(day, effectiveMin)) return
    onChange(format(day, 'yyyy-MM-dd'))
  }

  return (
    <div className={cn('rounded-2xl border border-gray-200 bg-white p-3 shadow-sm sm:p-4', className)}>
      {/* Header */}
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-bold text-navy">Select your travel date</h3>
          <p className="font-medium mt-0.5 text-sm text-gray-500">
            Choose any available date from the calendar below
          </p>
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setStartMonth((m) => addMonths(m, -1))}
            disabled={!canGoPrev}
            className="flex h-9 w-9 items-center justify-center rounded-md border border-gray-200 text-gray-600 transition-colors hover:bg-gray-100 disabled:opacity-30 disabled:cursor-not-allowed"
            aria-label="Previous month"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setStartMonth((m) => addMonths(m, 1))}
            className="flex h-9 w-9 items-center justify-center rounded-md border border-gray-200 text-gray-600 transition-colors hover:bg-gray-100"
            aria-label="Next month"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Month grids */}
      <div className={cn(
        'grid gap-4',
        monthsToShow === 1 && 'mx-auto',
        monthsToShow === 2 && 'sm:grid-cols-2',
        monthsToShow === 3 && 'sm:grid-cols-2 lg:grid-cols-3',
        monthsToShow === 4 && 'sm:grid-cols-2 lg:grid-cols-4',
        monthsToShow === 6 && 'sm:grid-cols-2 lg:grid-cols-3',
      )}>
        {months.map((monthDate) => {
          const year = monthDate.getFullYear()
          const month = monthDate.getMonth()
          const days = getMonthGrid(year, month)

          return (
            <div key={`${year}-${month}`}>
              <div className="mb-2 text-center text-base font-bold uppercase tracking-wide text-navy">
                {format(monthDate, 'MMMM yyyy')}
              </div>
              <div className="mb-1 grid grid-cols-7 text-center text-xs font-semibold uppercase text-gray-500">
                {WEEKDAYS.map((d) => (
                  <div key={d} className="py-1">{d}</div>
                ))}
              </div>
              <div className="grid grid-cols-7 text-center text-sm">
                {days.map((day) => {
                  const inMonth = isSameMonth(day, monthDate)
                  const selected = selectedDate && isSameDay(day, selectedDate)
                  const disabled = isBefore(day, effectiveMin) && !isSameDay(day, effectiveMin)
                  const todayDate = isToday(day)
                  const clickable = inMonth && !disabled

                  return (
                    <button
                      key={day.toISOString()}
                      type="button"
                      disabled={!clickable}
                      onClick={() => handleDayClick(day)}
                      className={cn(
                        'mx-auto my-1 flex h-10 w-10 items-center justify-center rounded-md text-sm transition-colors',
                        selected
                          ? 'bg-[#d9991a] font-bold text-white'
                          : clickable
                            ? todayDate
                              ? 'border border-[#d9991a] font-semibold text-text hover:bg-[#d9991a]/10'
                              : 'text-gray-900 hover:bg-gray-100'
                            : 'text-gray-300 cursor-not-allowed',
                        !inMonth && 'invisible',
                      )}
                    >
                      {day.getDate()}
                    </button>
                  )
                })}
              </div>
            </div>
          )
        })}
      </div>

      {/* Selected date display */}
      {selectedDate && (
        <div className="mt-5 flex items-center justify-between rounded-lg border border-[#d9991a]/20 bg-[#d9991a]/10 px-4 py-3">
          <div>
            <div className="text-[10px] font-semibold uppercase tracking-wide text-[#d9991a]">Selected date</div>
            <div className="mt-0.5 text-sm font-bold text-[#d9991a]">
              {format(selectedDate, 'EEEE, MMMM d, yyyy')}
            </div>
          </div>
          <button
            type="button"
            onClick={() => onChange('')}
            className="text-xs font-semibold text-[#d9991a] underline-offset-2 hover:underline"
          >
            Clear
          </button>
        </div>
      )}
    </div>
  )
}

MultiMonthCalendar.displayName = 'MultiMonthCalendar'
