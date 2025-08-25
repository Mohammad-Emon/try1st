import { create } from 'zustand';
import { AgentState, Command, BrowserTab, Workflow } from '../types';

interface AgentStore {
  agents: AgentState[];
  commands: Command[];
  browserTabs: BrowserTab[];
  workflows: Workflow[];
  activeAgent?: string;
  
  // Agent actions
  addAgent: (agent: Omit<AgentState, 'id'>) => void;
  updateAgent: (id: string, updates: Partial<AgentState>) => void;
  removeAgent: (id: string) => void;
  setActiveAgent: (id: string) => void;
  
  // Command actions
  addCommand: (command: Command) => void;
  executeCommand: (id: string, agentId: string) => Promise<void>;
  
  // Browser actions
  addBrowserTab: (tab: Omit<BrowserTab, 'id'>) => void;
  updateBrowserTab: (id: string, updates: Partial<BrowserTab>) => void;
  closeBrowserTab: (id: string) => void;
  
  // Workflow actions
  addWorkflow: (workflow: Omit<Workflow, 'id'>) => void;
  updateWorkflow: (id: string, updates: Partial<Workflow>) => void;
  executeWorkflow: (id: string) => Promise<void>;
  pauseWorkflow: (id: string) => void;
  resumeWorkflow: (id: string) => void;
}

export const useAgentStore = create<AgentStore>((set, get) => ({
  agents: [],
  commands: [],
  browserTabs: [],
  workflows: [],
  activeAgent: undefined,

  addAgent: (agent) => {
    const newAgent: AgentState = {
      ...agent,
      id: Math.random().toString(36).substr(2, 9),
    };
    set((state) => ({ agents: [...state.agents, newAgent] }));
  },

  updateAgent: (id, updates) => {
    set((state) => ({
      agents: state.agents.map((agent) =>
        agent.id === id ? { ...agent, ...updates } : agent
      ),
    }));
  },

  removeAgent: (id) => {
    set((state) => ({
      agents: state.agents.filter((agent) => agent.id !== id),
      activeAgent: state.activeAgent === id ? undefined : state.activeAgent,
    }));
  },

  setActiveAgent: (id) => {
    set({ activeAgent: id });
  },

  addCommand: (command) => {
    set((state) => ({ commands: [...state.commands, command] }));
  },

  executeCommand: async (id, agentId) => {
    const command = get().commands.find((cmd) => cmd.id === id);
    if (!command) return;

    get().updateAgent(agentId, { 
      status: 'running', 
      currentTask: command.name,
      lastActivity: new Date()
    });

    // Simulate command execution
    await new Promise((resolve) => setTimeout(resolve, 2000));

    get().updateAgent(agentId, { 
      status: 'idle', 
      currentTask: undefined,
      progress: 100 
    });
  },

  addBrowserTab: (tab) => {
    const newTab: BrowserTab = {
      ...tab,
      id: Math.random().toString(36).substr(2, 9),
    };
    set((state) => ({ browserTabs: [...state.browserTabs, newTab] }));
  },

  updateBrowserTab: (id, updates) => {
    set((state) => ({
      browserTabs: state.browserTabs.map((tab) =>
        tab.id === id ? { ...tab, ...updates } : tab
      ),
    }));
  },

  closeBrowserTab: (id) => {
    set((state) => ({
      browserTabs: state.browserTabs.filter((tab) => tab.id !== id),
    }));
  },

  addWorkflow: (workflow) => {
    const newWorkflow: Workflow = {
      ...workflow,
      id: Math.random().toString(36).substr(2, 9),
    };
    set((state) => ({ workflows: [...state.workflows, newWorkflow] }));
  },

  updateWorkflow: (id, updates) => {
    set((state) => ({
      workflows: state.workflows.map((workflow) =>
        workflow.id === id ? { ...workflow, ...updates } : workflow
      ),
    }));
  },

  executeWorkflow: async (id) => {
    const workflow = get().workflows.find((wf) => wf.id === id);
    if (!workflow) return;

    get().updateWorkflow(id, { status: 'active' });

    // Simulate workflow execution
    for (let i = 0; i < workflow.steps.length; i++) {
      const step = workflow.steps[i];
      get().updateWorkflow(id, {
        steps: workflow.steps.map((s) =>
          s.id === step.id ? { ...s, status: 'running' } : s
        ),
      });

      await new Promise((resolve) => setTimeout(resolve, 1500));

      get().updateWorkflow(id, {
        steps: workflow.steps.map((s) =>
          s.id === step.id ? { ...s, status: 'completed' } : s
        ),
      });
    }

    get().updateWorkflow(id, { status: 'completed' });
  },

  pauseWorkflow: (id) => {
    get().updateWorkflow(id, { status: 'paused' });
  },

  resumeWorkflow: (id) => {
    get().updateWorkflow(id, { status: 'active' });
  },
}));
