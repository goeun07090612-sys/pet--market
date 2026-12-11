import { useState } from 'react';
import {
  CheckCircle2,
  ChevronRight,
  PawPrint,
  Settings,
  ShieldCheck,
} from 'lucide-react';
import { formatKrw, type Listing } from '../lib/supabase';
import type { PetProfile } from '../types/pet';

interface ScreenProfileProps {
  petProfile: PetProfile;
  listings: Listing[];
  favoriteIds: string[];
  reservedIds: string[];
  onEditPet: () => void;
  onSelectListing: (listing: Listing) => void;
}

type HistoryTab = 'sales' | 'purchases' | 'favorites' | null;

export default function ScreenProfile({
  petProfile,
  listings,
  favoriteIds,
  reservedIds,
  onEditPet,
  onSelectListing,
}: ScreenProfileProps) {
  const [openSection, setOpenSection] = useState<HistoryTab>(null);

  const mySales = listings.filter((item) =>
    item.seller_name.includes(petProfile.name),
  );
  const myPurchases = listings.filter((item) => reservedIds.includes(item.id));
  const myFavorites = listings.filter((item) => favoriteIds.includes(item.id));

  const reviewItems = [
    { text: '실물이 훨씬 깨끗하고 세탁 향이 좋아요', count: 14 },
    { text: '사이즈 스펙 설명이 정확해요', count: 11 },
    { text: '산책 시간에 정확히 오고 강아지가 순해요', count: 9 },
  ];

  const activeItems =
    openSection === 'sales'
      ? mySales
      : openSection === 'purchases'
        ? myPurchases
        : openSection === 'favorites'
          ? myFavorites
          : [];

  return (
    <div className="flex flex-col flex-1 min-h-0 bg-[#F7F4EF] text-[#1F242D]">
      {/* Profile Header */}
      <header className="px-4 pt-3.5 pb-2.5 bg-[#F7F4EF] shrink-0 space-y-1.5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <h1 className="text-[20px] font-extrabold text-[#1A1E24] truncate">
              {petProfile.name}집사
            </h1>
            <span className="px-2.5 py-0.5 rounded-full bg-[#FFECE6] text-[#D93D1B] text-[11px] font-bold whitespace-nowrap">
              성수동 인증됨
            </span>
          </div>

          <button
            type="button"
            onClick={onEditPet}
            aria-label="반려동물 인증 및 체형 수정"
            className="w-10 h-10 rounded-full bg-white border border-[#ECE7DF] flex items-center justify-center text-[#1F242D] hover:bg-[#FAF7F2] shadow-2xs shrink-0"
          >
            <Settings className="w-4 h-4" />
          </button>
        </div>

        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#E7F6F1] text-[#0D7A5F] text-[11.5px] font-bold">
          <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
          <span>[국가동물등록 인증 완료 · {petProfile.registrationNumber}]</span>
        </div>
      </header>

      {/* Scrollable Body */}
      <div className="flex-1 overflow-y-auto px-4 pt-1 pb-5 space-y-3 no-scrollbar">
        {/* Pet Profile Card */}
        <section className="rounded-3xl bg-white p-4 border border-[#EFEAE2] shadow-[0_2px_12px_rgba(31,36,45,0.04)] space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-3 min-w-0">
              <img
                src="/src/assets/images/pet_maltese_avatar_1796980501775.jpg"
                alt={petProfile.name}
                referrerPolicy="no-referrer"
                className="w-13 h-13 rounded-full object-cover border border-[#EFEAE2] shrink-0"
              />
              <div className="min-w-0">
                <h2 className="text-[16px] font-extrabold text-[#1A1E24] truncate">
                  {petProfile.name}
                </h2>
                <p className="text-[12px] font-medium text-[#6B7280] truncate">
                  {petProfile.species} · {petProfile.breed} · 중성화 완료
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onEditPet}
              className="px-3 py-1.5 rounded-full bg-[#F4F1EB] hover:bg-[#4F46E5] text-[#5C6470] hover:text-white text-[11.5px] font-bold transition-colors whitespace-nowrap shrink-0"
            >
              체형 수정
            </button>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <div className="rounded-2xl bg-[#FAF8F5] border border-[#EDE7DC] py-2.5 px-2 text-center">
              <p className="text-[10.5px] font-semibold text-[#6B7280]">몸무게</p>
              <p className="mt-0.5 text-[14.5px] font-extrabold text-[#1A1E24] tabular-nums">
                {petProfile.weightKg}kg
              </p>
            </div>
            <div className="rounded-2xl bg-[#FAF8F5] border border-[#EDE7DC] py-2.5 px-2 text-center">
              <p className="text-[10.5px] font-semibold text-[#6B7280]">가슴둘레</p>
              <p className="mt-0.5 text-[14.5px] font-extrabold text-[#1A1E24] tabular-nums">
                {petProfile.chestCm}cm
              </p>
            </div>
            <div className="rounded-2xl bg-[#FAF8F5] border border-[#EDE7DC] py-2.5 px-2 text-center">
              <p className="text-[10.5px] font-semibold text-[#6B7280]">등길이</p>
              <p className="mt-0.5 text-[14.5px] font-extrabold text-[#1A1E24] tabular-nums">
                {petProfile.backLengthCm}cm
              </p>
            </div>
          </div>
        </section>

        {/* Manner Paw & Hygiene Score Card */}
        <section className="rounded-3xl bg-white p-4 border border-[#EFEAE2] shadow-[0_2px_12px_rgba(31,36,45,0.04)] space-y-3">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-[12px] font-bold text-[#6B7280]">매너발바닥 점수</p>
              <div className="mt-0.5 flex items-baseline gap-1.5">
                <span className="text-[28px] font-extrabold text-[#1A1E24] tabular-nums leading-none">
                  99.2점
                </span>
                <span className="text-[12px] font-semibold text-[#9CA3AF]">/ 100</span>
              </div>
            </div>

            <span className="px-3 py-1 rounded-full bg-[#FFE7DB] text-[#A2401E] text-[11px] font-bold whitespace-nowrap">
              성수동 상위 3% 클린 집사
            </span>
          </div>

          <div className="flex items-center gap-1.5 text-[#FF5A36]">
            {[1, 2, 3, 4, 5].map((idx) => (
              <PawPrint key={idx} className="w-5 h-5 fill-[#FF5A36]/25 text-[#FF5A36]" />
            ))}
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div className="rounded-2xl bg-[#FAF8F5] border border-[#EDE7DC] p-3">
              <p className="text-[11px] font-semibold text-[#6B7280]">위생 · 소독 준수율</p>
              <p className="mt-1 text-[21px] font-extrabold text-[#0D7A5F] tabular-nums leading-none">
                100%
              </p>
              <p className="mt-1.5 text-[10.5px] text-[#6B7280]">최근 거래 24건 기준</p>
            </div>
            <div className="rounded-2xl bg-[#FAF8F5] border border-[#EDE7DC] p-3">
              <p className="text-[11px] font-semibold text-[#6B7280]">산책 약속 준수율</p>
              <p className="mt-1 text-[21px] font-extrabold text-[#4F46E5] tabular-nums leading-none">
                100%
              </p>
              <p className="mt-1.5 text-[10.5px] text-[#6B7280]">노쇼/지각 0건</p>
            </div>
          </div>
        </section>

        {/* Neighbor Reviews Card */}
        <section className="rounded-3xl bg-white p-4 border border-[#EFEAE2] shadow-[0_2px_12px_rgba(31,36,45,0.04)] space-y-2.5">
          <h2 className="text-[14.5px] font-extrabold text-[#1A1E24]">
            이웃 집사들이 남긴 따뜻한 후기 (18)
          </h2>
          <div className="space-y-2">
            {reviewItems.map((rev) => (
              <div
                key={rev.text}
                className="rounded-2xl bg-[#FAF8F5] px-3.5 py-2.5 flex items-center justify-between gap-2"
              >
                <span className="text-[12px] font-semibold text-[#2E3440]">
                  {rev.text}
                </span>
                <span className="px-2 py-0.5 rounded-full bg-[#FFEFE6] text-[#FF5A36] text-[11px] font-bold tabular-nums shrink-0">
                  {rev.count}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* History Rows */}
        <section className="rounded-3xl bg-white border border-[#EFEAE2] shadow-[0_2px_12px_rgba(31,36,45,0.04)] overflow-hidden divide-y divide-[#F4F0E8]">
          {[
            { id: 'sales' as const, label: '판매내역', count: mySales.length },
            { id: 'purchases' as const, label: '안심결제 예약·구매내역', count: myPurchases.length },
            { id: 'favorites' as const, label: '관심목록', count: myFavorites.length },
          ].map((row) => {
            const expanded = openSection === row.id;
            return (
              <button
                key={row.id}
                type="button"
                onClick={() => setOpenSection(expanded ? null : row.id)}
                className="w-full h-13 px-4 flex items-center justify-between hover:bg-[#FAF8F5] transition-colors"
              >
                <span className="text-[14px] font-bold text-[#1A1E24]">{row.label}</span>
                <span className="flex items-center gap-1.5 text-[13px] font-bold text-[#4F46E5] tabular-nums">
                  {row.count}
                  <ChevronRight
                    className={`w-4 h-4 text-[#9CA3AF] transition-transform ${
                      expanded ? 'rotate-90' : ''
                    }`}
                  />
                </span>
              </button>
            );
          })}
        </section>

        {/* Expanded History Items */}
        {openSection && (
          <section className="rounded-3xl bg-white p-3.5 border border-[#EFEAE2] space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[12.5px] font-bold text-[#4F46E5]">
                {openSection === 'sales'
                  ? '내가 등록한 매물'
                  : openSection === 'purchases'
                    ? '안심결제 예약한 매물'
                    : '찜한 관심 매물'}
              </span>
              <button
                type="button"
                onClick={() => setOpenSection(null)}
                className="text-[11px] font-semibold text-[#6B7280]"
              >
                접기
              </button>
            </div>

            {activeItems.length === 0 ? (
              <p className="text-[12px] text-[#6B7280] py-3 text-center">
                아직 해당하는 매물이 없어요.
              </p>
            ) : (
              activeItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectListing(item)}
                  className="w-full text-left rounded-2xl bg-[#FAF8F5] p-2.5 flex items-center gap-3 hover:bg-[#F3EFE8]"
                >
                  <img
                    src={item.image_url}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className="w-12 h-12 rounded-xl object-cover shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-[12.5px] font-bold text-[#1A1E24] truncate">
                      {item.title}
                    </p>
                    <p className="text-[12px] font-extrabold text-[#FF5A36] tabular-nums">
                      {formatKrw(item.price_krw)}
                    </p>
                  </div>
                  <ShieldCheck className="w-4 h-4 text-[#0D7A5F] shrink-0" />
                </button>
              ))
            )}
          </section>
        )}
      </div>
    </div>
  );
}
