import { EnquiryFormData } from '../types';
import { siteConfig } from '../config/siteConfig';

const SUBMISSION_TIMEOUT_MS = 10000;

export async function submitEnquiry(
  data: EnquiryFormData,
  endpointOverride?: string
): Promise<{ ok: boolean; message: string }> {
  if (data.honeypot) {
    return { ok: true, message: 'Thank you.' };
  }

  const endpoint = endpointOverride !== undefined ? endpointOverride : siteConfig.enquiryEndpoint;
  if (!endpoint) {
    return {
      ok: false,
      message:
        'Enquiry delivery is not yet configured. Please use the direct contact details when available.',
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

    return {
      ok: true,
      message:
        'Thank you. Your enquiry has been received. We will review your note and respond with next steps—no automated spam, no obligation.',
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
