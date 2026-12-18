import { EnquiryFormData, EnquiryPath } from '../types';
import { siteConfig } from '../config/siteConfig';

const SUBMISSION_TIMEOUT_MS = 10000;

const ENQUIRY_PATH_LABELS: Record<EnquiryPath, string> = {
  'business-problem': 'Business Problem',
  'software-development': 'Software Development',
  'startup-product': 'Startup / Product Idea',
  general: 'General Enquiry',
};

export function formatWhatsAppEnquiryMessage(data: EnquiryFormData): string {
  const lines = [
    '*New LaunchLink Enquiry*',
    `• *Topic:* ${ENQUIRY_PATH_LABELS[data.enquiryPath] || data.enquiryPath}`,
    `• *Name:* ${data.name.trim()}`,
    `• *Email:* ${data.businessEmail.trim()}`,
  ];

  if (data.businessName?.trim()) {
    lines.push(`• *Business:* ${data.businessName.trim()}`);
  }
  if (data.businessType?.trim()) {
    lines.push(`• *Sector:* ${data.businessType.trim()}`);
  }
  if (data.assistanceType?.trim()) {
    lines.push(`• *Assistance:* ${data.assistanceType.trim()}`);
  }

  lines.push(`• *Details:* ${data.description.trim()}`);
  return lines.join('\n');
}

export function buildWhatsAppEnquiryUrl(
  data: EnquiryFormData,
  whatsappNumber = siteConfig.contact.whatsappDigits,
): string {
  const digits = whatsappNumber.replace(/\D/g, '') || '917395984231';
  const text = formatWhatsAppEnquiryMessage(data);
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}

export function sendEnquiryViaWhatsApp(
  data: EnquiryFormData,
  whatsappNumber = siteConfig.contact.whatsappDigits,
): { ok: boolean; url: string; message: string } {
  if (data.honeypot) {
    return { ok: true, url: '', message: 'Thank you.' };
  }

  const url = buildWhatsAppEnquiryUrl(data, whatsappNumber);

  if (typeof window !== 'undefined' && typeof window.open === 'function') {
    const popup = window.open(url, '_blank', 'noopener,noreferrer');
    if (!popup) {
      try {
        window.location.assign(url);
      } catch {
        // Ignore navigation errors in headless/test environments; UI button still exposes url
      }
    }
  }

  return {
    ok: true,
    url,
    message: `WhatsApp message prepared for ${siteConfig.contact.whatsapp}. Click below if WhatsApp didn't open automatically.`,
  };
}

export async function submitEnquiry(
  data: EnquiryFormData,
  endpointOverride?: string,
): Promise<{ ok: boolean; message: string; whatsappUrl?: string }> {
  if (data.honeypot) {
    return { ok: true, message: 'Thank you.' };
  }

  const endpoint = endpointOverride !== undefined ? endpointOverride : siteConfig.enquiryEndpoint;
  if (!endpoint) {
    if (endpointOverride === '') {
      return {
        ok: false,
        message:
          'Enquiry delivery is not yet configured. Please use the direct contact details when available.',
      };
    }

    const waResult = sendEnquiryViaWhatsApp(data);
    return {
      ok: waResult.ok,
      message: waResult.message,
      whatsappUrl: waResult.url,
    };
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), SUBMISSION_TIMEOUT_MS);

  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        enquiryPath: data.enquiryPath,
        name: data.name.trim(),
        businessEmail: data.businessEmail.trim(),
        description: data.description.trim(),
        businessName: data.businessName?.trim() || '',
        businessType: data.businessType || '',
        assistanceType: data.assistanceType || '',
      }),
      signal: controller.signal,
    });

    if (!res.ok) {
      return {
        ok: false,
        message: 'The enquiry service rejected the request. Please verify your details and try again.',
      };
    }

    const whatsappUrl = buildWhatsAppEnquiryUrl(data);
    return {
      ok: true,
      message: `Enquiry sent. You can also continue directly on WhatsApp (${siteConfig.contact.whatsapp}).`,
      whatsappUrl,
    };
  } catch (err) {
    if (err instanceof Error && err.name === 'AbortError') {
      return {
        ok: false,
        message: 'The request timed out. Please check your connection and try again.',
      };
    }
    return {
      ok: false,
      message: 'Network error while sending your enquiry. Please try again later.',
    };
  } finally {
    clearTimeout(timeoutId);
  }
}
