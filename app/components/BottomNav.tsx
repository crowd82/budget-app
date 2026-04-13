'use client';

import { PageType } from '@/app/types';

interface BottomNavProps {
  current: PageType;
  onChange: (page: PageType) => void;
}

const ITEMS: { page: PageType; icon: string; label: string }[] = [
  { page: 'home', icon: '🏠', label: '홈' },
  { page: 'stats', icon: '📊', label: '통계' },
  { page: 'history', icon: '📋', label: '내역' },
];

export default function BottomNav({ current, onChange }: BottomNavProps) {
  return (
    <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[420px] bg-white border-t border-gray-200 flex z-50">
      {ITEMS.map(({ page, icon, label }) => (
        <button
          key={page}
          onClick={() => onChange(page)}
          className={`flex-1 flex flex-col items-center py-2.5 gap-0.5 text-[11px] font-medium transition-colors
            ${current === page ? 'text-blue-500' : 'text-gray-400'}`}
        >
          <span className="text-xl">{icon}</span>
          {label}
        </button>
      ))}
    </nav>
  );
}
