import React, { useState } from 'react';
import { Lock, Mail, Key, LogIn, UserPlus, ShieldCheck, User, Phone, Fingerprint } from 'lucide-react';
import { UserProfile } from '../types';

interface AuthScreenProps {
  onLoginSuccess: (user: Partial<UserProfile>) => void;
}

export const AuthScreen: React.FC<AuthScreenProps> = ({ onLoginSuccess }) => {
  const [isRegisterMode, setIsRegisterMode] = useState(false);
  const [email, setEmail] = useState('alex.mercer@example.com');
  const [password, setPassword] = useState('••••••••••••');
  const [name, setName] = useState('Alex Mercer');
  const [phone, setPhone] = useState('082 555 9182');
  const [idNumber, setIdNumber] = useState('920412 5082 084');
  const [forgotSent, setForgotSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLoginSuccess({
      name: name || 'Alex Mercer',
      email: email || 'alex.mercer@example.com',
      phone: phone || '+27 82 555 9182',
      idNumber: idNumber || '920412 5082 084',
    });
  };

  return (
    <div className="min-h-screen bg-[#f8f9ff] text-[#0b1c30] flex items-center justify-center p-5 sm:p-8 font-['Inter',sans-serif]">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-[0_8px_30px_rgba(0,32,69,0.08)] border border-[#e5eeff] overflow-hidden transition-all duration-300">
        {/* Header with Lock icon */}
        <div className="p-6 sm:p-8 flex flex-col items-center border-b border-[#d3e4fe]/50 bg-gradient-to-b from-white to-[#f8f9ff]">
          <div className="w-14 h-14 rounded-2xl bg-[#eff4ff] flex items-center justify-center mb-4 text-[#002045] shadow-inner">
            <Lock className="w-8 h-8 text-[#002045]" strokeWidth={2} />
          </div>
          <h1 className="text-2xl font-bold text-[#002045] text-center">
            {isRegisterMode ? 'Create Citizen Account' : 'Secure Login'}
          </h1>
          <p className="text-sm text-[#43474e] mt-1 text-center font-normal">
            {isRegisterMode
              ? 'Join CrimeLog SA for verified incident reporting'
              : 'Welcome Back to CrimeLog SA'}
          </p>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-4">
          {isRegisterMode && (
            <>
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#0b1c30] block" htmlFor="name">
                  Full Legal Name
                </label>
                <div className="relative">
                  <User className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#74777f]" />
                  <input
                    id="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Alex Mercer"
                    className="w-full h-12 pl-10 pr-3.5 rounded-lg border border-[#c4c6cf] focus:border-[#002045] focus:ring-1 focus:ring-[#002045] bg-white text-[#0b1c30] text-sm outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#0b1c30] block" htmlFor="idNum">
                  RSA ID Number / Passport
                </label>
                <div className="relative">
                  <Fingerprint className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#74777f]" />
                  <input
                    id="idNum"
                    type="text"
                    required
                    value={idNumber}
                    onChange={(e) => setIdNumber(e.target.value)}
                    placeholder="13-digit ID number"
                    className="w-full h-12 pl-10 pr-3.5 rounded-lg border border-[#c4c6cf] focus:border-[#002045] focus:ring-1 focus:ring-[#002045] bg-white text-[#0b1c30] text-sm outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#0b1c30] block" htmlFor="phone">
                  Phone Number
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#74777f]" />
                  <input
                    id="phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. 082 123 4567"
                    className="w-full h-12 pl-10 pr-3.5 rounded-lg border border-[#c4c6cf] focus:border-[#002045] focus:ring-1 focus:ring-[#002045] bg-white text-[#0b1c30] text-sm outline-none transition-colors"
                  />
                </div>
              </div>
            </>
          )}

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-[#0b1c30] block" htmlFor="email">
              Email address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#74777f]" />
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full h-12 pl-10 pr-3.5 rounded-lg border border-[#c4c6cf] focus:border-[#002045] focus:ring-1 focus:ring-[#002045] bg-white text-[#0b1c30] text-sm outline-none transition-colors"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-[#0b1c30] block" htmlFor="password">
              Password
            </label>
            <div className="relative">
              <Key className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#74777f]" />
              <input
                id="password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full h-12 pl-10 pr-3.5 rounded-lg border border-[#c4c6cf] focus:border-[#002045] focus:ring-1 focus:ring-[#002045] bg-white text-[#0b1c30] text-sm outline-none transition-colors"
              />
            </div>
            {!isRegisterMode && (
              <div className="flex justify-end pt-1">
                <button
                  type="button"
                  onClick={() => setForgotSent(true)}
                  className="text-xs text-[#002045] hover:underline font-medium"
                >
                  {forgotSent ? 'Reset link sent to email!' : 'Forgot Password?'}
                </button>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="pt-3 space-y-3.5">
            <button
              type="submit"
              className="w-full h-12 bg-[#002045] text-white font-semibold text-sm rounded-lg shadow-md active:scale-98 transition-all flex items-center justify-center gap-2 hover:bg-[#1a365d]"
            >
              <span>{isRegisterMode ? 'Complete Registration' : 'Sign In'}</span>
              <LogIn className="w-4 h-4" />
            </button>

            <div className="relative flex items-center py-1">
              <div className="flex-grow border-t border-[#c4c6cf]" />
              <span className="flex-shrink-0 mx-3 text-[#74777f] text-xs font-medium uppercase tracking-wider">
                or
              </span>
              <div className="flex-grow border-t border-[#c4c6cf]" />
            </div>

            <button
              type="button"
              onClick={() => setIsRegisterMode(!isRegisterMode)}
              className="w-full h-12 border-2 border-[#006b5f] text-[#006b5f] font-semibold text-sm rounded-lg active:scale-98 transition-all flex items-center justify-center gap-2 hover:bg-[#006b5f] hover:text-white"
            >
              <span>
                {isRegisterMode ? 'Back to Sign In' : 'Create an Account'}
              </span>
              <UserPlus className="w-4 h-4" />
            </button>
          </div>
        </form>

        {/* Security Footer */}
        <div className="bg-[#eff4ff] p-3.5 text-center border-t border-[#d3e4fe]">
          <p className="text-xs text-[#43474e] flex items-center justify-center gap-1.5 font-medium">
            <ShieldCheck className="w-3.5 h-3.5 text-[#006b5f]" />
            Your connection is securely encrypted with 256-bit SSL.
          </p>
        </div>
      </div>
    </div>
  );
};
