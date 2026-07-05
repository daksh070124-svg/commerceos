import type { IconType } from 'react-icons';
import {
  HiOutlineChartBar,
  HiOutlineCube,
  HiOutlineBolt,
  HiOutlineShieldCheck,
  HiOutlineCpuChip,
  HiOutlineGlobeAlt,
} from 'react-icons/hi2';

export interface Feature {
  icon: IconType;
  title: string;
  description: string;
  accent: 'electric' | 'violet' | 'cyan';
}

export const features: Feature[] = [
  {
    icon: HiOutlineCpuChip,
    title: 'AI Decision Engine',
    description:
      'A reasoning layer that reads your live data and recommends the next best action — reorder stock, flag churn risk, or route a lead — before you ask.',
    accent: 'electric',
  },
  {
    icon: HiOutlineChartBar,
    title: 'Unified Analytics',
    description:
      'Every dashboard, KPI, and cohort in one warehouse-backed view. No more stitching spreadsheets across five different tools.',
    accent: 'violet',
  },
  {
    icon: HiOutlineBolt,
    title: 'Workflow Automation',
    description:
      'Build automations visually — trigger, condition, action — and let CommerceOS run your operations while your team focuses on strategy.',
    accent: 'cyan',
  },
  {
    icon: HiOutlineCube,
    title: 'Inventory & Supply Chain',
    description:
      'Real-time stock visibility across every warehouse and marketplace, with predictive reorder points tuned by demand forecasting.',
    accent: 'electric',
  },
  {
    icon: HiOutlineGlobeAlt,
    title: 'Omnichannel Commerce',
    description:
      'Sync Amazon, Flipkart, and your own storefront into a single source of truth for orders, pricing, and fulfillment.',
    accent: 'violet',
  },
  {
    icon: HiOutlineShieldCheck,
    title: 'Enterprise-Grade Security',
    description:
      'SOC 2-aligned infrastructure, role-based access, and full audit trails — built for teams that can\u2019t afford to guess.',
    accent: 'cyan',
  },
];
