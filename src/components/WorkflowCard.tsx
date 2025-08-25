import React from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, BarChart3, Calendar, CheckCircle, XCircle } from 'lucide-react';
import { Workflow } from '../types';
import { format } from 'date-fns';

interface WorkflowCardProps {
  workflow: Workflow;
  onExecute: () => void;
  onPause: () => void;
  onResume: () => void;
}

export const WorkflowCard: React.FC<WorkflowCardProps> = ({
  workflow,
  onExecute,
  onPause,
  onResume,
}) => {
  const getStatusColor = (status: Workflow['status']) => {
    switch (status) {
      case 'active': return 'bg-green-500';
      case 'paused': return 'bg-yellow-500';
      case 'failed': return 'bg-red-500';
      case 'completed': return 'bg-blue-500';
      default: return 'bg-gray-500';
    }
  };

  const getStepStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'failed': return <XCircle className="w-4 h-4 text-red-500" />;
      case 'running': return <div className="w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />;
      default: return <div className="w-4 h-4 border-2 border-gray-300 rounded-full" />;
    }
  };

  const completedSteps = workflow.steps.filter(step => step.status === 'completed').length;
  const progress = (completedSteps / workflow.steps.length) * 100;

  return (
    <motion.div
      layout
      className="bg-white rounded-lg shadow-md p-6 border border-gray-200"
      whileHover={{ scale: 1.02 }}
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className={`w-3 h-3 rounded-full ${getStatusColor(workflow.status)}`} />
          <h3 className="text-lg font-semibold text-gray-900">{workflow.name}</h3>
        </div>
        <div className="flex items-center space-x-2">
          <BarChart3 className="w-4 h-4 text-gray-500" />
          <span className="text-sm text-gray-500">{workflow.status}</span>
        </div>
      </div>

      <p className="text-sm text-gray-600 mb-4">{workflow.description}</p>

      <div className="mb-4">
        <div className="flex justify-between text-sm mb-1">
          <span className="text-gray-600">Progress</span>
          <span className="text-gray-900">{completedSteps}/{workflow.steps.length} steps</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <motion.div
            className="bg-blue-600 h-2 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
      </div>

      <div className="mb-4 space-y-2">
        <div className="text-sm font-medium text-gray-700 mb-2">Steps:</div>
        <div className="max-h-32 overflow-y-auto space-y-1">
          {workflow.steps.map((step) => (
            <div key={step.id} className="flex items-center space-x-2 text-sm">
              {getStepStatusIcon(step.status)}
              <span className="text-gray-700">{step.name}</span>
              <span className="text-xs text-gray-500 ml-auto">({step.type})</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mb-4 grid grid-cols-2 gap-4 text-sm">
        <div>
          <span className="text-gray-600">Success Rate:</span>
          <div className="font-medium text-gray-900">
            {(workflow.analytics.successRate * 100).toFixed(1)}%
          </div>
        </div>
        <div>
          <span className="text-gray-600">Executions:</span>
          <div className="font-medium text-gray-900">
            {workflow.analytics.executionCount}
          </div>
        </div>
      </div>

      {workflow.analytics.lastExecution && (
        <div className="mb-4 flex items-center space-x-2 text-sm text-gray-600">
          <Calendar className="w-4 h-4" />
          <span>Last run: {format(workflow.analytics.lastExecution, 'MMM d, HH:mm')}</span>
        </div>
      )}

      <div className="flex space-x-2">
        {workflow.status === 'draft' && (
          <button
            onClick={onExecute}
            className="flex items-center space-x-1 px-3 py-1.5 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
          >
            <Play className="w-4 h-4" />
            <span>Execute</span>
          </button>
        )}
        
        {workflow.status === 'active' && (
          <button
            onClick={onPause}
            className="flex items-center space-x-1 px-3 py-1.5 bg-yellow-600 text-white rounded-md hover:bg-yellow-700 transition-colors"
          >
            <Pause className="w-4 h-4" />
            <span>Pause</span>
          </button>
        )}
        
        {workflow.status === 'paused' && (
          <button
            onClick={onResume}
            className="flex items-center space-x-1 px-3 py-1.5 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
          >
            <Play className="w-4 h-4" />
            <span>Resume</span>
          </button>
        )}
      </div>
    </motion.div>
  );
};
