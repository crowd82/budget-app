'use client';

import { PageType } from '@/app/types';

interface BottomNavProps {
  current: PageType;
  onChange: (page: PageType) => void;
}

const ITEMS: { page: PageType; icon: string; label: string }[] = [
  { page: 'home',    icon: '⬡', label: '홈' },
  { page: 'stats',   icon: '◈', label: '통계' },
  { page: 'history', icon: '≡', label: '내역' },
];

export default function BottomNav({ current, onChange }: BottomNavProps) {
  return (
    <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[420px] z-50">
      {/* 블러 배경 */}
      <div className="absolute inset-0 bg-[#080812]/80 backdrop-blur-xl border-t border-white/[0.06]" />
      <div className="relative flex">
        {ITEMS.map(({ page, icon, label }) => {
          const active = current === page;
          return (
            <button
              key={page}
              onClick={() => onChange(page)}
              className="flex-1 flex flex-col items-center py-3 gap-1 transition-all"
            >
              {/* 아이콘 */}
              <span className={`text-lg transition-all duration-200 ${
                active ? 'text-cyan-400 scale-110' : 'text-slate-600'
              }`}>
                {icon}
              </span>
              <span className={`text-[10px] font-medium tracking-wide transition-colors ${
                active ? 'text-cyan-400' : 'text-slate-600'
              }`}>
                {label}
              </span>
              {/* 활성 인디케이터 */}
              {active && (
                <span className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-[2px] bg-cyan-400 rounded-full shadow-[0_0_8px_2px_rgba(0,245,212,0.6)]" />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
