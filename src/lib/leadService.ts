import { siteConfig } from '../data/siteConfig';

export type CoachingFormatChoice = 'ahmedabad' | 'online';

export interface AssessmentLeadInput {
  name: string;
  whatsapp: string;
  goal: string;
  format: CoachingFormatChoice;
  honeypot?: string;
}

export interface LeadSubmissionResult {
  ok: boolean;
  blockedAsSpam?: boolean;
  error?: string;
  whatsappUrl?: string;
}

/**
 * Strips HTML tags, angle brackets, script payloads, and dangerous URI schemes
 * to keep all client-side lead data clean before building WhatsApp / Phase-2 payloads.
 */
export function sanitizeInput(rawValue: string, maxLength = 120): string {
  return rawValue
    .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, '')
    .replace(/<[^>]*>/g, '')
    .replace(/[<>]/g, '')
    .replace(/(?:javascript|data|vbscript):/gi, '')
    .replace(/on\w+\s*=/gi, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLength);
}

/**
 * Normalizes a phone number string to digits + optional leading '+'.
 */
export function sanitizePhone(rawPhone: string): string {
  const cleaned = sanitizeInput(rawPhone, 24).replace(/[^\d+\s-]/g, '');
  return cleaned.trim();
}

/**
 * Returns the direct Phase-1 WhatsApp chat link (`https://wa.me/<number>`).
 */
export function getDirectWhatsAppUrl(): string {
  const cleanNumber = siteConfig.contact.whatsappNumber.replace(/\D/g, '');
  return `https://wa.me/${cleanNumber}`;
}

/**
 * Builds a properly encoded Phase-1 WhatsApp deep link (`https://wa.me/...`).
 */
export function getWhatsAppUrl(message: string = siteConfig.contact.defaultWhatsappMessage): string {
  const cleanNumber = siteConfig.contact.whatsappNumber.replace(/\D/g, '');
  const cleanMessage = sanitizeInput(message, 500);
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(cleanMessage)}`;
}

/**
 * Opens a pre-filled WhatsApp chat in a safe new tab (`noopener,noreferrer`).
 */
export function openWhatsAppChat(message: string): void {
  const url = getWhatsAppUrl(message);
  window.open(url, '_blank', 'noopener,noreferrer');
}

/**
 * Phase-2 extension point:
 * Replace or augment `dispatchPhase2LeadWebhook` when connecting Google Sheets
 * Apps Script webhook or Razorpay Checkout without changing UI components.
 */
async function dispatchPhase2LeadWebhook(_payload: {
  name: string;
  whatsapp: string;
  goalLabel: string;
  formatLabel: string;
  submittedAt: string;
}): Promise<void> {
  // Phase 1 operates purely client-side via WhatsApp deep links.
  return Promise.resolve();
}

/**
 * Validates, sanitizes, checks honeypot, and submits the 1-on-1 assessment lead.
 */
export async function submitAssessmentLead(
  input: AssessmentLeadInput
): Promise<LeadSubmissionResult> {
  // Silent anti-spam honeypot check
  if (input.honeypot && input.honeypot.trim().length > 0) {
    return { ok: true, blockedAsSpam: true };
  }

  const cleanName = sanitizeInput(input.name, 80);
  const cleanWhatsapp = sanitizePhone(input.whatsapp);
  const cleanGoal = sanitizeInput(input.goal, 60);

  if (cleanName.length < 2) {
    return { ok: false, error: 'Please enter your full name.' };
  }

  const digitsOnly = cleanWhatsapp.replace(/\D/g, '');
  if (digitsOnly.length < 8 || digitsOnly.length > 15) {
    return { ok: false, error: 'Please enter a valid WhatsApp phone number.' };
  }

  const goalEntry = siteConfig.assessment.goals.find((g) => g.value === cleanGoal);
  const goalLabel = goalEntry ? goalEntry.label : cleanGoal;
  const formatLabel =
    input.format === 'ahmedabad' ? 'In-Person Ahmedabad' : '1-on-1 Online';

  await dispatchPhase2LeadWebhook({
    name: cleanName,
    whatsapp: cleanWhatsapp,
    goalLabel,
    formatLabel,
    submittedAt: new Date().toISOString(),
  });

  const whatsappMessage = [
    `Hi Suyesh, I'd like to book a 1-on-1 Fitness Assessment.`,
    `Name: ${cleanName}`,
    `WhatsApp: ${cleanWhatsapp}`,
    `Goal: ${goalLabel}`,
    `Format: ${formatLabel}`,
  ].join('\n');

  const whatsappUrl = getWhatsAppUrl(whatsappMessage);
  window.open(whatsappUrl, '_blank', 'noopener,noreferrer');

  return { ok: true, whatsappUrl };
}
