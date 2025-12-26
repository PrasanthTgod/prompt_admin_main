import { AdAccount } from '../types';

// Dummy ad accounts data for demonstration
export const DUMMY_AD_ACCOUNTS: AdAccount[] = [
  {
    id: '1234567890',
    accountName: 'Campaign Account 1',
    accountId: 'ACC-001',
    spend: 1250.50,
  },
  {
    id: '0987654321',
    accountName: 'Campaign Account 2',
    accountId: 'ACC-002',
    spend: 3400.75,
  },
  {
    id: '1122334455',
    accountName: 'Test Campaign',
    accountId: 'ACC-003',
    spend: 890.25,
  },
];

// Simulate Google OAuth response
export const simulateGoogleAuth = async (): Promise<{
  email: string;
  accessToken: string;
}> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        email: 'ripsildeveloper10@gmail.com',
        accessToken: 'dummy-access-token-' + Date.now(),
      });
    }, 1500);
  });
};

// Simulate fetching ad accounts from Google Ads API
export const fetchGoogleAdAccounts = async (
  email: string
): Promise<AdAccount[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      // Return empty array to simulate "No accounts available"
      // You can change this to DUMMY_AD_ACCOUNTS to show data
      resolve([]);
    }, 1000);
  });
};
