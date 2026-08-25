import React from 'react';
import { X, Bell, ShieldAlert, CheckCircle2, Info, Check } from 'lucide-react';
import { AppNotification } from '../types';

interface NotificationsModalProps {
  notifications: AppNotification[];
  onClose: () => void;
  onMarkAllAsRead: () => void;
}

export const NotificationsModal: React.FC<NotificationsModalProps> = ({
  notifications,
  onClose,
  onMarkAllAsRead,
}) => {
  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl border border-[#e5eeff] overflow-hidden animate-fade-in flex flex-col max-h-[85vh]">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-[#e5eeff] flex items-center justify-between bg-gradient-to-b from-[#eff4ff] to-white">
          <div className="flex items-center gap-2">
            <Bell className="w-5 h-5 text-[#002045]" />
            <h3 className="font-bold text-base text-[#002045]">
              Notifications & Alerts
            </h3>
          </div>
          <button
            onClick={onClose}
            aria-label="Close modal"
            className="p-1 rounded-full text-[#74777f] hover:bg-[#dce9ff] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* List */}
        <div className="overflow-y-auto p-4 space-y-3 divide-y divide-[#e5eeff]/50">
          {notifications.map((n) => (
            <div
              key={n.id}
              className={`pt-3 first:pt-0 flex gap-3 items-start p-2.5 rounded-xl transition-colors ${
                !n.read ? 'bg-[#eff4ff]' : 'hover:bg-[#f8f9ff]'
              }`}
            >
              <div className="w-9 h-9 rounded-full bg-white shadow-xs flex items-center justify-center shrink-0 border border-[#d3e4fe]">
                {n.type === 'alert' ? (
                  <ShieldAlert className="w-4 h-4 text-[#ba1a1a]" />
                ) : n.type === 'security' ? (
                  <CheckCircle2 className="w-4 h-4 text-[#006b5f]" />
                ) : (
                  <Info className="w-4 h-4 text-[#002045]" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-center">
                  <h4 className="text-xs font-bold text-[#002045] truncate">
                    {n.title}
                  </h4>
                  <span className="text-[10px] text-[#74777f]">{n.time}</span>
                </div>
                <p className="text-xs text-[#43474e] mt-0.5 leading-relaxed">
                  {n.message}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="p-3.5 border-t border-[#e5eeff] bg-[#f8f9ff] flex justify-between items-center">
          <button
            onClick={onMarkAllAsRead}
            className="text-xs font-semibold text-[#006b5f] hover:underline flex items-center gap-1"
          >
            <Check className="w-3.5 h-3.5" />
            <span>Mark all as read</span>
          </button>
          <button
            onClick={onClose}
            className="text-xs font-bold text-white bg-[#002045] px-4 py-1.5 rounded-full hover:bg-[#1a365d] transition-all"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
