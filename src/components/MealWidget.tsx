'use client';

import { ALLERGY_MAP, formatDateKorean } from '@/lib/neis';
import { MealInfo, SchoolInfo } from '@/types';
import { Calendar, ChevronLeft, ChevronRight, Info, Loader2, Utensils } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';

interface MealWidgetProps {
  school: SchoolInfo;
  isCompact?: boolean;
}

export default function MealWidget({ school }: MealWidgetProps) {
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [mealData, setMealData] = useState<MealInfo | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [showAllergyGuide, setShowAllergyGuide] = useState<boolean>(false);

  const fetchMeal = useCallback(async (dateObj: Date) => {
    setLoading(true);
    setErrorMsg('');
    setMealData(null);

    const yyyy = dateObj.getFullYear();
    const mm = String(dateObj.getMonth() + 1).padStart(2, '0');
    const dd = String(dateObj.getDate()).padStart(2, '0');
    const ymd = `${yyyy}${mm}${dd}`;

    try {
      const res = await fetch(
        `/api/meal?officeCode=${school.ATPT_OFCDC_SC_CODE}&schoolCode=${school.SD_SCHUL_CODE}&date=${ymd}`
      );
      const data = await res.json();

      if (!res.ok) throw new Error(data.error || '급식 정보 로드 실패');

      if (data.meals && data.meals.length > 0) {
        const lunch = data.meals.find((m: MealInfo) => m.MMEAL_SC_CODE === '2') || data.meals[0];
        setMealData(lunch);
      } else {
        setErrorMsg('등록된 급식 식단이 없습니다. (주말/공휴일)');
      }
    } catch (err: unknown) {
      const error = err as Error;
      setErrorMsg(error.message || '급식 정보 조회 실패');
    } finally {
      setLoading(false);
    }
  }, [school]);

  useEffect(() => {
    fetchMeal(selectedDate);
  }, [school, selectedDate, fetchMeal]);

  const changeDate = (days: number) => {
    const next = new Date(selectedDate);
    next.setDate(next.getDate() + days);
    setSelectedDate(next);
  };

  const formattedYmdStr = (() => {
    const yyyy = selectedDate.getFullYear();
    const mm = String(selectedDate.getMonth() + 1).padStart(2, '0');
    const dd = String(selectedDate.getDate()).padStart(2, '0');
    return `${yyyy}${mm}${dd}`;
  })();

  return (
    <div className="bg-slate-900 rounded-3xl border border-slate-800/80 shadow-sm p-6 space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="p-2 bg-amber-950/50 text-amber-400 rounded-xl">
            <Utensils className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-extrabold text-base text-white">오늘의 급식 식단</h3>
            <p className="text-xs text-slate-500 font-medium">{school.SCHUL_NM}</p>
          </div>
        </div>

        <button
          onClick={() => setShowAllergyGuide(!showAllergyGuide)}
          className="text-xs font-bold text-slate-400 hover:text-slate-200 flex items-center space-x-1"
        >
          <Info className="w-3.5 h-3.5" />
          <span>알레르기</span>
        </button>
      </div>

      {/* Date Switcher */}
      <div className="flex items-center justify-between p-2 rounded-xl bg-slate-800 text-xs font-bold text-slate-200">
        <button
          onClick={() => changeDate(-1)}
          className="p-1 hover:bg-slate-700 rounded-lg transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <div className="flex items-center space-x-1">
          <Calendar className="w-3.5 h-3.5 text-slate-500 mr-1" />
          <span>{formatDateKorean(formattedYmdStr)}</span>
        </div>
        <button
          onClick={() => changeDate(1)}
          className="p-1 hover:bg-slate-700 rounded-lg transition-colors"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Allergy Info Toggle Banner */}
      {showAllergyGuide && (
        <div className="p-3 bg-amber-950/30 rounded-2xl text-[11px] text-amber-200 space-y-1">
          <span className="font-bold block">💡 숫자별 알레르기 안내:</span>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-1 text-[10px]">
            {Object.entries(ALLERGY_MAP).map(([num, name]) => (
              <span key={num}>
                <b>{num}.</b> {name}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Dishes List */}
      <div className="py-2">
        {loading ? (
          <div className="py-8 flex flex-col items-center justify-center text-slate-500 space-y-2">
            <Loader2 className="w-6 h-6 animate-spin text-amber-455" />
            <span className="text-xs">식단을 불러오는 중...</span>
          </div>
        ) : errorMsg || !mealData ? (
          <div className="py-8 text-center text-xs text-slate-500 font-medium">{errorMsg}</div>
        ) : (
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-slate-400 pb-2 border-b border-slate-800">
              <span>메뉴 ({mealData.MMEAL_SC_NM || '중식'})</span>
              <span className="text-amber-400">🔥 {mealData.CAL_INFO}</span>
            </div>
            <ul className="space-y-1.5 pt-1">
              {mealData.dishes.map((dish, idx) => (
                <li
                  key={idx}
                  className="flex items-center justify-between p-2.5 rounded-xl bg-slate-800/80 text-xs font-bold text-slate-100"
                >
                  <span>{dish.name}</span>
                  {dish.allergies.length > 0 && (
                    <span className="text-[10px] text-amber-400 bg-amber-950/50 px-1.5 py-0.5 rounded font-mono">
                      {dish.allergies.join('.')}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
