import { useMemo, useState } from 'react';
import {
  AlertCircle,
  Bell,
  ChevronDown,
  Heart,
  MapPin,
  MessageCircle,
  RefreshCw,
  Search,
  ShieldCheck,
  X,
} from 'lucide-react';
import { formatKrw, type Listing } from '../lib/supabase';
import { LISTING_CATEGORIES, type PetProfile } from '../types/pet';

interface ScreenHomeFeedProps {
  petProfile: PetProfile;
  listings: Listing[];
  isLoading: boolean;
  isFallback: boolean;
  dbNotice: string | null;
  favoriteIds: string[];
  onToggleFavorite: (id: string) => void;
  onSelectListing: (listing: Listing) => void;
  onRefresh: () => void;
  onOpenSafeZones: () => void;
}

function matchesPetSpec(listing: Listing, pet: PetProfile): boolean {
  const spec = `${listing.pet_spec} ${listing.title} ${listing.category}`.toLowerCase();

  // Species check for cat-specific items
  if (pet.species === '반려견' && (listing.category === '캣타워/하우스' || spec.includes('반려묘'))) {
    return false;
  }

  // Universal match
  if (spec.includes('전 견종') || spec.includes('전 묘종') || spec.includes('공용')) {
    return true;
  }

  // Extract weight range like "3.5kg~5kg" or "4~6kg"
  const rangeMatch = spec.match(/(\d+(?:\.\d+)?)\s*(?:kg)?\s*[~\-]\s*(\d+(?:\.\d+)?)\s*kg/);
  if (rangeMatch) {
    const min = Number.parseFloat(rangeMatch[1]);
    const max = Number.parseFloat(rangeMatch[2]);
    return pet.weightKg >= min - 0.5 && pet.weightKg <= max + 0.5;
  }

  // Single weight mention
  const singleMatch = spec.match(/(\d+(?:\.\d+)?)\s*kg/);
  if (singleMatch) {
    const target = Number.parseFloat(singleMatch[1]);
    return Math.abs(pet.weightKg - target) <= 2.5;
  }

  return true;
}

export default function ScreenHomeFeed({
  petProfile,
  listings,
  isLoading,
  isFallback,
  dbNotice,
  favoriteIds,
  onToggleFavorite,
  onSelectListing,
  onRefresh,
  onOpenSafeZones,
}: ScreenHomeFeedProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('전체');
  const [matchOnly, setMatchOnly] = useState<boolean>(false);
  const [searchOpen, setSearchOpen] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [alertsOpen, setAlertsOpen] = useState<boolean>(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredListings = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return listings.filter((item) => {
      if (selectedCategory !== '전체' && item.category !== selectedCategory) {
        return false;
      }
      if (matchOnly && !matchesPetSpec(item, petProfile)) {
        return false;
      }
      if (q) {
        const hay =
          `${item.title} ${item.category} ${item.seller_name} ${item.pet_zone} ${item.hygiene_tag} ${item.pet_spec} ${item.description}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [listings, selectedCategory, matchOnly, searchQuery, petProfile]);

  return (
    <div className="flex flex-col flex-1 min-h-0 bg-[#F7F4EF] text-[#1F242D]">
      {/* Top Location & Action Bar */}
      <header className="sticky top-0 z-30 bg-[#F7F4EF]/95 backdrop-blur-md px-4 pt-3 pb-2 border-b border-[#EDE8DF]/70 shrink-0">
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={onOpenSafeZones}
            className="flex items-center gap-1.5 min-w-0 py-1 pr-2 rounded-xl hover:bg-white/60 transition-colors"
          >
            <MapPin className="w-4 h-4 text-[#0D7A5F] shrink-0" />
            <span className="text-[15px] font-extrabold text-[#1A1E24] truncate">
              {petProfile.neighborhood}
            </span>
            <ChevronDown className="w-4 h-4 text-[#5C6470] shrink-0" />
          </button>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen((prev) => !prev)}
              aria-label="매물 검색"
              className={`w-10 h-10 rounded-full border flex items-center justify-center transition-colors ${
                searchOpen || searchQuery
                  ? 'bg-[#4F46E5] border-[#4F46E5] text-white'
                  : 'bg-white border-[#ECE7DF] text-[#1F242D] hover:bg-[#FAF7F2]'
              }`}
            >
              <Search className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => setAlertsOpen((prev) => !prev)}
              aria-label="동네 알림"
              className="relative w-10 h-10 rounded-full bg-white border border-[#ECE7DF] flex items-center justify-center text-[#1F242D] hover:bg-[#FAF7F2] transition-colors"
            >
              <Bell className="w-4 h-4" />
              <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-[#FF5A36]" />
            </button>
          </div>
        </div>

        {/* Expandable Search Input */}
        {searchOpen && (
          <div className="mt-2 flex items-center gap-2 bg-white rounded-2xl border border-[#4F46E5]/40 px-3 h-10 shadow-xs">
            <Search className="w-4 h-4 text-[#4F46E5] shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="하네스, 유모차, 서울숲, 소독 완료 등 검색"
              autoFocus
              className="flex-1 min-w-0 text-[13px] text-[#1F242D] bg-transparent focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="검색어 지우기"
                className="p-1 text-[#838A96] hover:text-[#1F242D]"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        )}

        {/* Quick Notification Popover */}
        {alertsOpen && (
          <div className="mt-2 rounded-2xl bg-white border border-[#E5DFD5] p-3 shadow-md space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[12px] font-bold text-[#1A1E24]">성수동 맞춤 알림</span>
              <button
                type="button"
                onClick={() => setAlertsOpen(false)}
                className="text-[11px] text-[#6B7280] hover:text-[#1F242D]"
              >
                닫기
              </button>
            </div>
            <p className="text-[12px] text-[#4B5563]">
              우리 {petProfile.name}({petProfile.weightKg}kg) 체형에 맞는 신규 매물과 서울숲 안심존 산책 거래 요청을 실시간으로 알려드려요.
            </p>
          </div>
        )}
      </header>

      {/* Scrollable Feed Content */}
      <div className="flex-1 overflow-y-auto px-4 pt-3 pb-5 space-y-3 no-scrollbar">
        {/* Custom Pet Fit Toggle Card */}
        <div className="rounded-2xl bg-white border border-[#EFEAE2] px-3.5 py-2.5 shadow-[0_2px_10px_rgba(31,36,45,0.04)] flex items-center justify-between gap-2.5">
          <div className="flex items-center gap-2.5 min-w-0">
            <img
              src="/src/assets/images/pet_maltese_avatar_1796980501775.jpg"
              alt={petProfile.name}
              referrerPolicy="no-referrer"
              className="w-9 h-9 rounded-full object-cover border border-[#EFEAE2] shrink-0"
            />
            <div className="min-w-0">
              <p className="text-[13px] font-bold text-[#1A1E24] truncate">
                우리 {petProfile.name}({petProfile.weightKg}kg · {petProfile.chestCm}cm) 맞춤만 보기
              </p>
              <p className="text-[10.5px] font-medium text-[#6B7280] truncate">
                {petProfile.species} · {petProfile.breed} 기준 필터
              </p>
            </div>
          </div>

          <button
            type="button"
            role="switch"
            aria-checked={matchOnly}
            aria-label="우리 아이 체형 맞춤만 보기"
            onClick={() => setMatchOnly((prev) => !prev)}
            className={`relative w-12 h-7 rounded-full transition-colors duration-200 shrink-0 ${
              matchOnly ? 'bg-[#FF5A36]' : 'bg-[#E5DFD5]'
            }`}
          >
            <span
              className={`absolute top-1 left-1 w-5 h-5 rounded-full bg-white shadow-xs transition-transform duration-200 ${
                matchOnly ? 'translate-x-5' : 'translate-x-0'
              }`}
            />
          </button>
        </div>

        {/* Category Filter Chips */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5">
          {LISTING_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`h-8.5 px-3.5 rounded-full text-[12px] font-bold transition-all whitespace-nowrap shrink-0 border ${
                  active
                    ? 'bg-[#FF5A36] border-[#FF5A36] text-white shadow-xs'
                    : 'bg-white border-[#EAE4DA] text-[#5C6470] hover:border-[#4F46E5]/40 hover:text-[#1F242D]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Neighborhood Social Proof Banner */}
        <div className="rounded-xl bg-[#FFEFE6] border border-[#FFD8C6] px-3 py-2 flex items-center gap-2">
          <Heart className="w-3.5 h-3.5 text-[#FF5A36] fill-[#FF5A36] shrink-0" />
          <p className="text-[11.5px] font-semibold text-[#5C3A2E] truncate">
            성수동 {petProfile.breed} 보호자 38명이 방금 맞춤 매물을 찜했어요
          </p>
        </div>

        {/* Supabase Status Notice (Only if fallback / error) */}
        {dbNotice && (
          <div className="rounded-xl bg-[#EEF2FF] border border-[#D4DCFF] px-3 py-2 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <AlertCircle className="w-4 h-4 text-[#4F46E5] shrink-0" />
              <p className="text-[11px] font-medium text-[#3730A3] leading-snug">
                {dbNotice}
              </p>
            </div>
            <button
              type="button"
              onClick={onRefresh}
              className="text-[11px] font-bold text-[#4F46E5] px-2 py-1 rounded-lg hover:bg-white transition-colors flex items-center gap-1 whitespace-nowrap shrink-0"
            >
              <RefreshCw className={`w-3 h-3 ${isLoading ? 'animate-spin' : ''}`} />
              새로고침
            </button>
          </div>
        )}

        {/* Loading Skeleton */}
        {isLoading && (
          <div className="space-y-3">
            {[1, 2, 3].map((idx) => (
              <div
                key={idx}
                className="rounded-3xl bg-white p-3.5 border border-[#EFEAE2] flex gap-3 animate-pulse"
              >
                <div className="w-[106px] h-[106px] rounded-2xl bg-[#EFECE6] shrink-0" />
                <div className="flex-1 space-y-2 py-1">
                  <div className="h-4 w-28 rounded bg-[#EFECE6]" />
                  <div className="h-4 w-full rounded bg-[#EFECE6]" />
                  <div className="h-5 w-24 rounded bg-[#EFECE6]" />
                  <div className="h-3 w-36 rounded bg-[#EFECE6]" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Empty Filtered State */}
        {!isLoading && filteredListings.length === 0 && (
          <div className="rounded-3xl bg-white border border-[#EFEAE2] p-7 text-center space-y-3">
            <p className="text-[14px] font-bold text-[#1A1E24]">
              조건에 맞는 성수동 매물이 아직 없어요
            </p>
            <p className="text-[12px] text-[#6B7280]">
              카테고리나 체형 맞춤 필터를 해제하면 더 많은 이웃 매물을 볼 수 있어요.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('전체');
                setMatchOnly(false);
                setSearchQuery('');
              }}
              className="px-4 py-2 rounded-xl bg-[#4F46E5] text-white text-[12.5px] font-bold"
            >
              전체 매물 다시 보기
            </button>
          </div>
        )}

        {/* Listing Feed Cards */}
        {!isLoading &&
          filteredListings.map((item) => {
            const isFav = favoriteIds.includes(item.id);
            const imgBroken = failedImages[item.id];

            return (
              <article
                key={item.id}
                onClick={() => onSelectListing(item)}
                className="rounded-3xl bg-white p-3.5 border border-[#EFEAE2] shadow-[0_2px_12px_rgba(31,36,45,0.04)] hover:border-[#4F46E5]/35 transition-all cursor-pointer active:scale-[0.99]"
              >
                <div className="flex gap-3">
                  {/* Left Thumbnail */}
                  <div className="relative w-[108px] h-[108px] rounded-2xl overflow-hidden bg-[#F4F1EB] shrink-0">
                    {!imgBroken && item.image_url ? (
                      <img
                        src={item.image_url}
                        alt={item.title}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [item.id]: true }))
                        }
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-[#EEF2FF] to-[#FFF0EC] flex flex-col items-center justify-center p-2 text-center">
                        <ShieldCheck className="w-6 h-6 text-[#4F46E5] mb-1" />
                        <span className="text-[10px] font-bold text-[#4F46E5] line-clamp-2">
                          {item.category}
                        </span>
                      </div>
                    )}

                    {item.urgency_badge && (
                      <span className="absolute top-1.5 left-1.5 max-w-[96px] truncate px-2 py-0.5 rounded-full bg-[#FF5A36]/92 text-white text-[9.5px] font-bold shadow-xs">
                        {item.urgency_badge.split('·')[0].trim()}
                      </span>
                    )}
                  </div>

                  {/* Right Details */}
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div className="space-y-1">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#E7F6F1] text-[#0D7A5F] text-[10px] font-bold whitespace-nowrap">
                          <ShieldCheck className="w-3 h-3" />
                          {item.hygiene_tag || '세탁·소독 완료'}
                        </span>
                        {item.pet_spec && (
                          <span className="px-2 py-0.5 rounded-full bg-[#EEF2FF] text-[#4F46E5] text-[10px] font-semibold whitespace-nowrap">
                            {item.pet_spec}
                          </span>
                        )}
                      </div>

                      <h3 className="text-[14px] font-bold text-[#1A1E24] leading-[1.32] line-clamp-2">
                        {item.title}
                      </h3>

                      <p className="text-[16px] font-extrabold text-[#1A1E24] tabular-nums">
                        {formatKrw(item.price_krw)}
                      </p>

                      <p className="text-[11px] font-medium text-[#6B7280] truncate">
                        {item.pet_zone}
                      </p>
                    </div>

                    <div className="mt-1.5 pt-1.5 border-t border-[#F4F0E8] flex items-center justify-between gap-2">
                      <span className="text-[10.5px] font-bold text-[#0D7A5F] truncate">
                        동물등록 인증 · {item.seller_name}
                      </span>

                      <div className="flex items-center gap-2 shrink-0">
                        <span className="inline-flex items-center gap-0.5 text-[10.5px] text-[#6B7280] tabular-nums">
                          <MessageCircle className="w-3 h-3" />4
                        </span>
                        <button
                          type="button"
                          aria-label="관심 상품 찜하기"
                          onClick={(e) => {
                            e.stopPropagation();
                            onToggleFavorite(item.id);
                          }}
                          className={`inline-flex items-center gap-0.5 text-[10.5px] tabular-nums px-1.5 py-0.5 rounded-full transition-colors ${
                            isFav
                              ? 'text-[#FF5A36] bg-[#FFF0EC] font-bold'
                              : 'text-[#6B7280] hover:text-[#FF5A36]'
                          }`}
                        >
                          <Heart
                            className={`w-3 h-3 ${isFav ? 'fill-[#FF5A36] text-[#FF5A36]' : ''}`}
                          />
                          {isFav ? 13 : 12}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}

        {!isLoading && !isFallback && (
          <p className="text-center text-[10.5px] text-[#8A919C] pt-1">
            성수동 반려인 인증 매물 {filteredListings.length}건 · 최신순 정렬
          </p>
        )}
      </div>
    </div>
  );
}
