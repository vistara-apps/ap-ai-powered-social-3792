import React from 'react';
import NetworkVisualization from './NetworkVisualization';
import MetricsGrid from './MetricsGrid';
import SocialFeed from './SocialFeed';
import ChartsSection from './ChartsSection';

const Dashboard: React.FC = () => {
  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Localens</h1>
          <p className="text-gray-400">
            AI-powered social curation platform for intelligent content discovery
          </p>
        </div>
        <button className="px-6 py-2 bg-gradient-brand rounded-lg text-white font-medium hover:opacity-90 transition-opacity">
          Get Started
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <NetworkVisualization />
        </div>
        <div className="space-y-6">
          <MetricsGrid />
          <ChartsSection />
        </div>
      </div>

      <SocialFeed />
    </div>
  );
};

export default Dashboard;