import React, { useState } from 'react';
import { ConnectedAccount, IntegrationType, ShopifyConnectionData } from './types';
import { INTEGRATIONS } from './utils/constants';
import { SelectAdAccountsModal } from './components/SelectAdAccountsModal';
import { ShopifyConnectionForm } from './components/ShopifyConnectionForm';
import { useGoogleAuth } from './hooks/useGoogleAuth';

export const AccountsManagement: React.FC = () => {
  const [connectedAccounts, setConnectedAccounts] = useState<ConnectedAccount[]>([]);
  const [selectedIntegrationType, setSelectedIntegrationType] = useState<IntegrationType | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isShopifyFormOpen, setIsShopifyFormOpen] = useState(false);
  const { authenticate, isAuthenticating } = useGoogleAuth();

  const getConnectedAccountsForType = (type: IntegrationType) => {
    return connectedAccounts.filter((acc) => acc.type === type);
  };

  const canAddMoreAccounts = (type: IntegrationType) => {
    const integration = INTEGRATIONS.find((i) => i.id === type);
    if (!integration) return false;

    if (integration.maxAccounts === 'unlimited') return true;

    const connectedCount = getConnectedAccountsForType(type).length;
    return connectedCount < integration.maxAccounts;
  };

  const handleConnect = async (type: IntegrationType) => {
    const integration = INTEGRATIONS.find((i) => i.id === type);
    if (!integration) return;

    if (type === 'google-ads') {
      // Google Ads requires OAuth
      const result = await authenticate();
      if (result) {
        const newAccount: ConnectedAccount = {
          id: Date.now().toString(),
          type: 'google-ads',
          email: result.email,
          accounts: [],
          connectedAt: new Date(),
        };
        setConnectedAccounts((prev) => [...prev, newAccount]);
        setSelectedIntegrationType('google-ads');
        setIsModalOpen(true);
      }
    } else if (type === 'shopify') {
      // Shopify requires custom form
      setSelectedIntegrationType('shopify');
      setIsShopifyFormOpen(true);
    } else {
      // Other integrations - simulate connection
      const newAccount: ConnectedAccount = {
        id: Date.now().toString(),
        type,
        connectedAt: new Date(),
      };
      setConnectedAccounts((prev) => [...prev, newAccount]);
    }
  };

  const handleAddGoogleAccount = () => {
    const existingGoogleAccount = connectedAccounts.find(
      (acc) => acc.type === 'google-ads'
    );
    if (existingGoogleAccount) {
      setSelectedIntegrationType('google-ads');
      setIsModalOpen(true);
    } else {
      handleConnect('google-ads');
    }
  };

  const handleShopifyConnect = (data: ShopifyConnectionData) => {
    const newAccount: ConnectedAccount = {
      id: Date.now().toString(),
      type: 'shopify',
      name: data.name,
      domain: data.domain,
      accountKey: data.apiKey,
      connectedAt: new Date(),
    };
    setConnectedAccounts((prev) => [...prev, newAccount]);
    setIsShopifyFormOpen(false);
  };

  const handleReconnect = async () => {
    const result = await authenticate();
    if (result && selectedIntegrationType === 'google-ads') {
      setConnectedAccounts((prev) =>
        prev.map((acc) =>
          acc.type === 'google-ads' && acc.id === selectedIntegrationType
            ? { ...acc, email: result.email }
            : acc
        )
      );
    }
  };

  const handleDisconnect = () => {
    if (selectedIntegrationType) {
      setConnectedAccounts((prev) =>
        prev.filter((acc) => acc.type !== selectedIntegrationType)
      );
      setIsModalOpen(false);
    }
  };

  const renderIntegrationCard = (integration: typeof INTEGRATIONS[0]) => {
    const connected = getConnectedAccountsForType(integration.id);
    const canAdd = canAddMoreAccounts(integration.id);
    const hasConnections = connected.length > 0;

    const getButtonText = () => {
      if (integration.id === 'google-ads' && hasConnections) {
        return 'Add Account';
      }
      return hasConnections ? 'Connected' : 'Connect';
    };

    const handleButtonClick = () => {
      if (integration.id === 'google-ads' && hasConnections) {
        handleAddGoogleAccount();
      } else if (canAdd) {
        handleConnect(integration.id);
      }
    };

    return (
      <div
        key={integration.id}
        className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow"
      >
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="text-3xl">{integration.icon}</div>
            <h3 className="text-lg font-semibold text-gray-900">
              {integration.name}
            </h3>
          </div>
          <button
            className="text-gray-400 hover:text-gray-600"
            onClick={() => {
              /* Options menu */
            }}
          >
            <svg
              className="w-6 h-6"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z" />
            </svg>
          </button>
        </div>

        <div className="flex items-center justify-between">
          <div className="text-sm text-gray-600">
            {hasConnections ? (
              <span>
                {connected.length}{' '}
                {integration.maxAccounts === 'unlimited'
                  ? 'Accounts'
                  : `/ ${integration.maxAccounts} Account${
                      integration.maxAccounts > 1 ? 's' : ''
                    }`}
              </span>
            ) : (
              <span>
                Max{' '}
                {integration.maxAccounts === 'unlimited'
                  ? 'Unlimited'
                  : integration.maxAccounts}{' '}
                Account{integration.maxAccounts !== 1 ? 's' : ''}
              </span>
            )}
          </div>
          <button
            onClick={handleButtonClick}
            disabled={
              !canAdd && integration.id !== 'google-ads' || isAuthenticating
            }
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              canAdd || (integration.id === 'google-ads' && hasConnections)
                ? 'border-2 border-teal-500 text-teal-600 hover:bg-teal-50'
                : 'border-2 border-gray-300 text-gray-400 cursor-not-allowed'
            }`}
          >
            {isAuthenticating && integration.id === 'google-ads'
              ? 'Connecting...'
              : getButtonText()}
          </button>
        </div>

        {/* Show connected accounts */}
        {hasConnections && (
          <div className="mt-4 space-y-2">
            {connected.map((account) => (
              <div
                key={account.id}
                className="text-xs text-gray-500 bg-gray-50 px-3 py-2 rounded"
              >
                {account.email || account.name || account.domain || 'Connected'}
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  const currentGoogleAccount = connectedAccounts.find(
    (acc) => acc.type === 'google-ads'
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Accounts Management
          </h1>
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold text-gray-800 mb-1">
                Data Sources
              </h2>
              <p className="text-gray-600">
                Connect to get instant analysis, performance summaries, creative
                insights and more.
              </p>
            </div>
            <a
              href="#"
              className="text-sm text-gray-600 hover:text-gray-900"
            >
              Issue in connecting?{' '}
              <span className="text-teal-600 hover:text-teal-700">
                Contact us
              </span>
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {INTEGRATIONS.map((integration) => renderIntegrationCard(integration))}
        </div>

        <div className="text-center text-gray-600">
          Looking for some other platform?{' '}
          <a href="#" className="text-teal-600 hover:text-teal-700 underline">
            Request a connector
          </a>
        </div>
      </div>

      {/* Select Ad Accounts Modal */}
      {isModalOpen && currentGoogleAccount && (
        <SelectAdAccountsModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          connectedAccount={currentGoogleAccount}
          onAccountsSelected={(accounts) => {
            setConnectedAccounts((prev) =>
              prev.map((acc) =>
                acc.id === currentGoogleAccount.id
                  ? { ...acc, accounts }
                  : acc
              )
            );
          }}
          onReconnect={handleReconnect}
          onDisconnect={handleDisconnect}
        />
      )}

      {/* Shopify Connection Form */}
      {isShopifyFormOpen && (
        <ShopifyConnectionForm
          onConnect={handleShopifyConnect}
          onCancel={() => setIsShopifyFormOpen(false)}
        />
      )}
    </div>
  );
};
