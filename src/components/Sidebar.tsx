import React from 'react';
import { 
  BarChart3, 
  Users, 
  Brain, 
  Settings, 
  Search, 
  Bell,
  Home,
  TrendingUp,
  MessageSquare
} from 'lucide-react';

interface SidebarProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeSection, setActiveSection }) => {
  const menuItems = [
    { id: 'dashboard', icon: Home, label: 'Dashboard' },
    { id: 'analytics', icon: BarChart3, label: 'Analytics' },
    { id: 'users', icon: Users, label: 'Users' },
    { id: 'ai-insights', icon: Brain, label: 'AI Insights' },
    { id: 'trending', icon: TrendingUp, label: 'Trending' },
    { id: 'messages', icon: MessageSquare, label: 'Messages' },
    { id: 'settings', icon: Settings, label: 'Settings' },
  ];

  return (
    <div className="fixed left-0 top-0 h-full w-64 bg-dark-surface border-r border-dark-border p-6">
      <div className="flex items-center mb-8">
        <div className="w-8 h-8 bg-gradient-brand rounded-lg mr-3"></div>
        <h1 className="text-xl font-bold text-white">Localens</h1>
      </div>

      <div className="relative mb-6">
        <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
        <input
          type="text"
          placeholder="Search..."
          className="w-full bg-dark-bg border border-dark-border rounded-lg pl-10 pr-4 py-2 text-sm text-white placeholder-gray-400 focus:outline-none focus:border-brand-purple"
        />
      </div>

      <nav className="space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => setActiveSection(item.id)}
              className={`w-full flex items-center px-4 py-3 rounded-lg text-left transition-colors ${
                activeSection === item.id
                  ? 'bg-brand-purple text-white'
                  : 'text-gray-400 hover:text-white hover:bg-dark-bg'
              }`}
            >
              <Icon className="h-5 w-5 mr-3" />
              <span className="text-sm font-medium">{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="absolute bottom-6 left-6 right-6">
        <div className="flex items-center justify-between p-4 bg-dark-bg rounded-lg">
          <div className="flex items-center">
            <div className="w-8 h-8 bg-gradient-brand rounded-full mr-3"></div>
            <div>
              <p className="text-sm font-medium text-white">John Doe</p>
              <p className="text-xs text-gray-400">Administrator</p>
            </div>
          </div>
          <Bell className="h-4 w-4 text-gray-400" />
        </div>
      </div>
    </div>
  );
};

export default Sidebar;