import React, { createContext, useContext, useState, useEffect } from 'react';
import type { Prompt, AIModel, PromptExecution, TokenUsageHistory } from '../types';

interface AppContextType {
  prompts: Prompt[];
  models: AIModel[];
  executions: PromptExecution[];
  history: TokenUsageHistory[];
  addPrompt: (prompt: Omit<Prompt, 'id' | 'createdAt' | 'updatedAt' | 'userId'>) => void;
  updatePrompt: (id: string, prompt: Partial<Prompt>) => void;
  deletePrompt: (id: string) => void;
  addModel: (model: Omit<AIModel, 'id'>) => void;
  updateModel: (id: string, model: Partial<AIModel>) => void;
  deleteModel: (id: string) => void;
  executePrompt: (promptId: string, modelId: string, variables: Record<string, string>) => Promise<PromptExecution>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [prompts, setPrompts] = useState<Prompt[]>([]);
  const [models, setModels] = useState<AIModel[]>([]);
  const [executions, setExecutions] = useState<PromptExecution[]>([]);
  const [history, setHistory] = useState<TokenUsageHistory[]>([]);

  useEffect(() => {
    // Load data from localStorage
    const storedPrompts = localStorage.getItem('prompts');
    const storedModels = localStorage.getItem('models');
    const storedExecutions = localStorage.getItem('executions');
    const storedHistory = localStorage.getItem('history');

    if (storedPrompts) setPrompts(JSON.parse(storedPrompts));
    if (storedModels) setModels(JSON.parse(storedModels));
    if (storedExecutions) setExecutions(JSON.parse(storedExecutions));
    if (storedHistory) setHistory(JSON.parse(storedHistory));

    // Add default models if none exist
    if (!storedModels) {
      const defaultModels: AIModel[] = [
        {
          id: '1',
          name: 'GPT-4',
          provider: 'openai',
          maxTokens: 8192,
          costPerInputToken: 0.03 / 1000,
          costPerOutputToken: 0.06 / 1000,
        },
        {
          id: '2',
          name: 'GPT-3.5 Turbo',
          provider: 'openai',
          maxTokens: 4096,
          costPerInputToken: 0.0015 / 1000,
          costPerOutputToken: 0.002 / 1000,
        },
        {
          id: '3',
          name: 'Gemini Pro',
          provider: 'gemini',
          maxTokens: 32768,
          costPerInputToken: 0.00025 / 1000,
          costPerOutputToken: 0.0005 / 1000,
        },
      ];
      setModels(defaultModels);
      localStorage.setItem('models', JSON.stringify(defaultModels));
    }
  }, []);

  const addPrompt = (promptData: Omit<Prompt, 'id' | 'createdAt' | 'updatedAt' | 'userId'>) => {
    const newPrompt: Prompt = {
      ...promptData,
      id: Date.now().toString(),
      createdAt: new Date(),
      updatedAt: new Date(),
      userId: '1', // Get from auth context
    };
    const updated = [...prompts, newPrompt];
    setPrompts(updated);
    localStorage.setItem('prompts', JSON.stringify(updated));
  };

  const updatePrompt = (id: string, promptData: Partial<Prompt>) => {
    const updated = prompts.map(p =>
      p.id === id ? { ...p, ...promptData, updatedAt: new Date() } : p
    );
    setPrompts(updated);
    localStorage.setItem('prompts', JSON.stringify(updated));
  };

  const deletePrompt = (id: string) => {
    const updated = prompts.filter(p => p.id !== id);
    setPrompts(updated);
    localStorage.setItem('prompts', JSON.stringify(updated));
  };

  const addModel = (modelData: Omit<AIModel, 'id'>) => {
    const newModel: AIModel = {
      ...modelData,
      id: Date.now().toString(),
    };
    const updated = [...models, newModel];
    setModels(updated);
    localStorage.setItem('models', JSON.stringify(updated));
  };

  const updateModel = (id: string, modelData: Partial<AIModel>) => {
    const updated = models.map(m => (m.id === id ? { ...m, ...modelData } : m));
    setModels(updated);
    localStorage.setItem('models', JSON.stringify(updated));
  };

  const deleteModel = (id: string) => {
    const updated = models.filter(m => m.id !== id);
    setModels(updated);
    localStorage.setItem('models', JSON.stringify(updated));
  };

  const executePrompt = async (
    promptId: string,
    modelId: string,
    variables: Record<string, string>
  ): Promise<PromptExecution> => {
    const prompt = prompts.find(p => p.id === promptId);
    const model = models.find(m => m.id === modelId);

    if (!prompt || !model) {
      throw new Error('Prompt or model not found');
    }

    // Replace variables in prompt content
    let processedContent = prompt.content;
    Object.entries(variables).forEach(([key, value]) => {
      processedContent = processedContent.replace(new RegExp(`{{${key}}}`, 'g'), value);
    });

    // Simulate API call and token counting
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Mock token counts (in real app, this would come from API)
    const inputTokens = Math.floor(processedContent.length / 4);
    const outputTokens = Math.floor(Math.random() * 500) + 100;
    const totalCost =
      (inputTokens * model.costPerInputToken) + (outputTokens * model.costPerOutputToken);

    const execution: PromptExecution = {
      id: Date.now().toString(),
      promptId,
      modelId,
      input: processedContent,
      output: `Mock response from ${model.name}. This is a simulated output. In a real application, this would be the actual response from the AI model.`,
      inputTokens,
      outputTokens,
      totalCost,
      executedAt: new Date(),
      variables,
    };

    // Save execution
    const updatedExecutions = [...executions, execution];
    setExecutions(updatedExecutions);
    localStorage.setItem('executions', JSON.stringify(updatedExecutions));

    // Update history
    const historyEntry: TokenUsageHistory = {
      id: Date.now().toString(),
      userId: '1',
      modelName: model.name,
      promptTitle: prompt.title,
      inputTokens,
      outputTokens,
      totalTokens: inputTokens + outputTokens,
      cost: totalCost,
      timestamp: new Date(),
    };

    const updatedHistory = [...history, historyEntry];
    setHistory(updatedHistory);
    localStorage.setItem('history', JSON.stringify(updatedHistory));

    return execution;
  };

  return (
    <AppContext.Provider
      value={{
        prompts,
        models,
        executions,
        history,
        addPrompt,
        updatePrompt,
        deletePrompt,
        addModel,
        updateModel,
        deleteModel,
        executePrompt,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
