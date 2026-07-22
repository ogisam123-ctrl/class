'use client';

import Navbar from '@/components/Navbar';
import SchoolSearchModal from '@/components/SchoolSearchModal';
import { StorageService } from '@/lib/storage';
import { SchoolInfo } from '@/types';
import { useEffect, useState } from 'react';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const [currentSchool, setCurrentSchool] = useState<SchoolInfo>({
    ATPT_OFCDC_SC_CODE: 'C10',
    ATPT_OFCDC_SC_NM: '부산광역시교육청',
    SD_SCHUL_CODE: '7150348',
    SCHUL_NM: '부산정보고등학교',
    SCHUL_KND_SC_NM: '고등학교',
  });
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  useEffect(() => {
    const saved = StorageService.getSchool();
    if (saved) {
      setCurrentSchool(saved);
    }
  }, []);

  const handleSelectSchool = (school: SchoolInfo) => {
    setCurrentSchool(school);
    StorageService.setSchool(school);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans flex flex-col selection:bg-indigo-500 selection:text-white">
      <Navbar currentSchool={currentSchool} onOpenSchoolSearch={() => setIsSearchOpen(true)} />
      
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {children}
      </main>

      <footer className="bg-slate-950 border-t border-slate-800/80 py-6 text-center text-xs text-slate-500 font-medium print:hidden">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>© 2026 우리반 ClassOn - 나이스 급식 API 연동 & 랜덤 자리 배치 시스템</span>
          <span>NEIS OpenAPI • Next.js 14 App Router</span>
        </div>
      </footer>

      <SchoolSearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectSchool={handleSelectSchool}
      />
    </div>
  );
}
