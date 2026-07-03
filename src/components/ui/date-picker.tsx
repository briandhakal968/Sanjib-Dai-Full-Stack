'use client'

import { useRef, useState, useEffect, useCallback } from 'react'
import {
  format,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  addDays,
  subMonths,
  addMonths,
  isSameMonth,
  isSameDay,
  isBefore,
  isToday,
  isAfter,
} from 'date-fns'
import { Calendar } from 'lucide-react'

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

export interface DatePickerProps {
  value: string
  onChange: (value: string) => void
  label?: string
  error?: string
  required?: boolean
  minDate?: Date
}

export function DatePicker({ value, onChange, label, error, required, minDate }: DatePickerProps) {
  const [open, setOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLDivElement>(null)

  const selectedDate = value ? new Date(value + 'T00:00:00') : null
  const today = new Date()
  const effectiveMin = minDate ?? today

  const [viewYear, setViewYear] = useState(selectedDate?.getFullYear() ?? today.getFullYear())
  const [viewMonth, setViewMonth] = useState(selectedDate?.getMonth() ?? today.getMonth())

  useEffect(() => {
    if (selectedDate) {
      setViewYear(selectedDate.getFullYear())
      setViewMonth(selectedDate.getMonth())
    }
  }, [value])

  useEffect(() => {
    if (!open) return
    const handleClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [open])

  const prevMonth = useCallback(() => {
    setViewMonth((m) => {
      const d = subMonths(new Date(viewYear, m), 1)
      return d.getMonth()
    })
    setViewYear((y) => {
      const d = subMonths(new Date(viewYear, viewMonth), 1)
      return d.getFullYear()
    })
  }, [viewYear, viewMonth])

  const nextMonth = useCallback(() => {
    setViewMonth((m) => {
      const d = addMonths(new Date(viewYear, m), 1)
      return d.getMonth()
    })
    setViewYear((y) => {
      const d = addMonths(new Date(viewYear, viewMonth), 1)
      return d.getFullYear()
    })
  }, [viewYear, viewMonth])

  const days = getMonthGrid(viewYear, viewMonth)

  const canGoPrev = !isBefore(subMonths(new Date(viewYear, viewMonth), 1), effectiveMin)

  const handleDayClick = (day: Date) => {
    if (isBefore(day, effectiveMin) && !isSameDay(day, effectiveMin)) return
    onChange(format(day, 'yyyy-MM-dd'))
    setOpen(false)
  }

  const displayText = selectedDate ? format(selectedDate, 'MMM d, yyyy') : ''

  return (
    <div ref={containerRef} className="w-full">
      {label && (
        <label className="mb-1.5 block text-sm font-semibold text-gray-800">
          {label}
          {required && <span className="ml-0.5 text-red-500" aria-hidden="true">*</span>}
          {required && <span className="sr-only">(required)</span>}
        </label>
      )}
      <div className="relative">
        <div
          ref={inputRef}
          role="button"
          tabIndex={0}
          aria-haspopup="dialog"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setOpen(!open) } }}
          className={`flex h-12 cursor-pointer items-center rounded-lg border bg-white px-5 text-base transition-colors ${
            error
              ? 'border-red-500'
              : open
                ? 'border-gray-300 ring-2 ring-text/20'
                : 'border-gray-500 hover:border-gray-600'
          }`}
        >
          <Calendar className="mr-3 h-5 w-5 shrink-0 text-gray-500" />
          <span className={displayText ? 'text-gray-950' : 'text-gray-600'}>
            {displayText || 'Select a date'}
          </span>
        </div>

        {open && (
          <div className="absolute left-0 top-full z-50 mt-2 w-[280px] origin-top-right rounded-xl border border-gray-300 bg-white p-4 shadow-xl">
            {/* Month/Year header */}
            <div className="mb-3 flex items-center justify-between">
              <button
                type="button"
                onClick={prevMonth}
                disabled={!canGoPrev}
                className="flex h-8 w-8 items-center justify-center rounded-md text-gray-600 hover:bg-gray-100 disabled:opacity-30 disabled:cursor-not-allowed"
                aria-label="Previous month"
              >
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <div className="text-sm font-semibold text-gray-900">
                {format(new Date(viewYear, viewMonth), 'MMMM yyyy')}
              </div>
              <button
                type="button"
                onClick={nextMonth}
                className="flex h-8 w-8 items-center justify-center rounded-md text-gray-600 hover:bg-gray-100"
                aria-label="Next month"
              >
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>

            {/* Weekday headers */}
            <div className="mb-1 grid grid-cols-7 text-center text-xs font-semibold uppercase text-gray-500">
              {WEEKDAYS.map((d) => (
                <div key={d} className="py-1">{d}</div>
              ))}
            </div>

            {/* Day grid */}
            <div className="grid grid-cols-7 text-center text-sm">
              {days.map((day) => {
                const inMonth = isSameMonth(day, new Date(viewYear, viewMonth))
                const selected = selectedDate && isSameDay(day, selectedDate)
                const disabled = isBefore(day, effectiveMin) && !isSameDay(day, effectiveMin)
                const clickable = inMonth && !disabled

                return (
                  <button
                    key={day.toISOString()}
                    type="button"
                    disabled={!clickable}
                    onClick={() => handleDayClick(day)}
                    className={`relative h-9 w-9 rounded-md text-sm mx-auto transition-colors ${
                      selected
                        ? 'bg-[#d9991a] text-white font-bold'
                        : clickable
                          ? 'text-gray-900 hover:bg-gray-100'
                          : 'text-gray-300 cursor-not-allowed'
                    } ${!inMonth ? 'invisible' : ''}`}
                  >
                    {day.getDate()}
                  </button>
                )
              })}
            </div>
          </div>
        )}
      </div>
      {error && (
        <p className="mt-1.5 text-xs font-medium text-red-600" role="alert">{error}</p>
      )}
    </div>
  )
}
