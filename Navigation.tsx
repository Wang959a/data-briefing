import { Building2, Computer, Globe, MapPin } from 'lucide-react';
import { Category, TabInfo } from '../lib/types';

interface NavigationProps {
  tabs: TabInfo[];
  activeTab: Category;
  onTabChange: (tab: Category) => void;
}

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  building: Building2,
  computer: Computer,
  globe: Globe,
  'map-pin': MapPin,
};

export default function Navigation({ tabs, activeTab, onTabChange }: NavigationProps) {
  return (
    <nav className="bg-white border-b border-gray-200 shadow-sm sticky top-16 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex space-x-1 overflow-x-auto py-2">
          {tabs.map((tab) => {
            const Icon = iconMap[tab.icon] || Building2;
            const isActive = activeTab === tab.id;

            return (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 whitespace-nowrap ${
                  isActive
                    ? 'bg-primary-50 text-primary-700 shadow-sm'
                    : 'text-gray-600 hover:text-primary-600 hover:bg-gray-50'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-primary-600' : 'text-gray-400'}`} />
                <span>{tab.label}</span>
                <span
                  className={`ml-1 px-1.5 py-0.5 rounded-full text-xs ${
                    isActive
                      ? 'bg-primary-100 text-primary-700'
                      : 'bg-gray-100 text-gray-600'
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
