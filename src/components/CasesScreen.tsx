import React, { useState } from 'react';
import { Search, Calendar, ChevronRight, Plus, FolderOpen } from 'lucide-react';
import { IncidentCase } from '../types';

interface CasesScreenProps {
  cases: IncidentCase[];
  onSelectCase: (incidentCase: IncidentCase) => void;
  onNewReport: () => void;
}

export const CasesScreen: React.FC<CasesScreenProps> = ({
  cases,
  onSelectCase,
  onNewReport,
}) => {
  const [activeFilter, setActiveFilter] = useState<'All' | 'Active' | 'Closed'>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCases = cases.filter((c) => {
    // Filter status
    const matchesFilter =
      activeFilter === 'All'
        ? true
        : activeFilter === 'Active'
        ? c.status === 'Active' || c.status === 'Under Review' || c.status === 'Pending'
        : c.status === 'Closed';

    // Search query
    const query = searchQuery.toLowerCase();
    const matchesSearch =
      c.caseNumber.toLowerCase().includes(query) ||
      c.title.toLowerCase().includes(query) ||
      c.description.toLowerCase().includes(query) ||
      c.category.toLowerCase().includes(query);

    return matchesFilter && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-[#f8f9ff] text-[#0b1c30] flex flex-col font-['Inter',sans-serif]">
      {/* Main Content */}
      <main className="max-w-2xl mx-auto px-5 py-6 w-full pb-28">
        <div className="flex justify-between items-center mb-5">
          <h1 className="text-2xl font-bold text-[#002045]">My Cases</h1>
          <button
            onClick={onNewReport}
            className="text-xs font-semibold text-white bg-[#002045] hover:bg-[#1a365d] px-3.5 py-2 rounded-full flex items-center gap-1.5 active:scale-95 transition-all shadow-sm"
          >
            <Plus className="w-4 h-4" />
            <span>New Report</span>
          </button>
        </div>

        {/* Search and Filters */}
        <section className="mb-6 space-y-3.5">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-[#74777f]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search cases by ID or keyword..."
              className="w-full h-12 pl-11 pr-4 bg-[#eff4ff] border border-[#c4c6cf]/40 rounded-full text-sm text-[#0b1c30] placeholder:text-[#74777f] focus:outline-none focus:border-[#002045] focus:ring-1 focus:ring-[#002045] transition-all"
            />
          </div>

          <div className="flex gap-2 overflow-x-auto pb-1 hide-scrollbar">
            {(['All', 'Active', 'Closed'] as const).map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                  activeFilter === filter
                    ? 'bg-[#1a365d] text-white shadow-sm'
                    : 'bg-[#e5eeff] text-[#0b1c30] hover:bg-[#dce9ff] border border-[#c4c6cf]/30'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </section>

        {/* Case List */}
        <section className="space-y-4">
          {filteredCases.length === 0 ? (
            <div className="bg-white rounded-2xl p-8 text-center border border-[#e5eeff] shadow-sm">
              <FolderOpen className="w-12 h-12 text-[#c4c6cf] mx-auto mb-3" />
              <h3 className="text-base font-bold text-[#002045] mb-1">
                No cases found
              </h3>
              <p className="text-xs text-[#43474e] mb-4">
                No incidents match your current search or filter.
              </p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setActiveFilter('All');
                }}
                className="text-xs font-semibold text-[#006b5f] hover:underline"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            filteredCases.map((item) => {
              const isClosed = item.status === 'Closed';
              const isPending = item.status === 'Pending';
              const indicatorColor = isClosed
                ? 'bg-[#74777f]'
                : isPending
                ? 'bg-[#ffb95f]'
                : 'bg-[#006b5f]';

              return (
                <article
                  key={item.id}
                  onClick={() => onSelectCase(item)}
                  className={`bg-white rounded-2xl p-5 border border-[#c4c6cf]/30 shadow-[0_4px_16px_rgba(0,32,69,0.04)] flex flex-col gap-2 hover:shadow-md hover:border-[#002045]/40 transition-all cursor-pointer relative overflow-hidden group ${
                    isClosed ? 'opacity-85' : ''
                  }`}
                >
                  {/* Left Accent Bar */}
                  <div
                    className={`absolute top-0 left-0 w-1.5 h-full ${indicatorColor}`}
                  />

                  <div className="flex justify-between items-start pl-2">
                    <div className="flex flex-col">
                      <span className="text-[11px] font-semibold text-[#74777f] uppercase tracking-wider mb-0.5">
                        Case ID: #{item.caseNumber}
                      </span>
                      <h3 className="text-base font-bold text-[#002045]">
                        {item.title}
                      </h3>
                    </div>

                    <div className="flex items-center gap-1.5 bg-[#eff4ff] px-2.5 py-1 rounded-full border border-[#d3e4fe]">
                      <span className={`w-2 h-2 rounded-full ${indicatorColor}`} />
                      <span className="text-[11px] font-semibold text-[#002045]">
                        {item.status}
                      </span>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-[#43474e] line-clamp-2 pl-2 mt-1 leading-relaxed">
                    {item.description}
                  </p>

                  <div className="flex justify-between items-center mt-3 pt-3 border-t border-[#e5eeff] pl-2">
                    <span className="text-[11px] text-[#74777f] flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {item.reportedAt}
                    </span>
                    <span className="text-xs font-semibold text-[#002045] flex items-center gap-0.5 group-hover:translate-x-0.5 transition-transform">
                      View Details
                      <ChevronRight className="w-4 h-4" />
                    </span>
                  </div>
                </article>
              );
            })
          )}
        </section>
      </main>
    </div>
  );
};
