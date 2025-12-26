import { IntegrationConfig } from '../types';

export const INTEGRATIONS: IntegrationConfig[] = [
  {
    id: 'google-ads',
    name: 'Google Ads',
    icon: '🎯',
    maxAccounts: 1,
    requiresOAuth: true,
  },
  {
    id: 'meta-ads',
    name: 'Meta Ads',
    icon: '📘',
    maxAccounts: 1,
  },
  {
    id: 'linkedin-ads',
    name: 'LinkedIn Ads',
    icon: '💼',
    maxAccounts: 1,
  },
  {
    id: 'shopify',
    name: 'Shopify',
    icon: '🛍️',
    maxAccounts: 'unlimited',
    requiresCustomForm: true,
  },
  {
    id: 'google-analytics',
    name: 'Google Analytics',
    icon: '📊',
    maxAccounts: 'unlimited',
  },
  {
    id: 'snowflake',
    name: 'Snowflake',
    icon: '❄️',
    maxAccounts: 'unlimited',
  },
  {
    id: 'tiktok-ads',
    name: 'TikTok Ads',
    icon: '🎵',
    maxAccounts: 1,
  },
];
