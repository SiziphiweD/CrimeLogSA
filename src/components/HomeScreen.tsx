import React from 'react';
import { motion } from 'motion/react';
import {
  AlertTriangle,
  FolderOpen,
  ShieldCheck,
  Headphones,
  Lightbulb,
  Bell,
  ChevronRight,
  ShieldAlert,
} from 'lucide-react';
import { ScreenType, UserProfile } from '../types';

interface HomeScreenProps {
  user: UserProfile;
  activeCasesCount: number;
  onNavigate: (screen: ScreenType) => void;
  onOpenNotifications: () => void;
  unreadNotificationsCount: number;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  user,
  activeCasesCount,
  onNavigate,
  onOpenNotifications,
  unreadNotificationsCount,
}) => {
  return (
    <div className="min-h-screen bg-[#f8f9ff] text-[#0b1c30] flex flex-col font-['Inter',sans-serif]">
      {/* Top Header */}
      <header className="px-5 pt-6 pb-4 flex justify-between items-center bg-[#f8f9ff] sticky top-0 z-30">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-[#002045] tracking-tight">
            Hello, {user.name.split(' ')[0]}
          </h1>
          <p className="text-sm text-[#43474e] mt-0.5">Stay safe and informed.</p>
        </div>
        <button
          onClick={onOpenNotifications}
          aria-label="Notifications"
          className="w-12 h-12 flex items-center justify-center rounded-full bg-[#eff4ff] text-[#002045] hover:bg-[#dce9ff] active:scale-95 transition-all relative"
        >
          <Bell className="w-5 h-5" />
          {unreadNotificationsCount > 0 && (
            <span className="absolute top-2.5 right-2.5 w-3 h-3 bg-[#ba1a1a] rounded-full border-2 border-[#eff4ff]" />
          )}
        </button>
      </header>

      {/* Main Content Feed */}
      <main className="flex-1 px-5 flex flex-col gap-4 pb-28 max-w-lg mx-auto w-full">
        {/* Primary Action - Report Incident */}
        <motion.button
          whileTap={{ scale: 0.98 }}
          onClick={() => onNavigate('report_category')}
          className="w-full bg-[#002045] text-white rounded-2xl p-6 flex flex-col gap-4 items-start shadow-lg hover:bg-[#1a365d] transition-all text-left relative overflow-hidden group"
        >
          {/* Subtle background glow */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#2d476f] rounded-full blur-2xl opacity-40 group-hover:opacity-60 transition-opacity" />

          <div className="w-12 h-12 bg-white/15 rounded-full flex items-center justify-center text-white">
            <AlertTriangle className="w-6 h-6 text-white fill-white/20" />
          </div>

          <div className="relative z-10">
            <div className="flex items-center justify-between w-full">
              <h2 className="text-lg sm:text-xl font-bold">Report an Incident</h2>
              <ChevronRight className="w-5 h-5 text-[#adc7f7] group-hover:translate-x-1 transition-transform" />
            </div>
            <p className="text-sm text-[#adc7f7] mt-1 font-normal">
              Log a crime or suspicious activity securely.
            </p>
          </div>
        </motion.button>

        {/* Bento Grid Actions */}
        <div className="grid grid-cols-2 gap-3.5">
          {/* My Cases */}
          <motion.button
            whileTap={{ scale: 0.96 }}
            onClick={() => onNavigate('cases')}
            className="bg-white border border-[#c4c6cf]/30 rounded-2xl p-4 flex flex-col justify-between aspect-square transition-all shadow-[0_4px_12px_rgba(0,32,69,0.04)] hover:shadow-md hover:border-[#002045]/40 text-left"
          >
            <div className="flex justify-between items-start w-full">
              <div className="w-10 h-10 rounded-xl bg-[#eff4ff] flex items-center justify-center text-[#002045]">
                <FolderOpen className="w-5 h-5" />
              </div>
              <span className="bg-[#1a365d] text-[#adc7f7] px-2 py-0.5 rounded-full text-[11px] font-semibold">
                {activeCasesCount} Active
              </span>
            </div>
            <div>
              <h3 className="text-base font-bold text-[#002045] mt-2">My Cases</h3>
              <p className="text-xs text-[#43474e] mt-0.5">Track status & updates</p>
            </div>
          </motion.button>

          {/* Scam Check */}
          <motion.button
            whileTap={{ scale: 0.96 }}
            onClick={() => onNavigate('scam_check')}
            className="bg-white border border-[#c4c6cf]/30 rounded-2xl p-4 flex flex-col justify-between aspect-square transition-all shadow-[0_4px_12px_rgba(0,32,69,0.04)] hover:shadow-md hover:border-[#002045]/40 text-left"
          >
            <div className="w-10 h-10 rounded-xl bg-[#62fae3]/20 flex items-center justify-center text-[#006b5f]">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-[#002045] mt-2">Scam Check</h3>
              <p className="text-xs text-[#43474e] mt-0.5">Verify before you pay</p>
            </div>
          </motion.button>

          {/* Get Help Banner */}
          <motion.button
            whileTap={{ scale: 0.98 }}
            onClick={() => onNavigate('get_help')}
            className="col-span-2 bg-[#eff4ff] hover:bg-[#dce9ff] border border-[#d3e4fe] rounded-2xl p-4 flex items-center gap-3.5 transition-all text-left"
          >
            <div className="w-11 h-11 bg-[#62fae3] text-[#007165] rounded-full flex items-center justify-center shrink-0 shadow-sm">
              <Headphones className="w-5 h-5" />
            </div>
            <div className="flex-1">
              <h3 className="text-sm sm:text-base font-bold text-[#002045]">Get Help</h3>
              <p className="text-xs sm:text-sm text-[#43474e]">
                Contact support organizations & SAPS hotlines.
              </p>
            </div>
            <ChevronRight className="w-4 h-4 text-[#74777f]" />
          </motion.button>
        </div>

        {/* Safety Tips & Recent Advisory */}
        <section className="mt-2">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-base font-bold text-[#002045]">Safety Tips & Alerts</h2>
            <span className="text-xs text-[#006b5f] font-semibold flex items-center gap-1">
              <ShieldAlert className="w-3.5 h-3.5" /> Live Advisory
            </span>
          </div>

          <div className="bg-white border border-[#c4c6cf]/30 rounded-2xl p-4 flex gap-3.5 items-start shadow-[0_4px_12px_rgba(0,32,69,0.04)]">
            <div className="w-11 h-11 bg-[#ffddb8] text-[#4e2f00] rounded-xl flex items-center justify-center shrink-0">
              <Lightbulb className="w-5 h-5 fill-[#4e2f00]/20" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-[#002045]">
                New Phishing Scam Alert
              </h4>
              <p className="text-xs sm:text-sm text-[#43474e] mt-1 leading-relaxed">
                Be aware of fake SMS messages claiming to be from local banks (FNB, Standard Bank, Capitec) requesting immediate OTPs to avoid account blockages.
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};
