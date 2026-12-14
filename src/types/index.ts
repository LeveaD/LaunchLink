export type ThemePolarity = 'dark' | 'light';

export type ProductStatus = 'in-development' | 'future-direction' | 'prototype' | 'completed';

export type EnquiryPath = 'business-problem' | 'software-development' | 'startup-product' | 'general';

export interface EnquiryFormData {
  enquiryPath: EnquiryPath;
  name: string;
  businessEmail: string;
  description: string;
  businessName?: string;
  businessType?: string;
  assistanceType?: string;
  honeypot?: string;
}

