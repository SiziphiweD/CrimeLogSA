import React, { useState } from 'react';
import {
  ShieldCheck,
  CheckCircle,
  Bell,
  Fingerprint,
  FileText,
  Shield,
  HelpCircle,
  LogOut,
  ChevronRight,
  Code,
  Smartphone,
  Copy,
  Check,
} from 'lucide-react';
import { UserProfile } from '../types';

interface ProfileScreenProps {
  user: UserProfile;
  onUpdateUser: (updated: Partial<UserProfile>) => void;
  onLogout: () => void;
  onOpenFlutterCode: () => void;
}

export const ProfileScreen: React.FC<ProfileScreenProps> = ({
  user,
  onUpdateUser,
  onLogout,
  onOpenFlutterCode,
}) => {
  const [notifications, setNotifications] = useState(user.notificationsEnabled);
  const [biometrics, setBiometrics] = useState(user.biometricsEnabled);
  const [copiedId, setCopiedId] = useState(false);

  const toggleNotifications = () => {
    setNotifications(!notifications);
    onUpdateUser({ notificationsEnabled: !notifications });
  };

  const toggleBiometrics = () => {
    setBiometrics(!biometrics);
    onUpdateUser({ biometricsEnabled: !biometrics });
  };

  const copyId = () => {
    navigator.clipboard.writeText(user.idNumber);
    setCopiedId(true);
    setTimeout(() => setCopiedId(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#f8f9ff] text-[#0b1c30] flex flex-col font-['Inter',sans-serif]">
      <main className="max-w-2xl mx-auto px-5 py-6 w-full pb-28">
        <h1 className="text-2xl font-bold text-[#002045] mb-6">Profile</h1>

        {/* User Card */}
        <section className="bg-white rounded-2xl p-6 border border-[#e5eeff] shadow-[0_4px_16px_rgba(0,32,69,0.04)] mb-6 flex flex-col sm:flex-row items-center sm:items-start gap-5">
          <div className="relative">
            <img
              src={user.avatarUrl}
              alt={user.name}
              className="w-20 h-20 rounded-full object-cover border-2 border-[#002045]"
            />
            {user.isVerified && (
              <span className="absolute bottom-0 right-0 bg-[#006b5f] text-white p-1 rounded-full ring-2 ring-white" title="Verified RSA Citizen">
                <ShieldCheck className="w-3.5 h-3.5" />
              </span>
            )}
          </div>

          <div className="flex-1 text-center sm:text-left">
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-1">
              <h2 className="text-xl font-bold text-[#002045]">{user.name}</h2>
              {user.isVerified && (
                <span className="inline-flex items-center gap-1 bg-[#62fae3]/30 text-[#007165] text-xs font-semibold px-2.5 py-0.5 rounded-full self-center sm:self-auto">
                  <CheckCircle className="w-3 h-3" /> Verified Citizen
                </span>
              )}
            </div>

            <p className="text-xs sm:text-sm text-[#43474e]">{user.email}</p>
            <p className="text-xs text-[#74777f] mt-0.5">{user.phone}</p>

            <div className="mt-3 inline-flex items-center gap-2 bg-[#eff4ff] px-3 py-1.5 rounded-lg border border-[#d3e4fe] text-xs text-[#002045]">
              <span>ID: <strong>{user.idNumber}</strong></span>
              <button
                onClick={copyId}
                aria-label="Copy ID Number"
                className="text-[#74777f] hover:text-[#002045] transition-colors"
                title="Copy RSA ID"
              >
                {copiedId ? (
                  <Check className="w-3.5 h-3.5 text-[#006b5f]" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
              </button>
            </div>
          </div>
        </section>

        {/* Flutter Developer Export Action */}
        <section className="mb-6">
          <button
            onClick={onOpenFlutterCode}
            className="w-full bg-gradient-to-r from-[#002045] to-[#006b5f] text-white rounded-2xl p-4.5 flex items-center justify-between shadow-md hover:opacity-95 transition-all text-left group"
          >
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-white/15 flex items-center justify-center text-white">
                <Smartphone className="w-6 h-6" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-sm sm:text-base font-bold">
                    Flutter / VS Code / Android Studio
                  </h3>
                  <span className="bg-[#62fae3] text-[#002045] text-[10px] font-extrabold px-2 py-0.5 rounded-full">
                    Ready
                  </span>
                </div>
                <p className="text-xs text-[#d6e3ff] mt-0.5">
                  View Dart source code, pubspec, & emulator setup guide
                </p>
              </div>
            </div>
            <Code className="w-5 h-5 text-[#62fae3] group-hover:translate-x-1 transition-transform" />
          </button>
        </section>

        {/* Settings List */}
        <section className="bg-white rounded-2xl border border-[#e5eeff] shadow-[0_4px_16px_rgba(0,32,69,0.04)] overflow-hidden mb-6 divide-y divide-[#e5eeff]">
          {/* Notifications Toggle */}
          <div className="p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-[#eff4ff] flex items-center justify-center text-[#002045]">
                <Bell className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-[#002045]">
                  Push Notifications
                </h4>
                <p className="text-xs text-[#43474e]">
                  Receive case status and security warnings
                </p>
              </div>
            </div>
            <button
              onClick={toggleNotifications}
              className={`w-12 h-6 flex items-center rounded-full p-1 transition-colors duration-300 ${
                notifications ? 'bg-[#002045]' : 'bg-[#c4c6cf]'
              }`}
            >
              <div
                className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform duration-300 ${
                  notifications ? 'translate-x-6' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          {/* Biometrics Toggle */}
          <div className="p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-[#eff4ff] flex items-center justify-center text-[#002045]">
                <Fingerprint className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-[#002045]">
                  Biometric Login
                </h4>
                <p className="text-xs text-[#43474e]">
                  Fingerprint / Face ID authentication
                </p>
              </div>
            </div>
            <button
              onClick={toggleBiometrics}
              className={`w-12 h-6 flex items-center rounded-full p-1 transition-colors duration-300 ${
                biometrics ? 'bg-[#006b5f]' : 'bg-[#c4c6cf]'
              }`}
            >
              <div
                className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform duration-300 ${
                  biometrics ? 'translate-x-6' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          {/* POPIA & Privacy Policy */}
          <a
            href="#popia"
            onClick={(e) => {
              e.preventDefault();
              alert('Protection of Personal Information Act (POPIA) Compliant: All incident data and evidence are encrypted at rest with AES-256 and transmitted using TLS 1.3.');
            }}
            className="p-4 flex items-center justify-between hover:bg-[#f8f9ff] transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-[#eff4ff] flex items-center justify-center text-[#002045]">
                <Shield className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-[#002045]">
                  POPIA & Privacy Policy
                </h4>
                <p className="text-xs text-[#43474e]">Data handling & legal protections</p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-[#74777f]" />
          </a>

          {/* Terms & Conditions */}
          <a
            href="#terms"
            onClick={(e) => {
              e.preventDefault();
              alert('CrimeLog SA terms: False reports violate South African law under the Criminal Procedure Act 51 of 1977.');
            }}
            className="p-4 flex items-center justify-between hover:bg-[#f8f9ff] transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-[#eff4ff] flex items-center justify-center text-[#002045]">
                <FileText className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-[#002045]">
                  Terms & Conditions
                </h4>
                <p className="text-xs text-[#43474e]">Legal reporting guidelines</p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-[#74777f]" />
          </a>

          {/* FAQ & Support */}
          <a
            href="#support"
            onClick={(e) => {
              e.preventDefault();
              alert('CrimeLog SA Helpdesk: 24/7 technical hotline 0800 222 777 or email support@crimelog.co.za');
            }}
            className="p-4 flex items-center justify-between hover:bg-[#f8f9ff] transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-[#eff4ff] flex items-center justify-center text-[#002045]">
                <HelpCircle className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-[#002045]">
                  Help & FAQs
                </h4>
                <p className="text-xs text-[#43474e]">Common questions and guides</p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-[#74777f]" />
          </a>
        </section>

        {/* Logout Button */}
        <button
          onClick={onLogout}
          className="w-full bg-[#ffdad6] text-[#ba1a1a] hover:bg-[#ffb4ab] rounded-xl p-4 flex items-center justify-center gap-2 font-bold text-sm transition-colors active:scale-98 shadow-sm"
        >
          <LogOut className="w-4 h-4" />
          <span>Sign Out</span>
        </button>
      </main>
    </div>
  );
};
