import React, { useState } from 'react';
import {
  Search,
  Phone,
  Mail,
  Building2,
  Globe,
  CheckCircle2,
  AlertTriangle,
  AlertOctagon,
  ShieldCheck,
  PlusCircle,
} from 'lucide-react';
import { ScamCheckItem } from '../types';
import { MOCK_SCAM_DATABASE } from '../data/mockData';

interface ScamCheckerScreenProps {
  onReportSuspicious?: (query: string, type: string) => void;
}

export const ScamCheckerScreen: React.FC<ScamCheckerScreenProps> = ({
  onReportSuspicious,
}) => {
  const [query, setQuery] = useState('');
  const [activeType, setActiveType] = useState<'all' | 'phone' | 'email' | 'bank' | 'website'>('phone');
  const [searchResult, setSearchResult] = useState<ScamCheckItem | null>(null);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!query.trim()) return;

    setHasSearched(true);
    const cleanQuery = query.trim().toLowerCase();

    // Check database
    const matched = MOCK_SCAM_DATABASE.find(
      (item) =>
        item.identifier.toLowerCase().includes(cleanQuery) ||
        cleanQuery.includes(item.identifier.toLowerCase())
    );

    if (matched) {
      setSearchResult(matched);
    } else {
      // Dynamic simulated result based on query length/pattern
      if (cleanQuery.includes('scam') || cleanQuery.includes('fake') || cleanQuery.includes('071') || cleanQuery.includes('claim')) {
        setSearchResult({
          id: `scam-dyn-${Date.now()}`,
          queryType: activeType === 'all' ? 'phone' : activeType,
          identifier: query.trim(),
          riskLevel: 'caution',
          reportCount: 3,
          title: 'Caution - Flagged Suspicious',
          description: '3 community reports registered in the past 14 days.',
          lastReported: 'Yesterday',
          category: 'Suspicious Activity',
        });
      } else {
        setSearchResult({
          id: `scam-safe-${Date.now()}`,
          queryType: activeType === 'all' ? 'phone' : activeType,
          identifier: query.trim(),
          riskLevel: 'low',
          reportCount: 0,
          title: 'Low Risk',
          description: 'No community reports found in the CrimeLog SA database.',
          category: 'Clear Record',
        });
      }
    }
  };

  const handleQuickSample = (sampleText: string, type: 'phone' | 'email' | 'bank' | 'website') => {
    setQuery(sampleText);
    setActiveType(type);
    setHasSearched(true);
    const matched = MOCK_SCAM_DATABASE.find((item) => item.identifier === sampleText);
    if (matched) setSearchResult(matched);
  };

  return (
    <div className="min-h-screen bg-[#f8f9ff] text-[#0b1c30] flex flex-col font-['Inter',sans-serif]">
      <main className="flex-1 flex flex-col px-5 pt-6 pb-28 max-w-2xl mx-auto w-full">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl sm:text-3xl font-bold text-[#002045] mb-2 tracking-tight">
            Scam Checker
          </h1>
          <p className="text-sm text-[#43474e] leading-relaxed">
            Check a phone number, email, bank account, or website against community reports.
          </p>
        </div>

        {/* Search Input Area */}
        <div className="bg-white rounded-2xl shadow-[0_4px_16px_rgba(0,32,69,0.06)] p-4 sm:p-5 mb-6 border border-[#e5eeff]">
          <form onSubmit={handleSearch} className="relative mb-3 flex items-center">
            <Search className="w-4 h-4 absolute left-4 text-[#74777f]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Enter number, email, URL, account..."
              className="w-full h-12 pl-11 pr-24 bg-[#f8f9ff] rounded-xl border border-[#c4c6cf]/50 focus:border-[#002045] focus:ring-1 focus:ring-[#002045] outline-none text-sm text-[#0b1c30] placeholder:text-[#74777f] transition-all font-medium"
            />
            <button
              type="submit"
              className="absolute right-1.5 bg-[#002045] hover:bg-[#1a365d] text-white px-4 py-2 rounded-lg text-xs font-semibold active:scale-95 transition-all shadow-sm"
            >
              Check
            </button>
          </form>

          {/* Quick Filters */}
          <div className="flex gap-2 overflow-x-auto pb-1 hide-scrollbar">
            {[
              { id: 'phone', label: 'Phone', icon: <Phone className="w-3.5 h-3.5" /> },
              { id: 'email', label: 'Email', icon: <Mail className="w-3.5 h-3.5" /> },
              { id: 'bank', label: 'Bank', icon: <Building2 className="w-3.5 h-3.5" /> },
              { id: 'website', label: 'Website', icon: <Globe className="w-3.5 h-3.5" /> },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveType(tab.id as any)}
                className={`flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                  activeType === tab.id
                    ? 'bg-[#eff4ff] text-[#002045] border border-[#002045] font-semibold'
                    : 'bg-[#e5eeff] text-[#43474e] border border-[#c4c6cf]/30 hover:bg-[#dce9ff]'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Quick Example Triggers */}
        <div className="mb-6">
          <span className="text-[11px] font-semibold text-[#74777f] uppercase tracking-wider block mb-2">
            Try Sample Checks:
          </span>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => handleQuickSample('071 902 4431', 'phone')}
              className="text-xs bg-white px-3 py-1.5 rounded-lg border border-[#c4c6cf]/40 text-[#002045] hover:border-[#002045] transition-all font-mono"
            >
              📞 071 902 4431 (SARS scam)
            </button>
            <button
              onClick={() => handleQuickSample('security-alert@apex-fintech-service.co.za', 'email')}
              className="text-xs bg-white px-3 py-1.5 rounded-lg border border-[#c4c6cf]/40 text-[#002045] hover:border-[#002045] transition-all font-mono"
            >
              ✉️ security-alert@apex...
            </button>
            <button
              onClick={() => handleQuickSample('082 555 0100', 'phone')}
              className="text-xs bg-white px-3 py-1.5 rounded-lg border border-[#c4c6cf]/40 text-[#002045] hover:border-[#002045] transition-all font-mono"
            >
              ✅ 082 555 0100 (Safe)
            </button>
          </div>
        </div>

        {/* Dynamic Search Results */}
        {hasSearched && searchResult && (
          <div className="mb-8 animate-fade-in">
            <h3 className="text-sm font-bold text-[#002045] mb-2 uppercase tracking-wider">
              Verification Result
            </h3>

            {searchResult.riskLevel === 'high' && (
              <div className="bg-red-50 border-2 border-red-200 rounded-2xl p-5 flex items-start gap-4 relative overflow-hidden shadow-sm">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ba1a1a]" />
                <div className="bg-red-100 text-[#ba1a1a] p-2.5 rounded-full flex-shrink-0">
                  <AlertOctagon className="w-6 h-6 fill-red-100" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h4 className="text-base font-bold text-red-950">
                      High Community Reports
                    </h4>
                    <span className="text-xs font-bold text-white bg-[#ba1a1a] px-2.5 py-0.5 rounded-full">
                      {searchResult.reportCount}+ Reports
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-red-900 mt-1 leading-relaxed">
                    {searchResult.description}
                  </p>
                  <div className="mt-3 pt-2 border-t border-red-200 flex items-center justify-between text-xs text-red-800">
                    <span>Category: <strong>{searchResult.category}</strong></span>
                    <span>Last reported: {searchResult.lastReported || 'Recently'}</span>
                  </div>
                </div>
              </div>
            )}

            {searchResult.riskLevel === 'caution' && (
              <div className="bg-amber-50 border-2 border-amber-200 rounded-2xl p-5 flex items-start gap-4 relative overflow-hidden shadow-sm">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#dd8d00]" />
                <div className="bg-amber-100 text-[#dd8d00] p-2.5 rounded-full flex-shrink-0">
                  <AlertTriangle className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h4 className="text-base font-bold text-amber-950">Caution</h4>
                    <span className="text-xs font-bold text-amber-900 bg-amber-200 px-2.5 py-0.5 rounded-full">
                      {searchResult.reportCount} Reports
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-amber-900 mt-1 leading-relaxed">
                    {searchResult.description}
                  </p>
                  <div className="mt-3 pt-2 border-t border-amber-200 flex items-center justify-between text-xs text-amber-800">
                    <span>Category: <strong>{searchResult.category}</strong></span>
                    <span>Status: Under review</span>
                  </div>
                </div>
              </div>
            )}

            {searchResult.riskLevel === 'low' && (
              <div className="bg-[#eff4ff] border-2 border-[#adc7f7] rounded-2xl p-5 flex items-start gap-4 relative overflow-hidden shadow-sm">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#006b5f]" />
                <div className="bg-[#62fae3]/30 text-[#006b5f] p-2.5 rounded-full flex-shrink-0">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h4 className="text-base font-bold text-[#002045]">Low Risk</h4>
                    <span className="text-xs font-bold text-[#007165] bg-[#62fae3] px-2.5 py-0.5 rounded-full">
                      Clean Record
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#43474e] mt-1 leading-relaxed">
                    No community reports found. Always exercise standard vigilance.
                  </p>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Static Showcase Results (from mockup) */}
        <h3 className="text-base font-bold text-[#002045] mb-3">Example Results</h3>
        <div className="space-y-3 mb-6">
          {/* Low Risk */}
          <div className="bg-[#eff4ff] border border-[#d3e4fe] rounded-2xl p-4 flex items-start gap-3.5 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#1a365d]" />
            <div className="bg-[#d3e4fe] text-[#002045] p-2 rounded-full flex-shrink-0">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm sm:text-base font-bold text-[#002045]">Low Risk</h4>
              <p className="text-xs sm:text-sm text-[#43474e] mt-0.5">
                No community reports found.
              </p>
            </div>
          </div>

          {/* Caution */}
          <div className="bg-orange-50 border border-orange-200 rounded-2xl p-4 flex items-start gap-3.5 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-orange-500" />
            <div className="bg-orange-100 text-orange-700 p-2 rounded-full flex-shrink-0">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm sm:text-base font-bold text-orange-950">Caution</h4>
              <p className="text-xs sm:text-sm text-orange-800 mt-0.5">
                2 reports found in the last 30 days.
              </p>
            </div>
          </div>

          {/* High Reports */}
          <div className="bg-red-50 border border-red-200 rounded-2xl p-4 flex items-start gap-3.5 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-red-600" />
            <div className="bg-red-100 text-red-700 p-2 rounded-full flex-shrink-0">
              <AlertOctagon className="w-5 h-5 fill-red-100" />
            </div>
            <div>
              <h4 className="text-sm sm:text-base font-bold text-red-950">
                High Community Reports
              </h4>
              <p className="text-xs sm:text-sm text-red-800 mt-0.5">
                50+ users reported this as suspicious.
              </p>
            </div>
          </div>
        </div>

        <p className="text-[11px] text-[#74777f] text-center mt-auto font-medium">
          Results are based on encrypted user reports and SABRIC intelligence. Always exercise caution.
        </p>
      </main>
    </div>
  );
};
