function cleanEnv(value: string | undefined): string {
  return typeof value === 'string' ? value.trim() : '';
}

function isValidHttpUrl(value: string): boolean {
  if (!value) return false;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' || url.protocol === 'http:';
  } catch {
    return false;
  }
}

const rawSiteUrl = cleanEnv(import.meta.env.VITE_SITE_URL);
const rawFormEndpoint = cleanEnv(import.meta.env.VITE_FORM_ENDPOINT);
const rawWhatsApp = cleanEnv(import.meta.env.VITE_CONTACT_WHATSAPP) || '+91 7395 984 231';

export const siteConfig = {
  companyName: 'LaunchLink',
  tagline: 'Business Understanding. Technology Engineering.',
  siteUrl: isValidHttpUrl(rawSiteUrl) ? rawSiteUrl.replace(/\/+$/, '') : '',
  contact: {
    email: cleanEnv(import.meta.env.VITE_CONTACT_EMAIL),
    phone: cleanEnv(import.meta.env.VITE_CONTACT_PHONE),
    whatsapp: rawWhatsApp,
    whatsappDigits: rawWhatsApp.replace(/\D/g, '') || '917395984231',
    location: 'Tamil Nadu, India',
    address: cleanEnv(import.meta.env.VITE_CONTACT_ADDRESS),
  },
  social: {
    linkedin: isValidHttpUrl(cleanEnv(import.meta.env.VITE_SOCIAL_LINKEDIN))
      ? cleanEnv(import.meta.env.VITE_SOCIAL_LINKEDIN)
      : '',
    github: isValidHttpUrl(cleanEnv(import.meta.env.VITE_SOCIAL_GITHUB))
      ? cleanEnv(import.meta.env.VITE_SOCIAL_GITHUB)
      : '',
    x: isValidHttpUrl(cleanEnv(import.meta.env.VITE_SOCIAL_X))
      ? cleanEnv(import.meta.env.VITE_SOCIAL_X)
      : '',
  },
  enquiryEndpoint: isValidHttpUrl(rawFormEndpoint) ? rawFormEndpoint : '',
} as const;
