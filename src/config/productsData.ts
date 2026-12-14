import { ProductStatus } from '../types';

export interface LaunchLinkProductItem {
  id: string;
  index: string;
  category: string;
  name: string;
  status: ProductStatus;
  summary: string;
  detailedSummary: string;
  availabilityNote?: string;
  ctaLabel?: string;
  ctaTo?: string;
}

export const launchLinkProducts: LaunchLinkProductItem[] = [
  {
    id: 'main',
    index: '01',
    category: 'B2B Supply Chain',
    name: 'LaunchLink Main',
    status: 'in-development',
    summary:
      'B2B sourcing, ordering, and supply-chain coordination platform for FMCG retailers, wholesalers, and distributors. Not a consumer marketplace.',
    detailedSummary:
      'A B2B sourcing, ordering, and supply-chain coordination platform for FMCG retailers, wholesalers, and distributors. It is not a generic consumer shopping marketplace.',
    availabilityNote: 'Currently in active development. Not yet commercially available.',
    ctaLabel: 'Enquire About LaunchLink Main',
    ctaTo: '/contact',
  },
  {
    id: 'tradeflow',
    index: '02',
    category: 'Field-Service SaaS',
    name: 'TradeFlow',
    status: 'in-development',
    summary:
      'Field-service management SaaS direction for small trade businesses (HVAC/AC, electrical, plumbing, repair & maintenance).',
    detailedSummary:
      'A field-service management SaaS direction designed for small trade businesses—including HVAC/AC, electrical, plumbing, and repair & maintenance teams.',
    availabilityNote: 'Currently in active development. Not yet commercially available.',
    ctaLabel: 'Enquire About TradeFlow',
    ctaTo: '/contact',
  },
  {
    id: 'documents',
    index: '03',
    category: 'Operational Records',
    name: 'LaunchLink Documents',
    status: 'future-direction',
    summary:
      'Planned document-related software direction aimed at simplifying how businesses organize and verify operational documents.',
    detailedSummary:
      'A planned document-related software direction aimed at simplifying how businesses organize, verify, and manage operational documents.',
    ctaLabel: 'Discuss This Direction',
    ctaTo: '/contact',
  },
  {
    id: 'investments',
    index: '04',
    category: 'Capital & Ventures',
    name: 'LaunchLink Investments',
    status: 'future-direction',
    summary:
      'Planned investment-related technology direction under early conceptual exploration.',
    detailedSummary:
      'A planned investment-related technology direction under early conceptual exploration.',
    ctaLabel: 'Discuss This Direction',
    ctaTo: '/contact',
  },
];
