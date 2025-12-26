/**
 * Example usage of the Accounts Management Module
 *
 * This file demonstrates how to integrate the AccountsManagement component
 * into your React application.
 */

import React from 'react';
import { AccountsManagement } from './AccountsManagement';

// Example 1: Basic usage as a standalone page
export function AccountsPage() {
  return (
    <div className="min-h-screen">
      <AccountsManagement />
    </div>
  );
}

// Example 2: Usage within a dashboard layout
export function DashboardWithAccounts() {
  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1>My Dashboard</h1>
      </header>

      <main className="dashboard-content">
        <AccountsManagement />
      </main>
    </div>
  );
}

// Example 3: Usage with routing (React Router)
/*
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AccountsManagement } from './modules/accounts-management';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/accounts" element={<AccountsManagement />} />
        <Route path="/" element={<Home />} />
      </Routes>
    </BrowserRouter>
  );
}
*/

// Example 4: Using individual components
/*
import {
  SelectAdAccountsModal,
  ShopifyConnectionForm,
  useGoogleAuth
} from './modules/accounts-management';

function CustomIntegrationPage() {
  const { authenticate, isAuthenticating } = useGoogleAuth();
  const [showModal, setShowModal] = useState(false);

  const handleGoogleConnect = async () => {
    const result = await authenticate();
    if (result) {
      console.log('Authenticated:', result.email);
      setShowModal(true);
    }
  };

  return (
    <div>
      <button onClick={handleGoogleConnect}>
        {isAuthenticating ? 'Connecting...' : 'Connect Google Ads'}
      </button>

      {showModal && (
        <SelectAdAccountsModal
          isOpen={showModal}
          onClose={() => setShowModal(false)}
          // ... other props
        />
      )}
    </div>
  );
}
*/

export default AccountsPage;
