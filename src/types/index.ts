export interface SchoolInfo {
  ATPT_OFCDC_SC_CODE: string; // 시도교육청코드 (예: B10)
  ATPT_OFCDC_SC_NM: string;   // 시도교육청명 (예: 서울특별시교육청)
  SD_SCHUL_CODE: string;      // 표준학교코드 (예: 7010537)
  SCHUL_NM: string;           // 학교명
  ENG_SCHUL_NM?: string;
  SCHUL_KND_SC_NM?: string;   // 학교종류명 (고등학교, 중학교, 초등학교 등)
  LCTN_SC_NM?: string;        // 소재지
}

export interface DishItem {
  name: string;
  allergies: number[]; // 알레르기 표시 번호 [1, 2, 5, 6]
}

export interface MealInfo {
  MLSV_YMD: string;         // 급식일자 (YYYYMMDD)
  MLSV_FND_YMD?: string;
  MMEAL_SC_NM: string;      // 식사명 (중식/석식)
  MMEAL_SC_CODE: string;    // 식사코드 (2: 중식)
  CAL_INFO: string;         // 열량 (예: 680.5 kcal)
  NTR_INFO: string;         // 영양정보
  ORGP_INFO: string;        // 원산지정보
  dishes: DishItem[];       // 정제된 요리 목록
  rawDishString: string;    // 원본 요리명 문자열
}

export interface Student {
  id: string;
  name: string;
  gender?: 'M' | 'F' | 'none';
  isFixed?: boolean;
  fixedPosition?: number; // 0-based index
  isExcluded?: boolean;
}

export type SeatingMode = 'pairs' | 'single' | 'group4' | 'group6';

export interface SeatingConfig {
  rows: number;
  cols: number;
  mode: SeatingMode;
  boardPosition: 'top' | 'bottom';
  showGender: boolean;
}

export interface NoticeItem {
  id: string;
  title: string;
  content: string;
  category: '알림장' | '준비물' | '숙제' | '공지';
  date: string;
  isImportant: boolean;
  isCompleted: boolean;
}

export interface TimetableSlot {
  period: number; // 1 ~ 7
  subject: string;
  teacher?: string;
  room?: string;
}

export interface DaySchedule {
  day: '월' | '화' | '수' | '목' | '금';
  slots: TimetableSlot[];
}

export interface DDayItem {
  id: string;
  title: string;
  targetDate: string; // YYYY-MM-DD
  category: '시험' | '행사' | '방학' | '기타';
}
