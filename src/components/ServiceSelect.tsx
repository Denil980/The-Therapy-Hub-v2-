import React, { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';

export interface ServiceGroup {
  category: string;
  items: string[];
}

export const SERVICE_GROUPS: ServiceGroup[] = [
  {
    category: 'Cupping Therapy (Hijamah)',
    items: [
      'Cupping Therapy (Hijamah)',
      'Face Cupping / Massage',
      'Body Cupping / Massage',
      'Sunnah Hijamah',
    ],
  },
  {
    category: 'Rehabilitation',
    items: [
      'Pre & Post Operative Orthopaedic Rehabilitation',
      'Neurological Rehabilitation',
    ],
  },
  {
    category: 'Soft Tissue & Taping',
    items: [
      'IASTM & Myofascial Release',
      'IASTM (Instrument-Assisted Soft Tissue Mobilization)',
      'Myofascial Release',
      'Kinesiology Taping',
    ],
  },
  {
    category: 'Consultation',
    items: ['General Consultation / Home Visit Inquiry'],
  },
];

interface ServiceSelectProps {
  id: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export const ServiceSelect: React.FC<ServiceSelectProps> = ({
  id,
  value,
  onChange,
  placeholder = 'Select the treatment / service',
}) => {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const handleOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleKey);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="relative">
      <button
        id={id}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className={`w-full px-4 py-3 rounded-xl bg-[#FBFCF5] border text-left text-sm flex items-center justify-between gap-2 transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#557A29] ${
          open ? 'border-[#557A29] ring-2 ring-[#557A29]/25' : 'border-[#D9EBC8]'
        }`}
      >
        <span className={`truncate ${value ? 'text-[#172619] font-medium' : 'text-[#59634F]/75'}`}>
          {value || placeholder}
        </span>
        <ChevronDown
          className={`w-4 h-4 text-[#557A29] shrink-0 transition-transform duration-200 ${
            open ? 'rotate-180' : 'rotate-0'
          }`}
        />
      </button>

      {open && (
        <div
          role="listbox"
          aria-labelledby={id}
          className="tth-filter-enter absolute z-40 mt-2 w-full rounded-2xl bg-[#FBFCF5] border border-[#D9EBC8] shadow-xl py-2 max-h-72 overflow-y-auto"
        >
          {SERVICE_GROUPS.map((group, gIdx) => (
            <div key={group.category} className={gIdx > 0 ? 'mt-1 pt-1 border-t border-[#F2FAE9]' : ''}>
              <p className="px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#557A29]">
                {group.category}
              </p>
              {group.items.map((item) => {
                const selected = value === item;
                return (
                  <button
                    key={item}
                    type="button"
                    role="option"
                    aria-selected={selected}
                    onClick={() => {
                      onChange(item);
                      setOpen(false);
                    }}
                    className={`w-full px-3.5 py-2.5 text-left text-xs sm:text-sm flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                      selected
                        ? 'bg-[#E6F2D8] text-[#314C19] font-semibold'
                        : 'text-[#172619] hover:bg-[#F2FAE9]'
                    }`}
                  >
                    <span className="truncate">{item}</span>
                    {selected && (
                      <Check className="w-4 h-4 text-[#314C19] shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
