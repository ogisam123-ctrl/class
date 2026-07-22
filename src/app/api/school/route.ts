import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get('query');

  if (!query || query.trim().length < 2) {
    return NextResponse.json(
      { error: '검색어는 최소 2글자 이상 입력해야 합니다.' },
      { status: 400 }
    );
  }

  try {
    const neisUrl = new URL('https://open.neis.go.kr/hub/schoolInfo');
    neisUrl.searchParams.append('Type', 'json');
    neisUrl.searchParams.append('pIndex', '1');
    neisUrl.searchParams.append('pSize', '20');
    neisUrl.searchParams.append('SCHUL_NM', query.trim());

    const res = await fetch(neisUrl.toString(), {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
      },
      next: { revalidate: 3600 },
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
        schools: [],
        message: data.RESULT.MESSAGE || '검색 결과가 없습니다.',
      });
    }

    if (data.schoolInfo && data.schoolInfo[1] && data.schoolInfo[1].row) {
      const schools = data.schoolInfo[1].row.map((item: Record<string, string>) => ({
        ATPT_OFCDC_SC_CODE: item.ATPT_OFCDC_SC_CODE,
        ATPT_OFCDC_SC_NM: item.ATPT_OFCDC_SC_NM,
        SD_SCHUL_CODE: item.SD_SCHUL_CODE,
        SCHUL_NM: item.SCHUL_NM,
        ENG_SCHUL_NM: item.ENG_SCHUL_NM,
        SCHUL_KND_SC_NM: item.SCHUL_KND_SC_NM,
        LCTN_SC_NM: item.LCTN_SC_NM,
      }));

      return NextResponse.json({ schools });
    }

    return NextResponse.json({ schools: [] });
  } catch (error: unknown) {
    console.error('NEIS School Search Error:', error);
    return NextResponse.json(
      { error: '학교 정보를 불러오는 도중 오류가 발생했습니다.' },
      { status: 500 }
    );
  }
}
