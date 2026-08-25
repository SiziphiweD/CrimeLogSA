import React from 'react';
import { ArrowLeft, Bell, X } from 'lucide-react';

interface TopAppBarProps {
  title?: string;
  showBack?: boolean;
  onBack?: () => void;
  showClose?: boolean;
  onClose?: () => void;
  rightAction?: React.ReactNode;
  unreadCount?: number;
  onNotificationClick?: () => void;
}

export const TopAppBar: React.FC<TopAppBarProps> = ({
  title = 'CrimeLog SA',
  showBack = false,
  onBack,
  showClose = false,
  onClose,
  rightAction,
  unreadCount = 0,
  onNotificationClick,
}) => {
  return (
    <header className="bg-[#f8f9ff] text-[#002045] sticky top-0 w-full h-14 z-40 flex items-center justify-between px-5 border-b border-[#c4c6cf]/20">
      {/* Left Area */}
      <div className="flex items-center gap-2">
        {showBack && onBack ? (
          <button
            onClick={onBack}
            aria-label="Go back"
            className="p-2 -ml-2 rounded-full hover:bg-[#eff4ff] active:scale-95 text-[#002045] transition-all"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
        ) : showClose && onClose ? (
          <button
            onClick={onClose}
            aria-label="Close"
            className="p-2 -ml-2 rounded-full hover:bg-[#eff4ff] active:scale-95 text-[#002045] transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        ) : (
          <span className="font-bold text-lg text-[#002045] tracking-tight">
            {title === 'CrimeLog SA' ? 'CrimeLog SA' : ''}
          </span>
        )}
      </div>

      {/* Center Title */}
      <div className="text-center font-bold text-base sm:text-lg text-[#002045] truncate max-w-[200px]">
        {title !== 'CrimeLog SA' ? title : ''}
      </div>

      {/* Right Area */}
      <div className="flex items-center gap-2">
        {rightAction ? (
          rightAction
        ) : (
          <button
            onClick={onNotificationClick}
            aria-label="Notifications"
            className="relative p-2 -mr-2 rounded-full hover:bg-[#eff4ff] text-[#002045] active:scale-95 transition-all"
          >
            <Bell className="w-5 h-5" />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-[#ba1a1a] rounded-full ring-2 ring-[#f8f9ff]" />
            )}
          </button>
        )}
      </div>
    </header>
  );
};
