import React from 'react';
import { Home, FolderOpen, ShieldCheck, User } from 'lucide-react';
import { ScreenType } from '../types';

interface BottomNavBarProps {
  currentScreen: ScreenType;
  onNavigate: (screen: ScreenType) => void;
  activeCasesCount?: number;
}

export const BottomNavBar: React.FC<BottomNavBarProps> = ({
  currentScreen,
  onNavigate,
  activeCasesCount = 2,
}) => {
  const navItems: { id: ScreenType; label: string; icon: React.ReactNode }[] = [
    {
      id: 'home',
      label: 'Home',
      icon: <Home className="w-5 h-5" />,
    },
    {
      id: 'cases',
      label: 'Cases',
      icon: (
        <div className="relative">
          <FolderOpen className="w-5 h-5" />
          {activeCasesCount > 0 && currentScreen !== 'cases' && (
            <span className="absolute -top-1 -right-1.5 w-2 h-2 bg-[#006b5f] rounded-full" />
          )}
        </div>
      ),
    },
    {
      id: 'scam_check',
      label: 'Scam Check',
      icon: <ShieldCheck className="w-5 h-5" />,
    },
    {
      id: 'profile',
      label: 'Profile',
      icon: <User className="w-5 h-5" />,
    },
  ];

  return (
    <nav
      id="bottom-navbar"
      className="bg-[#f8f9ff] border-t border-[#c4c6cf]/30 shadow-[0_-4px_12px_rgba(0,32,69,0.06)] fixed bottom-0 left-0 w-full z-40 flex justify-around items-center px-4 py-2 pb-safe"
    >
      {navItems.map((item) => {
        const isActive = currentScreen === item.id;
        return (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className={`flex flex-col items-center justify-center transition-all duration-200 active:scale-95 ${
              isActive
                ? 'bg-[#1a365d] text-[#ffffff] rounded-2xl px-5 py-1.5 shadow-sm'
                : 'text-[#43474e] hover:text-[#002045] hover:bg-[#eff4ff] px-4 py-1.5 rounded-xl'
            }`}
          >
            <div className="flex items-center justify-center">{item.icon}</div>
            <span
              className={`text-[11px] mt-1 font-medium tracking-tight ${
                isActive ? 'text-white font-semibold' : 'text-[#43474e]'
              }`}
            >
              {item.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
};
