# Accounts Management Module

A comprehensive React module for managing multiple data source integrations including Google Ads, Meta Ads, LinkedIn Ads, Shopify, Google Analytics, Snowflake, and TikTok Ads.

## Features

- **Multi-platform Integration**: Support for 7 different data sources
- **Google OAuth Authentication**: Real Google authentication flow for Google Ads
- **Custom Forms**: Shopify integration with custom input fields (name, domain, API key)
- **Account Selection**: Modal interface for selecting ad accounts
- **Unlimited Connections**: Some platforms support unlimited account connections
- **Responsive Design**: Built with Tailwind CSS for all screen sizes

## Installation

This module is designed to be integrated into your React project. Simply copy the entire `accounts-management` folder into your `src/modules/` directory.

## Usage

### Basic Usage

```tsx
import { AccountsManagement } from './modules/accounts-management';

function App() {
  return (
    <div>
      <AccountsManagement />
    </div>
  );
}
```

### Using Individual Components

```tsx
import {
  SelectAdAccountsModal,
  ShopifyConnectionForm,
  useGoogleAuth
} from './modules/accounts-management';

// Use individual components in your app
```

## Components

### AccountsManagement

The main component that renders the accounts management dashboard.

**Features:**
- Displays all available integrations
- Handles connection states
- Manages connected accounts
- Shows appropriate modals/forms for each integration

### SelectAdAccountsModal

Modal for selecting Google Ad accounts.

**Props:**
- `isOpen`: boolean - Controls modal visibility
- `onClose`: () => void - Close handler
- `connectedAccount`: ConnectedAccount | null - Current connected account
- `onAccountsSelected`: (accounts: AdAccount[]) => void - Account selection handler
- `onReconnect`: () => void - Reconnect handler
- `onDisconnect`: () => void - Disconnect handler

### ShopifyConnectionForm

Form for connecting Shopify accounts with custom inputs.

**Props:**
- `onConnect`: (data: ShopifyConnectionData) => void - Connection handler
- `onCancel`: () => void - Cancel handler

**Form Fields:**
- Account Name
- Store Domain
- API Key

## Hooks

### useGoogleAuth

Custom hook for handling Google OAuth authentication.

**Returns:**
- `authenticate`: () => Promise<{email: string, accessToken: string} | null>
- `isAuthenticating`: boolean
- `error`: string | null

## Integration Types

1. **Google Ads** (Max 1 Account)
   - Requires OAuth authentication
   - Supports account selection via modal

2. **Meta Ads** (Max 1 Account)
   - Standard connection flow

3. **LinkedIn Ads** (Max 1 Account)
   - Standard connection flow

4. **Shopify** (Unlimited Accounts)
   - Custom form with name, domain, and API key

5. **Google Analytics** (Unlimited Accounts)
   - Standard connection flow

6. **Snowflake** (Unlimited Accounts)
   - Standard connection flow

7. **TikTok Ads** (Max 1 Account)
   - Standard connection flow

## Dummy Data

The module includes dummy data for demonstration purposes:

- `DUMMY_AD_ACCOUNTS`: Sample ad account data
- `simulateGoogleAuth()`: Simulates Google OAuth flow
- `fetchGoogleAdAccounts()`: Simulates fetching ad accounts

To use real data, replace these functions in `utils/dummyData.ts` with actual API calls.

## Styling

The module uses Tailwind CSS for styling. Ensure your project has Tailwind CSS configured.

## State Management

Currently uses local React state. For production use, consider integrating with:
- Redux
- Zustand
- React Query
- Your preferred state management solution

## API Integration

To integrate with real APIs:

1. **Google Ads OAuth**: Replace `simulateGoogleAuth()` with actual Google OAuth implementation
2. **Shopify API**: Implement actual Shopify API connection in the form handler
3. **Other Platforms**: Add appropriate API handlers for each platform

## Example Implementation

```tsx
import React from 'react';
import { AccountsManagement } from './modules/accounts-management';

export default function DataSourcesPage() {
  return (
    <div className="container mx-auto">
      <AccountsManagement />
    </div>
  );
}
```

## Future Enhancements

- [ ] Real Google OAuth integration
- [ ] Backend API integration
- [ ] Account disconnection functionality
- [ ] Edit connected accounts
- [ ] Account analytics/metrics display
- [ ] Error handling improvements
- [ ] Loading states optimization
- [ ] Persistent storage (localStorage/database)

## License

This module is part of the Prompt AI Integration platform.
