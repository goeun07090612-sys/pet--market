import { useState } from 'react';
import { ArrowLeft, CheckCircle2, PawPrint, ShieldCheck, Sparkles } from 'lucide-react';
import type { PetProfile, PetSpecies } from '../types/pet';

interface ScreenOnboardingProps {
  initialProfile: PetProfile;
  onComplete: (profile: PetProfile) => void;
  onSkip: () => void;
}

export default function ScreenOnboarding({
  initialProfile,
  onComplete,
  onSkip,
}: ScreenOnboardingProps) {
  const [registrationNumber, setRegistrationNumber] = useState(
    initialProfile.registrationNumber,
  );
  const [ownerInfo, setOwnerInfo] = useState(initialProfile.ownerInfo);
  const [lookupDone, setLookupDone] = useState(initialProfile.isVerified);
  const [name, setName] = useState(initialProfile.name);
  const [species, setSpecies] = useState<PetSpecies>(initialProfile.species);
  const [breed, setBreed] = useState(initialProfile.breed);
  const [weightInput, setWeightInput] = useState(String(initialProfile.weightKg));
  const [chestInput, setChestInput] = useState(String(initialProfile.chestCm));
  const [backLengthInput, setBackLengthInput] = useState(
    String(initialProfile.backLengthCm),
  );
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleLookup = () => {
    setErrorMsg(null);
    if (!registrationNumber.trim()) {
      setRegistrationNumber('410160012345678');
    }
    setLookupDone(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim() || '별이';
    const trimmedBreed = breed.trim() || (species === '반려견' ? '말티즈' : '코리안숏헤어');
    const parsedWeight = Math.max(0.5, Number.parseFloat(weightInput) || 3.8);
    const parsedChest = Math.max(10, Number.parseFloat(chestInput) || 34);
    const parsedBack = Math.max(10, Number.parseFloat(backLengthInput) || 28);

    onComplete({
      registrationNumber: registrationNumber.trim() || '410160012345678',
      ownerInfo: ownerInfo.trim() || '김고은 · 20070906',
      isVerified: true,
      name: trimmedName,
      species,
      breed: trimmedBreed,
      weightKg: parsedWeight,
      chestCm: parsedChest,
      backLengthCm: parsedBack,
      neighborhood: initialProfile.neighborhood || '성수동 · 서울숲 산책로 1.5km',
    });
  };

  return (
    <div className="flex flex-col h-full bg-[#F7F4EF] text-[#1F242D]">
      {/* Top Progress Header */}
      <header className="px-4 pt-3 pb-2 shrink-0">
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={onSkip}
            aria-label="둘러보기로 이동"
            className="w-9 h-9 rounded-full bg-white border border-[#ECE7DF] flex items-center justify-center text-[#1F242D] shadow-xs hover:bg-[#FAF7F2] transition-colors shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>

          <div className="flex-1 grid grid-cols-2 gap-2 px-1">
            <div>
              <div className="h-1.5 rounded-full bg-[#FF5A36]" />
              <p className="mt-1 text-[10px] font-bold text-[#1F242D] whitespace-nowrap">
                1/2 동물등록 인증
              </p>
            </div>
            <div>
              <div className="h-1.5 rounded-full bg-[#4F46E5]" />
              <p className="mt-1 text-[10px] font-semibold text-[#4F46E5] whitespace-nowrap">
                2/2 우리 아이 체형 등록
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onSkip}
            className="text-[11px] font-semibold text-[#6B7280] hover:text-[#4F46E5] px-2 py-1.5 rounded-lg hover:bg-white/70 transition-colors whitespace-nowrap shrink-0"
          >
            바로 둘러보기
          </button>
        </div>
      </header>

      {/* Scrollable Body */}
      <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto px-4 pb-6 space-y-3.5 no-scrollbar">
        <div className="pt-1">
          <h1 className="text-[21px] font-extrabold leading-[1.32] tracking-tight text-[#1A1E24] text-balance">
            우리 동네 진짜 반려인들과
            <br />
            안전하게 나눠 써요
          </h1>
        </div>

        {/* Warm Tip Banner */}
        <div className="rounded-2xl bg-gradient-to-r from-[#FFE7DB] to-[#FFF1EA] border border-[#FFD6C4] px-3.5 py-2.5 flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-[#FF5A36] shrink-0 shadow-xs">
            <Sparkles className="w-4 h-4" />
          </div>
          <p className="text-[12px] font-medium leading-[1.45] text-[#4B3229]">
            지금 인증하면 내 아이 체형에 딱 맞는 <span className="font-bold text-[#FF5A36]">성수동 매물</span>만 바로 모아볼 수 있어요
          </p>
        </div>

        {/* Card 1: Animal Registration Verification */}
        <section className="rounded-3xl bg-white p-4 shadow-[0_2px_12px_rgba(31,36,45,0.04)] border border-[#EFEAE2] space-y-3">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h2 className="text-[15px] font-bold text-[#1A1E24]">
                국가동물보호정보시스템 반려인 인증
              </h2>
              <p className="mt-1 flex items-center gap-1 text-[11.5px] font-medium text-[#0D7A5F]">
                <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                성수동 이웃의 91%가 30초 만에 인증을 완료했어요
              </p>
            </div>
            <span className="w-7 h-7 rounded-full bg-[#E7F6F1] text-[#0D7A5F] flex items-center justify-center shrink-0">
              <ShieldCheck className="w-4 h-4" />
            </span>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="reg-number"
              className="block text-[11.5px] font-semibold text-[#5C6470]"
            >
              동물등록번호 15자리
            </label>
            <div className="flex items-center gap-2">
              <input
                id="reg-number"
                type="text"
                value={registrationNumber}
                onChange={(e) => {
                  setRegistrationNumber(e.target.value);
                  setLookupDone(false);
                }}
                placeholder="예: 410160012345678 (아무 번호나 입력 가능)"
                className="flex-1 min-w-0 h-11 rounded-xl bg-[#FAF8F5] border border-[#E5DFD5] px-3.5 text-[13px] font-medium text-[#1F242D] tabular-nums focus:outline-none focus:border-[#4F46E5] focus:bg-white transition-colors"
              />
              <button
                type="button"
                onClick={handleLookup}
                className="h-11 px-3.5 rounded-xl bg-[#FFECE6] hover:bg-[#FF5A36] text-[#D93D1B] hover:text-white text-[12.5px] font-bold transition-colors whitespace-nowrap shrink-0"
              >
                조회하기
              </button>
            </div>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="owner-info"
              className="block text-[11.5px] font-semibold text-[#5C6470]"
            >
              소유자 이름 / 생년월일
            </label>
            <input
              id="owner-info"
              type="text"
              value={ownerInfo}
              onChange={(e) => setOwnerInfo(e.target.value)}
              placeholder="김고은 · 20070906"
              className="w-full h-11 rounded-xl bg-[#FAF8F5] border border-[#E5DFD5] px-3.5 text-[13px] font-medium text-[#1F242D] focus:outline-none focus:border-[#4F46E5] focus:bg-white transition-colors"
            />
          </div>

          <div
            className={`rounded-xl px-3 py-2.5 flex items-center justify-between gap-2 border transition-colors ${
              lookupDone
                ? 'bg-[#E7F6F1] border-[#BCE6D8] text-[#0D7A5F]'
                : 'bg-[#EEF2FF] border-[#D8DDFD] text-[#4F46E5]'
            }`}
          >
            <div className="flex items-center gap-2 min-w-0">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span className="text-[12px] font-bold truncate">
                {lookupDone
                  ? `[국가동물등록 확인됨 · ${breed || '말티즈'} · ${name || '별이'}]`
                  : '등록번호 입력 후 조회하기를 눌러주세요 (미조회 시에도 등록 가능)'}
              </span>
            </div>
          </div>
        </section>

        {/* Card 2: Pet Spec Registration */}
        <section className="rounded-3xl bg-white p-4 shadow-[0_2px_12px_rgba(31,36,45,0.04)] border border-[#EFEAE2] space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-[15px] font-bold text-[#1A1E24]">우리 아이 체형 스펙 등록</h2>
            <span className="text-[11px] font-semibold text-[#4F46E5]">맞춤 필터 기준</span>
          </div>

          {/* Species Toggle */}
          <div className="grid grid-cols-2 gap-1.5 p-1 rounded-2xl bg-[#F4F1EB]">
            {(['반려견', '반려묘'] as PetSpecies[]).map((sp) => {
              const active = species === sp;
              return (
                <button
                  key={sp}
                  type="button"
                  onClick={() => {
                    setSpecies(sp);
                    if (sp === '반려묘' && breed === '말티즈') {
                      setBreed('코리안숏헤어');
                    } else if (sp === '반려견' && breed === '코리안숏헤어') {
                      setBreed('말티즈');
                    }
                  }}
                  className={`h-10 rounded-xl text-[13px] font-bold flex items-center justify-center gap-1.5 transition-all whitespace-nowrap ${
                    active
                      ? 'bg-[#FF5A36] text-white shadow-xs'
                      : 'text-[#5C6470] hover:text-[#1F242D]'
                  }`}
                >
                  {active && <PawPrint className="w-3.5 h-3.5" />}
                  {sp}
                </button>
              );
            })}
          </div>

          {/* Grid Specs */}
          <div className="grid grid-cols-2 gap-2.5">
            <label className="flex items-center justify-between gap-2 h-11 rounded-xl bg-[#FAF8F5] border border-[#E5DFD5] px-3 focus-within:border-[#4F46E5] focus-within:bg-white">
              <span className="text-[11.5px] font-semibold text-[#6B7280] shrink-0">이름</span>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="별이"
                className="w-full min-w-0 text-right text-[13.5px] font-bold text-[#1F242D] bg-transparent focus:outline-none"
              />
            </label>

            <label className="flex items-center justify-between gap-2 h-11 rounded-xl bg-[#FAF8F5] border border-[#E5DFD5] px-3 focus-within:border-[#4F46E5] focus-within:bg-white">
              <span className="text-[11.5px] font-semibold text-[#6B7280] shrink-0">품종</span>
              <input
                type="text"
                value={breed}
                onChange={(e) => setBreed(e.target.value)}
                placeholder="말티즈"
                className="w-full min-w-0 text-right text-[13.5px] font-bold text-[#1F242D] bg-transparent focus:outline-none"
              />
            </label>

            <label className="flex items-center justify-between gap-2 h-11 rounded-xl bg-[#FAF8F5] border border-[#E5DFD5] px-3 focus-within:border-[#4F46E5] focus-within:bg-white">
              <span className="text-[11.5px] font-semibold text-[#6B7280] shrink-0">몸무게</span>
              <div className="flex items-center gap-1 min-w-0">
                <input
                  type="number"
                  step="0.1"
                  min="0.3"
                  value={weightInput}
                  onChange={(e) => setWeightInput(e.target.value)}
                  className="w-12 text-right text-[13.5px] font-bold text-[#1F242D] tabular-nums bg-transparent focus:outline-none"
                />
                <span className="text-[12px] font-semibold text-[#6B7280]">kg</span>
              </div>
            </label>

            <label className="flex items-center justify-between gap-2 h-11 rounded-xl bg-[#FAF8F5] border border-[#E5DFD5] px-3 focus-within:border-[#4F46E5] focus-within:bg-white">
              <span className="text-[11.5px] font-semibold text-[#6B7280] shrink-0">등길이</span>
              <div className="flex items-center gap-1 min-w-0">
                <input
                  type="number"
                  step="1"
                  min="10"
                  value={backLengthInput}
                  onChange={(e) => setBackLengthInput(e.target.value)}
                  className="w-12 text-right text-[13.5px] font-bold text-[#1F242D] tabular-nums bg-transparent focus:outline-none"
                />
                <span className="text-[12px] font-semibold text-[#6B7280]">cm</span>
              </div>
            </label>

            <label className="col-span-2 flex items-center justify-between gap-2 h-11 rounded-xl bg-[#FAF8F5] border border-[#E5DFD5] px-3 focus-within:border-[#4F46E5] focus-within:bg-white">
              <span className="text-[11.5px] font-semibold text-[#6B7280] shrink-0">
                가슴둘레 (하네스/의류 추천용)
              </span>
              <div className="flex items-center gap-1">
                <input
                  type="number"
                  step="1"
                  min="10"
                  value={chestInput}
                  onChange={(e) => setChestInput(e.target.value)}
                  className="w-12 text-right text-[13.5px] font-bold text-[#1F242D] tabular-nums bg-transparent focus:outline-none"
                />
                <span className="text-[12px] font-semibold text-[#6B7280]">cm</span>
              </div>
            </label>
          </div>

          {errorMsg && (
            <p className="text-[12px] font-semibold text-[#D93D1B]">{errorMsg}</p>
          )}
        </section>

        {/* Bottom Primary CTA */}
        <div className="pt-1 pb-2 space-y-2">
          <button
            type="submit"
            className="w-full h-13 rounded-2xl bg-[#FF5A36] hover:bg-[#EB4C29] active:scale-[0.99] text-white text-[15px] font-bold shadow-md shadow-[#FF5A36]/20 transition-all flex items-center justify-center"
          >
            인증 완료하고 우리 동네 매물 보기
          </button>
          <p className="text-center text-[11px] text-[#838A96]">
            테스트용 건너뛰기는 우측 상단 <button type="button" onClick={onSkip} className="underline font-semibold text-[#4F46E5]">바로 둘러보기</button>를 눌러주세요
          </p>
        </div>
      </form>
    </div>
  );
}
