import { useState } from 'react';
import {
  AlertCircle,
  Camera,
  Check,
  Lightbulb,
  Loader2,
  MapPin,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  DEFAULT_LISTING_IMAGE,
  PRESET_PRODUCT_IMAGES,
  type Listing,
  type NewListingInput,
} from '../lib/supabase';
import { LISTING_CATEGORIES, SAFE_ZONES, type PetProfile } from '../types/pet';

interface ScreenUploadProps {
  petProfile: PetProfile;
  onClose: () => void;
  onSubmitListing: (
    input: NewListingInput,
  ) => Promise<{ ok: boolean; error?: string; created?: Listing }>;
}

const HYGIENE_TAG_OPTIONS = [
  '세탁·소독 완료',
  '미개봉 새상품',
  'UV살균·스팀 소독',
  '1회 실내 시착',
] as const;

const REASON_TAGS = ['#사이즈미스', '#기호성실패', '#성장교체', '#여분보유'] as const;

export default function ScreenUpload({
  petProfile,
  onClose,
  onSubmitListing,
}: ScreenUploadProps) {
  const uploadCategories = LISTING_CATEGORIES.filter((c) => c !== '전체');

  const [title, setTitle] = useState('');
  const [priceInput, setPriceInput] = useState('');
  const [category, setCategory] = useState<string>('의류/하네스');
  const [hygieneTag, setHygieneTag] = useState<string>('세탁·소독 완료');
  const [reasonTag, setReasonTag] = useState<string>('#사이즈미스');
  const [petSpec, setPetSpec] = useState<string>(
    `${Math.max(1, Number((petProfile.weightKg - 0.3).toFixed(1)))}kg~${Number(
      (petProfile.weightKg + 1.2).toFixed(1),
    )}kg 추천`,
  );
  const [petZone, setPetZone] = useState<string>(SAFE_ZONES[0]);
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [checks, setChecks] = useState({
    detergent: true,
    uv: true,
    unopened: false,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const previewImageUrl = imageUrl.trim() || DEFAULT_LISTING_IMAGE;

  const handleReset = () => {
    setTitle('');
    setPriceInput('');
    setCategory('의류/하네스');
    setHygieneTag('세탁·소독 완료');
    setReasonTag('#사이즈미스');
    setPetSpec(`${petProfile.weightKg}kg 추천`);
    setPetZone(SAFE_ZONES[0]);
    setDescription('');
    setImageUrl('');
    setErrorMsg(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!title.trim()) {
      setErrorMsg('상품명을 입력해 주세요.');
      return;
    }

    const numericPrice = Number.parseInt(priceInput.replace(/[^0-9]/g, ''), 10);
    if (!numericPrice || numericPrice <= 0) {
      setErrorMsg('판매 가격(원)을 올바르게 입력해 주세요.');
      return;
    }

    setIsSubmitting(true);

    const payload: NewListingInput = {
      title: title.trim(),
      price_krw: numericPrice,
      category,
      seller_name: `${petProfile.name}집사`,
      pet_zone: petZone.trim() || SAFE_ZONES[0],
      hygiene_tag: hygieneTag,
      urgency_badge: `${petProfile.breed} 추천 · ${reasonTag}`,
      pet_spec: petSpec.trim() || `${petProfile.weightKg}kg 추천`,
      description:
        description.trim() ||
        `${hygieneTag} 완료된 깔끔한 상태의 ${category} 매물입니다. ${petZone}에서 산책하며 편하게 직거래해요.`,
      image_url: previewImageUrl,
    };

    const result = await onSubmitListing(payload);
    setIsSubmitting(false);

    if (!result.ok) {
      setErrorMsg(
        result.error
          ? `Supabase 등록 오류: ${result.error}`
          : '등록 중 오류가 발생했습니다. 다시 시도해 주세요.',
      );
    }
  };

  return (
    <div className="flex flex-col flex-1 min-h-0 bg-[#F7F4EF] text-[#1F242D]">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-white border-b border-[#EDE8DF] px-4 h-14 flex items-center justify-between shrink-0">
        <button
          type="button"
          onClick={onClose}
          aria-label="등록 닫기"
          className="w-10 h-10 -ml-2 rounded-full flex items-center justify-center text-[#1A1E24] hover:bg-[#FAF7F2]"
        >
          <X className="w-5 h-5" />
        </button>
        <h1 className="text-[16px] font-extrabold text-[#1A1E24]">중고 반려용품 등록하기</h1>
        <button
          type="button"
          onClick={handleReset}
          className="text-[12px] font-semibold text-[#6B7280] hover:text-[#1A1E24] px-2 py-1 rounded-lg"
        >
          초기화
        </button>
      </header>

      {/* Scrollable Form */}
      <form
        id="listing-upload-form"
        onSubmit={handleSubmit}
        className="flex-1 overflow-y-auto px-4 pt-3 pb-6 space-y-3 no-scrollbar"
      >
        {/* Image Preview & Preset Strip */}
        <section className="rounded-3xl bg-white p-3.5 border border-[#EFEAE2] shadow-[0_2px_10px_rgba(31,36,45,0.03)] space-y-2.5">
          <div className="flex items-center gap-2.5">
            <div className="relative w-20 h-20 rounded-2xl overflow-hidden border border-[#E5DFD5] bg-[#FAF8F5] shrink-0">
              <img
                src={previewImageUrl}
                alt="상품 미리보기"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).src = DEFAULT_LISTING_IMAGE;
                }}
                className="w-full h-full object-cover"
              />
              <span className="absolute bottom-1 left-1 px-1.5 py-0.5 rounded-full bg-[#FF5A36] text-white text-[9px] font-bold">
                대표
              </span>
            </div>

            <div className="flex-1 min-w-0 space-y-1.5">
              <label
                htmlFor="listing-image-url"
                className="flex items-center gap-1 text-[11.5px] font-bold text-[#5C6470]"
              >
                <Camera className="w-3.5 h-3.5 text-[#4F46E5]" />
                이미지 URL (미입력 시 기본 이미지 자동 적용)
              </label>
              <input
                id="listing-image-url"
                type="url"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                placeholder="https://... (비워두면 기본 반려용품 사진 적용)"
                className="w-full h-9 rounded-xl bg-[#FAF8F5] border border-[#E5DFD5] px-3 text-[12px] text-[#1F242D] focus:outline-none focus:border-[#4F46E5]"
              />
            </div>
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pt-0.5">
            {PRESET_PRODUCT_IMAGES.map((preset) => (
              <button
                key={preset.label}
                type="button"
                onClick={() => {
                  setImageUrl(preset.url);
                  setCategory(preset.category);
                }}
                className={`px-2.5 py-1 rounded-full text-[10.5px] font-bold whitespace-nowrap shrink-0 border transition-colors ${
                  imageUrl === preset.url
                    ? 'bg-[#EEF2FF] border-[#4F46E5] text-[#4F46E5]'
                    : 'bg-[#FAF8F5] border-[#E5DFD5] text-[#5C6470]'
                }`}
              >
                샘플: {preset.label}
              </button>
            ))}
          </div>
        </section>

        {/* Tip Banner */}
        <div className="rounded-2xl bg-[#FFEFE6] border border-[#FFD8C6] px-3.5 py-2.5 flex items-center gap-2.5">
          <Lightbulb className="w-4 h-4 text-[#FF5A36] shrink-0" />
          <p className="text-[11.5px] font-semibold text-[#5C3A2E] leading-snug">
            소독 상태와 솔직한 판매 사유를 체크한 이웃의 88%가 24시간 내 거래를 완료했어요
          </p>
        </div>

        {/* Core Product Fields */}
        <section className="rounded-3xl bg-white p-4 border border-[#EFEAE2] shadow-[0_2px_10px_rgba(31,36,45,0.03)] space-y-3.5">
          <div className="space-y-1.5">
            <label htmlFor="listing-title" className="block text-[12px] font-bold text-[#1A1E24]">
              상품명
            </label>
            <input
              id="listing-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="예: 후르타 쿨링 조끼 S사이즈"
              className="w-full h-11 rounded-xl bg-[#FAF8F5] border border-[#E5DFD5] px-3.5 text-[13.5px] font-semibold text-[#1F242D] focus:outline-none focus:border-[#4F46E5] focus:bg-white"
            />
          </div>

          <div className="space-y-1.5">
            <span className="block text-[12px] font-bold text-[#1A1E24]">카테고리</span>
            <div className="flex flex-wrap gap-1.5">
              {uploadCategories.map((cat) => {
                const active = category === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`px-3 py-1.5 rounded-full text-[11.5px] font-bold border transition-colors ${
                      active
                        ? 'bg-[#FFECE6] border-[#FF5A36] text-[#D93D1B]'
                        : 'bg-[#FAF8F5] border-[#E5DFD5] text-[#5C6470]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-1.5">
            <span className="block text-[12px] font-bold text-[#1A1E24]">
              위생 · 상태 태그 (선택)
            </span>
            <div className="flex flex-wrap gap-1.5">
              {HYGIENE_TAG_OPTIONS.map((tag) => {
                const active = hygieneTag === tag;
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => {
                      setHygieneTag(tag);
                      setChecks((prev) => ({
                        ...prev,
                        unopened: tag === '미개봉 새상품',
                      }));
                    }}
                    className={`px-3 py-1.5 rounded-full text-[11.5px] font-bold border transition-colors ${
                      active
                        ? 'bg-[#E7F6F1] border-[#0D7A5F] text-[#0D7A5F]'
                        : 'bg-[#FAF8F5] border-[#E5DFD5] text-[#5C6470]'
                    }`}
                  >
                    {tag}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-1.5">
            <span className="block text-[12px] font-bold text-[#1A1E24]">판매 사유 태그</span>
            <div className="flex flex-wrap gap-1.5">
              {REASON_TAGS.map((tag) => {
                const active = reasonTag === tag;
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => setReasonTag(tag)}
                    className={`px-3 py-1.5 rounded-full text-[11.5px] font-bold border transition-colors ${
                      active
                        ? 'bg-[#EEF2FF] border-[#4F46E5] text-[#4F46E5]'
                        : 'bg-[#FAF8F5] border-[#E5DFD5] text-[#5C6470]'
                    }`}
                  >
                    {tag}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-2.5">
            <div className="space-y-1.5">
              <label htmlFor="listing-spec" className="block text-[12px] font-bold text-[#1A1E24]">
                권장 체중 / 체형 스펙
              </label>
              <input
                id="listing-spec"
                type="text"
                value={petSpec}
                onChange={(e) => setPetSpec(e.target.value)}
                placeholder="예: 3.5kg~5kg 추천"
                className="w-full h-11 rounded-xl bg-[#FAF8F5] border border-[#E5DFD5] px-3.5 text-[13px] font-semibold text-[#1F242D] focus:outline-none focus:border-[#4F46E5] focus:bg-white"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="listing-desc" className="block text-[12px] font-bold text-[#1A1E24]">
                상세 설명
              </label>
              <textarea
                id="listing-desc"
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="사용 횟수, 실측 사이즈, 세탁/보관 상태를 솔직하게 적어주세요."
                className="w-full rounded-xl bg-[#FAF8F5] border border-[#E5DFD5] p-3 text-[13px] text-[#1F242D] focus:outline-none focus:border-[#4F46E5] focus:bg-white resize-none"
              />
            </div>
          </div>
        </section>

        {/* Hygiene Checklist */}
        <section className="rounded-3xl bg-white p-4 border border-[#EFEAE2] shadow-[0_2px_10px_rgba(31,36,45,0.03)] space-y-2">
          <div className="flex items-center justify-between">
            <h2 className="text-[13.5px] font-bold text-[#1A1E24]">위생 · 세탁 · 소독 체크리스트</h2>
            <span className="text-[11px] font-bold text-[#0D7A5F]">필수 확인</span>
          </div>

          {[
            { key: 'detergent' as const, label: '펫 전용 세제 세탁 완료' },
            { key: 'uv' as const, label: 'UV 살균 · 스팀 소독 완료' },
            { key: 'unopened' as const, label: '미개봉 새상품이에요' },
          ].map((item) => {
            const checked = checks[item.key];
            return (
              <button
                key={item.key}
                type="button"
                onClick={() =>
                  setChecks((prev) => ({ ...prev, [item.key]: !prev[item.key] }))
                }
                className={`w-full h-10 rounded-xl px-3 flex items-center gap-2.5 text-left transition-colors border ${
                  checked
                    ? 'bg-[#E7F6F1] border-[#C4E7DB] text-[#0D7A5F]'
                    : 'bg-[#FAF8F5] border-[#E5DFD5] text-[#6B7280]'
                }`}
              >
                <span
                  className={`w-4 h-4 rounded flex items-center justify-center ${
                    checked ? 'bg-[#0D7A5F] text-white' : 'border border-[#C8C2B8] bg-white'
                  }`}
                >
                  {checked && <Check className="w-3 h-3" />}
                </span>
                <span className="text-[12.5px] font-semibold">{item.label}</span>
              </button>
            );
          })}
        </section>

        {/* Price & Safe Zone */}
        <section className="rounded-3xl bg-white p-4 border border-[#EFEAE2] shadow-[0_2px_10px_rgba(31,36,45,0.03)] space-y-3">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label htmlFor="listing-price" className="text-[12px] font-bold text-[#1A1E24]">
                판매 가격
              </label>
              <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#0D7A5F]">
                <ShieldCheck className="w-3.5 h-3.5" />
                안심결제 기본 적용
              </span>
            </div>
            <div className="flex items-center h-11 rounded-xl bg-[#FAF8F5] border border-[#E5DFD5] px-3.5 focus-within:border-[#4F46E5] focus-within:bg-white">
              <input
                id="listing-price"
                type="number"
                min="100"
                step="100"
                value={priceInput}
                onChange={(e) => setPriceInput(e.target.value)}
                placeholder="28000"
                className="flex-1 min-w-0 text-[16px] font-extrabold text-[#1A1E24] tabular-nums bg-transparent focus:outline-none"
              />
              <span className="text-[13px] font-bold text-[#5C6470]">원</span>
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="listing-zone" className="block text-[12px] font-bold text-[#1A1E24]">
              희망 펫 안심존
            </label>
            <div className="flex items-center gap-2 h-11 rounded-xl bg-[#FFEFE6] border border-[#FFD8C6] px-3">
              <MapPin className="w-4 h-4 text-[#FF5A36] shrink-0" />
              <select
                id="listing-zone"
                value={petZone}
                onChange={(e) => setPetZone(e.target.value)}
                className="flex-1 min-w-0 text-[12.5px] font-bold text-[#1A1E24] bg-transparent focus:outline-none"
              >
                {SAFE_ZONES.map((zone) => (
                  <option key={zone} value={zone}>
                    {zone}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </section>

        {errorMsg && (
          <div className="rounded-2xl bg-[#FEF2F2] border border-[#FECACA] p-3 flex items-start gap-2 text-[#B91C1C]">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <p className="text-[12px] font-semibold leading-snug">{errorMsg}</p>
          </div>
        )}
      </form>

      {/* Bottom Sticky Submit CTA */}
      <footer className="sticky bottom-0 z-40 bg-white border-t border-[#ECE7DF] px-4 py-3 shrink-0">
        <button
          type="submit"
          form="listing-upload-form"
          disabled={isSubmitting}
          className="w-full h-12 rounded-2xl bg-[#FF5A36] hover:bg-[#EB4C29] disabled:opacity-60 text-white text-[14.5px] font-bold shadow-md shadow-[#FF5A36]/20 transition-all flex items-center justify-center gap-2"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              동네 피드에 등록 중...
            </>
          ) : (
            '등록 완료하기'
          )}
        </button>
      </footer>
    </div>
  );
}
