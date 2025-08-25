import React from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, Square, Settings, Activity } from 'lucide-react';
import { AgentState } from '../types';
import { formatDistanceToNow } from 'date-fns';

interface AgentCardProps {
  agent: AgentState;
  onStart: () => void;
  onPause: () => void;
  onStop: () => void;
  onConfigure: () => void;
  isActive: boolean;
}

export const AgentCard: React.FC<AgentCardProps> = ({
  agent,
  onStart,
  onPause,
  onStop,
  onConfigure,
  isActive,
}) => {
  const getStatusColor = (status: AgentState['status']) => {
    switch (status) {
      case 'running': return 'bg-green-500';
      case 'paused': return 'bg-yellow-500';
      case 'error': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusText = (status: AgentState['status']) => {
    switch (status) {
      case 'running': return 'Running';
      case 'paused': return 'Paused';
      case 'error': return 'Error';
      default: return 'Idle';
    }
  };

  return (
    <motion.div
      layout
      className={`bg-white rounded-lg shadow-md p-6 border-2 transition-all duration-200 ${
        isActive ? 'border-blue-500 shadow-lg' : 'border-gray-200'
      }`}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className={`w-3 h-3 rounded-full ${getStatusColor(agent.status)}`} />
          <h3 className="text-lg font-semibold text-gray-900">{agent.name}</h3>
        </div>
        <div className="flex items-center space-x-2">
          <Activity className="w-4 h-4 text-gray-500" />
          <span className="text-sm text-gray-500">{getStatusText(agent.status)}</span>
        </div>
      </div>

      {agent.currentTask && (
        <div className="mb-4">
          <p className="text-sm text-gray-600 mb-2">Current Task:</p>
          <p className="text-sm font-medium text-gray-900">{agent.currentTask}</p>
          <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
            <motion.div
              className="bg-blue-600 h-2 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${agent.progress}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </div>
      )}

      <div className="mb-4 space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Model:</span>
          <span className="text-gray-900">{agent.config.model}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Last Activity:</span>
          <span className="text-gray-900">
            {formatDistanceToNow(agent.lastActivity, { addSuffix: true })}
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex space-x-2">
          {agent.status === 'idle' && (
            <button
              onClick={onStart}
              className="flex items-center space-x-1 px-3 py-1.5 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
            >
              <Play className="w-4 h-4" />
              <span>Start</span>
            </button>
          )}
          
          {agent.status === 'running' && (
            <button
              onClick={onPause}
              className="flex items-center space-x-1 px-3 py-1.5 bg-yellow-600 text-white rounded-md hover:bg-yellow-700 transition-colors"
            >
              <Pause className="w-4 h-4" />
              <span>Pause</span>
            </button>
          )}
          
          {(agent.status === 'running' || agent.status === 'paused') && (
            <button
              onClick={onStop}
              className="flex items-center space-x-1 px-3 py-1.5 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors"
            >
              <Square className="w-4 h-4" />
              <span>Stop</span>
            </button>
          )}
        </div>

        <button
          onClick={onConfigure}
          className="flex items-center space-x-1 px-3 py-1.5 bg-gray-600 text-white rounded-md hover:bg-gray-700 transition-colors"
        >
          <Settings className="w-4 h-4" />
          <span>Config</span>
        </button>
      </div>
    </motion.div>
  );
};
