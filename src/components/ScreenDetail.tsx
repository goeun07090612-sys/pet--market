import { useState } from 'react';
import {
  ArrowLeft,
  Camera,
  CheckCircle2,
  Flame,
  Heart,
  Share2,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { formatKrw, type Listing } from '../lib/supabase';
import { SAFE_ZONES, type PetProfile } from '../types/pet';

interface ScreenDetailProps {
  listing: Listing;
  petProfile: PetProfile;
  isFavorite: boolean;
  isReserved: boolean;
  onToggleFavorite: (id: string) => void;
  onBack: () => void;
  onStartChat: (listing: Listing, chosenSafeZone: string) => void;
  onReserveEscrow: (listing: Listing, chosenSafeZone: string) => void;
}

export default function ScreenDetail({
  listing,
  petProfile,
  isFavorite,
  isReserved,
  onToggleFavorite,
  onBack,
  onStartChat,
  onReserveEscrow,
}: ScreenDetailProps) {
  const initialZone = SAFE_ZONES.find((z) => listing.pet_zone.includes(z.split(' ')[0])) || listing.pet_zone || SAFE_ZONES[0];
  const [selectedZone, setSelectedZone] = useState<string>(initialZone);
  const [showReserveModal, setShowReserveModal] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [imgFailed, setImgFailed] = useState(false);

  const handleShare = () => {
    setToastMsg('성수동 이웃에게 공유할 수 있도록 상품 링크를 복사했어요.');
    window.setTimeout(() => setToastMsg(null), 2400);
  };

  const handleConfirmReservation = () => {
    onReserveEscrow(listing, selectedZone);
    setShowReserveModal(false);
    setToastMsg('안심결제 예약이 완료되었어요! 산책 채팅에서 시간을 확정해 보세요.');
    window.setTimeout(() => setToastMsg(null), 3200);
  };

  const zoneOptions = Array.from(new Set([listing.pet_zone, ...SAFE_ZONES])).slice(0, 3);

  return (
    <div className="relative flex flex-col flex-1 min-h-0 bg-[#F7F4EF] text-[#1F242D]">
      {/* Scrollable Body */}
      <div className="flex-1 overflow-y-auto pb-4 no-scrollbar">
        {/* Hero Product Image */}
        <div className="relative w-full aspect-[4/3] bg-[#EAE4DA]">
          {!imgFailed && listing.image_url ? (
            <img
              src={listing.image_url}
              alt={listing.title}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-[#EEF2FF] to-[#FFF0EC] flex flex-col items-center justify-center p-6 text-center">
              <ShieldCheck className="w-10 h-10 text-[#4F46E5] mb-2" />
              <p className="text-[13px] font-bold text-[#4F46E5]">{listing.title}</p>
            </div>
          )}

          {/* Top Floating Controls */}
          <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
            <button
              type="button"
              onClick={onBack}
              aria-label="뒤로 가기"
              className="w-10 h-10 rounded-full bg-white/95 backdrop-blur-xs shadow-sm flex items-center justify-center text-[#1A1E24] hover:bg-white transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleShare}
              aria-label="공유하기"
              className="w-10 h-10 rounded-full bg-white/95 backdrop-blur-xs shadow-sm flex items-center justify-center text-[#1A1E24] hover:bg-white transition-colors"
            >
              <Share2 className="w-4 h-4" />
            </button>
          </div>

          {/* Bottom Image Badges */}
          <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/95 text-[#0D7A5F] text-[11px] font-bold shadow-xs">
              <CheckCircle2 className="w-3.5 h-3.5" />
              실물·소독 인증샷 포함
            </span>
            <span className="px-2.5 py-1 rounded-full bg-[#1A1E24]/75 text-white text-[11px] font-semibold tabular-nums">
              1 / 4
            </span>
          </div>
        </div>

        {/* Urgency Highlight Strip */}
        <div className="bg-[#FFEFE6] border-b border-[#FFD8C6] px-4 py-2 flex items-center gap-2">
          <Flame className="w-4 h-4 text-[#FF5A36] shrink-0" />
          <p className="text-[11.5px] font-semibold text-[#5C3A2E]">
            {listing.urgency_badge || '지금 5명이 찜했고, 2명이 오늘 저녁 산책 직거래를 문의 중이에요'}
          </p>
        </div>

        {/* Main Content Cards */}
        <div className="px-4 pt-3 space-y-3">
          {/* Seller & Product Summary Card */}
          <section className="rounded-3xl bg-white p-4 border border-[#EFEAE2] shadow-[0_2px_12px_rgba(31,36,45,0.04)] space-y-3">
            {/* Seller Row */}
            <div className="flex items-center justify-between pb-3 border-b border-[#F4F0E8]">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-full bg-[#EEF2FF] text-[#4F46E5] font-extrabold text-[14px] flex items-center justify-center shrink-0">
                  {listing.seller_name.slice(0, 1)}
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[14px] font-bold text-[#1A1E24]">
                      {listing.seller_name}
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-[#E7F6F1] text-[#0D7A5F] text-[10px] font-bold">
                      동물등록 인증
                    </span>
                  </div>
                  <p className="text-[11px] font-medium text-[#6B7280] tabular-nums">
                    매너발바닥 99.2점 · 위생준수율 100%
                  </p>
                </div>
              </div>
              {isReserved && (
                <span className="px-2.5 py-1 rounded-full bg-[#4F46E5] text-white text-[10.5px] font-bold whitespace-nowrap">
                  안심결제 예약됨
                </span>
              )}
            </div>

            {/* Category & Hygiene Tags */}
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="px-2.5 py-1 rounded-full bg-[#F4F1EB] text-[#5C6470] text-[11px] font-bold">
                {listing.category}
              </span>
              <span className="px-2.5 py-1 rounded-full bg-[#E7F6F1] text-[#0D7A5F] text-[11px] font-bold">
                {listing.hygiene_tag}
              </span>
              {listing.pet_spec && (
                <span className="px-2.5 py-1 rounded-full bg-[#EEF2FF] text-[#4F46E5] text-[11px] font-bold">
                  {listing.pet_spec}
                </span>
              )}
            </div>

            <div>
              <h1 className="text-[18px] font-extrabold text-[#1A1E24] leading-snug">
                {listing.title}
              </h1>
              <p className="mt-1 text-[22px] font-extrabold text-[#1A1E24] tabular-nums">
                {formatKrw(listing.price_krw)}
              </p>
            </div>

            {/* Personalized Pet Fit Box */}
            <div className="rounded-2xl bg-[#FAF8F5] border border-[#EDE7DC] p-3 flex items-center gap-2.5">
              <img
                src="/src/assets/images/pet_maltese_avatar_1796980501775.jpg"
                alt={petProfile.name}
                referrerPolicy="no-referrer"
                className="w-9 h-9 rounded-full object-cover shrink-0"
              />
              <p className="text-[12px] font-medium text-[#374151] leading-snug">
                우리 <span className="font-bold text-[#1A1E24]">{petProfile.name}</span>({petProfile.weightKg}kg · 가슴둘레 {petProfile.chestCm}cm) 기준{' '}
                <span className="font-bold text-[#4F46E5]">{listing.pet_spec || '맞춤 스펙'}</span>에 잘 어울리는 매물이에요!
              </p>
            </div>

            {/* Full Description */}
            <p className="text-[13px] leading-[1.6] text-[#374151] whitespace-pre-line">
              {listing.description}
            </p>
          </section>

          {/* Hygiene & Sanitation Certification Card */}
          <section className="rounded-3xl bg-white p-4 border border-[#EFEAE2] shadow-[0_2px_12px_rgba(31,36,45,0.04)] space-y-2.5">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#0D7A5F]" />
              <h2 className="text-[14px] font-bold text-[#1A1E24]">위생 · 소독 인증 완료</h2>
            </div>
            <div className="space-y-1.5 text-[12px] text-[#374151]">
              <p className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#0D7A5F] shrink-0" />
                <span>{listing.hygiene_tag} 확인 및 비흡연/피부질환 없는 환경 보관</span>
              </p>
              <p className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#0D7A5F] shrink-0" />
                <span>직거래 현장에서 실물 확인 후 구매확정 가능</span>
              </p>
            </div>
          </section>

          {/* Neighborhood Pet Safe Zone Selection Card */}
          <section className="rounded-3xl bg-white p-4 border border-[#EFEAE2] shadow-[0_2px_12px_rgba(31,36,45,0.04)] space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-[14px] font-bold text-[#1A1E24]">동네 펫 안심존 선택</h2>
              <span className="text-[11px] font-bold text-[#0D7A5F]">CCTV 안전 구역</span>
            </div>

            <div className="relative h-28 rounded-2xl overflow-hidden bg-[#E9F2E8] border border-[#DCE8DA]">
              <svg viewBox="0 0 360 115" className="w-full h-full" aria-hidden="true">
                <rect width="360" height="115" fill="#EDF3EC" />
                <path d="M0,92 Q120,76 230,92 T360,82 L360,115 L0,115 Z" fill="#CBE3F5" />
                <path
                  d="M25,15 C80,10 135,28 148,60 C160,85 88,92 42,78 Z"
                  fill="#CFE5CC"
                />
                <line x1="160" y1="0" x2="180" y2="115" stroke="#FFFFFF" strokeWidth="4" />
                <line x1="0" y1="54" x2="360" y2="48" stroke="#FFFFFF" strokeWidth="3.5" />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="px-3 py-1.5 rounded-full bg-[#FF5A36] text-white text-[11.5px] font-bold shadow-md flex items-center gap-1.5">
                  <Camera className="w-3.5 h-3.5" />
                  {selectedZone}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {zoneOptions.map((zone) => {
                const active = selectedZone === zone;
                return (
                  <button
                    key={zone}
                    type="button"
                    onClick={() => setSelectedZone(zone)}
                    className={`px-3 py-1.5 rounded-full text-[11.5px] font-bold transition-colors border ${
                      active
                        ? 'bg-[#FFECE6] border-[#FF5A36] text-[#D93D1B]'
                        : 'bg-[#FAF8F5] border-[#E5DFD5] text-[#5C6470] hover:border-[#4F46E5]/40'
                    }`}
                  >
                    {zone}
                  </button>
                );
              })}
            </div>
          </section>

          {/* Escrow Safety Card */}
          <section className="rounded-2xl bg-[#E7F6F1] border border-[#C7EAE0] p-3.5 flex items-start gap-2.5">
            <ShieldCheck className="w-5 h-5 text-[#0D7A5F] shrink-0 mt-0.5" />
            <div>
              <h3 className="text-[13px] font-bold text-[#0B5D48]">펫마켓 에스크로 안심결제</h3>
              <p className="mt-0.5 text-[11.5px] text-[#285E50] leading-relaxed">
                직거래로 상태·소독 여부를 직접 확인한 뒤 구매확정 시 판매자에게 정산돼요.
              </p>
            </div>
          </section>
        </div>
      </div>

      {/* Toast Feedback */}
      {toastMsg && (
        <div className="absolute bottom-20 left-4 right-4 z-50 rounded-2xl bg-[#1A1E24] text-white px-4 py-3 text-[12px] font-semibold shadow-lg">
          {toastMsg}
        </div>
      )}

      {/* Sticky Bottom Action Bar */}
      <footer className="sticky bottom-0 z-40 bg-white border-t border-[#ECE7DF] px-4 py-2.5 flex items-center justify-between gap-2.5 shrink-0">
        <button
          type="button"
          onClick={() => onToggleFavorite(listing.id)}
          aria-label="찜하기"
          className="flex flex-col items-center justify-center min-w-[44px] min-h-[44px] text-[#5C6470] hover:text-[#FF5A36]"
        >
          <Heart
            className={`w-5 h-5 ${isFavorite ? 'fill-[#FF5A36] text-[#FF5A36]' : ''}`}
          />
          <span className="text-[10px] font-bold tabular-nums mt-0.5">
            {isFavorite ? 13 : 12}
          </span>
        </button>

        <div className="min-w-0 flex-1">
          <p className="text-[15px] font-extrabold text-[#1A1E24] tabular-nums truncate">
            {formatKrw(listing.price_krw)}
          </p>
          <p className="text-[10px] font-medium text-[#6B7280] truncate">
            안심존 직거래 가능
          </p>
        </div>

        <button
          type="button"
          onClick={() => onStartChat(listing, selectedZone)}
          className="h-11 px-3 rounded-xl border border-[#4F46E5] text-[#4F46E5] hover:bg-[#EEF2FF] text-[12.5px] font-bold transition-colors whitespace-nowrap shrink-0"
        >
          산책 시간 채팅하기
        </button>

        <button
          type="button"
          onClick={() => setShowReserveModal(true)}
          className={`h-11 px-3.5 rounded-xl text-[12.5px] font-bold transition-colors whitespace-nowrap shrink-0 ${
            isReserved
              ? 'bg-[#0D7A5F] text-white'
              : 'bg-[#FF5A36] hover:bg-[#EB4C29] text-white shadow-sm shadow-[#FF5A36]/20'
          }`}
        >
          {isReserved ? '예약 완료됨' : '안심결제 예약하기'}
        </button>
      </footer>

      {/* Escrow Reservation Confirmation Modal */}
      {showReserveModal && (
        <div
          role="dialog"
          aria-modal="true"
          className="absolute inset-0 z-50 bg-black/45 backdrop-blur-[2px] flex items-end justify-center p-3"
        >
          <div className="w-full rounded-3xl bg-white p-5 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-full bg-[#E7F6F1] text-[#0D7A5F] flex items-center justify-center">
                  <ShieldCheck className="w-4 h-4" />
                </span>
                <h3 className="text-[16px] font-extrabold text-[#1A1E24]">
                  안심결제 예약 확인
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowReserveModal(false)}
                className="text-[12px] font-bold text-[#6B7280]"
              >
                닫기
              </button>
            </div>

            <div className="rounded-2xl bg-[#FAF8F5] border border-[#EDE7DC] p-3.5 space-y-1.5 text-[12.5px]">
              <p className="font-bold text-[#1A1E24]">{listing.title}</p>
              <p className="text-[#4F46E5] font-bold tabular-nums">
                결제 예정 금액: {formatKrw(listing.price_krw)} (에스크로 보호)
              </p>
              <p className="text-[#5C6470]">희망 안심존: {selectedZone}</p>
            </div>

            <p className="text-[11.5px] text-[#6B7280] leading-relaxed">
              직거래 현장에서 상품 상태와 위생·소독 여부를 확인한 뒤 구매확정 버튼을 누르기 전까지 판매자에게 금액이 정산되지 않습니다.
            </p>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setShowReserveModal(false)}
                className="h-11 rounded-xl border border-[#E5DFD5] text-[#5C6470] text-[13px] font-bold"
              >
                취소
              </button>
              <button
                type="button"
                onClick={handleConfirmReservation}
                className="h-11 rounded-xl bg-[#FF5A36] hover:bg-[#EB4C29] text-white text-[13px] font-bold"
              >
                예약 확정하기
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
