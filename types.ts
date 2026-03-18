// Data types for the Songjiang Data Briefing Platform

export type Category = 'industry' | 'digital-projects' | 'digital-outbound' | 'songjiang';

export type SubCategory =
  | 'national'           // 国家数据局
  | 'shanghai'          // 上海市数据局
  | 'districts';        // 上海16个区

export type RelevanceLevel = 'high' | 'medium' | 'low';

export interface NewsItem {
  id: string;
  title: string;
  source: string;
  sourceUrl: string;
  publishTime: string;
  summary: string;
  category: Category;
  subCategory?: SubCategory;
  relevanceLevel?: RelevanceLevel;
  tags?: string[];
  createdAt: string;
}

export type PolicyType = '通知' | '意见' | '办法' | '方案' | '规划' | '指南' | '评估报告' | '工作要点' | '实施方案' | '实施意见' | '公告' | '行动方案' | '研究报告';

export interface PolicyItem extends NewsItem {
  policyType?: PolicyType;
  issuingAuthority?: string;
  documentNumber?: string;
}

export interface ProjectItem extends NewsItem {
  projectType?: '规划' | '建设' | '验收' | '运维';
  budget?: string;
  bidder?: string;
  region?: string;
  status?: '招标中' | '建设中' | '已验收';
}

export interface Analysis {
  id: string;
  category: Category;
  title: string;
  content: string;
  suggestions: string[];
  generatedAt: string;
}

export interface BriefStats {
  totalItems: number;
  industryItems: number;
  digitalProjectItems: number;
  digitalOutboundItems: number;
  songjiangItems: number;
  relevantItems: number;
  lastUpdated: string;
}

export interface TabInfo {
  id: Category;
  label: string;
  icon: string;
  count: number;
}
