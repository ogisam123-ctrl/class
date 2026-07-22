'use client';

import { SchoolInfo } from '@/types';
import { Building2, Sparkles } from 'lucide-react';
import Link from 'next/link';

interface NavbarProps {
  currentSchool: SchoolInfo;
  onOpenSchoolSearch: () => void;
}

export default function Navbar({ currentSchool, onOpenSchoolSearch }: NavbarProps) {
  return (
    <header className="bg-slate-950 border-b border-slate-900 py-3.5 sticky top-0 z-40 backdrop-blur-md bg-slate-950/90">
      <div className="max-w-5xl mx-auto px-4 flex items-center justify-between">
        {/* Brand Title */}
        <Link href="/" className="flex items-center space-x-2 group">
          <div className="w-8 h-8 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold text-sm shadow-sm group-hover:scale-105 transition-transform">
            <Sparkles className="w-4 h-4" />
          </div>
          <span className="font-extrabold text-lg tracking-tight text-white">
            우리반 클래스
          </span>
        </Link>

        {/* School Tag */}
        <button
          onClick={onOpenSchoolSearch}
          className="flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-slate-900 hover:bg-slate-800 text-slate-200 text-xs font-bold transition-colors"
        >
          <Building2 className="w-3.5 h-3.5 text-blue-400" />
          <span>{currentSchool.SCHUL_NM}</span>
          <span className="text-[10px] text-slate-500 font-normal">변경</span>
        </button>
      </div>
    </header>
  );
}
