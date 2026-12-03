import React from 'react';
import { X, FileDown, Mail, Phone, MapPin, Calendar } from 'lucide-react';
import { CV_SECTIONS, PROFILE_INFO } from '../data/cvAndDishes';

interface QuickCVModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const QuickCVModal: React.FC<QuickCVModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1F1D1A]/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-cv-heading"
    >
      <div className="w-full max-w-3xl max-h-[88vh] bg-white border border-[#E6E2D8] rounded-2xl shadow-2xl flex flex-col overflow-hidden">
        <div className="px-6 py-4 border-b border-[#E6E2D8] flex items-center justify-between gap-4 bg-[#FAF9F6]">
          <div>
            <h2
              id="quick-cv-heading"
              className="text-xl font-bold text-[#1F1D1A]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {PROFILE_INFO.fullName}
            </h2>
            <p className="text-xs text-[#57524A] mt-0.5">{PROFILE_INFO.role} · {PROFILE_INFO.university}</p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <a
              href={PROFILE_INFO.pdfPath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-[#1F1D1A] bg-[#F1EFEA] hover:bg-[#E6E2D8] rounded-lg transition-colors whitespace-nowrap"
            >
              <FileDown className="w-4 h-4" />
              <span>Mở bản PDF</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Đóng"
              className="p-2 rounded-lg text-[#57524A] hover:text-[#1F1D1A] hover:bg-[#F1EFEA] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-6 overflow-y-auto space-y-6">
          {/* Contact grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pb-5 border-b border-[#E6E2D8] text-sm text-[#3D3933]">
            <div className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-[#D95D24] shrink-0" />
              <span className="tabular-nums">{PROFILE_INFO.phone}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-[#D95D24] shrink-0" />
              <span>{PROFILE_INFO.email}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Calendar className="w-4 h-4 text-[#D95D24] shrink-0" />
              <span className="tabular-nums">{PROFILE_INFO.dob}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <MapPin className="w-4 h-4 text-[#D95D24] shrink-0" />
              <span>{PROFILE_INFO.address}</span>
            </div>
          </div>

          {/* All 7 CV sections */}
          <div className="space-y-6">
            {CV_SECTIONS.map((sec) => (
              <section key={sec.id} className="pb-5 border-b border-[#F1EFEA] last:border-none last:pb-0">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-base font-bold text-[#1F1D1A]">
                    0{sec.order}. {sec.title}
                  </h3>
                  {sec.highlightStat && (
                    <span className="text-xs font-medium text-[#D95D24] tabular-nums">
                      {sec.highlightStat}
                    </span>
                  )}
                </div>
                <p className="mt-1.5 text-sm text-[#57524A] leading-relaxed">{sec.summary}</p>
                <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {sec.details.map((block, idx) => (
                    <div key={idx} className="bg-[#FAF9F6] rounded-xl p-3.5 border border-[#ECE8DF]">
                      {block.label && (
                        <p className="text-xs font-semibold text-[#1F1D1A] mb-1.5">{block.label}</p>
                      )}
                      <ul className="space-y-1 text-sm text-[#3D3933]">
                        {block.items.map((item, i) => (
                          <li key={i} className="leading-relaxed">
                            • {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
