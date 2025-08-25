import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Globe, X, ExternalLink, RefreshCw } from 'lucide-react';
import { BrowserTab } from '../types';

interface BrowserTabsProps {
  tabs: BrowserTab[];
  onCloseTab: (id: string) => void;
  onNavigate: (id: string, url: string) => void;
  onCreateTab: (url: string) => void;
}

export const BrowserTabs: React.FC<BrowserTabsProps> = ({
  tabs,
  onCloseTab,
  onNavigate,
  onCreateTab,
}) => {
  const [newTabUrl, setNewTabUrl] = React.useState('');

  const handleCreateTab = () => {
    if (newTabUrl.trim()) {
      onCreateTab(newTabUrl);
      setNewTabUrl('');
    }
  };

  const getStatusIcon = (status: BrowserTab['status']) => {
    switch (status) {
      case 'loading':
        return <RefreshCw className="w-4 h-4 animate-spin text-blue-500" />;
      case 'error':
        return <X className="w-4 h-4 text-red-500" />;
      default:
        return <Globe className="w-4 h-4 text-green-500" />;
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-gray-900">Browser Tabs</h2>
        <div className="flex items-center space-x-2">
          <input
            type="url"
            placeholder="Enter URL to create new tab"
            value={newTabUrl}
            onChange={(e) => setNewTabUrl(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleCreateTab()}
            className="px-3 py-1.5 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            onClick={handleCreateTab}
            disabled={!newTabUrl.trim()}
            className="px-3 py-1.5 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-sm"
          >
            New Tab
          </button>
        </div>
      </div>

      <div className="space-y-3">
        <AnimatePresence>
          {tabs.map((tab) => (
            <motion.div
              key={tab.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow"
            >
              <div className="flex items-center space-x-3 flex-1">
                {getStatusIcon(tab.status)}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-2">
                    <h3 className="text-sm font-medium text-gray-900 truncate">
                      {tab.title}
                    </h3>
                    {tab.agentId && (
                      <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                        Agent: {tab.agentId.substring(0, 8)}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center space-x-2 mt-1">
                    <p className="text-sm text-gray-500 truncate">{tab.url}</p>
                    <button
                      onClick={() => window.open(tab.url, '_blank')}
                      className="text-gray-400 hover:text-gray-600"
                    >
                      <ExternalLink className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <span className={`px-2 py-1 rounded-full text-xs ${
                  tab.status === 'ready' ? 'bg-green-100 text-green-800' :
                  tab.status === 'loading' ? 'bg-blue-100 text-blue-800' :
                  'bg-red-100 text-red-800'
                }`}>
                  {tab.status}
                </span>
                <button
                  onClick={() => onCloseTab(tab.id)}
                  className="text-gray-400 hover:text-red-500 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {tabs.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            <Globe className="w-12 h-12 mx-auto mb-3 text-gray-300" />
            <p>No browser tabs open</p>
            <p className="text-sm">Create a new tab to get started</p>
          </div>
        )}
      </div>
    </div>
  );
};
