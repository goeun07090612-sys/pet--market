import { createClient } from '@supabase/supabase-js';

export const SUPABASE_URL = 'https://kobknswqahqstvkgwdms.supabase.co';
export const SUPABASE_ANON_KEY = 'sb_publishable_LIZ4Cl8-_EbJbWH_2oJgUw_tmEyWD41';

export interface Listing {
  id: string;
  title: string;
  price_krw: number;
  category: string;
  seller_name: string;
  pet_zone: string;
  hygiene_tag: string;
  urgency_badge: string;
  pet_spec: string;
  description: string;
  image_url: string;
  created_at: string;
}

export type NewListingInput = Omit<Listing, 'id' | 'created_at'>;

export const DEFAULT_LISTING_IMAGE = '/src/assets/images/product_mint_harness_1796980501545.jpg';

export const PRESET_PRODUCT_IMAGES: { label: string; url: string; category: string }[] = [
  {
    label: '하네스/의류',
    url: '/src/assets/images/product_mint_harness_1796980501545.jpg',
    category: '의류/하네스',
  },
  {
    label: '사료/간식',
    url: '/src/assets/images/product_dried_treats_1796980503521.jpg',
    category: '사료/간식',
  },
  {
    label: '이동장/유모차',
    url: '/src/assets/images/product_pet_stroller_1796980503667.jpg',
    category: '이동장/유모차',
  },
  {
    label: '노즈워크 장난감',
    url: '/src/assets/images/product_nosework_toy_1796980503383.jpg',
    category: '장난감/노즈워크',
  },
  {
    label: '캣타워/하우스',
    url: '/src/assets/images/product_cat_tower_1796980503700.jpg',
    category: '캣타워/하우스',
  },
];

export const SAMPLE_LISTINGS: Listing[] = [
  {
    id: 'sample-1',
    title: '러프웨어 프론트 레인지 하네스 XS (1회 실내 시착)',
    price_krw: 24000,
    category: '의류/하네스',
    seller_name: '초코엄마',
    pet_zone: '서울숲 반려견 놀이터 입구 (CCTV)',
    hygiene_tag: '세탁·소독 완료',
    urgency_badge: '우리 아이 체형 딱 맞음 · 3명 찜',
    pet_spec: '3.5kg~5kg 추천',
    description:
      '성수동에서 실내 시착만 1회 해보고 사이즈가 살짝 작아서 내놓아요. 펫 전용 무향 세제로 손세탁 후 UV 살균 소독까지 마쳐 지퍼백에 깔끔히 보관 중입니다. 가슴둘레 32~38cm 소형견에게 가장 잘 맞아요.',
    image_url: '/src/assets/images/product_mint_harness_1796980501545.jpg',
    created_at: '2026-12-11T00:50:00Z',
  },
  {
    id: 'sample-2',
    title: '동결건조 북어·연어 트릿 3팩 일괄',
    price_krw: 15000,
    category: '사료/간식',
    seller_name: '모모네집사',
    pet_zone: '트리마제 펫 스테이션',
    hygiene_tag: '미개봉 새상품',
    urgency_badge: '유통기한 넉넉 · 7명 찜',
    pet_spec: '전 견종·전 묘종',
    description:
      '대용량 세트로 구매했는데 우리 아이가 연어 알러지가 있어서 미개봉 새상품 3봉 그대로 저렴하게 나눕니다. 소비기한 2027년 9월까지 넉넉해요.',
    image_url: '/src/assets/images/product_dried_treats_1796980503521.jpg',
    created_at: '2026-12-11T00:35:00Z',
  },
  {
    id: 'sample-3',
    title: '밀리옹 샌드베이지 초경량 접이식 펫 유모차',
    price_krw: 118000,
    category: '이동장/유모차',
    seller_name: '두부아빠',
    pet_zone: '성수 24시 동물병원 로비',
    hygiene_tag: 'UV살균·스팀 소독',
    urgency_badge: '서울숲 직거래 인기 · 5명 찜',
    pet_spec: '3kg~8kg 추천',
    description:
      '바퀴 물티슈 세척 및 패브릭 분리 세탁 + 고온 스팀 소독 완료했습니다. 3.8kg 말티즈가 넉넉하게 눕고도 남는 사이즈예요. 2마리 다견 유모차로 기변하며 판매합니다.',
    image_url: '/src/assets/images/product_pet_stroller_1796980503667.jpg',
    created_at: '2026-12-11T00:15:00Z',
  },
  {
    id: 'sample-4',
    title: '당근밭 플러시 노즈워크 스너플 매트',
    price_krw: 18000,
    category: '장난감/노즈워크',
    seller_name: '보리누나',
    pet_zone: '뚝섬역 1번 출구 펫 안심존',
    hygiene_tag: '세탁·소독 완료',
    urgency_badge: '실물 상태 최상 · 4명 찜',
    pet_spec: '2kg~6kg 추천',
    description:
      '비 오는 날 실내 놀이용으로 2번 정도 사용했어요. 뜯김이나 오염 전혀 없고 유아용 살균 세탁 완료했습니다.',
    image_url: '/src/assets/images/product_nosework_toy_1796980503383.jpg',
    created_at: '2026-12-10T23:40:00Z',
  },
  {
    id: 'sample-5',
    title: '원목 부클레 3단 스칸디나비아 캣타워',
    price_krw: 89000,
    category: '캣타워/하우스',
    seller_name: '치즈집사',
    pet_zone: '트리마제 펫 스테이션',
    hygiene_tag: '스팀 살균 완료',
    urgency_badge: '직거래 상태 확인 · 6명 찜',
    pet_spec: '3kg~7kg 반려묘 추천',
    description:
      '자작나무 원목 프레임이라 흔들림 없이 튼튼하고 부클레 쿠션은 모두 탈부착 세탁 가능합니다. 이사 관계로 저렴히 내놓아요.',
    image_url: '/src/assets/images/product_cat_tower_1796980503700.jpg',
    created_at: '2026-12-10T22:10:00Z',
  },
];

const hasValidCredentials =
  Boolean(SUPABASE_URL) &&
  SUPABASE_URL.startsWith('http') &&
  Boolean(SUPABASE_ANON_KEY);

export const supabase = hasValidCredentials
  ? createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
  : null;

export interface FetchListingsResult {
  data: Listing[];
  isFallback: boolean;
  errorMessage: string | null;
}

export async function fetchListings(): Promise<FetchListingsResult> {
  if (!supabase) {
    return {
      data: SAMPLE_LISTINGS,
      isFallback: true,
      errorMessage: 'Supabase 연결 키가 설정되지 않아 기본 샘플 매물을 표시 중입니다.',
    };
  }

  try {
    const { data, error } = await supabase
      .from('listings')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      return {
        data: SAMPLE_LISTINGS,
        isFallback: true,
        errorMessage: `Supabase 조회 오류(${error.message})로 기본 샘플 매물을 표시합니다.`,
      };
    }

    if (!data || data.length === 0) {
      return {
        data: SAMPLE_LISTINGS,
        isFallback: true,
        errorMessage: '등록된 DB 매물이 아직 없어 기본 샘플 매물을 함께 보여드려요.',
      };
    }

    return {
      data: data as Listing[],
      isFallback: false,
      errorMessage: null,
    };
  } catch (err) {
    const msg = err instanceof Error ? err.message : '네트워크 오류';
    return {
      data: SAMPLE_LISTINGS,
      isFallback: true,
      errorMessage: `Supabase 연결 중 오류(${msg})가 발생해 샘플 매물을 표시합니다.`,
    };
  }
}

export interface CreateListingResult {
  data: Listing | null;
  errorMessage: string | null;
}

export async function createListing(input: NewListingInput): Promise<CreateListingResult> {
  if (!supabase) {
    return {
      data: null,
      errorMessage: 'Supabase 클라이언트가 초기화되지 않았습니다.',
    };
  }

  try {
    const payload = {
      ...input,
      image_url: input.image_url.trim() || DEFAULT_LISTING_IMAGE,
    };

    const { data, error } = await supabase
      .from('listings')
      .insert([payload])
      .select()
      .single();

    if (error) {
      return {
        data: null,
        errorMessage: error.message,
      };
    }

    return {
      data: data as Listing,
      errorMessage: null,
    };
  } catch (err) {
    return {
      data: null,
      errorMessage: err instanceof Error ? err.message : '알 수 없는 등록 오류',
    };
  }
}

export function formatKrw(amount: number): string {
  return `${Number(amount || 0).toLocaleString('ko-KR')}원`;
}
