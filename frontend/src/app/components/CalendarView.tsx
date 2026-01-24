import { useState } from 'react';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, Star, Send, Video, Clock } from 'lucide-react';

export interface CalendarEvent {
  id: string;
  type: 'application' | 'interview' | 'deadline';
  jobTitle: string;
  company: string;
  date: Date;
  time?: string;
  status?: string;
  interviewType?: 'phone' | 'video' | 'in-person';
}

interface CalendarViewProps {
  events: CalendarEvent[];
}

export function CalendarView({ events }: CalendarViewProps) {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [view, setView] = useState<'month' | 'week'>('month');

  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'];

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    return { daysInMonth, startingDayOfWeek, year, month };
  };

  const { daysInMonth, startingDayOfWeek, year, month } = getDaysInMonth(currentDate);

  const previousMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1));
  };

  const getEventsForDay = (day: number) => {
    return events.filter(event => {
      const eventDate = new Date(event.date);
      return eventDate.getDate() === day &&
             eventDate.getMonth() === month &&
             eventDate.getFullYear() === year;
    });
  };

  const getEventIcon = (type: CalendarEvent['type']) => {
    switch (type) {
      case 'application':
        return Send;
      case 'interview':
        return Video;
      case 'deadline':
        return Star;
    }
  };

  const getEventColor = (type: CalendarEvent['type']) => {
    switch (type) {
      case 'application':
        return 'bg-blue-100 text-blue-700 border-blue-300';
      case 'interview':
        return 'bg-gradient-to-r from-[#FFD93D] to-[#FF6B9D] text-white';
      case 'deadline':
        return 'bg-red-100 text-red-700 border-red-300';
    }
  };

  const days = [];
  for (let i = 0; i < startingDayOfWeek; i++) {
    days.push(<div key={`empty-${i}`} className="min-h-[120px] bg-gray-50"></div>);
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const dayEvents = getEventsForDay(day);
    const isToday = day === new Date().getDate() && 
                    month === new Date().getMonth() && 
                    year === new Date().getFullYear();

    days.push(
      <div
        key={day}
        className={`min-h-[120px] border border-gray-200 p-2 ${
          isToday ? 'bg-gradient-to-br from-[#FFF9E6] to-[#FFE4E6] border-[#FFD93D]' : 'bg-white'
        }`}
      >
        <div className={`font-medium mb-2 ${isToday ? 'text-[#F59E0B]' : 'text-gray-700'}`}>
          {day}
          {isToday && <span className="ml-1 text-xs">(Today)</span>}
        </div>
        <div className="space-y-1">
          {dayEvents.slice(0, 2).map((event) => {
            const Icon = getEventIcon(event.type);
            return (
              <div
                key={event.id}
                className={`text-xs p-1.5 rounded ${getEventColor(event.type)} flex items-center gap-1 cursor-pointer hover:shadow-md transition-shadow`}
                title={`${event.jobTitle} at ${event.company}`}
              >
                <Icon className="w-3 h-3 flex-shrink-0" />
                <span className="truncate">{event.company}</span>
              </div>
            );
          })}
          {dayEvents.length > 2 && (
            <div className="text-xs text-gray-500 pl-1">
              +{dayEvents.length - 2} more
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
      {/* Header */}
      <div className="border-b border-gray-200 p-4 bg-gradient-to-r from-[#FFF9E6] to-[#FFE4E6]">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <CalendarIcon className="w-6 h-6 text-[#F59E0B]" />
            <h3 className="font-semibold text-lg text-gray-900">Application Calendar</h3>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setView('month')}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                view === 'month'
                  ? 'bg-gradient-to-r from-[#FFD93D] to-[#FF6B9D] text-white'
                  : 'bg-white text-gray-600 hover:bg-gray-50'
              }`}
            >
              Month
            </button>
            <button
              onClick={() => setView('week')}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                view === 'week'
                  ? 'bg-gradient-to-r from-[#FFD93D] to-[#FF6B9D] text-white'
                  : 'bg-white text-gray-600 hover:bg-gray-50'
              }`}
            >
              Week
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <button
            onClick={previousMonth}
            className="p-2 hover:bg-white/50 rounded-lg transition-colors"
          >
            <ChevronLeft className="w-5 h-5 text-gray-700" />
          </button>
          <h2 className="text-xl font-bold text-gray-900">
            {monthNames[month]} {year}
          </h2>
          <button
            onClick={nextMonth}
            className="p-2 hover:bg-white/50 rounded-lg transition-colors"
          >
            <ChevronRight className="w-5 h-5 text-gray-700" />
          </button>
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="p-4">
        {/* Day Headers */}
        <div className="grid grid-cols-7 gap-2 mb-2">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
            <div key={day} className="text-center font-medium text-sm text-gray-600 pb-2">
              {day}
            </div>
          ))}
        </div>

        {/* Days */}
        <div className="grid grid-cols-7 gap-2">
          {days}
        </div>
      </div>

      {/* Legend */}
      <div className="border-t border-gray-200 p-4 bg-gray-50">
        <div className="flex items-center justify-center gap-6 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-blue-100 border border-blue-300 rounded"></div>
            <span className="text-gray-700">Application Sent</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-gradient-to-r from-[#FFD93D] to-[#FF6B9D] rounded"></div>
            <span className="text-gray-700">Interview Scheduled</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-red-100 border border-red-300 rounded"></div>
            <span className="text-gray-700">Application Deadline</span>
          </div>
        </div>
      </div>

      {/* Upcoming Events List */}
      <div className="border-t border-gray-200 p-4">
        <h4 className="font-semibold text-gray-900 mb-3">Upcoming Events</h4>
        <div className="space-y-2 max-h-60 overflow-y-auto">
          {events
            .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
            .slice(0, 5)
            .map((event) => {
              const Icon = getEventIcon(event.type);
              return (
                <div
                  key={event.id}
                  className="p-3 border border-gray-200 rounded-lg hover:border-[#FFD93D] transition-colors"
                >
                  <div className="flex items-start gap-3">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${getEventColor(event.type)}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="font-medium text-gray-900">{event.jobTitle}</p>
                          <p className="text-sm text-gray-600">{event.company}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-gray-900 font-medium">
                            {new Date(event.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                          </p>
                          {event.time && (
                            <p className="text-xs text-gray-500 flex items-center gap-1 justify-end">
                              <Clock className="w-3 h-3" />
                              {event.time}
                            </p>
                          )}
                        </div>
                      </div>
                      {event.status && (
                        <p className="text-xs text-gray-500 mt-1">Status: {event.status}</p>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
        </div>
      </div>
    </div>
  );
}
