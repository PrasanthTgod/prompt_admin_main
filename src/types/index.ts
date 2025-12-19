export interface User {
  id: string;
  email: string;
  name: string;
  createdAt: Date;
}

export interface Prompt {
  id: string;
  title: string;
  content: string;
  variables: PromptVariable[];
  createdAt: Date;
  updatedAt: Date;
  userId: string;
}

export interface PromptVariable {
  name: string;
  description?: string;
  defaultValue?: string;
}

export interface AIModel {
  id: string;
  name: string;
  provider: 'openai' | 'gemini' | 'anthropic' | 'custom';
  apiKey?: string;
  endpoint?: string;
  maxTokens: number;
  costPerInputToken: number;  // Cost in USD per 1K tokens
  costPerOutputToken: number; // Cost in USD per 1K tokens
}

export interface PromptExecution {
  id: string;
  promptId: string;
  modelId: string;
  input: string;
  output: string;
  inputTokens: number;
  outputTokens: number;
  totalCost: number;
  executedAt: Date;
  variables: Record<string, string>;
}

export interface TokenUsageHistory {
  id: string;
  userId: string;
  modelName: string;
  promptTitle: string;
  inputTokens: number;
  outputTokens: number;
  totalTokens: number;
  cost: number;
  timestamp: Date;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  loading: boolean;
}

export interface PromptFormData {
  title: string;
  content: string;
  variables: PromptVariable[];
}

export interface LoginFormData {
  email: string;
  password: string;
}

export interface RegisterFormData {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export interface ForgotPasswordFormData {
  email: string;
}

export interface AIExecutionRequest {
  promptId: string;
  modelId: string;
  variables: Record<string, string>;
}

export interface AIExecutionResponse {
  output: string;
  inputTokens: number;
  outputTokens: number;
  cost: number;
}
