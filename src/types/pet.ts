export type ScreenId =
  | 'onboarding'
  | 'home'
  | 'safezone'
  | 'detail'
  | 'upload'
  | 'chat'
  | 'profile';

export type PetSpecies = '반려견' | '반려묘';

export interface PetProfile {
  registrationNumber: string;
  ownerInfo: string;
  isVerified: boolean;
  name: string;
  species: PetSpecies;
  breed: string;
  weightKg: number;
  chestCm: number;
  backLengthCm: number;
  neighborhood: string;
}

export interface ChatMessage {
  id: string;
  sender: 'seller' | 'buyer' | 'system';
  text: string;
  timestamp: string;
}

export interface WalkAppointment {
  dateLabel: string;
  timeSlot: string;
  safeZone: string;
  withPet: boolean;
  barkAlert: boolean;
  confirmed: boolean;
}

export const LISTING_CATEGORIES = [
  '전체',
  '사료/간식',
  '이동장/유모차',
  '의류/하네스',
  '장난감/노즈워크',
  '캣타워/하우스',
] as const;

export const SAFE_ZONES = [
  '서울숲 반려견 놀이터 입구 (CCTV)',
  '성수 24시 동물병원 로비',
  '트리마제 펫 스테이션',
  '뚝섬역 1번 출구 펫 안심존',
] as const;
