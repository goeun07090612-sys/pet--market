import { useState } from 'react';
import { Camera, ChevronRight, MapPin, ShieldCheck } from 'lucide-react';
import { formatKrw, type Listing } from '../lib/supabase';
import { SAFE_ZONES } from '../types/pet';

interface ScreenSafeZonesProps {
  listings: Listing[];
  onSelectListing: (listing: Listing) => void;
}

export default function ScreenSafeZones({
  listings,
  onSelectListing,
}: ScreenSafeZonesProps) {
  const [activeZone, setActiveZone] = useState<string>('전체');

  const zoneCounts = SAFE_ZONES.map((zone) => ({
    zone,
    count: listings.filter((item) => item.pet_zone.includes(zone.split(' ')[0])).length,
  }));

  const filtered =
    activeZone === '전체'
      ? listings
      : listings.filter((item) => item.pet_zone.includes(activeZone.split(' ')[0]));

  return (
    <div className="flex flex-col flex-1 min-h-0 bg-[#F7F4EF] text-[#1F242D]">
      <header className="sticky top-0 z-30 bg-[#F7F4EF]/95 backdrop-blur-md px-4 pt-3.5 pb-2.5 border-b border-[#EDE8DF] shrink-0">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-[17px] font-extrabold text-[#1A1E24]">성수동 펫 안심존</h1>
            <p className="text-[11px] font-medium text-[#6B7280]">
              CCTV·조명·반려견 대기 공간이 확보된 동네 직거래 스팟
            </p>
          </div>
          <span className="px-2.5 py-1 rounded-full bg-[#EEF2FF] text-[#4F46E5] text-[11px] font-bold whitespace-nowrap">
            CCTV 안전 구역
          </span>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto px-4 pt-3 pb-5 space-y-3 no-scrollbar">
        {/* Interactive Illustrated Seoul Forest Safe Zone Map */}
        <div className="rounded-3xl bg-white p-3.5 border border-[#EFEAE2] shadow-[0_2px_12px_rgba(31,36,45,0.04)] space-y-3">
          <div className="relative h-44 rounded-2xl overflow-hidden bg-[#E9F2E8] border border-[#DCE8DA]">
            <svg
              viewBox="0 0 360 180"
              className="w-full h-full"
              aria-label="성수동 펫 안심존 지도"
            >
              <rect width="360" height="180" fill="#EDF3EC" />
              <path
                d="M0,145 Q90,125 180,142 T360,125 L360,180 L0,180 Z"
                fill="#CBE3F5"
              />
              <path
                d="M25,20 C75,15 135,35 150,80 C165,125 90,135 45,115 C15,95 10,45 25,20 Z"
                fill="#CFE5CC"
              />
              <path
                d="M175,20 L290,20 L315,105 L185,115 Z"
                fill="#F7F5F0"
                stroke="#DCD7CD"
                strokeWidth="1.5"
              />
              <line x1="150" y1="0" x2="175" y2="180" stroke="#FFFFFF" strokeWidth="5" />
              <line x1="0" y1="88" x2="360" y2="78" stroke="#FFFFFF" strokeWidth="4" />
            </svg>

            {/* Zone Pins */}
            <button
              type="button"
              onClick={() => setActiveZone(SAFE_ZONES[0])}
              className={`absolute top-6 left-7 px-2.5 py-1.5 rounded-full text-[11px] font-bold shadow-sm flex items-center gap-1 transition-all ${
                activeZone === SAFE_ZONES[0]
                  ? 'bg-[#FF5A36] text-white scale-105'
                  : 'bg-white text-[#1A1E24] border border-[#E5DFD5]'
              }`}
            >
              <Camera className="w-3 h-3" />
              서울숲 놀이터 입구
            </button>

            <button
              type="button"
              onClick={() => setActiveZone(SAFE_ZONES[1])}
              className={`absolute top-12 right-6 px-2.5 py-1.5 rounded-full text-[11px] font-bold shadow-sm flex items-center gap-1 transition-all ${
                activeZone === SAFE_ZONES[1]
                  ? 'bg-[#4F46E5] text-white scale-105'
                  : 'bg-white text-[#1A1E24] border border-[#E5DFD5]'
              }`}
            >
              <ShieldCheck className="w-3 h-3" />
              성수 24시 동물병원
            </button>

            <button
              type="button"
              onClick={() => setActiveZone(SAFE_ZONES[2])}
              className={`absolute bottom-6 left-28 px-2.5 py-1.5 rounded-full text-[11px] font-bold shadow-sm flex items-center gap-1 transition-all ${
                activeZone === SAFE_ZONES[2]
                  ? 'bg-[#FF5A36] text-white scale-105'
                  : 'bg-white text-[#1A1E24] border border-[#E5DFD5]'
              }`}
            >
              <MapPin className="w-3 h-3" />
              트리마제 펫 스테이션
            </button>
          </div>

          {/* Zone Selector Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            <button
              type="button"
              onClick={() => setActiveZone('전체')}
              className={`px-3 py-1.5 rounded-full text-[11.5px] font-bold whitespace-nowrap shrink-0 border ${
                activeZone === '전체'
                  ? 'bg-[#1F242D] border-[#1F242D] text-white'
                  : 'bg-[#FAF8F5] border-[#E5DFD5] text-[#5C6470]'
              }`}
            >
              전체 안심존 ({listings.length})
            </button>
            {zoneCounts.map(({ zone, count }) => (
              <button
                key={zone}
                type="button"
                onClick={() => setActiveZone(zone)}
                className={`px-3 py-1.5 rounded-full text-[11.5px] font-bold whitespace-nowrap shrink-0 border ${
                  activeZone === zone
                    ? 'bg-[#FF5A36] border-[#FF5A36] text-white'
                    : 'bg-[#FAF8F5] border-[#E5DFD5] text-[#5C6470]'
                }`}
              >
                {zone.split(' (')[0]} ({count})
              </button>
            ))}
          </div>
        </div>

        {/* Listings at Selected Safe Zone */}
        <div className="space-y-2.5">
          <h2 className="text-[13px] font-bold text-[#5C6470] px-1">
            선택한 안심존 직거래 가능 매물 ({filtered.length})
          </h2>

          {filtered.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectListing(item)}
              className="w-full text-left rounded-2xl bg-white p-3 border border-[#EFEAE2] shadow-xs hover:border-[#4F46E5]/40 transition-all flex items-center gap-3"
            >
              <img
                src={item.image_url}
                alt={item.title}
                referrerPolicy="no-referrer"
                className="w-16 h-16 rounded-xl object-cover bg-[#F4F1EB] shrink-0"
              />
              <div className="flex-1 min-w-0">
                <p className="text-[11px] font-bold text-[#0D7A5F] truncate">
                  {item.pet_zone}
                </p>
                <p className="text-[13.5px] font-bold text-[#1A1E24] truncate">
                  {item.title}
                </p>
                <p className="text-[14px] font-extrabold text-[#1A1E24] tabular-nums">
                  {formatKrw(item.price_krw)}
                </p>
              </div>
              <ChevronRight className="w-4 h-4 text-[#9CA3AF] shrink-0" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
