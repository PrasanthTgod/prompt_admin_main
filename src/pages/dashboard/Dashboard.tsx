import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { FileText, Cpu, TrendingUp, DollarSign, Plus } from 'lucide-react';
import DashboardLayout from '../../components/layout/DashboardLayout';

const Dashboard: React.FC = () => {
  const { prompts, models, history } = useApp();

  const totalCost = history.reduce((sum, h) => sum + h.cost, 0);
  const totalTokens = history.reduce((sum, h) => sum + h.totalTokens, 0);

  const recentHistory = history.slice(-5).reverse();

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Dashboard</h2>
          <p className="text-gray-600 mt-1">Welcome to your AI Prompt Management System</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Prompts</p>
                <p className="text-3xl font-bold text-gray-900 mt-1">{prompts.length}</p>
              </div>
              <div className="bg-purple-100 rounded-lg p-3">
                <FileText className="w-6 h-6 text-purple-600" />
              </div>
            </div>
            <Link
              to="/dashboard/prompts"
              className="text-sm text-purple-600 hover:text-purple-700 mt-3 inline-block"
            >
              Manage prompts →
            </Link>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">AI Models</p>
                <p className="text-3xl font-bold text-gray-900 mt-1">{models.length}</p>
              </div>
              <div className="bg-blue-100 rounded-lg p-3">
                <Cpu className="w-6 h-6 text-blue-600" />
              </div>
            </div>
            <Link
              to="/dashboard/models"
              className="text-sm text-blue-600 hover:text-blue-700 mt-3 inline-block"
            >
              Configure models →
            </Link>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Tokens</p>
                <p className="text-3xl font-bold text-gray-900 mt-1">
                  {totalTokens.toLocaleString()}
                </p>
              </div>
              <div className="bg-green-100 rounded-lg p-3">
                <TrendingUp className="w-6 h-6 text-green-600" />
              </div>
            </div>
            <Link
              to="/dashboard/history"
              className="text-sm text-green-600 hover:text-green-700 mt-3 inline-block"
            >
              View history →
            </Link>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Cost</p>
                <p className="text-3xl font-bold text-gray-900 mt-1">
                  ${totalCost.toFixed(4)}
                </p>
              </div>
              <div className="bg-yellow-100 rounded-lg p-3">
                <DollarSign className="w-6 h-6 text-yellow-600" />
              </div>
            </div>
            <p className="text-sm text-gray-500 mt-3">Lifetime spending</p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link
              to="/dashboard/prompts?new=true"
              className="flex items-center gap-3 p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-purple-400 hover:bg-purple-50 transition-colors"
            >
              <Plus className="w-5 h-5 text-purple-600" />
              <span className="font-medium text-gray-700">Create New Prompt</span>
            </Link>
            <Link
              to="/dashboard/models?new=true"
              className="flex items-center gap-3 p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-400 hover:bg-blue-50 transition-colors"
            >
              <Plus className="w-5 h-5 text-blue-600" />
              <span className="font-medium text-gray-700">Add AI Model</span>
            </Link>
            <Link
              to="/dashboard/history"
              className="flex items-center gap-3 p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-green-400 hover:bg-green-50 transition-colors"
            >
              <TrendingUp className="w-5 h-5 text-green-600" />
              <span className="font-medium text-gray-700">View Analytics</span>
            </Link>
          </div>
        </div>

        {/* Recent History */}
        {recentHistory.length > 0 && (
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
            <div className="space-y-3">
              {recentHistory.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                >
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">{item.promptTitle}</p>
                    <p className="text-sm text-gray-600">
                      {item.modelName} • {item.totalTokens.toLocaleString()} tokens
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-gray-900">${item.cost.toFixed(4)}</p>
                    <p className="text-xs text-gray-500">
                      {new Date(item.timestamp).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
