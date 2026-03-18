import { FileText, Building2, Globe, MapPin, AlertCircle } from 'lucide-react';
import { BriefStats } from '../lib/types';

interface StatsCardsProps {
  stats: BriefStats;
}

export default function StatsCards({ stats }: StatsCardsProps) {
  const cards = [
    {
      label: '数据总量',
      value: stats.totalItems,
      icon: FileText,
      color: 'bg-primary-500',
      textColor: 'text-primary-600',
      bgColor: 'bg-primary-50',
    },
    {
      label: '行业动态',
      value: stats.industryItems,
      icon: Building2,
      color: 'bg-blue-500',
      textColor: 'text-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      label: '数字项目',
      value: stats.digitalProjectItems,
      icon: Globe,
      color: 'bg-accent-500',
      textColor: 'text-accent-600',
      bgColor: 'bg-accent-50',
    },
    {
      label: '松江动态',
      value: stats.songjiangItems,
      icon: MapPin,
      color: 'bg-success-500',
      textColor: 'text-success-600',
      bgColor: 'bg-success-50',
    },
    {
      label: '重点关注',
      value: stats.relevantItems,
      icon: AlertCircle,
      color: 'bg-destructive-500',
      textColor: 'text-destructive-600',
      bgColor: 'bg-destructive-50',
    },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
      {cards.map((card, index) => (
        <div
          key={card.label}
          className="bg-white rounded-xl border border-gray-200 p-4 hover:shadow-md transition-shadow"
          style={{ animationDelay: `${index * 0.1}s` }}
        >
          <div className="flex items-center justify-between mb-2">
            <div className={`p-2 rounded-lg ${card.bgColor}`}>
              <card.icon className={`w-4 h-4 ${card.textColor}`} />
            </div>
            <span className="text-2xl font-bold text-gray-900">
              {card.value}
            </span>
          </div>
          <p className="text-xs text-gray-600">{card.label}</p>
        </div>
      ))}
    </div>
  );
}
