import { ExternalLink, Tag as TagIcon } from 'lucide-react';
import { NewsItem, ProjectItem, PolicyItem, RelevanceLevel } from '../lib/types';

interface NewsCardProps {
  item: NewsItem | ProjectItem | PolicyItem;
  type: 'news' | 'project' | 'policy';
}

const getRelevanceBadge = (level?: RelevanceLevel) => {
  if (!level || level === 'low') return null;

  const badges = {
    high: { label: '高度相关', className: 'bg-destructive-100 text-destructive-700 border-destructive-200' },
    medium: { label: '中度相关', className: 'bg-warning-100 text-warning-700 border-warning-200' },
  };

  const badge = badges[level];
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium border ${badge.className}`}>
      <TagIcon className="w-3 h-3 mr-1" />
      {badge.label}
    </span>
  );
};

const getProjectStatusBadge = (status?: string) => {
  if (!status) return null;

  const statusConfig: Record<string, { label: string; className: string }> = {
    '招标中': { label: '招标中', className: 'bg-accent-100 text-accent-700 border-accent-200' },
    '建设中': { label: '建设中', className: 'bg-primary-100 text-primary-700 border-primary-200' },
    '已验收': { label: '已验收', className: 'bg-success-100 text-success-700 border-success-200' },
  };

  const config = statusConfig[status];
  if (!config) return null;

  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium border ${config.className}`}>
      {config.label}
    </span>
  );
};

const getPolicyTypeBadge = (policyType?: string) => {
  if (!policyType) return null;

  return (
    <span className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium bg-secondary-100 text-secondary-700 border border-secondary-200">
      {policyType}
    </span>
  );
};

const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  const now = new Date();
  const diffTime = Math.abs(now.getTime() - date.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays <= 1) return '今天';
  if (diffDays <= 2) return '昨天';
  if (diffDays <= 7) return `${diffDays}天前`;
  return date.toLocaleDateString('zh-CN', { month: 'short', day: 'numeric' });
};

export default function NewsCard({ item, type }: NewsCardProps) {
  const isSongjiang = item.category === 'songjiang';
  const hasRelevance = isSongjiang && (item.relevanceLevel === 'high' || item.relevanceLevel === 'medium');

  // Extract project-specific fields
  const projectItem = type === 'project' ? (item as ProjectItem) : null;
  const policyItem = type === 'policy' ? (item as PolicyItem) : null;

  return (
    <a
      href={item.sourceUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`news-card block bg-white rounded-xl border transition-all duration-300 hover:shadow-lg group ${
        hasRelevance
          ? item.relevanceLevel === 'high'
            ? 'border-l-4 border-l-destructive shadow-md'
            : 'border-l-4 border-l-warning shadow-md'
          : 'border-gray-200 hover:border-primary-300'
      }`}
    >
      <div className="p-5">
        {/* Header: Source and Time */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className="source-badge">
              {item.source}
            </span>
            {type === 'policy' && policyItem?.policyType && (
              getPolicyTypeBadge(policyItem.policyType)
            )}
            {type === 'project' && projectItem?.status && (
              getProjectStatusBadge(projectItem.status)
            )}
          </div>
          <span className="text-xs text-gray-500 flex items-center gap-1">
            {formatDate(item.publishTime)}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-base font-semibold text-gray-900 group-hover:text-primary-600 transition-colors line-clamp-2 mb-2">
          {item.title}
        </h3>

        {/* Summary */}
        <p className="text-sm text-gray-600 line-clamp-3 mb-3">
          {item.summary}
        </p>

        {/* Tags and Relevance Badge */}
        <div className="flex flex-wrap items-center gap-2 mt-3">
          {item.tags?.slice(0, 3).map((tag, index) => (
            <span
              key={index}
              className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-600"
            >
              {tag}
            </span>
          ))}
          {getRelevanceBadge(item.relevanceLevel)}

          {/* Project specific info */}
          {type === 'project' && projectItem?.budget && (
            <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-accent-50 text-accent-700">
              预算: {projectItem.budget}
            </span>
          )}
          {type === 'project' && projectItem?.region && (
            <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-600">
              {projectItem.region}
            </span>
          )}

          {/* Policy specific info */}
          {type === 'policy' && policyItem?.issuingAuthority && (
            <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-600">
              {policyItem.issuingAuthority}
            </span>
          )}
        </div>

        {/* External Link Indicator */}
        <div className="flex items-center justify-end mt-3 text-primary-600 text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity">
          <span>查看原文</span>
          <ExternalLink className="w-3 h-3 ml-1" />
        </div>
      </div>
    </a>
  );
}
