import React, { useEffect, useRef, useState } from 'react';
import { CheckIcon, ChevronDownIcon } from './Icons';

export interface DropdownOption {
  value: string;
  label: string;
}

interface GoalDropdownProps {
  options: DropdownOption[];
  value: string;
  onChange: (value: string) => void;
  labelledBy?: string;
  required?: boolean;
}

export const GoalDropdown: React.FC<GoalDropdownProps> = ({
  options,
  value,
  onChange,
  labelledBy,
  required = true,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const selectedOption = options.find((opt) => opt.value === value) ?? options[0];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent | TouchEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('touchstart', handleClickOutside);
    document.addEventListener('keydown', handleEscape);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const handleSelect = (optionValue: string) => {
    onChange(optionValue);
    setIsOpen(false);
  };

  return (
    <div ref={containerRef} className="relative w-full">
      {/* Hidden input synced with selected value for native HTML5 form constraint support */}
      <input
        type="text"
        name="primaryGoal"
        value={selectedOption?.value ?? ''}
        onChange={() => {}}
        required={required}
        tabIndex={-1}
        aria-hidden="true"
        className="sr-only pointer-events-none"
      />

      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-labelledby={labelledBy}
        onClick={() => setIsOpen((prev) => !prev)}
        className="w-full flex items-center justify-between gap-3 bg-[#141413] text-[#F2EFE9] border border-[#2C2B28] rounded-sm px-4 py-3 font-body text-body-md text-left transition-colors duration-state-change hover:border-[#C86D44] focus:border-[#C86D44] focus:ring-1 focus:ring-[#C86D44] focus:outline-none"
      >
        <span className="truncate">{selectedOption?.label}</span>
        <ChevronDownIcon
          className={`w-4 h-4 shrink-0 text-[#9E9A92] transition-transform duration-200 ease-out ${
            isOpen ? 'rotate-180 text-[#C86D44]' : ''
          }`}
        />
      </button>

      {isOpen && (
        <ul
          role="listbox"
          aria-labelledby={labelledBy}
          className="absolute left-0 right-0 top-full mt-1 z-50 bg-[#141413] border border-[#2C2B28] rounded-sm shadow-2xl overflow-hidden py-1 max-h-72 overflow-y-auto"
        >
          {options.map((opt) => {
            const isSelected = opt.value === selectedOption?.value;
            return (
              <li
                key={opt.value}
                role="option"
                aria-selected={isSelected}
                tabIndex={0}
                onClick={() => handleSelect(opt.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleSelect(opt.value);
                  }
                }}
                className={`w-full flex items-center justify-between gap-3 px-4 py-3 font-body text-body-md cursor-pointer select-none transition-colors duration-150 ease-out hover:bg-[#1E1D1B] hover:text-[#C86D44] focus-visible:bg-[#1E1D1B] focus-visible:text-[#C86D44] focus-visible:outline-none ${
                  isSelected ? 'bg-[#1E1D1B]/60 text-[#C86D44]' : 'text-[#F2EFE9]'
                }`}
              >
                <span>{opt.label}</span>
                {isSelected && <CheckIcon className="w-4 h-4 shrink-0 text-[#C86D44]" />}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};
