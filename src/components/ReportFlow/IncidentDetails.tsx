import React, { useState } from 'react';
import { Calendar, MapPin, Locate, ArrowRight } from 'lucide-react';
import { IncidentCategory, SuspectInfo } from '../../types';

interface IncidentDetailsProps {
  category: IncidentCategory;
  onContinue: (data: {
    title: string;
    description: string;
    date: string;
    location: string;
    amountLost?: number;
    suspectInfo: SuspectInfo;
  }) => void;
  onSaveDraft?: () => void;
  initialData?: {
    title?: string;
    description?: string;
    date?: string;
    location?: string;
    amountLost?: number;
    suspectInfo?: SuspectInfo;
  };
}

export const IncidentDetails: React.FC<IncidentDetailsProps> = ({
  category,
  onContinue,
  onSaveDraft,
  initialData,
}) => {
  const [title, setTitle] = useState(
    initialData?.title || (category === 'Fraud' ? 'Suspicious Bank Call & Unauthorized Debit' : `${category} Incident`)
  );
  const [description, setDescription] = useState(
    initialData?.description ||
      'Received a suspicious communication demanding verification and credentials. Shortly after, unauthorized transactions were observed.'
  );
  const [date, setDate] = useState(
    initialData?.date || new Date().toISOString().slice(0, 16)
  );
  const [location, setLocation] = useState(
    initialData?.location || 'Rosebank, Johannesburg, GP'
  );
  const [amountLost, setAmountLost] = useState<string>(
    initialData?.amountLost ? String(initialData.amountLost) : '5000'
  );

  const [suspectPhone, setSuspectPhone] = useState(
    initialData?.suspectInfo?.phone || '083 492 1109'
  );
  const [suspectEmail, setSuspectEmail] = useState(
    initialData?.suspectInfo?.email || 'security-alert@apex-fintech-service.co.za'
  );
  const [suspectBank, setSuspectBank] = useState(
    initialData?.suspectInfo?.bankAccount || 'Standard Bank Acc 1092837461'
  );
  const [suspectUrl, setSuspectUrl] = useState(
    initialData?.suspectInfo?.websiteUrl || 'https://secure-login.fnb-verify-banking.co.za'
  );

  const handleAutoDetectLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setLocation(`Lat: ${pos.coords.latitude.toFixed(4)}, Long: ${pos.coords.longitude.toFixed(4)} (Sandton, JHB)`);
        },
        () => {
          setLocation('Cape Town CBD, Western Cape');
        }
      );
    } else {
      setLocation('Durban Central, KwaZulu-Natal');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onContinue({
      title,
      description,
      date,
      location,
      amountLost: amountLost ? parseFloat(amountLost) : undefined,
      suspectInfo: {
        phone: suspectPhone || undefined,
        email: suspectEmail || undefined,
        bankAccount: suspectBank || undefined,
        websiteUrl: suspectUrl || undefined,
      },
    });
  };

  return (
    <div className="min-h-screen bg-[#f8f9ff] text-[#0b1c30] flex flex-col font-['Inter',sans-serif]">
      <main className="flex-1 w-full max-w-2xl mx-auto px-5 py-6 pb-28">
        {/* Progress Indicator */}
        <div className="w-full flex flex-col gap-1.5 mb-6">
          <div className="flex justify-between items-center text-xs font-semibold text-[#43474e]">
            <span>Step 2 of 3</span>
            <span className="text-[#002045]">Details ({category})</span>
          </div>
          <div className="w-full bg-[#d3e4fe] rounded-full h-1.5 overflow-hidden">
            <div className="bg-[#002045] h-1.5 rounded-full w-2/3 transition-all duration-500" />
          </div>
        </div>

        {/* Form Container */}
        <form
          onSubmit={handleSubmit}
          className="space-y-6 bg-white p-5 sm:p-7 rounded-2xl shadow-[0_4px_16px_rgba(0,32,69,0.06)] border border-[#e5eeff]"
        >
          {/* Primary Details Section */}
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-[#002045]">Primary Details</h2>

            <div>
              <label
                className="block text-xs font-semibold text-[#0b1c30] mb-1.5"
                htmlFor="incident_title"
              >
                Incident Title
              </label>
              <input
                id="incident_title"
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Suspicious Bank Call"
                className="w-full h-12 px-4 rounded-lg border border-[#c4c6cf] bg-white text-sm text-[#0b1c30] placeholder:text-[#c4c6cf] focus:border-[#002045] focus:ring-1 focus:ring-[#002045] outline-none transition-colors"
              />
            </div>

            <div>
              <label
                className="block text-xs font-semibold text-[#0b1c30] mb-1.5"
                htmlFor="description"
              >
                Description
              </label>
              <textarea
                id="description"
                required
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Provide as much detail as possible about what happened..."
                className="w-full p-4 rounded-lg border border-[#c4c6cf] bg-white text-sm text-[#0b1c30] placeholder:text-[#c4c6cf] focus:border-[#002045] focus:ring-1 focus:ring-[#002045] outline-none transition-colors resize-y leading-relaxed"
              />
            </div>
          </div>

          {/* Time & Location Section */}
          <div className="space-y-4 border-t border-[#e5eeff] pt-6">
            <h2 className="text-lg font-bold text-[#002045]">Time & Location</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  className="block text-xs font-semibold text-[#0b1c30] mb-1.5"
                  htmlFor="datetime"
                >
                  Date & Time
                </label>
                <div className="relative">
                  <Calendar className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#74777f] pointer-events-none" />
                  <input
                    id="datetime"
                    type="datetime-local"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full h-12 pl-10 pr-3.5 rounded-lg border border-[#c4c6cf] bg-white text-sm text-[#0b1c30] focus:border-[#002045] focus:ring-1 focus:ring-[#002045] outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label
                  className="block text-xs font-semibold text-[#0b1c30] mb-1.5"
                  htmlFor="location"
                >
                  Location
                </label>
                <div className="relative flex items-center">
                  <MapPin className="w-4 h-4 absolute left-3.5 text-[#74777f] pointer-events-none" />
                  <input
                    id="location"
                    type="text"
                    required
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Search or auto-detect"
                    className="w-full h-12 pl-10 pr-12 rounded-lg border border-[#c4c6cf] bg-white text-sm text-[#0b1c30] placeholder:text-[#c4c6cf] focus:border-[#002045] focus:ring-1 focus:ring-[#002045] outline-none transition-colors"
                  />
                  <button
                    type="button"
                    onClick={handleAutoDetectLocation}
                    aria-label="Auto-detect location"
                    className="absolute right-2 p-1.5 text-[#002045] hover:bg-[#eff4ff] rounded-md transition-colors"
                    title="Detect Current Location"
                  >
                    <Locate className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Financial Impact */}
          <div className="space-y-4 border-t border-[#e5eeff] pt-6">
            <h2 className="text-lg font-bold text-[#002045]">Financial Impact</h2>
            <div>
              <label
                className="block text-xs font-semibold text-[#0b1c30] mb-1.5"
                htmlFor="amount"
              >
                Amount Lost in ZAR (Optional)
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#0b1c30] font-bold text-sm">
                  R
                </span>
                <input
                  id="amount"
                  type="number"
                  min="0"
                  step="0.01"
                  value={amountLost}
                  onChange={(e) => setAmountLost(e.target.value)}
                  placeholder="0.00"
                  className="w-full h-12 pl-9 pr-4 rounded-lg border border-[#c4c6cf] bg-white text-sm text-[#0b1c30] placeholder:text-[#c4c6cf] focus:border-[#002045] focus:ring-1 focus:ring-[#002045] outline-none transition-colors font-medium"
                />
              </div>
            </div>
          </div>

          {/* Suspect Information */}
          <div className="space-y-4 border-t border-[#e5eeff] pt-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-[#002045]">Suspect Information</h2>
              <span className="text-[11px] font-semibold text-[#43474e] bg-[#eff4ff] px-2.5 py-1 rounded-full">
                Optional
              </span>
            </div>
            <p className="text-xs text-[#43474e] -mt-2">
              Provide any details you have regarding phone, bank account, email, or URL.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#0b1c30] mb-1.5" htmlFor="suspect_phone">
                  Phone Number
                </label>
                <input
                  id="suspect_phone"
                  type="tel"
                  value={suspectPhone}
                  onChange={(e) => setSuspectPhone(e.target.value)}
                  placeholder="e.g. 082 123 4567"
                  className="w-full h-12 px-4 rounded-lg border border-[#c4c6cf] bg-white text-sm text-[#0b1c30] placeholder:text-[#c4c6cf] focus:border-[#002045] focus:ring-1 focus:ring-[#002045] outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#0b1c30] mb-1.5" htmlFor="suspect_email">
                  Email Address
                </label>
                <input
                  id="suspect_email"
                  type="email"
                  value={suspectEmail}
                  onChange={(e) => setSuspectEmail(e.target.value)}
                  placeholder="e.g. scammer@example.co.za"
                  className="w-full h-12 px-4 rounded-lg border border-[#c4c6cf] bg-white text-sm text-[#0b1c30] placeholder:text-[#c4c6cf] focus:border-[#002045] focus:ring-1 focus:ring-[#002045] outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#0b1c30] mb-1.5" htmlFor="suspect_bank">
                  Bank Account / Branch
                </label>
                <input
                  id="suspect_bank"
                  type="text"
                  value={suspectBank}
                  onChange={(e) => setSuspectBank(e.target.value)}
                  placeholder="Account Number or bank details"
                  className="w-full h-12 px-4 rounded-lg border border-[#c4c6cf] bg-white text-sm text-[#0b1c30] placeholder:text-[#c4c6cf] focus:border-[#002045] focus:ring-1 focus:ring-[#002045] outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#0b1c30] mb-1.5" htmlFor="suspect_url">
                  Website URL
                </label>
                <input
                  id="suspect_url"
                  type="url"
                  value={suspectUrl}
                  onChange={(e) => setSuspectUrl(e.target.value)}
                  placeholder="https://"
                  className="w-full h-12 px-4 rounded-lg border border-[#c4c6cf] bg-white text-sm text-[#0b1c30] placeholder:text-[#c4c6cf] focus:border-[#002045] focus:ring-1 focus:ring-[#002045] outline-none transition-colors"
                />
              </div>
            </div>
          </div>

          {/* Sticky Bottom Actions */}
          <div className="pt-4 flex items-center justify-between gap-3">
            {onSaveDraft && (
              <button
                type="button"
                onClick={onSaveDraft}
                className="px-5 py-3 h-12 rounded-full border border-[#006b5f] text-[#006b5f] font-semibold text-xs hover:bg-[#eff4ff] transition-all"
              >
                Save Draft
              </button>
            )}
            <button
              type="submit"
              className="flex-1 sm:flex-none sm:min-w-[200px] px-6 py-3 h-12 rounded-full bg-[#002045] text-white font-semibold text-sm hover:bg-[#1a365d] active:scale-98 transition-all shadow-md flex items-center justify-center gap-2 ml-auto"
            >
              <span>Continue to Evidence</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </form>
      </main>
    </div>
  );
};
