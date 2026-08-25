import React, { useState } from 'react';
import { UploadCloud, FileText, Receipt, Image as ImageIcon, X, Send, Save, CheckCircle2 } from 'lucide-react';
import { EvidenceItem } from '../../types';

interface EvidenceUploadProps {
  initialEvidence?: EvidenceItem[];
  onSubmitReport: (evidence: EvidenceItem[]) => void;
  onSaveDraft?: () => void;
  onBack: () => void;
}

export const EvidenceUpload: React.FC<EvidenceUploadProps> = ({
  initialEvidence,
  onSubmitReport,
  onSaveDraft,
  onBack,
}) => {
  const [evidenceList, setEvidenceList] = useState<EvidenceItem[]>(
    initialEvidence && initialEvidence.length > 0
      ? initialEvidence
      : [
          {
            id: 'ev-1',
            name: 'IMG_9823.jpg',
            size: '2.4 MB',
            type: 'image',
            progress: 100,
            url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAUHUV8KLfw5RgSNrMLlcPtqXavos_wynKJjfW8CiLbmcvDexd7zokrdd_tmBN9vIn-WzA3Ob3sP2FA-vXHgnenqMPvIJVPacCnaD0V7bThrdrsGO2S91ybj4B5WHfo3iqVXQyHcpkqhoZ7ndCJWhS3TvEzr2GGbluMQVtDAhP8VII8pY7MX2KLHrcjjibJy5EnfuFyxRXuHFny_U8SN9GK1NOnW3DGK4zzRodP8KrD3ntYvvayYVfIxQ',
            status: 'complete',
          },
          {
            id: 'ev-2',
            name: 'Bank_Statement.pdf',
            size: '1.1 MB',
            type: 'pdf',
            progress: 65,
            status: 'uploading',
          },
          {
            id: 'ev-3',
            name: 'Repair_Invoice.pdf',
            size: '0.5 MB',
            type: 'receipt',
            progress: 20,
            status: 'uploading',
          },
        ]
  );

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;
    const files: File[] = Array.from(e.target.files);

    const newItems: EvidenceItem[] = files.map((file, index) => {
      const isImg = file.type.startsWith('image/');
      return {
        id: `ev-new-${Date.now()}-${index}`,
        name: file.name,
        size: `${(file.size / (1024 * 1024)).toFixed(1)} MB`,
        type: isImg ? 'image' : file.name.includes('invoice') ? 'receipt' : 'pdf',
        progress: 100,
        url: isImg ? URL.createObjectURL(file) : undefined,
        status: 'complete',
      };
    });

    setEvidenceList((prev) => [...prev, ...newItems]);
  };

  const handleRemove = (id: string) => {
    setEvidenceList((prev) => prev.filter((item) => item.id !== id));
  };

  const handleSubmit = () => {
    setIsSubmitting(true);
    // Simulate finalizing uploads
    const completeList: EvidenceItem[] = evidenceList.map((item) => ({
      ...item,
      progress: 100,
      status: 'complete',
    }));

    setTimeout(() => {
      setIsSubmitting(false);
      onSubmitReport(completeList);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-[#f8f9ff] text-[#0b1c30] flex flex-col font-['Inter',sans-serif]">
      <main className="flex-1 px-5 md:px-8 py-6 max-w-2xl mx-auto w-full pb-28 flex flex-col gap-6">
        {/* Progress Indicator */}
        <section className="flex flex-col gap-1.5">
          <div className="flex justify-between items-center text-xs font-semibold text-[#43474e]">
            <span>Step 3 of 3</span>
            <span className="text-[#002045]">Evidence Vault</span>
          </div>
          <div className="w-full bg-[#d3e4fe] rounded-full h-1.5 overflow-hidden">
            <div className="bg-[#002045] h-1.5 rounded-full w-full" />
          </div>
        </section>

        {/* Instructions */}
        <section>
          <p className="text-sm text-[#43474e] leading-relaxed">
            Upload clear photos, documents, or screenshots related to the incident. Maximum file size is 10MB per item.
          </p>
        </section>

        {/* Dropzone Area */}
        <label
          htmlFor="evidence-file-input"
          className="border-2 border-dashed border-[#c4c6cf] hover:border-[#002045] rounded-2xl bg-white p-8 flex flex-col items-center justify-center gap-3 hover:bg-[#eff4ff]/60 transition-all cursor-pointer shadow-sm text-center"
        >
          <div className="w-14 h-14 rounded-full bg-[#eff4ff] flex items-center justify-center text-[#002045]">
            <UploadCloud className="w-8 h-8 text-[#002045]" />
          </div>
          <div>
            <h3 className="text-base font-bold text-[#002045] mb-0.5">
              Tap to Add Files
            </h3>
            <p className="text-xs text-[#43474e]">or drag and drop here</p>
            <p className="text-[11px] text-[#74777f] mt-1 font-medium">
              Photos, Documents, Receipts
            </p>
          </div>
          <input
            id="evidence-file-input"
            type="file"
            multiple
            onChange={handleFileUpload}
            className="hidden"
          />
        </label>

        {/* Uploaded Items List */}
        <section className="flex flex-col gap-3">
          <h3 className="text-base font-bold text-[#002045]">
            Uploaded Items ({evidenceList.length})
          </h3>

          <div className="space-y-3">
            {evidenceList.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-xl p-3.5 flex gap-3.5 items-center shadow-[0_2px_8px_rgba(0,32,69,0.04)] border border-[#e5eeff] relative overflow-hidden"
              >
                {/* Thumbnail / Icon preview */}
                <div className="w-14 h-14 rounded-lg bg-[#eff4ff] flex-shrink-0 flex items-center justify-center overflow-hidden border border-[#c4c6cf]/20">
                  {item.url ? (
                    <img
                      src={item.url}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  ) : item.type === 'receipt' ? (
                    <Receipt className="w-6 h-6 text-[#002045]" />
                  ) : (
                    <FileText className="w-6 h-6 text-[#002045]" />
                  )}
                </div>

                {/* Info & Progress */}
                <div className="flex-1 min-w-0 flex flex-col gap-1">
                  <div className="flex justify-between items-start">
                    <span className="text-xs font-semibold text-[#0b1c30] truncate max-w-[170px] sm:max-w-xs">
                      {item.name}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleRemove(item.id)}
                      aria-label="Remove item"
                      className="text-[#74777f] hover:text-[#ba1a1a] p-1 rounded transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <span className="text-[11px] text-[#43474e]">
                    {item.size} •{' '}
                    {item.status === 'complete' || item.progress === 100
                      ? 'Complete'
                      : `${item.progress}% Uploading`}
                  </span>

                  {/* Progress Bar */}
                  <div className="w-full bg-[#d3e4fe] rounded-full h-1.5 mt-0.5 overflow-hidden">
                    <div
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        item.status === 'complete' || item.progress === 100
                          ? 'bg-[#006b5f] w-full'
                          : 'bg-[#002045]'
                      }`}
                      style={{
                        width: `${item.status === 'complete' ? 100 : item.progress}%`,
                      }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Sticky Bottom Actions */}
      <footer className="fixed bottom-0 left-0 w-full bg-white border-t border-[#e5eeff] p-4 z-30 shadow-[0_-4px_16px_rgba(0,32,69,0.06)]">
        <div className="max-w-2xl mx-auto flex items-center gap-3">
          {onSaveDraft && (
            <button
              type="button"
              onClick={onSaveDraft}
              className="flex-1 py-3 px-4 rounded-full border border-[#006b5f] text-[#006b5f] text-xs font-bold hover:bg-[#eff4ff] transition-all text-center active:scale-98 flex items-center justify-center gap-1.5"
            >
              <Save className="w-4 h-4" />
              <span>Save Draft</span>
            </button>
          )}
          <button
            type="button"
            disabled={isSubmitting}
            onClick={handleSubmit}
            className="flex-[2] py-3.5 px-6 rounded-full bg-[#002045] text-white text-sm font-bold hover:bg-[#1a365d] transition-all text-center active:scale-98 flex items-center justify-center gap-2 shadow-md disabled:opacity-75"
          >
            {isSubmitting ? (
              <>
                <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>Encrypting & Submitting...</span>
              </>
            ) : (
              <>
                <span>Submit Report</span>
                <Send className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      </footer>
    </div>
  );
};
