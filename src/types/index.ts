export interface AgentState {
  id: string;
  name: string;
  status: 'idle' | 'running' | 'paused' | 'error';
  currentTask?: string;
  progress: number;
  lastActivity: Date;
  config: AgentConfig;
}

export interface AgentConfig {
  llmProvider: 'openrouter' | 'openai' | 'anthropic';
  model: string;
  maxTokens: number;
  temperature: number;
  streamingEnabled: boolean;
}

export interface Command {
  id: string;
  type: 'llm' | 'browser' | 'workflow' | 'system';
  name: string;
  description: string;
  parameters: Record<string, any>;
  handler: string;
}

export interface BrowserTab {
  id: string;
  url: string;
  title: string;
  status: 'loading' | 'ready' | 'error';
  agentId?: string;
}

export interface Workflow {
  id: string;
  name: string;
  description: string;
  status: 'draft' | 'active' | 'paused' | 'completed' | 'failed';
  steps: WorkflowStep[];
  schedule?: WorkflowSchedule;
  analytics: WorkflowAnalytics;
}

export interface WorkflowStep {
  id: string;
  type: 'llm' | 'browser' | 'api' | 'condition' | 'loop';
  name: string;
  config: Record<string, any>;
  dependencies: string[];
  status: 'pending' | 'running' | 'completed' | 'failed' | 'skipped';
}

export interface WorkflowSchedule {
  type: 'once' | 'recurring';
  startTime: Date;
  interval?: number;
  cron?: string;
}

export interface WorkflowAnalytics {
  executionCount: number;
  successRate: number;
  averageExecutionTime: number;
  lastExecution?: Date;
  errors: WorkflowError[];
}

export interface WorkflowError {
  id: string;
  timestamp: Date;
  message: string;
  step: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
}

export interface LLMResponse {
  id: string;
  content: string;
  tokens: number;
  model: string;
  timestamp: Date;
  streaming: boolean;
}
