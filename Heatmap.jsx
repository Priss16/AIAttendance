import React from 'react';
import CalendarHeatmap from 'react-calendar-heatmap';
import 'react-calendar-heatmap/dist/styles.css';
import { Card, CardContent } from './Card';
import { Calendar } from 'lucide-react';

export function Heatmap({ records }) {
  const today = new Date();
  const shiftDate = (date, numDays) => {
    const newDate = new Date(date);
    newDate.setDate(newDate.getDate() + numDays);
    return newDate;
  };

  const formattedValues = records?.map(r => {
    return {
      date: new Date(r.date),
      count: r.status === 'present' ? 2 : r.status === 'late' ? 1 : 0
    };
  }) || [];

  return (
    <Card className="h-full neumorph dark:neumorph">
      <div className="mb-4 flex items-center gap-2 text-slate-700 dark:text-slate-300 font-bold p-2 text-lg">
        <Calendar size={22} className="text-blue-500" /> Attendance Heatmap
      </div>
      <CardContent className="p-0 overflow-hidden">
        <div className="w-full text-xs overflow-x-auto pb-4 custom-scrollbar">
          <div className="min-w-[600px] px-2">
            <CalendarHeatmap
              startDate={shiftDate(today, -120)}
              endDate={today}
              values={formattedValues}
              classForValue={(value) => {
                if (!value) return 'fill-slate-200 dark:fill-slate-800';
                if (value.count === 2) return 'fill-green-500';
                if (value.count === 1) return 'fill-yellow-500';
                return 'fill-red-500';
              }}
              showWeekdayLabels={true}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
