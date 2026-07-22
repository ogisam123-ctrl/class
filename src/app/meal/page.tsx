'use client';

import MealWidget from '@/components/MealWidget';
import { StorageService } from '@/lib/storage';
import { SchoolInfo } from '@/types';
import { Utensils } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function MealPage() {
  const [school, setSchool] = useState<SchoolInfo>({
    ATPT_OFCDC_SC_CODE: 'C10',
    ATPT_OFCDC_SC_NM: '부산광역시교육청',
    SD_SCHUL_CODE: '7150348',
    SCHUL_NM: '부산정보고등학교',
    SCHUL_KND_SC_NM: '고등학교',
  });

  useEffect(() => {
    const saved = StorageService.getSchool();
    if (saved) setSchool(saved);
  }, []);

  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="bg-white rounded-2xl border border-indigo-100 p-6 shadow-sm flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="p-3 bg-amber-500 text-white rounded-xl shadow-md">
            <Utensils className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-extrabold text-gray-900">나이스 급식 식단 조회</h1>
            <p className="text-xs text-gray-500">
              교육부 나이스(NEIS) 오픈 API와 실시간 연동되어 학교 급식과 알레르기 정보를 안내합니다.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto">
        <MealWidget school={school} isCompact={false} />
      </div>
    </div>
  );
}
