import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import DashboardLayout from '../../components/layout/DashboardLayout';
import {
  Plus,
  Edit,
  Trash2,
  Play,
  X,
  Save,
  FileText,
  Variable,
} from 'lucide-react';
import type { Prompt, PromptVariable } from '../../types';

const Prompts: React.FC = () => {
  const { prompts, models, addPrompt, updatePrompt, deletePrompt, executePrompt } = useApp();
  const [showModal, setShowModal] = useState(false);
  const [showExecuteModal, setShowExecuteModal] = useState(false);
  const [editingPrompt, setEditingPrompt] = useState<Prompt | null>(null);
  const [executingPrompt, setExecutingPrompt] = useState<Prompt | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    variables: [] as PromptVariable[],
  });
  const [variableValues, setVariableValues] = useState<Record<string, string>>({});
  const [selectedModel, setSelectedModel] = useState('');
  const [executing, setExecuting] = useState(false);
  const [executionResult, setExecutionResult] = useState<string>('');

  const handleOpenCreate = () => {
    setEditingPrompt(null);
    setFormData({ title: '', content: '', variables: [] });
    setShowModal(true);
  };

  const handleOpenEdit = (prompt: Prompt) => {
    setEditingPrompt(prompt);
    setFormData({
      title: prompt.title,
      content: prompt.content,
      variables: prompt.variables,
    });
    setShowModal(true);
  };

  const handleSave = () => {
    if (editingPrompt) {
      updatePrompt(editingPrompt.id, formData);
    } else {
      addPrompt(formData);
    }
    setShowModal(false);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this prompt?')) {
      deletePrompt(id);
    }
  };

  const handleAddVariable = () => {
    setFormData({
      ...formData,
      variables: [...formData.variables, { name: '', description: '', defaultValue: '' }],
    });
  };

  const handleRemoveVariable = (index: number) => {
    setFormData({
      ...formData,
      variables: formData.variables.filter((_, i) => i !== index),
    });
  };

  const handleVariableChange = (index: number, field: keyof PromptVariable, value: string) => {
    const updated = [...formData.variables];
    updated[index] = { ...updated[index], [field]: value };
    setFormData({ ...formData, variables: updated });
  };

  const handleOpenExecute = (prompt: Prompt) => {
    setExecutingPrompt(prompt);
    setSelectedModel(models[0]?.id || '');
    const initialValues: Record<string, string> = {};
    prompt.variables.forEach((v) => {
      initialValues[v.name] = v.defaultValue || '';
    });
    setVariableValues(initialValues);
    setExecutionResult('');
    setShowExecuteModal(true);
  };

  const handleExecute = async () => {
    if (!executingPrompt || !selectedModel) return;

    setExecuting(true);
    try {
      const result = await executePrompt(executingPrompt.id, selectedModel, variableValues);
      setExecutionResult(result.output);
    } catch (error) {
      alert('Execution failed');
    } finally {
      setExecuting(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Prompt Management</h2>
            <p className="text-gray-600 mt-1">Create and manage your AI prompts</p>
          </div>
          <button onClick={handleOpenCreate} className="btn-primary flex items-center gap-2">
            <Plus className="w-4 h-4" />
            New Prompt
          </button>
        </div>

        {prompts.length === 0 ? (
          <div className="bg-white rounded-lg shadow p-12 text-center">
            <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No prompts yet</h3>
            <p className="text-gray-600 mb-6">Get started by creating your first prompt</p>
            <button onClick={handleOpenCreate} className="btn-primary">
              Create First Prompt
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {prompts.map((prompt) => (
              <div key={prompt.id} className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-lg font-semibold text-gray-900">{prompt.title}</h3>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleOpenEdit(prompt)}
                      className="text-gray-500 hover:text-blue-600"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(prompt.id)}
                      className="text-gray-500 hover:text-red-600"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <p className="text-sm text-gray-600 mb-4 line-clamp-3">{prompt.content}</p>
                {prompt.variables.length > 0 && (
                  <div className="mb-4">
                    <p className="text-xs text-gray-500 mb-2">Variables:</p>
                    <div className="flex flex-wrap gap-1">
                      {prompt.variables.map((v, i) => (
                        <span
                          key={i}
                          className="inline-flex items-center gap-1 bg-purple-100 text-purple-700 text-xs px-2 py-1 rounded"
                        >
                          <Variable className="w-3 h-3" />
                          {v.name}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                <button
                  onClick={() => handleOpenExecute(prompt)}
                  className="btn-primary w-full flex items-center justify-center gap-2"
                >
                  <Play className="w-4 h-4" />
                  Execute
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Create/Edit Modal */}
        {showModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-bold text-gray-900">
                    {editingPrompt ? 'Edit Prompt' : 'Create New Prompt'}
                  </h3>
                  <button onClick={() => setShowModal(false)}>
                    <X className="w-6 h-6 text-gray-500" />
                  </button>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Title</label>
                    <input
                      type="text"
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      className="input-field"
                      placeholder="Enter prompt title"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Content (use {'{{'} and {'}}'}  for variables, e.g., {'{{'} name {'}}'}  )
                    </label>
                    <textarea
                      value={formData.content}
                      onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                      className="input-field h-32"
                      placeholder="Enter your prompt content here..."
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label className="block text-sm font-medium text-gray-700">Variables</label>
                      <button
                        onClick={handleAddVariable}
                        className="text-sm text-purple-600 hover:text-purple-700 flex items-center gap-1"
                      >
                        <Plus className="w-4 h-4" />
                        Add Variable
                      </button>
                    </div>
                    {formData.variables.map((variable, index) => (
                      <div key={index} className="flex gap-2 mb-2">
                        <input
                          type="text"
                          value={variable.name}
                          onChange={(e) => handleVariableChange(index, 'name', e.target.value)}
                          className="input-field flex-1"
                          placeholder="Variable name"
                        />
                        <input
                          type="text"
                          value={variable.defaultValue}
                          onChange={(e) =>
                            handleVariableChange(index, 'defaultValue', e.target.value)
                          }
                          className="input-field flex-1"
                          placeholder="Default value"
                        />
                        <button
                          onClick={() => handleRemoveVariable(index)}
                          className="text-red-600 hover:text-red-700"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex gap-3 mt-6">
                  <button onClick={handleSave} className="btn-primary flex-1 flex items-center justify-center gap-2">
                    <Save className="w-4 h-4" />
                    Save Prompt
                  </button>
                  <button onClick={() => setShowModal(false)} className="btn-secondary flex-1">
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Execute Modal */}
        {showExecuteModal && executingPrompt && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg max-w-3xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-bold text-gray-900">Execute Prompt</h3>
                  <button onClick={() => setShowExecuteModal(false)}>
                    <X className="w-6 h-6 text-gray-500" />
                  </button>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Select AI Model
                    </label>
                    <select
                      value={selectedModel}
                      onChange={(e) => setSelectedModel(e.target.value)}
                      className="input-field"
                    >
                      {models.map((model) => (
                        <option key={model.id} value={model.id}>
                          {model.name} ({model.provider})
                        </option>
                      ))}
                    </select>
                  </div>

                  {executingPrompt.variables.length > 0 && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Variable Values
                      </label>
                      {executingPrompt.variables.map((variable) => (
                        <div key={variable.name} className="mb-3">
                          <label className="block text-xs text-gray-600 mb-1">
                            {variable.name}
                          </label>
                          <input
                            type="text"
                            value={variableValues[variable.name] || ''}
                            onChange={(e) =>
                              setVariableValues({
                                ...variableValues,
                                [variable.name]: e.target.value,
                              })
                            }
                            className="input-field"
                            placeholder={variable.description || `Enter ${variable.name}`}
                          />
                        </div>
                      ))}
                    </div>
                  )}

                  <button
                    onClick={handleExecute}
                    disabled={executing}
                    className="btn-primary w-full disabled:opacity-50"
                  >
                    {executing ? 'Executing...' : 'Execute Prompt'}
                  </button>

                  {executionResult && (
                    <div className="mt-4">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Result
                      </label>
                      <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                        <p className="text-sm text-gray-800 whitespace-pre-wrap">
                          {executionResult}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default Prompts;
