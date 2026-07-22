'use client';

import { SeatingConfig, Student } from '@/types';
import { motion } from 'framer-motion';

interface SeatingGridProps {
  seats: (Student | null)[];
  config: SeatingConfig;
  isShuffling: boolean;
  onSwapSeats?: (fromIndex: number, toIndex: number) => void;
}

export default function SeatingGrid({
  seats,
  config,
  isShuffling,
  onSwapSeats,
}: SeatingGridProps) {
  const { rows, cols, mode } = config;

  const getSeatSpacingClass = (colIdx: number) => {
    if ((mode === 'pairs' || mode === 'group4') && colIdx % 2 === 1 && colIdx !== cols - 1) {
      return 'mr-4 sm:mr-6';
    }
    if (mode === 'group6' && colIdx % 3 === 2 && colIdx !== cols - 1) {
      return 'mr-4 sm:mr-6';
    }
    return '';
  };

  return (
    <div id="seating-export-area" className="w-full bg-slate-900 p-6 rounded-3xl border border-slate-800/80 shadow-sm flex flex-col items-center">
      {/* Blackboard Banner */}
      <div className="w-full max-w-xl py-3 mb-6 bg-emerald-800 text-emerald-100 font-black text-center text-sm rounded-2xl shadow-inner border-b-4 border-emerald-900 tracking-widest">
        🟢 칠 판 ( 교 탁 ) 🟢
      </div>

      {/* Grid Seats */}
      <div className="w-full overflow-x-auto flex justify-center py-2">
        <div
          className="grid gap-3"
          style={{
            gridTemplateColumns: `repeat(${cols}, minmax(75px, 100px))`,
          }}
        >
          {Array.from({ length: rows * cols }).map((_, idx) => {
            const student = seats[idx] || null;
            const colIdx = idx % cols;
            const spacingClass = getSeatSpacingClass(colIdx);

            return (
              <motion.div
                key={idx}
                animate={
                  isShuffling
                    ? {
                        scale: [1, 1.05, 0.95, 1],
                        rotate: [0, 4, -4, 0],
                      }
                    : { scale: 1, rotate: 0 }
                }
                transition={{
                  duration: 0.25,
                  repeat: isShuffling ? Infinity : 0,
                  delay: (idx % cols) * 0.02,
                }}
                className={`relative h-20 sm:h-22 rounded-2xl border p-2 flex flex-col justify-between items-center transition-all select-none ${spacingClass} ${
                  student
                    ? student.gender === 'F'
                      ? 'bg-rose-950/40 border-rose-800 text-rose-200'
                      : student.gender === 'M'
                      ? 'bg-sky-950/40 border-sky-800 text-sky-200'
                      : 'bg-slate-800 border-slate-700 text-slate-100'
                    : 'bg-slate-950/50 border-dashed border-slate-800 text-slate-650'
                }`}
              >
                <span className="text-[10px] font-extrabold opacity-40 self-start">{idx + 1}</span>
                <div className="flex-1 flex items-center justify-center">
                  <span className="text-sm sm:text-base font-extrabold tracking-tight">
                    {student ? student.name : '빈자리'}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
