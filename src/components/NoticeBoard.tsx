'use client';

import { StorageService } from '@/lib/storage';
import { NoticeItem } from '@/types';
import { CheckCircle2, Circle, ClipboardList, Plus, Trash2 } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function NoticeBoard() {
  const [notices, setNotices] = useState<NoticeItem[]>([]);
  const [showAdd, setShowAdd] = useState(false);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<'알림장' | '준비물' | '숙제' | '공지'>('알림장');

  useEffect(() => {
    setNotices(StorageService.getNotices());
  }, []);

  const handleToggle = (id: string) => {
    const updated = notices.map((n) => (n.id === id ? { ...n, isCompleted: !n.isCompleted } : n));
    setNotices(updated);
    StorageService.setNotices(updated);
  };

  const handleDelete = (id: string) => {
    const updated = notices.filter((n) => n.id !== id);
    setNotices(updated);
    StorageService.setNotices(updated);
  };

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const item: NoticeItem = {
      id: String(Date.now()),
      title: title.trim(),
      content: '',
      category,
      date: new Date().toISOString().split('T')[0],
      isImportant: false,
      isCompleted: false,
    };

    const updated = [item, ...notices];
    setNotices(updated);
    StorageService.setNotices(updated);

    setTitle('');
    setShowAdd(false);
  };

  return (
    <div className="bg-slate-900 rounded-3xl border border-slate-800/80 shadow-sm p-6 space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="p-2 bg-emerald-950/50 text-emerald-400 rounded-xl">
            <ClipboardList className="w-5 h-5" />
          </div>
          <h3 className="font-extrabold text-base text-white">학급 알림장</h3>
        </div>

        <button
          onClick={() => setShowAdd(!showAdd)}
          className="px-3 py-1 bg-emerald-600 hover:bg-emerald-750 text-white rounded-xl text-xs font-bold flex items-center space-x-1 transition-colors"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>등록</span>
        </button>
      </div>

      {showAdd && (
        <form onSubmit={handleAdd} className="p-3 bg-slate-800 rounded-2xl space-y-2 text-xs">
          <div className="flex gap-2">
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as any)}
              className="p-2 border border-slate-700 rounded-xl bg-slate-900 text-white font-bold focus:outline-none focus:ring-1 focus:ring-emerald-500"
            >
              <option value="알림장">알림장</option>
              <option value="준비물">준비물</option>
              <option value="숙제">숙제</option>
            </select>
            <input
              type="text"
              placeholder="내용 입력"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="flex-1 p-2 border border-slate-700 rounded-xl bg-slate-900 text-white font-medium focus:outline-none focus:ring-1 focus:ring-emerald-500"
              required
            />
          </div>
          <button type="submit" className="w-full py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl transition-colors">
            저장
          </button>
        </form>
      )}

      <div className="space-y-2 pt-1">
        {notices.map((item) => (
          <div
            key={item.id}
            className={`p-3 rounded-2xl border flex items-center justify-between group transition-colors ${
              item.isCompleted ? 'bg-slate-900/40 border-slate-800/40 opacity-40' : 'bg-slate-800/60 border-slate-800/80'
            }`}
          >
            <div className="flex items-center space-x-2.5">
              <button onClick={() => handleToggle(item.id)} className="text-slate-500">
                {item.isCompleted ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                ) : (
                  <Circle className="w-4 h-4" />
                )}
              </button>
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-900 text-slate-300 border border-slate-750">
                {item.category}
              </span>
              <span
                className={`text-xs font-bold text-slate-100 ${
                  item.isCompleted ? 'line-through text-slate-500' : ''
                }`}
              >
                {item.title}
              </span>
            </div>
            <button
              onClick={() => handleDelete(item.id)}
              className="opacity-0 group-hover:opacity-100 text-slate-500 hover:text-red-400 transition-opacity"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
