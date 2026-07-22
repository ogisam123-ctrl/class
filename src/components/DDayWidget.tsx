'use client';

import { StorageService } from '@/lib/storage';
import { DDayItem } from '@/types';
import { Plus, X } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function DDayWidget() {
  const [ddays, setDDays] = useState<DDayItem[]>([]);
  const [showAdd, setShowAdd] = useState(false);
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('');

  useEffect(() => {
    setDDays(StorageService.getDDays());
  }, []);

  const calculateDDay = (target: string): string => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const targetD = new Date(target);
    targetD.setHours(0, 0, 0, 0);
    const diffDays = Math.ceil((targetD.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    if (diffDays === 0) return 'D-Day!';
    return diffDays > 0 ? `D-${diffDays}` : `D+${Math.abs(diffDays)}`;
  };

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !date) return;
    const newItem: DDayItem = { id: String(Date.now()), title, targetDate: date, category: '행사' };
    const updated = [...ddays, newItem];
    setDDays(updated);
    StorageService.setDDays(updated);
    setTitle('');
    setDate('');
    setShowAdd(false);
  };

  const handleDelete = (id: string) => {
    const updated = ddays.filter((d) => d.id !== id);
    setDDays(updated);
    StorageService.setDDays(updated);
  };

  return (
    <div className="bg-slate-900 rounded-2xl border border-slate-800/80 p-4 shadow-sm">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-extrabold text-slate-500 uppercase tracking-wider">주요 디데이 D-DAY</span>
        <button
          onClick={() => setShowAdd(!showAdd)}
          className="text-xs font-bold text-blue-400 hover:text-blue-350 flex items-center space-x-1"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>추가</span>
        </button>
      </div>

      {showAdd && (
        <form onSubmit={handleAdd} className="flex gap-2 mb-3 bg-slate-800 p-2.5 rounded-xl text-xs">
          <input
            type="text"
            placeholder="디데이 이름"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="flex-1 p-2 border border-slate-700 rounded-lg bg-slate-900 text-white font-medium focus:outline-none focus:ring-1 focus:ring-blue-500"
            required
          />
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="p-2 border border-slate-700 rounded-lg bg-slate-900 text-white font-medium focus:outline-none focus:ring-1 focus:ring-blue-500"
            required
          />
          <button type="submit" className="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg transition-colors">
            저장
          </button>
        </form>
      )}

      <div className="flex flex-wrap gap-2">
        {ddays.map((item) => {
          const ddayStr = calculateDDay(item.targetDate);
          return (
            <div
              key={item.id}
              className="flex items-center space-x-2 px-3 py-1.5 rounded-xl bg-slate-800 text-xs font-bold text-slate-200 group hover:bg-slate-750 transition-colors"
            >
              <span>{item.title}</span>
              <span className="text-blue-400 font-extrabold">{ddayStr}</span>
              <button
                onClick={() => handleDelete(item.id)}
                className="opacity-0 group-hover:opacity-100 text-slate-500 hover:text-red-400 transition-opacity"
              >
                <X className="w-3 h-3" />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
