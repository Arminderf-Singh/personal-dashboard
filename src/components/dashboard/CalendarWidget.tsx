'use client';

import { useState } from 'react';

interface CalendarWidgetProps {
  widget: any;
  userId: string;
}

export default function CalendarWidget({ widget, userId }: CalendarWidgetProps) {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [events, setEvents] = useState([
    { id: 1, title: 'Team Meeting', date: new Date(), time: '10:00 AM' },
    { id: 2, title: 'Lunch with Client', date: new Date(), time: '1:00 PM' },
    { id: 3, title: 'Project Deadline', date: new Date(Date.now() + 86400000), time: '5:00 PM' },
  ]);

  const daysInMonth = new Date(
    currentDate.getFullYear(), 
    currentDate.getMonth() + 1, 
    0
  ).getDate();

  const firstDayOfMonth = new Date(
    currentDate.getFullYear(), 
    currentDate.getMonth(), 
    1
  ).getDay();

  const navigateMonth = (direction: 'prev' | 'next') => {
    setCurrentDate(prev => {
      const newDate = new Date(prev);
      if (direction === 'prev') {
        newDate.setMonth(newDate.getMonth() - 1);
      } else {
        newDate.setMonth(newDate.getMonth() + 1);
      }
      return newDate;
    });
  };

  const getEventsForDay = (day: number) => {
    return events.filter(event => 
      event.date.getDate() === day && 
      event.date.getMonth() === currentDate.getMonth() &&
      event.date.getFullYear() === currentDate.getFullYear()
    );
  };

  return (
    <div className="calendar-widget h-full flex flex-col">
      <div className="calendar-header flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold text-gray-800">
          {currentDate.toLocaleString('default', { month: 'long', year: 'numeric' })}
        </h3>
        <div className="flex gap-2">
          <button 
            onClick={() => navigateMonth('prev')}
            className="p-1 rounded hover:bg-gray-100 transition-colors"
          >
            ◀
          </button>
          <button 
            onClick={() => setCurrentDate(new Date())}
            className="p-1 rounded hover:bg-gray-100 transition-colors text-sm"
          >
            Today
          </button>
          <button 
            onClick={() => navigateMonth('next')}
            className="p-1 rounded hover:bg-gray-100 transition-colors"
          >
            ▶
          </button>
        </div>
      </div>

      <div className="calendar-grid mb-4">
        <div className="grid grid-cols-7 gap-1 mb-2">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
            <div key={day} className="text-center text-xs font-medium text-gray-500 py-1">
              {day}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-1">
          {Array.from({ length: firstDayOfMonth }, (_, i) => (
            <div key={`empty-${i}`} className="h-12"></div>
          ))}
          
          {Array.from({ length: daysInMonth }, (_, i) => {
            const day = i + 1;
            const dayEvents = getEventsForDay(day);
            const isToday = day === new Date().getDate() && 
                           currentDate.getMonth() === new Date().getMonth() &&
                           currentDate.getFullYear() === new Date().getFullYear();
            
            return (
              <div 
                key={day} 
                className={`h-12 border rounded-lg p-1 flex flex-col items-center justify-center ${
                  isToday 
                    ? 'bg-blue-100 border-blue-300' 
                    : 'border-gray-200 hover:bg-gray-50'
                }`}
              >
                <span className={`text-sm ${isToday ? 'font-bold text-blue-700' : 'text-gray-700'}`}>
                  {day}
                </span>
                {dayEvents.length > 0 && (
                  <div className="w-full flex justify-center">
                    <div className="w-1 h-1 bg-blue-500 rounded-full"></div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="upcoming-events flex-1 overflow-auto">
        <h4 className="font-medium text-gray-700 mb-2">Upcoming Events</h4>
        <div className="space-y-2">
          {events.slice(0, 3).map(event => (
            <div key={event.id} className="p-2 bg-gray-50 rounded-lg border border-gray-200">
              <div className="font-medium text-sm text-gray-800">{event.title}</div>
              <div className="text-xs text-gray-600">
                {event.date.toLocaleDateString()} at {event.time}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}