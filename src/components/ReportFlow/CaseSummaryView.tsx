import React, { useState } from 'react';
import {
  X,
  Info,
  Paperclip,
  History,
  CheckCircle2,
  Clock,
  Download,
  Share2,
  ZoomIn,
  PlusCircle,
  ShieldCheck,
} from 'lucide-react';
import { IncidentCase } from '../../types';

interface CaseSummaryViewProps {
  incidentCase: IncidentCase;
  onDone: () => void;
  onClose: () => void;
  onAddEvidence?: () => void;
}

export const CaseSummaryView: React.FC<CaseSummaryViewProps> = ({
  incidentCase,
  onDone,
  onClose,
  onAddEvidence,
}) => {
  const [selectedPreviewImg, setSelectedPreviewImg] = useState<string | null>(null);
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  const handleDownloadPDF = () => {
    setDownloadSuccess(true);
    setTimeout(() => {
      setDownloadSuccess(false);
    }, 2500);
  };

  return (
    <div className="min-h-screen bg-[#f8f9ff] text-[#0b1c30] flex flex-col font-['Inter',sans-serif]">
      {/* Top Bar with Done action */}
      <header className="bg-white text-[#002045] sticky top-0 w-full h-14 z-40 flex items-center justify-between px-5 border-b border-[#e5eeff] shadow-sm">
        <button
          onClick={onClose}
          aria-label="Close summary"
          className="p-2 -ml-2 rounded-full hover:bg-[#eff4ff] active:scale-95 text-[#74777f] transition-all"
        >
          <X className="w-5 h-5" />
        </button>
        <span className="font-bold text-base sm:text-lg text-[#002045]">
          Case Summary
        </span>
        <button
          onClick={onDone}
          className="text-xs font-bold text-white bg-[#1a365d] hover:bg-[#002045] px-4 py-2 rounded-full transition-all active:scale-95 shadow-sm"
        >
          Done
        </button>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-2xl mx-auto px-5 py-6 pb-24">
        {/* Case ID & Status Header */}
        <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-center sm:text-left">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#002045] tracking-tight">
              Case ID: #{incidentCase.caseNumber}
            </h1>
            <p className="text-xs sm:text-sm text-[#43474e] mt-0.5">
              Reported on {incidentCase.reportedAt}
            </p>
          </div>
          <div className="inline-flex items-center justify-center gap-1.5 bg-[#eff4ff] px-4 py-1.5 rounded-full border border-[#d3e4fe] self-center sm:self-auto">
            <span className="w-2 h-2 rounded-full bg-[#ffb95f] animate-pulse" />
            <span className="text-xs font-semibold text-[#002045]">
              {incidentCase.status}
            </span>
          </div>
        </div>

        {/* Document Container Card */}
        <div className="bg-white rounded-2xl shadow-[0_4px_24px_rgba(0,32,69,0.06)] border border-[#e5eeff] overflow-hidden mb-6">
          {/* Section 1: Details */}
          <section className="p-5 sm:p-6 border-b border-[#e5eeff]">
            <h2 className="text-base font-bold text-[#002045] mb-4 flex items-center gap-2">
              <Info className="w-5 h-5 text-[#1a365d]" />
              <span>Incident Details</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <span className="text-[11px] font-semibold text-[#74777f] uppercase tracking-wider block mb-1">
                  Incident Type
                </span>
                <div className="text-sm font-semibold text-[#0b1c30]">
                  {incidentCase.title} ({incidentCase.category})
                </div>
              </div>

              <div>
                <span className="text-[11px] font-semibold text-[#74777f] uppercase tracking-wider block mb-1">
                  Date & Time of Occurrence
                </span>
                <div className="text-sm font-medium text-[#0b1c30]">
                  {new Date(incidentCase.date).toLocaleString('en-ZA', {
                    dateStyle: 'medium',
                    timeStyle: 'short',
                  })} SAST
                </div>
              </div>

              {incidentCase.amountLost !== undefined && incidentCase.amountLost > 0 && (
                <div>
                  <span className="text-[11px] font-semibold text-[#74777f] uppercase tracking-wider block mb-1">
                    Financial Loss
                  </span>
                  <div className="text-sm font-bold text-[#ba1a1a]">
                    R {incidentCase.amountLost.toLocaleString()}
                  </div>
                </div>
              )}

              <div>
                <span className="text-[11px] font-semibold text-[#74777f] uppercase tracking-wider block mb-1">
                  Location
                </span>
                <div className="text-sm font-medium text-[#0b1c30]">
                  {incidentCase.location}
                </div>
              </div>

              <div className="sm:col-span-2">
                <span className="text-[11px] font-semibold text-[#74777f] uppercase tracking-wider block mb-1.5">
                  Description Provided
                </span>
                <p className="text-sm text-[#0b1c30] bg-[#f8f9ff] p-4 rounded-xl border border-[#d3e4fe]/60 leading-relaxed font-normal">
                  {incidentCase.description}
                </p>
              </div>

              {/* Suspect details if present */}
              {incidentCase.suspectInfo && (
                <div className="sm:col-span-2 pt-2">
                  <span className="text-[11px] font-semibold text-[#74777f] uppercase tracking-wider block mb-2">
                    Flagged Suspect Metadata
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs bg-[#eff4ff] p-3 rounded-lg border border-[#d3e4fe]">
                    {incidentCase.suspectInfo.phone && (
                      <div>
                        <strong className="text-[#002045]">Phone:</strong> {incidentCase.suspectInfo.phone}
                      </div>
                    )}
                    {incidentCase.suspectInfo.email && (
                      <div>
                        <strong className="text-[#002045]">Email:</strong> {incidentCase.suspectInfo.email}
                      </div>
                    )}
                    {incidentCase.suspectInfo.bankAccount && (
                      <div>
                        <strong className="text-[#002045]">Account:</strong> {incidentCase.suspectInfo.bankAccount}
                      </div>
                    )}
                    {incidentCase.suspectInfo.websiteUrl && (
                      <div className="truncate">
                        <strong className="text-[#002045]">URL:</strong> {incidentCase.suspectInfo.websiteUrl}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </section>

          {/* Section 2: Attached Evidence */}
          <section className="p-5 sm:p-6 border-b border-[#e5eeff] bg-[#f8f9ff]/70">
            <h2 className="text-base font-bold text-[#002045] mb-4 flex items-center gap-2">
              <Paperclip className="w-5 h-5 text-[#1a365d]" />
              <span>Attached Evidence</span>
            </h2>

            <div className="flex overflow-x-auto gap-4 pb-2 hide-scrollbar">
              {incidentCase.evidence.map((ev, i) => (
                <div
                  key={ev.id || i}
                  onClick={() => ev.url && setSelectedPreviewImg(ev.url)}
                  className="shrink-0 relative group cursor-pointer"
                >
                  <div className="w-32 h-32 rounded-xl bg-white border border-[#c4c6cf]/40 shadow-sm overflow-hidden flex flex-col items-center justify-center p-2 group-hover:border-[#002045] transition-all">
                    {ev.url ? (
                      <img
                        src={ev.url}
                        alt={ev.name}
                        className="w-full h-full object-cover rounded-lg"
                      />
                    ) : (
                      <div className="flex flex-col items-center justify-center text-center p-2">
                        <Paperclip className="w-8 h-8 text-[#002045] mb-1" />
                        <span className="text-[11px] font-semibold text-[#002045] truncate max-w-[100px]">
                          {ev.name}
                        </span>
                        <span className="text-[9px] text-[#74777f]">{ev.size}</span>
                      </div>
                    )}
                  </div>
                  {ev.url && (
                    <div className="absolute bottom-2 right-2 bg-[#002045]/80 rounded-full p-1 text-white shadow">
                      <ZoomIn className="w-3.5 h-3.5" />
                    </div>
                  )}
                </div>
              ))}

              {/* Add More Evidence action */}
              {onAddEvidence && (
                <button
                  onClick={onAddEvidence}
                  className="shrink-0 w-32 h-32 rounded-xl border-2 border-dashed border-[#c4c6cf] flex flex-col items-center justify-center gap-1.5 text-[#43474e] hover:bg-white hover:border-[#002045] transition-all"
                >
                  <PlusCircle className="w-6 h-6 text-[#002045]" />
                  <span className="text-xs font-semibold">Add More</span>
                </button>
              )}
            </div>
          </section>

          {/* Section 3: Case Timeline */}
          <section className="p-5 sm:p-6">
            <h2 className="text-base font-bold text-[#002045] mb-5 flex items-center gap-2">
              <History className="w-5 h-5 text-[#1a365d]" />
              <span>Case Timeline</span>
            </h2>

            <div className="relative pl-6 space-y-6 before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-0.5 before:bg-gradient-to-b before:from-[#002045] before:via-[#c4c6cf] before:to-transparent">
              {incidentCase.timeline.map((event, index) => {
                const isComplete = event.status === 'completed';
                const isCurrent = event.status === 'current';
                return (
                  <div key={index} className="relative flex items-start gap-3.5">
                    <div
                      className={`absolute -left-[29px] flex items-center justify-center w-6 h-6 rounded-full ring-4 ring-white ${
                        isComplete
                          ? 'bg-[#002045] text-white'
                          : isCurrent
                          ? 'bg-[#eff4ff] border-2 border-[#ffb95f]'
                          : 'bg-[#eff4ff] border border-[#c4c6cf]'
                      }`}
                    >
                      {isComplete ? (
                        <CheckCircle2 className="w-3.5 h-3.5 fill-white text-[#002045]" />
                      ) : isCurrent ? (
                        <div className="w-2 h-2 rounded-full bg-[#ffb95f] animate-pulse" />
                      ) : (
                        <Clock className="w-3 h-3 text-[#74777f]" />
                      )}
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-[#0b1c30]">
                        {event.title}
                      </h3>
                      <p
                        className={`text-xs mt-0.5 ${
                          isCurrent
                            ? 'text-[#ffb95f] font-semibold'
                            : 'text-[#43474e]'
                        }`}
                      >
                        {event.time}
                      </p>
                      {event.description && (
                        <p className="text-xs text-[#74777f] mt-1">
                          {event.description}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </div>

        {/* Action Button: PDF Download */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            onClick={handleDownloadPDF}
            className="w-full sm:w-auto flex items-center justify-center gap-2 text-xs sm:text-sm font-semibold text-[#002045] hover:bg-white bg-[#eff4ff] border border-[#c4c6cf]/40 px-6 py-3 rounded-full transition-all active:scale-98 shadow-sm"
          >
            {downloadSuccess ? (
              <>
                <ShieldCheck className="w-4 h-4 text-[#006b5f]" />
                <span className="text-[#006b5f]">Official PDF Generated & Downloaded!</span>
              </>
            ) : (
              <>
                <Download className="w-4 h-4" />
                <span>Download PDF Summary</span>
              </>
            )}
          </button>
        </div>
      </main>

      {/* Image Preview Modal */}
      {selectedPreviewImg && (
        <div
          onClick={() => setSelectedPreviewImg(null)}
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        >
          <div className="relative max-w-2xl max-h-[85vh] bg-white rounded-2xl overflow-hidden shadow-2xl p-2">
            <button
              onClick={() => setSelectedPreviewImg(null)}
              className="absolute top-4 right-4 bg-black/60 text-white rounded-full p-2 hover:bg-black transition-all"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={selectedPreviewImg}
              alt="Evidence preview"
              className="w-full h-auto max-h-[75vh] object-contain rounded-xl"
            />
          </div>
        </div>
      )}
    </div>
  );
};
