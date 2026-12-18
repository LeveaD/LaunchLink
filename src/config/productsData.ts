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
      'B2B sourcing and supply-chain platform for FMCG retailers, wholesalers, and distributors.',
    detailedSummary:
      'B2B sourcing, ordering, and supply-chain coordination for FMCG retailers, wholesalers, and distributors.',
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
      'Field-service SaaS for HVAC, electrical, plumbing, and maintenance teams.',
    detailedSummary:
      'Field-service scheduling, job tracking, and dispatch SaaS for HVAC/AC, electrical, plumbing, and maintenance teams.',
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
      'Organize, verify, and track operational documents cleanly.',
    detailedSummary:
      'Structured operational document organization, verification, and audit trail software.',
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
      'Early-stage investment technology direction under exploration.',
    detailedSummary:
      'Conceptual investment-related technology platform under early exploration.',
    ctaLabel: 'Discuss This Direction',
    ctaTo: '/contact',
  },
];
