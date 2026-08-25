import React, { useState } from 'react';
import { Phone, ExternalLink, Shield, Building2, Gavel, Radio, CheckCircle2 } from 'lucide-react';
import { HELP_AUTHORITIES } from '../data/mockData';

export const GetHelpScreen: React.FC = () => {
  const [calledId, setCalledId] = useState<string | null>(null);

  const handleCall = (auth: typeof HELP_AUTHORITIES[0]) => {
    setCalledId(auth.id);
    window.open(`tel:${auth.phone}`, '_self');
    setTimeout(() => {
      setCalledId(null);
    }, 3000);
  };

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'local_police':
        return <Shield className="w-6 h-6 fill-current" />;
      case 'security':
        return <Radio className="w-6 h-6" />;
      case 'account_balance':
        return <Building2 className="w-6 h-6" />;
      case 'gavel':
        return <Gavel className="w-6 h-6" />;
      default:
        return <Shield className="w-6 h-6" />;
    }
  };

  return (
    <div className="min-h-screen bg-[#f8f9ff] text-[#0b1c30] flex flex-col font-['Inter',sans-serif]">
      {/* Main Content */}
      <main className="flex-1 px-5 py-6 max-w-2xl mx-auto w-full pb-28">
        <section className="mb-6 text-center sm:text-left">
          <h1 className="text-2xl sm:text-3xl font-bold text-[#002045] mb-2 tracking-tight">
            Get Help
          </h1>
          <p className="text-sm text-[#43474e] leading-relaxed">
            Find the right authority to contact for your incident.
          </p>
        </section>

        {/* Authorities Grid */}
        <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {HELP_AUTHORITIES.map((auth) => (
            <article
              key={auth.id}
              className="bg-white rounded-2xl p-5 shadow-[0_4px_16px_rgba(0,32,69,0.04)] border border-[#c4c6cf]/30 flex flex-col h-full hover:shadow-md hover:border-[#002045]/40 transition-all duration-300"
            >
              {/* Header */}
              <div className="flex items-start gap-3.5 mb-3">
                <div
                  className={`w-12 h-12 rounded-full ${auth.badgeBg} ${auth.badgeText} flex items-center justify-center shrink-0 shadow-inner`}
                >
                  {getIcon(auth.icon)}
                </div>
                <div>
                  <h2 className="text-base font-bold text-[#002045] mb-0.5">
                    {auth.name}
                  </h2>
                  <p className="text-xs text-[#43474e] leading-tight font-medium">
                    {auth.fullName}
                  </p>
                </div>
              </div>

              {/* Description */}
              <p className="text-xs sm:text-sm text-[#43474e] mb-4 flex-1 leading-relaxed">
                {auth.description}
              </p>

              {/* Contact Buttons */}
              <div className="flex flex-col sm:flex-row gap-2 mt-auto">
                <button
                  type="button"
                  onClick={() => handleCall(auth)}
                  className={`h-11 px-4 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 flex-1 active:scale-95 transition-all shadow-sm ${auth.buttonColor}`}
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>
                    {calledId === auth.id ? `Calling ${auth.phone}...` : `Call ${auth.phone}`}
                  </span>
                </button>

                <a
                  href={auth.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-[#c4c6cf] text-[#002045] hover:bg-[#eff4ff] rounded-xl h-11 px-4 text-xs font-semibold flex items-center justify-center gap-1.5 flex-1 transition-colors active:scale-95"
                >
                  <ExternalLink className="w-3.5 h-3.5 text-[#74777f]" />
                  <span>Visit Website</span>
                </a>
              </div>
            </article>
          ))}
        </section>
      </main>
    </div>
  );
};
