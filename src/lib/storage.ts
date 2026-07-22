import { NoticeItem, SchoolInfo, SeatingConfig, Student, TimetableSlot, DDayItem } from '@/types';
import { DEFAULT_SCHOOL } from './neis';

// 초기 샘플 학생 명단 (24명)
export const INITIAL_STUDENTS: Student[] = [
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

export const INITIAL_CONFIG: SeatingConfig = {
  rows: 4,
  cols: 6,
  mode: 'pairs',
  boardPosition: 'top',
  showGender: true,
};

export const INITIAL_NOTICES: NoticeItem[] = [
  {
    id: 'n1',
    title: '내일 창의적 체험활동 준비물',
    content: '필기도구 및 개인 수건, 물병 준비하기',
    category: '준비물',
    date: new Date().toISOString().split('T')[0],
    isImportant: true,
    isCompleted: false,
  },
  {
    id: 'n2',
    title: '수학 단원평가 오답노트 제출',
    content: '3단원 문제 풀이 과정 작성하여 내일까지 제출',
    category: '숙제',
    date: new Date().toISOString().split('T')[0],
    isImportant: false,
    isCompleted: false,
  },
  {
    id: 'n3',
    title: '학교폭력 예방교육 안내장 수령',
    content: '부모님 확인 도장 받아 금요일까지 제출',
    category: '알림장',
    date: new Date().toISOString().split('T')[0],
    isImportant: true,
    isCompleted: false,
  },
];

export const INITIAL_TIMETABLE: Record<string, TimetableSlot[]> = {
  월: [
    { period: 1, subject: '국어', teacher: '김선생' },
    { period: 2, subject: '수학', teacher: '이선생' },
    { period: 3, subject: '영어', teacher: 'Park' },
    { period: 4, subject: '과학', teacher: '최선생' },
    { period: 5, subject: '체육', teacher: '강선생', room: '강당' },
    { period: 6, subject: '미술', teacher: '조선생', room: '미술실' },
    { period: 7, subject: '동아리' },
  ],
  화: [
    { period: 1, subject: '수학', teacher: '이선생' },
    { period: 2, subject: '국어', teacher: '김선생' },
    { period: 3, subject: '사회', teacher: '윤선생' },
    { period: 4, subject: '영어', teacher: 'Park' },
    { period: 5, subject: '음악', teacher: '임선생', room: '음악실' },
    { period: 6, subject: '진로', teacher: '한선생' },
    { period: 7, subject: '자율' },
  ],
  수: [
    { period: 1, subject: '영어', teacher: 'Park' },
    { period: 2, subject: '과학', teacher: '최선생' },
    { period: 3, subject: '국어', teacher: '김선생' },
    { period: 4, subject: '수학', teacher: '이선생' },
    { period: 5, subject: '정보', teacher: '서선생', room: '컴퓨터실' },
    { period: 6, subject: '정보', teacher: '서선생', room: '컴퓨터실' },
  ],
  목: [
    { period: 1, subject: '사회', teacher: '윤선생' },
    { period: 2, subject: '국어', teacher: '김선생' },
    { period: 3, subject: '체육', teacher: '강선생', room: '운동장' },
    { period: 4, subject: '수학', teacher: '이선생' },
    { period: 5, subject: '영어', teacher: 'Park' },
    { period: 6, subject: '한문', teacher: '신선생' },
    { period: 7, subject: '학급회의' },
  ],
  금: [
    { period: 1, subject: '과학', teacher: '최선생' },
    { period: 2, subject: '영어', teacher: 'Park' },
    { period: 3, subject: '수학', teacher: '이선생' },
    { period: 4, subject: '국어', teacher: '김선생' },
    { period: 5, subject: '기술가정', teacher: '권선생' },
    { period: 6, subject: '기술가정', teacher: '권선생' },
  ],
};

export const INITIAL_DDAYS: DDayItem[] = [
  { id: 'd1', title: '2학기 중간고사', targetDate: '2026-10-15', category: '시험' },
  { id: 'd2', title: '학교 체육대회', targetDate: '2026-09-25', category: '행사' },
  { id: 'd3', title: '겨울방학식', targetDate: '2026-12-24', category: '방학' },
];

const KEYS = {
  SCHOOL: 'class_my_school',
  STUDENTS: 'class_students',
  SEATING_CONFIG: 'class_seating_config',
  SEATING_RESULT: 'class_seating_result',
  NOTICES: 'class_notices',
  TIMETABLE: 'class_timetable',
  DDAYS: 'class_ddays',
};

export function loadFromStorage<T>(key: string, defaultValue: T): T {
  if (typeof window === 'undefined') return defaultValue;
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch (error) {
    console.error(`Error reading key ${key} from storage:`, error);
    return defaultValue;
  }
}

export function saveToStorage<T>(key: string, value: T): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error(`Error saving key ${key} to storage:`, error);
  }
}

export const StorageService = {
  getSchool: (): SchoolInfo => loadFromStorage(KEYS.SCHOOL, DEFAULT_SCHOOL),
  setSchool: (school: SchoolInfo) => saveToStorage(KEYS.SCHOOL, school),

  getStudents: (): Student[] => loadFromStorage(KEYS.STUDENTS, INITIAL_STUDENTS),
  setStudents: (students: Student[]) => saveToStorage(KEYS.STUDENTS, students),

  getSeatingConfig: (): SeatingConfig => loadFromStorage(KEYS.SEATING_CONFIG, INITIAL_CONFIG),
  setSeatingConfig: (config: SeatingConfig) => saveToStorage(KEYS.SEATING_CONFIG, config),

  getSeatingResult: (): (Student | null)[] => loadFromStorage(KEYS.SEATING_RESULT, []),
  setSeatingResult: (result: (Student | null)[]) => saveToStorage(KEYS.SEATING_RESULT, result),

  getNotices: (): NoticeItem[] => loadFromStorage(KEYS.NOTICES, INITIAL_NOTICES),
  setNotices: (notices: NoticeItem[]) => saveToStorage(KEYS.NOTICES, notices),

  getTimetable: () => loadFromStorage(KEYS.TIMETABLE, INITIAL_TIMETABLE),
  setTimetable: (timetable: Record<string, TimetableSlot[]>) => saveToStorage(KEYS.TIMETABLE, timetable),

  getDDays: (): DDayItem[] => loadFromStorage(KEYS.DDAYS, INITIAL_DDAYS),
  setDDays: (ddays: DDayItem[]) => saveToStorage(KEYS.DDAYS, ddays),
};
