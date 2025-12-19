import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { Plus, Edit, Trash2, X, Save, Cpu, Key } from 'lucide-react';
import type { AIModel } from '../../types';

const Models: React.FC = () => {
  const { models, addModel, updateModel, deleteModel } = useApp();
  const [showModal, setShowModal] = useState(false);
  const [editingModel, setEditingModel] = useState<AIModel | null>(null);
  const [formData, setFormData] = useState<Omit<AIModel, 'id'>>({
    name: '',
    provider: 'openai',
    apiKey: '',
    endpoint: '',
    maxTokens: 4096,
    costPerInputToken: 0,
    costPerOutputToken: 0,
  });

  const handleOpenCreate = () => {
    setEditingModel(null);
    setFormData({
      name: '',
      provider: 'openai',
      apiKey: '',
      endpoint: '',
      maxTokens: 4096,
      costPerInputToken: 0,
      costPerOutputToken: 0,
    });
    setShowModal(true);
  };

  const handleOpenEdit = (model: AIModel) => {
    setEditingModel(model);
    setFormData({
      name: model.name,
      provider: model.provider,
      apiKey: model.apiKey || '',
      endpoint: model.endpoint || '',
      maxTokens: model.maxTokens,
      costPerInputToken: model.costPerInputToken,
      costPerOutputToken: model.costPerOutputToken,
    });
    setShowModal(true);
  };

  const handleSave = () => {
    if (editingModel) {
      updateModel(editingModel.id, formData);
    } else {
      addModel(formData);
    }
    setShowModal(false);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this model?')) {
      deleteModel(id);
    }
  };

  const getProviderColor = (provider: string) => {
    switch (provider) {
      case 'openai':
        return 'bg-green-100 text-green-700';
      case 'gemini':
        return 'bg-blue-100 text-blue-700';
      case 'anthropic':
        return 'bg-purple-100 text-purple-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">AI Models</h2>
            <p className="text-gray-600 mt-1">Configure your AI model integrations</p>
          </div>
          <button onClick={handleOpenCreate} className="btn-primary flex items-center gap-2">
            <Plus className="w-4 h-4" />
            Add Model
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {models.map((model) => (
            <div key={model.id} className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <Cpu className="w-5 h-5 text-gray-600" />
                    <h3 className="text-lg font-semibold text-gray-900">{model.name}</h3>
                  </div>
                  <span className={`inline-block text-xs px-2 py-1 rounded ${getProviderColor(model.provider)}`}>
                    {model.provider.toUpperCase()}
                  </span>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleOpenEdit(model)}
                    className="text-gray-500 hover:text-blue-600"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(model.id)}
                    className="text-gray-500 hover:text-red-600"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Max Tokens:</span>
                  <span className="font-medium">{model.maxTokens.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Input Cost:</span>
                  <span className="font-medium">${(model.costPerInputToken * 1000).toFixed(4)}/1K</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Output Cost:</span>
                  <span className="font-medium">${(model.costPerOutputToken * 1000).toFixed(4)}/1K</span>
                </div>
                {model.apiKey && (
                  <div className="flex items-center gap-2 text-green-600 mt-3">
                    <Key className="w-4 h-4" />
                    <span className="text-xs">API Key Configured</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Create/Edit Modal */}
        {showModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-bold text-gray-900">
                    {editingModel ? 'Edit Model' : 'Add New Model'}
                  </h3>
                  <button onClick={() => setShowModal(false)}>
                    <X className="w-6 h-6 text-gray-500" />
                  </button>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Model Name</label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="input-field"
                      placeholder="e.g., GPT-4, Gemini Pro"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Provider</label>
                    <select
                      value={formData.provider}
                      onChange={(e) => setFormData({ ...formData, provider: e.target.value as any })}
                      className="input-field"
                    >
                      <option value="openai">OpenAI</option>
                      <option value="gemini">Google Gemini</option>
                      <option value="anthropic">Anthropic</option>
                      <option value="custom">Custom</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">API Key (Optional)</label>
                    <input
                      type="password"
                      value={formData.apiKey}
                      onChange={(e) => setFormData({ ...formData, apiKey: e.target.value })}
                      className="input-field"
                      placeholder="Enter your API key"
                    />
                  </div>

                  {formData.provider === 'custom' && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">API Endpoint</label>
                      <input
                        type="url"
                        value={formData.endpoint}
                        onChange={(e) => setFormData({ ...formData, endpoint: e.target.value })}
                        className="input-field"
                        placeholder="https://api.example.com/v1"
                      />
                    </div>
                  )}

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Max Tokens</label>
                    <input
                      type="number"
                      value={formData.maxTokens}
                      onChange={(e) => setFormData({ ...formData, maxTokens: parseInt(e.target.value) })}
                      className="input-field"
                      placeholder="4096"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Input Cost (per 1K tokens)
                      </label>
                      <input
                        type="number"
                        step="0.0001"
                        value={formData.costPerInputToken * 1000}
                        onChange={(e) =>
                          setFormData({ ...formData, costPerInputToken: parseFloat(e.target.value) / 1000 })
                        }
                        className="input-field"
                        placeholder="0.0015"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Output Cost (per 1K tokens)
                      </label>
                      <input
                        type="number"
                        step="0.0001"
                        value={formData.costPerOutputToken * 1000}
                        onChange={(e) =>
                          setFormData({ ...formData, costPerOutputToken: parseFloat(e.target.value) / 1000 })
                        }
                        className="input-field"
                        placeholder="0.002"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex gap-3 mt-6">
                  <button onClick={handleSave} className="btn-primary flex-1 flex items-center justify-center gap-2">
                    <Save className="w-4 h-4" />
                    Save Model
                  </button>
                  <button onClick={() => setShowModal(false)} className="btn-secondary flex-1">
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default Models;
