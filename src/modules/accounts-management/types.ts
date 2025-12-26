export type IntegrationType =
  | 'google-ads'
  | 'meta-ads'
  | 'linkedin-ads'
  | 'shopify'
  | 'google-analytics'
  | 'snowflake'
  | 'tiktok-ads';

export interface AdAccount {
  id: string;
  accountName: string;
  accountId: string;
  spend: number;
}

export interface ConnectedAccount {
  id: string;
  type: IntegrationType;
  email?: string;
  name?: string;
  domain?: string;
  accountKey?: string;
  accounts?: AdAccount[];
  connectedAt: Date;
}

export interface IntegrationConfig {
  id: IntegrationType;
  name: string;
  icon: string;
  maxAccounts: number | 'unlimited';
  requiresOAuth?: boolean;
  requiresCustomForm?: boolean;
}

export interface ShopifyConnectionData {
  name: string;
  domain: string;
  apiKey: string;
}
