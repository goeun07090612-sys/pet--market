import { Home, MessageSquare, PawPrint, PlusCircle, ShieldCheck } from 'lucide-react';
import type { ScreenId } from '../types/pet';

interface BottomNavProps {
  activeScreen: ScreenId;
  onNavigate: (screen: ScreenId) => void;
  unreadChatCount?: number;
}

export default function BottomNav({
  activeScreen,
  onNavigate,
  unreadChatCount = 1,
}: BottomNavProps) {
  const tabs: {
    id: ScreenId;
    label: string;
    icon: typeof Home;
    isCenter?: boolean;
  }[] = [
    { id: 'home', label: '홈', icon: Home },
    { id: 'safezone', label: '안심존', icon: ShieldCheck },
    { id: 'upload', label: '등록하기', icon: PlusCircle, isCenter: true },
    { id: 'chat', label: '산책채팅', icon: MessageSquare },
    { id: 'profile', label: '내 집사', icon: PawPrint },
  ];

  return (
    <nav
      aria-label="하단 내비게이션"
      className="sticky bottom-0 z-40 w-full bg-white/95 backdrop-blur-md border-t border-[#ECE7DF] px-2 pt-1.5 pb-2.5 shrink-0"
    >
      <div className="grid grid-cols-5 items-center">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeScreen === tab.id;

          if (tab.isCenter) {
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onNavigate(tab.id)}
                className="flex flex-col items-center justify-center min-h-[46px] group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A36] rounded-xl"
              >
                <span
                  className={`inline-flex items-center justify-center w-10 h-8 rounded-full transition-all duration-150 ${
                    isActive
                      ? 'bg-[#FF5A36] text-white shadow-sm shadow-[#FF5A36]/30'
                      : 'bg-[#FFF0EC] text-[#FF5A36] group-hover:bg-[#FF5A36] group-hover:text-white'
                  }`}
                >
                  <Icon className="w-5 h-5" strokeWidth={2.2} />
                </span>
                <span
                  className={`mt-0.5 text-[10px] font-semibold whitespace-nowrap ${
                    isActive ? 'text-[#FF5A36]' : 'text-[#5C6470]'
                  }`}
                >
                  +{tab.label}
                </span>
              </button>
            );
          }

          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onNavigate(tab.id)}
              className="relative flex flex-col items-center justify-center min-h-[46px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] rounded-xl"
            >
              <span
                className={`relative inline-flex items-center justify-center w-12 h-7 rounded-full transition-colors duration-150 ${
                  isActive
                    ? 'bg-[#FF5A36]/12 text-[#FF5A36]'
                    : 'text-[#6B7280] hover:text-[#1F242D]'
                }`}
              >
                <Icon className="w-[19px] h-[19px]" strokeWidth={isActive ? 2.4 : 1.9} />
                {tab.id === 'chat' && unreadChatCount > 0 && (
                  <span className="absolute -top-0.5 right-1.5 min-w-[14px] h-[14px] px-1 rounded-full bg-[#4F46E5] text-white text-[9px] font-bold flex items-center justify-center tabular-nums">
                    {unreadChatCount}
                  </span>
                )}
              </span>
              <span
                className={`mt-0.5 text-[10px] whitespace-nowrap ${
                  isActive ? 'font-bold text-[#FF5A36]' : 'font-medium text-[#6B7280]'
                }`}
              >
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
