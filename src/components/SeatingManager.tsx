'use client';

import { StorageService } from '@/lib/storage';
import { SeatingConfig, Student } from '@/types';
import confetti from 'canvas-confetti';
import html2canvas from 'html2canvas';
import { Download, Edit3, Settings2, Shuffle, Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';
import SeatingGrid from './SeatingGrid';

export default function SeatingManager() {
  const [students, setStudents] = useState<Student[]>([]);
  const [config, setConfig] = useState<SeatingConfig>({
    rows: 4,
    cols: 6,
    mode: 'pairs',
    boardPosition: 'top',
    showGender: true,
  });
  const [seats, setSeats] = useState<(Student | null)[]>([]);
  const [rawText, setRawText] = useState<string>('');
  const [isShuffling, setIsShuffling] = useState<boolean>(false);
  const [showSettings, setShowSettings] = useState<boolean>(false);
  const [showEditNames, setShowEditNames] = useState<boolean>(false);

  useEffect(() => {
    const loadedStudents = StorageService.getStudents();
    const loadedConfig = StorageService.getSeatingConfig();
    const loadedSeats = StorageService.getSeatingResult();

    setStudents(loadedStudents);
    setConfig(loadedConfig);

    if (loadedSeats && loadedSeats.length > 0) {
      setSeats(loadedSeats);
    } else {
      generateInitialSeats(loadedStudents, loadedConfig);
    }

    setRawText(loadedStudents.map((s) => s.name).join('\n'));
  }, []);

  const generateInitialSeats = (stdList: Student[], cfg: SeatingConfig) => {
    const totalDesks = cfg.rows * cfg.cols;
    const newSeats: (Student | null)[] = Array(totalDesks).fill(null);
    stdList.forEach((std, idx) => {
      if (idx < totalDesks) newSeats[idx] = std;
    });
    setSeats(newSeats);
    StorageService.setSeatingResult(newSeats);
  };

  const handleShuffle = () => {
    if (isShuffling || students.length === 0) return;
    setIsShuffling(true);

    setTimeout(() => {
      const totalDesks = config.rows * config.cols;
      const newSeats: (Student | null)[] = Array(totalDesks).fill(null);

      const availableStudents = [...students];
      for (let i = availableStudents.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [availableStudents[i], availableStudents[j]] = [availableStudents[j], availableStudents[i]];
      }

      availableStudents.forEach((std, idx) => {
        if (idx < totalDesks) newSeats[idx] = std;
      });

      setSeats(newSeats);
      StorageService.setSeatingResult(newSeats);
      setIsShuffling(false);

      confetti({ particleCount: 80, spread: 60, origin: { y: 0.6 } });
    }, 1500);
  };

  const handleSaveNames = () => {
    const names = rawText
      .split(/[\n,]/)
      .map((n) => n.trim())
      .filter((n) => n.length > 0);

    const newStudents: Student[] = names.map((name, index) => ({
      id: String(Date.now() + index),
      name,
      gender: index % 2 === 0 ? 'M' : 'F',
    }));

    setStudents(newStudents);
    StorageService.setStudents(newStudents);
    generateInitialSeats(newStudents, config);
    setShowEditNames(false);
  };

  const handleLoadSample = () => {
    const samples: Student[] = [
      { id: '1', name: '김민준', gender: 'M' },
      { id: '2', name: '이서연', gender: 'F' },
      { id: '3', name: '박도현', gender: 'M' },
      { id: '4', name: '최지우', gender: 'F' },
      { id: '5', name: '정예준', gender: 'M' },
      { id: '6', name: '강하은', gender: 'F' },
      { id: '7', name: '조시우', gender: 'M' },
      { id: '8', name: '윤서아', gender: 'F' },
      { id: '9', name: '장주원', gender: 'M' },
      { id: '10', name: '임수아', gender: 'F' },
      { id: '11', name: '한건우', gender: 'M' },
      { id: '12', name: '오지아', gender: 'F' },
      { id: '13', name: '서현우', gender: 'M' },
      { id: '14', name: '신유나', gender: 'F' },
      { id: '15', name: '권우진', gender: 'M' },
      { id: '16', name: '황채원', gender: 'F' },
      { id: '17', name: '안지호', gender: 'M' },
      { id: '18', name: '송나은', gender: 'F' },
      { id: '19', name: '류성민', gender: 'M' },
      { id: '20', name: '전다은', gender: 'F' },
      { id: '21', name: '홍준서', gender: 'M' },
      { id: '22', name: '고은지', gender: 'F' },
      { id: '23', name: '문태양', gender: 'M' },
      { id: '24', name: '양소율', gender: 'F' },
    ];
    setStudents(samples);
    StorageService.setStudents(samples);
    setRawText(samples.map((s) => s.name).join('\n'));
    generateInitialSeats(samples, config);
  };

  const handleDownloadImage = async () => {
    const area = document.getElementById('seating-export-area');
    if (!area) return;
    const canvas = await html2canvas(area, { scale: 2 });
    const image = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.href = image;
    link.download = `자리배치표_${new Date().toISOString().split('T')[0]}.png`;
    link.click();
  };

  return (
    <div className="space-y-4">
      {/* Top Main Action Bar */}
      <div className="bg-slate-900 rounded-3xl border border-slate-800/80 p-5 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Shuffle Main Button */}
        <button
          onClick={handleShuffle}
          disabled={isShuffling || students.length === 0}
          className="w-full sm:w-auto px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-black text-lg rounded-2xl shadow-lg shadow-blue-900/30 flex items-center justify-center space-x-2 transition-transform active:scale-95 disabled:opacity-50"
        >
          <Shuffle className={`w-6 h-6 ${isShuffling ? 'animate-spin' : ''}`} />
          <span>{isShuffling ? '믹스 중...' : '🎲 자리 섞기!'}</span>
        </button>

        {/* Action Controls */}
        <div className="flex items-center space-x-2 w-full sm:w-auto justify-end">
          <button
            onClick={() => setShowEditNames(!showEditNames)}
            className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold flex items-center space-x-1.5 transition-colors"
          >
            <Edit3 className="w-4 h-4" />
            <span>명단 편집 ({students.length}명)</span>
          </button>

          <button
            onClick={() => setShowSettings(!showSettings)}
            className="px-3.5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold flex items-center space-x-1.5 transition-colors"
          >
            <Settings2 className="w-4 h-4" />
            <span>설정</span>
          </button>

          <button
            onClick={handleDownloadImage}
            className="px-3.5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold flex items-center space-x-1.5 transition-colors"
            title="이미지 저장"
          >
            <Download className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Edit Names Panel (Toggled) */}
      {showEditNames && (
        <div className="bg-slate-900 rounded-3xl border border-slate-800/80 p-5 shadow-sm space-y-3 animate-fadeIn">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-sm text-white">학생 이름 일괄 입력</h3>
            <button
              onClick={handleLoadSample}
              className="text-xs font-bold text-purple-400 hover:underline flex items-center space-x-1"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>샘플 24명 1초 입력</span>
            </button>
          </div>
          <textarea
            rows={5}
            value={rawText}
            onChange={(e) => setRawText(e.target.value)}
            placeholder="이름을 줄바꿈이나 쉼표로 입력하세요"
            className="w-full p-3 border border-slate-700 rounded-xl bg-slate-850 text-white text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-transparent"
          />
          <button
            onClick={handleSaveNames}
            className="w-full py-2.5 bg-blue-600 hover:bg-blue-750 text-white font-bold text-xs rounded-xl transition-colors"
          >
            명단 저장 및 적용
          </button>
        </div>
      )}

      {/* Settings Panel (Toggled) */}
      {showSettings && (
        <div className="bg-slate-900 rounded-3xl border border-slate-800/80 p-5 shadow-sm grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs font-bold text-slate-200 animate-fadeIn">
          <div>
            <label className="block mb-1 text-slate-500">행 개수</label>
            <select
              value={config.rows}
              onChange={(e) => {
                const newCfg = { ...config, rows: Number(e.target.value) };
                setConfig(newCfg);
                StorageService.setSeatingConfig(newCfg);
                generateInitialSeats(students, newCfg);
              }}
              className="w-full p-2 border border-slate-700 rounded-xl bg-slate-800 text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
            >
              {[2, 3, 4, 5, 6].map((r) => (
                <option key={r} value={r}>
                  {r} 줄 (행)
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block mb-1 text-slate-500">열 개수</label>
            <select
              value={config.cols}
              onChange={(e) => {
                const newCfg = { ...config, cols: Number(e.target.value) };
                setConfig(newCfg);
                StorageService.setSeatingConfig(newCfg);
                generateInitialSeats(students, newCfg);
              }}
              className="w-full p-2 border border-slate-700 rounded-xl bg-slate-800 text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
            >
              {[2, 4, 6, 8].map((c) => (
                <option key={c} value={c}>
                  {c} 칸 (열)
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block mb-1 text-slate-500">배치 모양</label>
            <select
              value={config.mode}
              onChange={(e) => {
                const newCfg = { ...config, mode: e.target.value as any };
                setConfig(newCfg);
                StorageService.setSeatingConfig(newCfg);
              }}
              className="w-full p-2 border border-slate-700 rounded-xl bg-slate-800 text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
            >
              <option value="pairs">👫 2인 짝꿍</option>
              <option value="single">🧍 1인 시험</option>
              <option value="group4">👨‍👩‍👧‍👦 4인 모둠</option>
            </select>
          </div>
        </div>
      )}

      {/* Main Grid View */}
      <SeatingGrid seats={seats} config={config} isShuffling={isShuffling} />
    </div>
  );
}
