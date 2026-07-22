'use client';

import { StorageService } from '@/lib/storage';
import { TimetableSlot } from '@/types';
import { CalendarDays } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function Timetable() {
  const [timetable, setTimetable] = useState<Record<string, TimetableSlot[]>>({});
  const days: ('월' | '화' | '수' | '목' | '금')[] = ['월', '화', '수', '목', '금'];
  const [todayDayName, setTodayDayName] = useState<string>('');

  useEffect(() => {
    setTimetable(StorageService.getTimetable());
    const dayIdx = new Date().getDay();
    const map: Record<number, string> = { 1: '월', 2: '화', 3: '수', 4: '목', 5: '금' };
    setTodayDayName(map[dayIdx] || '');
  }, []);

  return (
    <div className="bg-slate-900 rounded-3xl border border-slate-800/80 shadow-sm p-6 space-y-4">
      <div className="flex items-center space-x-2">
        <div className="p-2 bg-blue-950/50 text-blue-400 rounded-xl">
          <CalendarDays className="w-5 h-5" />
        </div>
        <h3 className="font-extrabold text-base text-white">주간 시간표</h3>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-center text-xs">
          <thead>
            <tr className="text-slate-500 font-bold border-b border-slate-800">
              <th className="py-2 w-10">교시</th>
              {days.map((day) => (
                <th
                  key={day}
                  className={`py-2 ${
                    todayDayName === day ? 'text-blue-400 font-black' : 'text-slate-200'
                  }`}
                >
                  {day}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60">
            {[1, 2, 3, 4, 5, 6, 7].map((period) => (
              <tr key={period} className="hover:bg-slate-800/40">
                <td className="py-2 font-bold text-slate-500">{period}</td>
                {days.map((day) => {
                  const slot = timetable[day]?.find((s) => s.period === period);
                  return (
                    <td
                      key={day}
                      className={`py-2 font-bold ${
                        todayDayName === day ? 'bg-blue-950/20 text-blue-200' : 'text-slate-300'
                      }`}
                    >
                      {slot?.subject || '-'}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
