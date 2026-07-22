'use client';

import { SchoolInfo } from '@/types';
import { Building, Loader2, MapPin, Search, X } from 'lucide-react';
import { useState } from 'react';

interface SchoolSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectSchool: (school: SchoolInfo) => void;
}

export default function SchoolSearchModal({ isOpen, onClose, onSelectSchool }: SchoolSearchModalProps) {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<SchoolInfo[]>([]);
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query || query.trim().length < 2) {
      setErrorMsg('학교 이름은 2글자 이상 입력해 주세요.');
      return;
    }

    setLoading(true);
    setErrorMsg('');
    try {
      const res = await fetch(`/api/school?query=${encodeURIComponent(query.trim())}`);
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || '학교 검색 도중 오류가 발생했습니다.');
      }

      if (data.schools && data.schools.length > 0) {
        setResults(data.schools);
      } else {
        setResults([]);
        setErrorMsg(data.message || '검색된 학교가 없습니다. 학교명을 다시 확인해주세요.');
      }
    } catch (err: unknown) {
      const error = err as Error;
      setErrorMsg(error.message || '학교 검색 실패');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fadeIn">
      <div className="bg-slate-900 rounded-2xl shadow-xl border border-slate-800/80 w-full max-w-lg overflow-hidden flex flex-col max-h-[85vh]">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800/80 bg-slate-950/50">
          <div className="flex items-center space-x-2">
            <div className="p-2 bg-indigo-950/50 text-indigo-400 rounded-lg">
              <Building className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">학교 검색</h2>
              <p className="text-xs text-slate-400">나이스(NEIS) 등록 학교명을 검색하여 설정합니다.</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-500 hover:text-slate-300 hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search Input */}
        <form onSubmit={handleSearch} className="p-6 pb-2">
          <div className="relative">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="예: 서울공업고, 대전기계공업고, 경기고"
              className="w-full pl-10 pr-24 py-3 border border-slate-700 rounded-xl bg-slate-800 text-white focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-transparent text-sm font-medium"
              autoFocus
            />
            <Search className="w-5 h-5 text-slate-500 absolute left-3.5 top-3.5" />
            <button
              type="submit"
              disabled={loading}
              className="absolute right-2 top-2 bottom-2 px-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-semibold flex items-center space-x-1.5 transition-colors disabled:opacity-50"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <span>검색</span>}
            </button>
          </div>
        </form>

        {/* Result List */}
        <div className="p-6 pt-2 overflow-y-auto flex-1 divide-y divide-slate-800/60">
          {errorMsg && (
            <div className="p-4 rounded-xl bg-amber-950/30 border border-amber-900/50 text-amber-250 text-xs font-medium my-2">
              {errorMsg}
            </div>
          )}

          {results.length > 0 && (
            <div className="space-y-2 mt-2">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block">
                검색 결과 ({results.length}건)
              </span>
              {results.map((school) => (
                <button
                  key={`${school.ATPT_OFCDC_SC_CODE}-${school.SD_SCHUL_CODE}`}
                  onClick={() => {
                    onSelectSchool(school);
                    onClose();
                  }}
                  className="w-full text-left p-3.5 rounded-xl hover:bg-indigo-950/30 border border-transparent hover:border-indigo-900/50 transition-all flex items-start justify-between group"
                >
                  <div>
                    <div className="font-bold text-white group-hover:text-indigo-400 transition-colors flex items-center space-x-2">
                      <span>{school.SCHUL_NM}</span>
                      {school.SCHUL_KND_SC_NM && (
                        <span className="text-[10px] px-2 py-0.5 rounded-md bg-slate-850 text-slate-350 font-semibold border border-slate-750">
                          {school.SCHUL_KND_SC_NM}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center space-x-2 text-xs text-slate-400 mt-1">
                      <span className="flex items-center">
                        <MapPin className="w-3 h-3 text-slate-500 mr-0.5" />
                        {school.ATPT_OFCDC_SC_NM}
                      </span>
                      {school.LCTN_SC_NM && <span>• {school.LCTN_SC_NM}</span>}
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-indigo-400 opacity-0 group-hover:opacity-100 transition-opacity self-center">
                    선택
                  </span>
                </button>
              ))}
            </div>
          )}

          {!loading && results.length === 0 && !errorMsg && (
            <div className="py-12 text-center text-slate-550 text-xs">
              <Building className="w-10 h-10 mx-auto text-slate-700 mb-2" />
              학교명을 입력하신 후 검색 버튼을 눌러주세요.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
