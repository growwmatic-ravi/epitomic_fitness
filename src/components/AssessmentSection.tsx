import React, { useState } from 'react';
import { siteConfig } from '../data/siteConfig';
import { CoachingFormatChoice, submitAssessmentLead } from '../lib/leadService';
import { useMagnetic } from '../lib/useMagnetic';
import { GoalDropdown } from './GoalDropdown';
import { ArrowForwardIcon, CallIcon } from './Icons';

export const AssessmentSection: React.FC = () => {
  const [name, setName] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [goal, setGoal] = useState(siteConfig.assessment.goals[0].value);
  const [format, setFormat] = useState<CoachingFormatChoice>('ahmedabad');
  const [honeypot, setHoneypot] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const magneticSubmitRef = useMagnetic<HTMLDivElement>(0.18);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage(null);

    const result = await submitAssessmentLead({
      name,
      whatsapp,
      goal,
      format,
      honeypot,
    });

    if (!result.ok) {
      setErrorMessage(result.error ?? 'Please check your details and try again.');
      return;
    }

    setSubmitted(true);
  };

  return (
    <section id="assessment" className="border-t border-outline">
      <div className="max-w-7xl mx-auto px-page-margin-mobile md:px-12 lg:px-page-margin py-section-mobile md:py-section">
        <div className="bg-surface-container border border-outline rounded p-6 md:p-12 flex flex-col md:grid md:grid-cols-12 gap-6 md:gap-12 items-start">
          {/* Left Column (5 cols on desktop) */}
          <div className="md:col-span-5 flex flex-col gap-3 md:gap-5">
            <span className="font-label text-label-md text-primary uppercase">
              {siteConfig.assessment.label}
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface uppercase text-balance">
              {siteConfig.assessment.title}
            </h2>
            <p className="font-body text-body-sm md:text-body-md text-on-surface-variant text-pretty">
              <span className="md:hidden">{siteConfig.assessment.descriptionMobile}</span>
              <span className="hidden md:inline">{siteConfig.assessment.descriptionDesktop}</span>
            </p>
            <div className="hidden md:flex border-t border-outline pt-5 flex-col gap-2">
              {siteConfig.assessment.bullets.map((bullet) => (
                <span key={bullet} className="font-body text-body-sm text-on-surface">
                  • {bullet}
                </span>
              ))}
            </div>
          </div>

          {/* Right Column: Clean 4-Field Form (7 cols on desktop) */}
          <div className="w-full md:col-span-7">
            <form id="assessment-form" onSubmit={handleSubmit} className="flex flex-col gap-4 md:gap-5">
              {/* Hidden Anti-Spam Honeypot Field */}
              <div
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  left: '-9999px',
                  width: '1px',
                  height: '1px',
                  overflow: 'hidden',
                }}
              >
                <label>
                  Company Website
                  <input
                    type="text"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </label>
              </div>

              <div className="flex flex-col md:grid md:grid-cols-2 gap-4 md:gap-5">
                {/* Field 1: Name */}
                <label className="flex flex-col gap-1.5 md:gap-2">
                  <span className="font-label text-label-md text-on-surface uppercase">Name</span>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Rohan Mehta"
                    autoComplete="name"
                    className="w-full bg-surface border border-outline rounded-sm px-4 py-3 font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-colors duration-state-change"
                  />
                </label>

                {/* Field 2: WhatsApp Number */}
                <label className="flex flex-col gap-1.5 md:gap-2">
                  <span className="font-label text-label-md text-on-surface uppercase">
                    WhatsApp Number
                  </span>
                  <div className="relative flex items-center">
                    <span
                      className="absolute left-3.5 text-on-surface-variant pointer-events-none"
                      aria-hidden="true"
                    >
                      <CallIcon className="w-4 h-4" />
                    </span>
                    <input
                      type="tel"
                      inputMode="numeric"
                      required
                      value={whatsapp}
                      onChange={(e) => setWhatsapp(e.target.value)}
                      placeholder="+91 98250 12345"
                      autoComplete="tel"
                      className="w-full bg-surface border border-outline rounded-sm pl-10 pr-4 py-3 font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-colors duration-state-change"
                    />
                  </div>
                </label>
              </div>

              {/* Field 3: Primary Goal Custom Dropdown */}
              <div className="flex flex-col gap-1.5 md:gap-2">
                <span
                  id="primary-goal-label"
                  className="font-label text-label-md text-on-surface uppercase"
                >
                  Primary Goal
                </span>
                <GoalDropdown
                  options={siteConfig.assessment.goals}
                  value={goal}
                  onChange={setGoal}
                  labelledBy="primary-goal-label"
                  required
                />
              </div>

              {/* Field 4: Coaching Format Toggle */}
              <div className="flex flex-col gap-1.5 md:gap-2">
                <span className="font-label text-label-md text-on-surface uppercase">
                  Coaching Format
                </span>
                <div className="grid grid-cols-2 gap-2.5 md:gap-3" role="group" aria-label="Coaching Format">
                  {siteConfig.assessment.formats.map((opt) => {
                    const isSelected = format === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => setFormat(opt.value)}
                        aria-pressed={isSelected}
                        className={`rounded-sm px-3 md:px-4 py-3 font-label text-label-md md:text-label-lg border transition-colors duration-state-change ${
                          isSelected
                            ? 'bg-primary text-on-primary border-primary'
                            : 'bg-surface text-on-surface border-outline hover:border-primary'
                        }`}
                      >
                        <span className="md:hidden">{opt.mobileLabel}</span>
                        <span className="hidden md:inline">{opt.desktopLabel}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Full-width Burnt Clay CTA */}
              <div ref={magneticSubmitRef} className="w-full will-change-transform mt-2">
                <button
                  type="submit"
                  className="group w-full inline-flex items-center justify-center gap-2 md:gap-2.5 bg-primary text-on-primary font-label font-bold md:font-medium px-6 py-4 md:py-3.5 rounded-sm transition-all duration-300 ease-out md:hover:scale-[1.02] md:hover:shadow-xl hover:bg-on-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                >
                  <span className="text-label-lg">{siteConfig.assessment.submitLabel}</span>
                  <ArrowForwardIcon className="w-4 h-4 transition-transform duration-150 ease-out group-hover:translate-x-[4px]" />
                </button>
              </div>

              {errorMessage && (
                <p className="font-body text-body-sm text-primary pt-1" role="alert">
                  {errorMessage}
                </p>
              )}

              {submitted && !errorMessage && (
                <p className="font-body text-body-sm text-primary pt-1" role="status">
                  {siteConfig.assessment.confirmationText}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
