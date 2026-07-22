'use client';

import NoticeBoard from '@/components/NoticeBoard';
import Timetable from '@/components/Timetable';
import { ClipboardList } from 'lucide-react';

export default function NoticePage() {
  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="bg-white rounded-2xl border border-indigo-100 p-6 shadow-sm flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="p-3 bg-emerald-600 text-white rounded-xl shadow-md">
            <ClipboardList className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-extrabold text-gray-900">학급 알림장 & 시간표 관리</h1>
            <p className="text-xs text-gray-500">
              오늘의 준비물, 숙제, 학급 공지사항과 요일별 교시 과목 시간표를 자유롭게 등록하고 수정하세요.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <NoticeBoard />
        <Timetable />
      </div>
    </div>
  );
}
