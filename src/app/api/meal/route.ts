import { parseDishes } from '@/lib/neis';
import { MealInfo } from '@/types';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const officeCode = searchParams.get('officeCode');
  const schoolCode = searchParams.get('schoolCode');
  const date = searchParams.get('date');
  const fromDate = searchParams.get('fromDate');
  const toDate = searchParams.get('toDate');

  if (!officeCode || !schoolCode) {
    return NextResponse.json(
      { error: '시도교육청코드와 표준학교코드는 필수 입력사항입니다.' },
      { status: 400 }
    );
  }

  try {
    const neisUrl = new URL('https://open.neis.go.kr/hub/mealServiceDietInfo');
    neisUrl.searchParams.append('Type', 'json');
    neisUrl.searchParams.append('pIndex', '1');
    neisUrl.searchParams.append('pSize', '30');
    neisUrl.searchParams.append('ATPT_OFCDC_SC_CODE', officeCode);
    neisUrl.searchParams.append('SD_SCHUL_CODE', schoolCode);

    if (date) {
      neisUrl.searchParams.append('MLSV_YMD', date);
    } else if (fromDate && toDate) {
      neisUrl.searchParams.append('MLSV_FROM_YMD', fromDate);
      neisUrl.searchParams.append('MLSV_TO_YMD', toDate);
    }

    const res = await fetch(neisUrl.toString(), {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
      },
      next: { revalidate: 1800 },
    });

    if (!res.ok) {
      return NextResponse.json(
        { error: `NEIS API HTTP 오류: ${res.status}` },
        { status: res.status }
      );
    }

    const data = await res.json();

    if (data.RESULT && data.RESULT.CODE !== 'INFO-000') {
      return NextResponse.json({
        meals: [],
        message: data.RESULT.MESSAGE || '급식 정보가 존재하지 않습니다.',
      });
    }

    if (data.mealServiceDietInfo && data.mealServiceDietInfo[1] && data.mealServiceDietInfo[1].row) {
      const rawRows = data.mealServiceDietInfo[1].row;

      const meals: MealInfo[] = rawRows.map((row: Record<string, string>) => {
        const rawDishString = row.DDISH_NM || '';
        const dishes = parseDishes(rawDishString);

        return {
          MLSV_YMD: row.MLSV_YMD,
          MLSV_FND_YMD: row.MLSV_FND_YMD,
          MMEAL_SC_NM: row.MMEAL_SC_NM,
          MMEAL_SC_CODE: row.MMEAL_SC_CODE,
          CAL_INFO: row.CAL_INFO || '정보 없음',
          NTR_INFO: row.NTR_INFO || '',
          ORGP_INFO: row.ORGP_INFO || '',
          rawDishString,
          dishes,
        };
      });

      return NextResponse.json({ meals });
    }

    return NextResponse.json({ meals: [] });
  } catch (error: unknown) {
    console.error('NEIS Meal Search Error:', error);
    return NextResponse.json(
      { error: '급식 정보를 불러오는 도중 오류가 발생했습니다.' },
      { status: 500 }
    );
  }
}
