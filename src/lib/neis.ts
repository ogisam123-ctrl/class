import { DishItem, SchoolInfo } from '@/types';

// 알레르기 번호 매핑
export const ALLERGY_MAP: Record<number, string> = {
  1: '난류(계란)',
  2: '우유',
  3: '메밀',
  4: '땅콩',
  5: '대두(콩)',
  6: '밀',
  7: '고등어',
  8: '게',
  9: '새우',
  10: '돼지고기',
  11: '복숭아',
  12: '토마토',
  13: '아황산류',
  14: '호두',
  15: '닭고기',
  16: '쇠고기',
  17: '오징어',
  18: '조개류(굴, 전복, 홍합 등)',
};

/**
 * 나이스 급식 DDISH_NM 텍스트(예: "쇠고기미역국5.6.16.<br/>치즈돈가스1.2.5.6.10.12.13.")를
 * 파싱하여 요리명과 알레르기 번호 목록으로 변환합니다.
 */
export function parseDishes(rawDishStr: string): DishItem[] {
  if (!rawDishStr) return [];

  const lines = rawDishStr.split(/<br\s*\/?>|\n/gi);

  return lines
    .map((line) => line.trim())
    .filter((line) => line.length > 0)
    .map((line) => {
      const match = line.match(/^(.+?)(?:\s*([\d\.]+)\.?)$/);

      if (match) {
        const name = match[1].replace(/\.$/, '').trim();
        const allergyStr = match[2];
        const allergies = allergyStr
          .split('.')
          .map((n) => parseInt(n.trim(), 10))
          .filter((n) => !isNaN(n) && ALLERGY_MAP[n]);

        return { name, allergies };
      }

      return {
        name: line.replace(/\.$/, '').trim(),
        allergies: [],
      };
    });
}

/**
 * 기본 학교 데이터: 부산정보고등학교
 */
export const DEFAULT_SCHOOL: SchoolInfo = {
  ATPT_OFCDC_SC_CODE: 'C10',
  ATPT_OFCDC_SC_NM: '부산광역시교육청',
  SD_SCHUL_CODE: '7150348',
  SCHUL_NM: '부산정보고등학교',
  SCHUL_KND_SC_NM: '고등학교',
};

export function getTodayYMD(): string {
  const now = new Date();
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  return `${yyyy}${mm}${dd}`;
}

export function formatDateKorean(ymd: string): string {
  if (ymd.length !== 8) return ymd;
  const yyyy = ymd.slice(0, 4);
  const mm = ymd.slice(4, 6);
  const dd = ymd.slice(6, 8);

  const dateObj = new Date(`${yyyy}-${mm}-${dd}`);
  const days = ['일', '월', '화', '수', '목', '금', '토'];
  const dayName = days[dateObj.getDay()] || '';

  return `${yyyy}년 ${parseInt(mm, 10)}월 ${parseInt(dd, 10)}일 (${dayName})`;
}
