import { useState } from 'react';
import {
  ArrowLeft,
  Calendar,
  Camera,
  Check,
  CheckCircle2,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { formatKrw, type Listing } from '../lib/supabase';
import {
  SAFE_ZONES,
  type ChatMessage,
  type PetProfile,
  type WalkAppointment,
} from '../types/pet';

interface ScreenChatSchedulerProps {
  listing: Listing;
  petProfile: PetProfile;
  isReserved: boolean;
  onBack: () => void;
  onConfirmAppointment: (appointment: WalkAppointment) => void;
}

const DATE_OPTIONS = ['오늘 12/11(금)', '내일 12/12(토)', '모레 12/13(일)'];
const TIME_OPTIONS = [
  '아침 산책 07:30~09:00',
  '낮 산책 12:30~14:00',
  '저녁 산책 19:00',
  '저녁 산책 19:30',
];

const QUICK_QUESTIONS = [
  '실물·세탁 상태 어떤가요?',
  '오늘 저녁 산책하며 볼 수 있나요?',
  '우리 아이 체형에 잘 맞을까요?',
];

export default function ScreenChatScheduler({
  listing,
  petProfile,
  isReserved,
  onBack,
  onConfirmAppointment,
}: ScreenChatSchedulerProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'm1',
      sender: 'seller',
      text: `안녕하세요! ${petProfile.name}가 ${petProfile.weightKg}kg면 여유 있게 예쁘게 맞을 거예요. 소독 후 지퍼백에 깔끔히 담아뒀어요 :)`,
      timestamp: '오후 6:12',
    },
    {
      id: 'm2',
      sender: 'buyer',
      text: `감사합니다! 오늘 저녁 산책하면서 ${listing.pet_zone.split(' (')[0]}에서 뵐 수 있을까요?`,
      timestamp: '오후 6:14',
    },
  ]);

  const [inputText, setInputText] = useState('');
  const [appointment, setAppointment] = useState<WalkAppointment>({
    dateLabel: DATE_OPTIONS[0],
    timeSlot: '저녁 산책 19:00',
    safeZone: listing.pet_zone || SAFE_ZONES[0],
    withPet: true,
    barkAlert: true,
    confirmed: false,
  });

  const appendMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const now = new Date();
    const timeStr = `오후 ${now.getHours() % 12 || 12}:${String(now.getMinutes()).padStart(2, '0')}`;

    const buyerMsg: ChatMessage = {
      id: `b-${Date.now()}`,
      sender: 'buyer',
      text: trimmed,
      timestamp: timeStr,
    };

    setMessages((prev) => [...prev, buyerMsg]);
    setInputText('');

    window.setTimeout(() => {
      let replyText = '네, 확인했어요! 말씀하신 시간대에 안심존에서 뵙고 실물 확인 도와드릴게요.';
      if (trimmed.includes('세탁') || trimmed.includes('상태')) {
        replyText = `${listing.hygiene_tag} 마친 상태로 오염이나 보풀 없이 아주 깨끗해요! 현장에서 직접 보시고 결정하셔도 됩니다.`;
      } else if (trimmed.includes('체형') || trimmed.includes('사이즈')) {
        replyText = `${listing.pet_spec || '소형견'} 기준이라 ${petProfile.name}(${petProfile.weightKg}kg)에게 딱 좋을 것 같아요.`;
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `s-${Date.now()}`,
          sender: 'seller',
          text: replyText,
          timestamp: timeStr,
        },
      ]);
    }, 350);
  };

  const handleConfirmWalk = () => {
    const confirmedAppt: WalkAppointment = { ...appointment, confirmed: true };
    setAppointment(confirmedAppt);
    onConfirmAppointment(confirmedAppt);

    setMessages((prev) => [
      ...prev,
      {
        id: `sys-${Date.now()}`,
        sender: 'system',
        text: `[직거래 약속 확정] ${confirmedAppt.dateLabel} ${confirmedAppt.timeSlot} · ${confirmedAppt.safeZone}`,
        timestamp: '방금 전',
      },
    ]);
  };

  return (
    <div className="flex flex-col flex-1 min-h-0 bg-[#F7F4EF] text-[#1F242D]">
      {/* Top Chat Header */}
      <header className="sticky top-0 z-30 bg-white border-b border-[#EDE8DF] px-4 pt-3 pb-2.5 shrink-0 space-y-2">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={onBack}
              aria-label="뒤로 가기"
              className="w-9 h-9 -ml-1 rounded-full flex items-center justify-center text-[#1A1E24] hover:bg-[#FAF7F2] shrink-0"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>

            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <h1 className="text-[15.5px] font-extrabold text-[#1A1E24] truncate">
                  {listing.seller_name}
                </h1>
                <span className="px-2 py-0.5 rounded-full bg-[#E7F6F1] text-[#0D7A5F] text-[10px] font-bold whitespace-nowrap">
                  동물등록 인증
                </span>
              </div>
              <p className="text-[11px] font-medium text-[#6B7280] tabular-nums">
                매너발바닥 99.2점 · 평균 응답 5분 이내
              </p>
            </div>
          </div>

          {appointment.confirmed && (
            <span className="px-2.5 py-1 rounded-full bg-[#0D7A5F] text-white text-[10.5px] font-bold whitespace-nowrap shrink-0 flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" />
              직거래 약속 확정
            </span>
          )}
        </div>

        {/* Context Product Strip */}
        <div className="rounded-2xl bg-[#FAF8F5] border border-[#EDE7DC] px-2.5 py-2 flex items-center justify-between gap-2.5">
          <div className="flex items-center gap-2.5 min-w-0">
            <img
              src={listing.image_url}
              alt={listing.title}
              referrerPolicy="no-referrer"
              className="w-10 h-10 rounded-xl object-cover shrink-0"
            />
            <div className="min-w-0">
              <p className="text-[12.5px] font-bold text-[#1A1E24] truncate">
                {listing.title}
              </p>
              <p className="text-[12px] font-extrabold text-[#1A1E24] tabular-nums">
                {formatKrw(listing.price_krw)}
              </p>
            </div>
          </div>

          <span
            className={`px-2.5 py-1 rounded-full text-[10.5px] font-bold whitespace-nowrap shrink-0 ${
              appointment.confirmed
                ? 'bg-[#E7F6F1] text-[#0D7A5F]'
                : isReserved
                  ? 'bg-[#EEF2FF] text-[#4F46E5]'
                  : 'bg-[#FFEFE6] text-[#D93D1B]'
            }`}
          >
            {appointment.confirmed
              ? '약속 확정됨'
              : isReserved
                ? '안심결제 예약중'
                : '거래 가능'}
          </span>
        </div>
      </header>

      {/* Scrollable Chat + Scheduler Area */}
      <div className="flex-1 overflow-y-auto px-4 pt-3 pb-4 space-y-3 no-scrollbar">
        {/* Quick Question Chips */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
          {QUICK_QUESTIONS.map((q) => (
            <button
              key={q}
              type="button"
              onClick={() => appendMessage(q)}
              className="px-3 py-1.5 rounded-full bg-white border border-[#E2DDD4] hover:border-[#4F46E5] text-[11px] font-semibold text-[#4F46E5] whitespace-nowrap shrink-0 shadow-2xs transition-colors"
            >
              {q}
            </button>
          ))}
        </div>

        {/* Chat Bubbles */}
        <div className="space-y-2.5">
          {messages.map((msg) => {
            if (msg.sender === 'system') {
              return (
                <div
                  key={msg.id}
                  className="rounded-2xl bg-[#E7F6F1] border border-[#BDE4D7] px-3.5 py-2.5 flex items-center gap-2 text-[#0D7A5F]"
                >
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <p className="text-[11.5px] font-bold leading-snug">{msg.text}</p>
                </div>
              );
            }

            if (msg.sender === 'seller') {
              return (
                <div key={msg.id} className="flex items-start gap-2 max-w-[86%]">
                  <div className="w-8 h-8 rounded-full bg-[#EEF2FF] text-[#4F46E5] font-extrabold text-[12px] flex items-center justify-center shrink-0 mt-1">
                    {listing.seller_name.slice(0, 1)}
                  </div>
                  <div>
                    <div className="rounded-2xl rounded-tl-xs bg-white border border-[#EFEAE2] px-3.5 py-2.5 text-[12.5px] leading-[1.48] text-[#1F242D] shadow-2xs">
                      {msg.text}
                    </div>
                    <span className="mt-1 block text-[10px] text-[#8A919C] px-1">
                      {msg.timestamp}
                    </span>
                  </div>
                </div>
              );
            }

            return (
              <div key={msg.id} className="flex flex-col items-end">
                <div className="max-w-[82%] rounded-2xl rounded-tr-xs bg-[#FFECE6] border border-[#FFD6C6] px-3.5 py-2.5 text-[12.5px] leading-[1.48] text-[#2F1F1A]">
                  {msg.text}
                </div>
                <span className="mt-1 text-[10px] text-[#8A919C] px-1">
                  {msg.timestamp}
                </span>
              </div>
            );
          })}
        </div>

        {/* Embedded Walk Meetup Scheduler Card */}
        <section className="rounded-3xl bg-white p-4 border border-[#EFEAE2] shadow-[0_2px_12px_rgba(31,36,45,0.05)] space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="w-8 h-8 rounded-xl bg-[#FFEFE6] text-[#FF5A36] flex items-center justify-center shrink-0">
                <Calendar className="w-4 h-4" />
              </span>
              <h2 className="text-[14.5px] font-extrabold text-[#1A1E24]">
                산책 시간대 직거래 약속 잡기
              </h2>
            </div>

            {appointment.confirmed && (
              <span className="px-2 py-0.5 rounded-full bg-[#E7F6F1] text-[#0D7A5F] text-[10px] font-bold">
                확정 완료
              </span>
            )}
          </div>

          {/* Date Chips */}
          <div className="grid grid-cols-3 gap-1.5">
            {DATE_OPTIONS.map((date) => {
              const active = appointment.dateLabel === date;
              return (
                <button
                  key={date}
                  type="button"
                  onClick={() =>
                    setAppointment((prev) => ({
                      ...prev,
                      dateLabel: date,
                      confirmed: false,
                    }))
                  }
                  className={`h-9 rounded-full text-[11.5px] font-bold transition-colors border whitespace-nowrap ${
                    active
                      ? 'bg-[#FFECE6] border-[#FF5A36] text-[#D93D1B]'
                      : 'bg-[#FAF8F5] border-[#E5DFD5] text-[#5C6470]'
                  }`}
                >
                  {date}
                </button>
              );
            })}
          </div>

          {/* Time Slot Grid */}
          <div className="grid grid-cols-2 gap-1.5">
            {TIME_OPTIONS.map((slot) => {
              const active = appointment.timeSlot === slot;
              return (
                <button
                  key={slot}
                  type="button"
                  onClick={() =>
                    setAppointment((prev) => ({
                      ...prev,
                      timeSlot: slot,
                      confirmed: false,
                    }))
                  }
                  className={`h-10 px-2 rounded-xl text-[11.5px] font-bold transition-colors border whitespace-nowrap truncate ${
                    active
                      ? 'bg-[#FFECE6] border-[#FF5A36] text-[#D93D1B]'
                      : 'bg-[#FAF8F5] border-[#E5DFD5] text-[#5C6470]'
                  }`}
                >
                  {slot}
                </button>
              );
            })}
          </div>

          {/* Safe Zone Selector */}
          <div className="flex items-center gap-2 h-10 rounded-xl bg-[#FAF8F5] border border-[#E5DFD5] px-3">
            <Camera className="w-4 h-4 text-[#0D7A5F] shrink-0" />
            <select
              value={appointment.safeZone}
              onChange={(e) =>
                setAppointment((prev) => ({
                  ...prev,
                  safeZone: e.target.value,
                  confirmed: false,
                }))
              }
              className="flex-1 min-w-0 text-[12px] font-bold text-[#1A1E24] bg-transparent focus:outline-none"
            >
              {SAFE_ZONES.map((zone) => (
                <option key={zone} value={zone}>
                  {zone}
                </option>
              ))}
            </select>
          </div>

          {/* Pet Companion Options */}
          <div className="rounded-2xl bg-[#FAF8F5] border border-[#EDE7DC] p-3 space-y-2.5">
            <p className="text-[11.5px] font-semibold text-[#5C6470]">
              반려동물과 산책하며 만나는 게 펫마켓 기본 문화예요!
            </p>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() =>
                  setAppointment((prev) => ({ ...prev, withPet: true, confirmed: false }))
                }
                className={`h-9 rounded-full text-[12px] font-bold border transition-colors ${
                  appointment.withPet
                    ? 'bg-[#FFE7DB] border-[#FF5A36] text-[#5C291B]'
                    : 'bg-white border-[#E5DFD5] text-[#5C6470]'
                }`}
              >
                {petProfile.species === '반려견' ? '강아지 함께 나가요' : '반려동물 함께'}
              </button>
              <button
                type="button"
                onClick={() =>
                  setAppointment((prev) => ({ ...prev, withPet: false, confirmed: false }))
                }
                className={`h-9 rounded-full text-[12px] font-bold border transition-colors ${
                  !appointment.withPet
                    ? 'bg-[#EEF2FF] border-[#4F46E5] text-[#4F46E5]'
                    : 'bg-white border-[#E5DFD5] text-[#5C6470]'
                }`}
              >
                혼자 나가요
              </button>
            </div>

            <button
              type="button"
              onClick={() =>
                setAppointment((prev) => ({
                  ...prev,
                  barkAlert: !prev.barkAlert,
                  confirmed: false,
                }))
              }
              className="flex items-center gap-2 text-left"
            >
              <span
                className={`w-4 h-4 rounded flex items-center justify-center shrink-0 ${
                  appointment.barkAlert
                    ? 'bg-[#0D7A5F] text-white'
                    : 'bg-white border border-[#C8C2B8]'
                }`}
              >
                {appointment.barkAlert && <Check className="w-3 h-3" />}
              </span>
              <span className="text-[11.5px] font-semibold text-[#0D7A5F]">
                짖음·사회성 주의 배려 알림 함께 보내기
              </span>
            </button>
          </div>

          <button
            type="button"
            onClick={handleConfirmWalk}
            className={`w-full h-11 rounded-2xl text-[13.5px] font-bold transition-all flex items-center justify-center gap-1.5 ${
              appointment.confirmed
                ? 'bg-[#0D7A5F] text-white shadow-xs'
                : 'bg-[#FF5A36] hover:bg-[#EB4C29] text-white shadow-sm shadow-[#FF5A36]/20'
            }`}
          >
            {appointment.confirmed ? (
              <>
                <ShieldCheck className="w-4 h-4" />
                직거래 약속 확정 완료 · 알림 예약됨
              </>
            ) : (
              `${appointment.dateLabel} ${appointment.timeSlot.split(' ').slice(-1)[0]} 약속 확정하고 알림 받기`
            )}
          </button>
        </section>
      </div>

      {/* Chat Message Input Bar */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          appendMessage(inputText);
        }}
        className="bg-white border-t border-[#ECE7DF] px-3 py-2 flex items-center gap-2 shrink-0"
      >
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="산책 약속이나 궁금한 점을 물어보세요"
          className="flex-1 min-w-0 h-10 rounded-full bg-[#FAF8F5] border border-[#E5DFD5] px-4 text-[12.5px] text-[#1F242D] focus:outline-none focus:border-[#4F46E5]"
        />
        <button
          type="submit"
          aria-label="메시지 보내기"
          className="w-10 h-10 rounded-full bg-[#FFECE6] hover:bg-[#FF5A36] text-[#D93D1B] hover:text-white flex items-center justify-center transition-colors shrink-0"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
}
