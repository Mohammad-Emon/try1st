import React from 'react';
import { motion } from 'framer-motion';
import { Bot, Globe, Workflow, BarChart3, Plus } from 'lucide-react';
import { useAgentStore } from '../stores/agentStore';
import { AgentCard } from './AgentCard';
import { WorkflowCard } from './WorkflowCard';
import { BrowserTabs } from './BrowserTabs';
import { faker } from '@faker-js/faker';

export const Dashboard: React.FC = () => {
  const {
    agents,
    workflows,
    browserTabs,
    activeAgent,
    addAgent,
    updateAgent,
    setActiveAgent,
    executeWorkflow,
    pauseWorkflow,
    resumeWorkflow,
    addBrowserTab,
    closeBrowserTab,
  } = useAgentStore();

  const [activeTab, setActiveTab] = React.useState<'agents' | 'workflows' | 'browser' | 'analytics'>('agents');

  // Initialize with sample data
  React.useEffect(() => {
    if (agents.length === 0) {
      // Add sample agents
      addAgent({
        name: 'Content Generator',
        status: 'idle',
        progress: 0,
        lastActivity: new Date(),
        config: {
          llmProvider: 'openrouter',
          model: 'meta-llama/llama-3.2-3b-instruct:free',
          maxTokens: 2000,
          temperature: 0.7,
          streamingEnabled: true,
        },
      });

      addAgent({
        name: 'Data Scraper',
        status: 'idle',
        progress: 0,
        lastActivity: new Date(Date.now() - 1000 * 60 * 30),
        config: {
          llmProvider: 'openrouter',
          model: 'microsoft/phi-3-mini-128k-instruct:free',
          maxTokens: 1500,
          temperature: 0.3,
          streamingEnabled: false,
        },
      });
    }
  }, [agents.length, addAgent]);

  const handleAgentAction = (agentId: string, action: 'start' | 'pause' | 'stop') => {
    switch (action) {
      case 'start':
        updateAgent(agentId, { 
          status: 'running', 
          currentTask: 'Processing tasks...',
          lastActivity: new Date()
        });
        setActiveAgent(agentId);
        break;
      case 'pause':
        updateAgent(agentId, { status: 'paused' });
        break;
      case 'stop':
        updateAgent(agentId, { 
          status: 'idle', 
          currentTask: undefined, 
          progress: 0 
        });
        break;
    }
  };

  const createSampleWorkflow = () => {
    const workflow = {
      name: faker.company.buzzPhrase(),
      description: faker.lorem.sentence(),
      status: 'draft' as const,
      steps: [
        {
          id: faker.string.uuid(),
          type: 'llm' as const,
          name: 'Generate Content',
          config: { prompt: 'Generate marketing copy' },
          dependencies: [],
          status: 'pending' as const,
        },
        {
          id: faker.string.uuid(),
          type: 'browser' as const,
          name: 'Open Website',
          config: { url: 'https://example.com' },
          dependencies: [],
          status: 'pending' as const,
        },
        {
          id: faker.string.uuid(),
          type: 'api' as const,
          name: 'Send Data',
          config: { endpoint: '/api/submit' },
          dependencies: [],
          status: 'pending' as const,
        },
      ],
      analytics: {
        executionCount: faker.number.int({ min: 0, max: 50 }),
        successRate: faker.number.float({ min: 0.5, max: 1 }),
        averageExecutionTime: faker.number.int({ min: 5000, max: 60000 }),
        lastExecution: faker.date.recent(),
        errors: [],
      },
    };

    useAgentStore.getState().addWorkflow(workflow);
  };

  const stats = [
    {
      label: 'Active Agents',
      value: agents.filter(a => a.status === 'running').length,
      icon: Bot,
      color: 'text-green-600',
    },
    {
      label: 'Browser Tabs',
      value: browserTabs.length,
      icon: Globe,
      color: 'text-blue-600',
    },
    {
      label: 'Workflows',
      value: workflows.length,
      icon: Workflow,
      color: 'text-purple-600',
    },
    {
      label: 'Success Rate',
      value: workflows.length > 0 
        ? `${((workflows.reduce((acc, w) => acc + w.analytics.successRate, 0) / workflows.length) * 100).toFixed(1)}%`
        : '0%',
      icon: BarChart3,
      color: 'text-orange-600',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">GuruCli Agent Dashboard</h1>
          <p className="text-gray-600">Manage your AI agents, workflows, and browser automation</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-lg shadow-md p-6"
            >
              <div className="flex items-center">
                <stat.icon className={`w-8 h-8 ${stat.color}`} />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                  <p className="text-2xl font-semibold text-gray-900">{stat.value}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Navigation Tabs */}
        <div className="mb-6">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              {[
                { id: 'agents', label: 'Agents', icon: Bot },
                { id: 'workflows', label: 'Workflows', icon: Workflow },
                { id: 'browser', label: 'Browser', icon: Globe },
                { id: 'analytics', label: 'Analytics', icon: BarChart3 },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`group inline-flex items-center py-2 px-1 border-b-2 font-medium text-sm ${
                    activeTab === tab.id
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <tab.icon className="w-5 h-5 mr-2" />
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Content */}
        <div className="space-y-6">
          {activeTab === 'agents' && (
            <>
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-semibold text-gray-900">AI Agents</h2>
                <button
                  onClick={() => addAgent({
                    name: `Agent ${agents.length + 1}`,
                    status: 'idle',
                    progress: 0,
                    lastActivity: new Date(),
                    config: {
                      llmProvider: 'openrouter',
                      model: 'meta-llama/llama-3.2-3b-instruct:free',
                      maxTokens: 2000,
                      temperature: 0.7,
                      streamingEnabled: true,
                    },
                  })}
                  className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Agent</span>
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {agents.map((agent) => (
                  <AgentCard
                    key={agent.id}
                    agent={agent}
                    isActive={activeAgent === agent.id}
                    onStart={() => handleAgentAction(agent.id, 'start')}
                    onPause={() => handleAgentAction(agent.id, 'pause')}
                    onStop={() => handleAgentAction(agent.id, 'stop')}
                    onConfigure={() => console.log('Configure agent', agent.id)}
                  />
                ))}
              </div>
            </>
          )}

          {activeTab === 'workflows' && (
            <>
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-semibold text-gray-900">Workflows</h2>
                <button
                  onClick={createSampleWorkflow}
                  className="flex items-center space-x-2 px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700"
                >
                  <Plus className="w-4 h-4" />
                  <span>Create Workflow</span>
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {workflows.map((workflow) => (
                  <WorkflowCard
                    key={workflow.id}
                    workflow={workflow}
                    onExecute={() => executeWorkflow(workflow.id)}
                    onPause={() => pauseWorkflow(workflow.id)}
                    onResume={() => resumeWorkflow(workflow.id)}
                  />
                ))}
              </div>
            </>
          )}

          {activeTab === 'browser' && (
            <BrowserTabs
              tabs={browserTabs}
              onCloseTab={closeBrowserTab}
              onNavigate={(id, url) => console.log('Navigate', id, url)}
              onCreateTab={(url) => addBrowserTab({ url, title: 'Loading...', status: 'loading' })}
            />
          )}

          {activeTab === 'analytics' && (
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Enterprise Analytics</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600 mb-2">
                    {workflows.reduce((acc, w) => acc + w.analytics.executionCount, 0)}
                  </div>
                  <div className="text-gray-600">Total Executions</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600 mb-2">
                    {workflows.length > 0 
                      ? ((workflows.reduce((acc, w) => acc + w.analytics.successRate, 0) / workflows.length) * 100).toFixed(1)
                      : 0}%
                  </div>
                  <div className="text-gray-600">Average Success Rate</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-600 mb-2">
                    {workflows.length > 0 
                      ? Math.round(workflows.reduce((acc, w) => acc + w.analytics.averageExecutionTime, 0) / workflows.length / 1000)
                      : 0}s
                  </div>
                  <div className="text-gray-600">Avg Execution Time</div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
