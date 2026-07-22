'use client';

import DDayWidget from '@/components/DDayWidget';
import MealWidget from '@/components/MealWidget';
import NoticeBoard from '@/components/NoticeBoard';
import SeatingManager from '@/components/SeatingManager';
import Timetable from '@/components/Timetable';
import { StorageService } from '@/lib/storage';
import { SchoolInfo } from '@/types';
import { ClipboardList, Sparkles, Users, Utensils } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function Home() {
  const [school, setSchool] = useState<SchoolInfo>({
    ATPT_OFCDC_SC_CODE: 'C10',
    ATPT_OFCDC_SC_NM: '부산광역시교육청',
    SD_SCHUL_CODE: '7150348',
    SCHUL_NM: '부산정보고등학교',
    SCHUL_KND_SC_NM: '고등학교',
  });

  const [activeTab, setActiveTab] = useState<'seating' | 'meal' | 'notice'>('seating');

  useEffect(() => {
    const saved = StorageService.getSchool();
    if (saved) setSchool(saved);
  }, []);

  return (
    <div className="space-y-5 animate-fadeIn max-w-4xl mx-auto">
      {/* Simple Top Title Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-900 p-5 rounded-3xl border border-slate-800/80 shadow-sm">
        <div className="space-y-0.5">
          <div className="flex items-center space-x-1.5 text-xs text-blue-400 font-bold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>부산정보고등학교 학급 전용</span>
          </div>
          <h1 className="text-xl font-black text-white tracking-tight">
            우리반 알림 & 랜덤 자리배치
          </h1>
        </div>

        {/* Minimal Tab Bar */}
        <div className="flex items-center bg-slate-800/80 p-1 rounded-2xl">
          <button
            onClick={() => setActiveTab('seating')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center space-x-1 ${
              activeTab === 'seating'
                ? 'bg-slate-900 text-blue-400 shadow-sm font-black'
                : 'text-slate-400 hover:text-slate-250'
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            <span>자리 배치</span>
          </button>

          <button
            onClick={() => setActiveTab('meal')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center space-x-1 ${
              activeTab === 'meal'
                ? 'bg-slate-900 text-amber-400 shadow-sm font-black'
                : 'text-slate-400 hover:text-slate-250'
            }`}
          >
            <Utensils className="w-3.5 h-3.5" />
            <span>급식 식단</span>
          </button>

          <button
            onClick={() => setActiveTab('notice')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center space-x-1 ${
              activeTab === 'notice'
                ? 'bg-slate-900 text-emerald-400 shadow-sm font-black'
                : 'text-slate-400 hover:text-slate-250'
            }`}
          >
            <ClipboardList className="w-3.5 h-3.5" />
            <span>알림장/시간표</span>
          </button>
        </div>
      </div>

      {/* D-Day Bar */}
      <DDayWidget />

      {/* Active Tab Section */}
      <div>
        {activeTab === 'seating' && (
          <div className="animate-fadeIn">
            <SeatingManager />
          </div>
        )}

        {activeTab === 'meal' && (
          <div className="animate-fadeIn max-w-xl mx-auto">
            <MealWidget school={school} />
          </div>
        )}

        {activeTab === 'notice' && (
          <div className="animate-fadeIn grid grid-cols-1 md:grid-cols-2 gap-5">
            <NoticeBoard />
            <Timetable />
          </div>
        )}
      </div>
    </div>
  );
}
