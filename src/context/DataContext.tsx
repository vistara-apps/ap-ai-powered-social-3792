import React, { createContext, useContext, useState, useEffect } from 'react';

interface DataContextType {
  metrics: {
    totalUsers: number;
    activeConnections: number;
    contentEngagement: number;
    aiAccuracy: number;
  };
  socialFeed: SocialPost[];
  networkData: NetworkNode[];
  refreshData: () => void;
}

interface SocialPost {
  id: string;
  author: string;
  content: string;
  engagement: number;
  aiScore: number;
  timestamp: string;
  tags: string[];
}

interface NetworkNode {
  id: string;
  x: number;
  y: number;
  size: number;
  color: string;
  connections: string[];
  label: string;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [metrics, setMetrics] = useState({
    totalUsers: 24567,
    activeConnections: 1834,
    contentEngagement: 89.4,
    aiAccuracy: 94.2,
  });

  const [socialFeed, setSocialFeed] = useState<SocialPost[]>([
    {
      id: '1',
      author: 'Alex Chen',
      content: 'Just discovered this amazing AI tool that curates content based on user behavior patterns...',
      engagement: 847,
      aiScore: 92,
      timestamp: '2 hours ago',
      tags: ['AI', 'Tech', 'Innovation']
    },
    {
      id: '2',
      author: 'Sarah Kim',
      content: 'The future of social media is personalized AI curation. No more endless scrolling through irrelevant content.',
      engagement: 1234,
      aiScore: 88,
      timestamp: '4 hours ago',
      tags: ['SocialMedia', 'AI', 'Future']
    },
    {
      id: '3',
      author: 'David Rodriguez',
      content: 'Machine learning algorithms are getting scary good at predicting what content will go viral.',
      engagement: 567,
      aiScore: 95,
      timestamp: '6 hours ago',
      tags: ['ML', 'Viral', 'Prediction']
    }
  ]);

  const [networkData, setNetworkData] = useState<NetworkNode[]>([
    { id: 'node1', x: 200, y: 150, size: 12, color: '#8B5CF6', connections: ['node2', 'node3'], label: 'AI Hub' },
    { id: 'node2', x: 350, y: 100, size: 8, color: '#3B82F6', connections: ['node1', 'node4'], label: 'Content' },
    { id: 'node3', x: 150, y: 250, size: 10, color: '#10B981', connections: ['node1', 'node5'], label: 'Users' },
    { id: 'node4', x: 450, y: 200, size: 6, color: '#F59E0B', connections: ['node2'], label: 'Analytics' },
    { id: 'node5', x: 300, y: 300, size: 14, color: '#EF4444', connections: ['node3', 'node6'], label: 'Engagement' },
    { id: 'node6', x: 400, y: 350, size: 7, color: '#8B5CF6', connections: ['node5'], label: 'Insights' },
    { id: 'node7', x: 100, y: 180, size: 9, color: '#3B82F6', connections: ['node1'], label: 'Data' },
    { id: 'node8', x: 500, y: 120, size: 5, color: '#10B981', connections: ['node4'], label: 'Reports' }
  ]);

  const refreshData = () => {
    setMetrics(prev => ({
      totalUsers: prev.totalUsers + Math.floor(Math.random() * 100),
      activeConnections: prev.activeConnections + Math.floor(Math.random() * 50),
      contentEngagement: Math.min(100, prev.contentEngagement + (Math.random() - 0.5) * 2),
      aiAccuracy: Math.min(100, prev.aiAccuracy + (Math.random() - 0.5) * 1),
    }));
  };

  useEffect(() => {
    const interval = setInterval(refreshData, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <DataContext.Provider value={{ metrics, socialFeed, networkData, refreshData }}>
      {children}
    </DataContext.Provider>
  );
};