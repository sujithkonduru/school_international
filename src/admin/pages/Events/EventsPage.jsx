import { useMemo, useState } from 'react'
import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Clock3,
  FilterX,
  MapPin,
  Pencil,
  Plus,
  Search,
  Trash2,
  UsersRound,
} from 'lucide-react'
import { MetricCard } from '../../components/common/MetricCard'
import { PageHeading } from '../../components/common/PageHeading'
import { Panel } from '../../components/common/Panel'
import {
  eventCategories,
  eventStatuses,
  eventsStorageKey,
  initialSchoolEvents,
} from '../../data/eventsData'
import { usePersistentState } from '../../hooks/usePersistentState'
import './Events.css'
import { EventDialog } from './EventDialog'

const today = '2026-12-01'
const weekdays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

function toISODate(date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function formatEventDate(date, options = { month: 'short', day: 'numeric', year: 'numeric' }) {
  if (!date) return '—'
  return new Date(`${date}T00:00:00`).toLocaleDateString('en-US', options)
}

function nextEventId(events) {
  const largest = events.reduce((max, event) => Math.max(max, Number(event.id.replace(/\D/g, '')) || 0), 0)
  return `EVT-${String(largest + 1).padStart(3, '0')}`
}

function eventMatchesDay(event, date) {
  return event.startDate <= date && event.endDate >= date
}

function EventDetails({ event, onClose, onEdit, onDelete }) {
  return (
    <div
      className="evt-dialog-backdrop"
      onMouseDown={(mouseEvent) => {
        if (mouseEvent.target === mouseEvent.currentTarget) onClose()
      }}
    >
      <section className="evt-details-dialog" role="dialog" aria-modal="true" aria-labelledby="evt-details-title">
        <header className="evt-dialog__header">
          <div>
            <span>{event.category} · {event.id}</span>
            <h2 id="evt-details-title">{event.title}</h2>
          </div>
          <button type="button" className="evt-icon-button" onClick={onClose} aria-label="Close event details">×</button>
        </header>
        <div className="evt-details">
          <p>{event.description || 'No additional description has been added.'}</p>
          <dl>
            <div><dt>Date</dt><dd>{formatEventDate(event.startDate)}{event.endDate !== event.startDate ? ` – ${formatEventDate(event.endDate)}` : ''}</dd></div>
            <div><dt>Time</dt><dd>{event.startTime || 'Time not set'} – {event.endTime || 'Time not set'}</dd></div>
            <div><dt>Location</dt><dd>{event.location}</dd></div>
            <div><dt>Target audience</dt><dd>{event.audience}</dd></div>
            <div><dt>Status</dt><dd><span className={`evt-status evt-status--${event.status.toLowerCase().replace(/\s+/g, '-')}`}>{event.status}</span></dd></div>
            <div><dt>Illustrative participation</dt><dd>{event.participation?.toLocaleString('en-IN') ?? 'Not recorded'}</dd></div>
          </dl>
          <div className="evt-dialog__actions">
            <button type="button" className="evt-button evt-button--danger" onClick={() => onDelete(event)}><Trash2 size={15} /> Delete</button>
            <button type="button" className="evt-button evt-button--outline" onClick={onClose}>Close</button>
            <button type="button" className="evt-button evt-button--primary" onClick={() => onEdit(event)}><Pencil size={15} /> Edit event</button>
          </div>
        </div>
      </section>
    </div>
  )
}

function CalendarGrid({ calendarDate, view, events, onDateSelect, onEventSelect }) {
  let visibleDates
  if (view === 'week') {
    const first = new Date(calendarDate)
    first.setDate(first.getDate() - ((first.getDay() + 6) % 7))
    visibleDates = Array.from({ length: 7 }, (_, index) => {
      const date = new Date(first)
      date.setDate(first.getDate() + index)
      return date
    })
  } else {
    const first = new Date(calendarDate.getFullYear(), calendarDate.getMonth(), 1)
    first.setDate(first.getDate() - ((first.getDay() + 6) % 7))
    visibleDates = Array.from({ length: 42 }, (_, index) => {
      const date = new Date(first)
      date.setDate(first.getDate() + index)
      return date
    })
  }

  return (
    <div className={`evt-calendar evt-calendar--${view}`}>
      {weekdays.map((day) => <div className="evt-calendar__weekday" key={day}>{day}</div>)}
      {visibleDates.map((date) => {
        const isoDate = toISODate(date)
        const items = events.filter((event) => eventMatchesDay(event, isoDate))
        const currentMonth = date.getMonth() === calendarDate.getMonth()
        return (
          <div
            className={`evt-calendar__day${currentMonth ? '' : ' is-outside'}${isoDate === today ? ' is-today' : ''}`}
            key={isoDate}
          >
            <button type="button" className="evt-calendar__date" onClick={() => onDateSelect(date)} aria-label={`Select ${formatEventDate(isoDate, { month: 'long', day: 'numeric', year: 'numeric' })}`}>
              {date.getDate()}
            </button>
            <div className="evt-calendar__items">
              {items.slice(0, view === 'week' ? 8 : 3).map((event) => (
                <button
                  type="button"
                  className={`evt-calendar__event evt-calendar__event--${event.category.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                  key={event.id}
                  title={`${event.title} · ${event.startTime || 'Time not set'}`}
                  onClick={() => onEventSelect(event)}
                >
                  <span>{event.startTime && `${event.startTime} `}{event.title}</span>
                </button>
              ))}
              {items.length > 3 && view === 'month' && <span className="evt-calendar__more">+{items.length - 3} more</span>}
            </div>
          </div>
        )
      })}
    </div>
  )
}

function EventList({ events, emptyMessage, onSelect }) {
  return (
    <div className="evt-list">
      {events.map((event) => (
        <article className="evt-list__item" key={event.id}>
          <div className="evt-list__date">
            <span>{new Date(`${event.startDate}T00:00:00`).toLocaleDateString('en-US', { month: 'short' })}</span>
            <strong>{new Date(`${event.startDate}T00:00:00`).getDate()}</strong>
            <small>{new Date(`${event.startDate}T00:00:00`).getFullYear()}</small>
          </div>
          <div className="evt-list__main">
            <div className="evt-list__title-line">
              <button type="button" className="evt-title-button" onClick={() => onSelect(event)}>{event.title}</button>
              <span className={`evt-status evt-status--${event.status.toLowerCase().replace(/\s+/g, '-')}`}>{event.status}</span>
            </div>
            <p>{event.description || 'No additional description has been added.'}</p>
            <div className="evt-list__meta">
              <span><Clock3 size={14} /> {event.startTime || 'Time not set'}</span>
              <span><MapPin size={14} /> {event.location}</span>
              <span><UsersRound size={14} /> {event.audience}</span>
            </div>
          </div>
          <button type="button" className="evt-icon-button evt-list__view" onClick={() => onSelect(event)} aria-label={`View ${event.title}`}>
            <ChevronRight size={17} />
          </button>
        </article>
      ))}
      {!events.length && <p className="evt-empty">{emptyMessage}</p>}
    </div>
  )
}

export function EventsPage() {
  const [events, setEvents, storageError] = usePersistentState(eventsStorageKey, initialSchoolEvents)
  const [section, setSection] = useState('calendar')
  const [calendarView, setCalendarView] = useState('month')
  const [calendarDate, setCalendarDate] = useState(() => new Date(`${today}T00:00:00`))
  const [search, setSearch] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')
  const [eventDialog, setEventDialog] = useState(null)
  const [selectedEvent, setSelectedEvent] = useState(null)
  const [message, setMessage] = useState('')

  const filteredEvents = useMemo(() => {
    const query = search.trim().toLowerCase()
    return events
      .filter((event) => (
        (!query || `${event.title} ${event.description} ${event.location} ${event.category}`.toLowerCase().includes(query))
        && (categoryFilter === 'all' || event.category === categoryFilter)
        && (statusFilter === 'all' || event.status === statusFilter)
      ))
      .sort((a, b) => a.startDate.localeCompare(b.startDate) || a.startTime.localeCompare(b.startTime))
  }, [categoryFilter, events, search, statusFilter])

  const upcomingEvents = filteredEvents.filter((event) => event.endDate >= today && !['Completed', 'Cancelled'].includes(event.status))
  const pastEvents = filteredEvents.filter((event) => event.endDate < today || ['Completed', 'Cancelled'].includes(event.status))
  const upcomingCount = events.filter((event) => event.endDate >= today && !['Completed', 'Cancelled'].includes(event.status)).length
  const completedCount = events.filter((event) => event.status === 'Completed').length

  function navigateCalendar(direction) {
    const date = new Date(calendarDate)
    if (calendarView === 'month') date.setMonth(date.getMonth() + direction, 1)
    else date.setDate(date.getDate() + direction * 7)
    setCalendarDate(date)
  }

  function saveEvent(values) {
    const existing = eventDialog.event
    const saved = {
      ...values,
      id: existing?.id ?? nextEventId(events),
      participation: existing?.participation ?? 0,
    }
    setEvents((current) => existing
      ? current.map((event) => event.id === existing.id ? saved : event)
      : [...current, saved])
    setEventDialog(null)
    setSelectedEvent(null)
    setMessage(`“${saved.title}” ${existing ? 'updated' : 'created'} in the school calendar.`)
  }

  function deleteEvent(event) {
    if (!window.confirm(`Delete “${event.title}” from the school calendar?`)) return
    setEvents((current) => current.filter((item) => item.id !== event.id))
    setSelectedEvent(null)
    setMessage(`“${event.title}” deleted from the school calendar.`)
  }

  function resetFilters() {
    setSearch('')
    setCategoryFilter('all')
    setStatusFilter('all')
  }

  const calendarLabel = calendarView === 'month'
    ? calendarDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
    : (() => {
      const start = new Date(calendarDate)
      start.setDate(start.getDate() - ((start.getDay() + 6) % 7))
      const end = new Date(start)
      end.setDate(start.getDate() + 6)
      return `${formatEventDate(toISODate(start), { month: 'short', day: 'numeric' })} – ${formatEventDate(toISODate(end), { month: 'short', day: 'numeric', year: 'numeric' })}`
    })()

  return (
    <div className="evt-page">
      <PageHeading
        eyebrow="School operations"
        title="Events & Calendar"
        description="Plan school events and share a single, searchable calendar across school operations."
        action={<button type="button" className="evt-button evt-button--primary" onClick={() => setEventDialog({ mode: 'new' })}><Plus size={16} /> Create event</button>}
      />
      <div className="evt-demo-notice">
        <span>Illustrative calendar</span>
        <p>Demo events and participation figures are stored locally in this browser. New events appear in the admin dashboard when you return to it.</p>
      </div>
      {storageError && <p className="evt-error" role="alert">{storageError}</p>}
      {message && <p className="evt-message" role="status">{message}</p>}

      <div className="admin-metrics-grid evt-metrics">
        <MetricCard label="Upcoming events" value={upcomingCount.toLocaleString('en-IN')} note="Scheduled from today onward" Icon={CalendarDays} />
        <MetricCard label="Past / completed" value={pastEvents.length.toLocaleString('en-IN')} note="Records in the current filter" Icon={Clock3} />
        <MetricCard label="Completed events" value={completedCount.toLocaleString('en-IN')} note="Illustrative calendar status" Icon={CalendarDays} />
        <MetricCard label="School categories" value={eventCategories.length.toLocaleString('en-IN')} note="Available event categories" Icon={UsersRound} />
      </div>

      <div className="evt-toolbar">
        <label className="evt-search">
          <Search size={16} />
          <input aria-label="Search events" type="search" placeholder="Search title, description, or location" value={search} onChange={(event) => setSearch(event.target.value)} />
        </label>
        <label className="evt-filter">
          <span>Category</span>
          <select aria-label="Filter events by category" value={categoryFilter} onChange={(event) => setCategoryFilter(event.target.value)}>
            <option value="all">All categories</option>
            {eventCategories.map((category) => <option value={category} key={category}>{category}</option>)}
          </select>
        </label>
        <label className="evt-filter">
          <span>Status</span>
          <select aria-label="Filter events by status" value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}>
            <option value="all">All statuses</option>
            {eventStatuses.map((status) => <option value={status} key={status}>{status}</option>)}
          </select>
        </label>
        <button type="button" className="evt-button evt-button--outline" onClick={resetFilters}><FilterX size={15} /> Reset filters</button>
      </div>

      <div className="evt-tabs" role="tablist" aria-label="Event views">
        {[
          ['calendar', 'Calendar'],
          ['upcoming', 'Upcoming'],
          ['past', 'Past events'],
        ].map(([id, label]) => (
          <button
            type="button"
            className={`evt-tab${section === id ? ' is-active' : ''}`}
            role="tab"
            aria-selected={section === id}
            key={id}
            onClick={() => setSection(id)}
          >
            {label}
          </button>
        ))}
      </div>

      {section === 'calendar' && (
        <Panel
          className="evt-calendar-panel"
          title="School calendar"
          description="Select an event to see its schedule, audience, and location."
          action={(
            <div className="evt-calendar-controls">
              <div className="evt-view-toggle" role="group" aria-label="Calendar view">
                <button type="button" className={calendarView === 'month' ? 'is-active' : ''} onClick={() => setCalendarView('month')}>Month</button>
                <button type="button" className={calendarView === 'week' ? 'is-active' : ''} onClick={() => setCalendarView('week')}>Week</button>
              </div>
              <div className="evt-calendar-navigation">
                <button type="button" className="evt-icon-button" onClick={() => navigateCalendar(-1)} aria-label="Previous calendar period"><ChevronLeft size={17} /></button>
                <strong>{calendarLabel}</strong>
                <button type="button" className="evt-icon-button" onClick={() => navigateCalendar(1)} aria-label="Next calendar period"><ChevronRight size={17} /></button>
              </div>
              <button type="button" className="evt-button evt-button--outline evt-today-button" onClick={() => setCalendarDate(new Date(`${today}T00:00:00`))}>Today</button>
            </div>
          )}
        >
          <div className="evt-calendar-scroll">
            <CalendarGrid
              calendarDate={calendarDate}
              view={calendarView}
              events={filteredEvents}
              onDateSelect={setCalendarDate}
              onEventSelect={setSelectedEvent}
            />
          </div>
          {!filteredEvents.length && <p className="evt-empty">No events match the current search and filters.</p>}
        </Panel>
      )}

      {section === 'upcoming' && (
        <Panel title="Upcoming events" description="Scheduled events from today onward.">
          <EventList events={upcomingEvents} emptyMessage="No upcoming events match the current filters." onSelect={setSelectedEvent} />
        </Panel>
      )}

      {section === 'past' && (
        <Panel title="Past events" description="Completed, cancelled, and earlier calendar entries.">
          <EventList events={pastEvents} emptyMessage="No past events match the current filters." onSelect={setSelectedEvent} />
        </Panel>
      )}

      {eventDialog && (
        <EventDialog
          event={eventDialog.event}
          onClose={() => setEventDialog(null)}
          onSave={saveEvent}
        />
      )}
      {selectedEvent && (
        <EventDetails
          event={selectedEvent}
          onClose={() => setSelectedEvent(null)}
          onEdit={(event) => {
            setSelectedEvent(null)
            setEventDialog({ mode: 'edit', event })
          }}
          onDelete={deleteEvent}
        />
      )}
    </div>
  )
}
