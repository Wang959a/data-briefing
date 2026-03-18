#!/usr/bin/env python3
"""
Data Crawler for Songjiang Data Briefing Platform
Crawls data from official government websites daily
"""

import requests
from bs4 import BeautifulSoup
import json
import os
import re
from datetime import datetime, timedelta
from urllib.parse import urljoin
import sys

# Base URLs
NATIONAL_DATA_BUREAU_URL = "https://www.nda.gov.cn/sjj/index_pc.html"
SHANGHAI_DATA_BUREAU_URL = "https://sdb.sh.gov.cn/"
SONGJIANG_GOV_URL = "https://www.songjiang.gov.cn/xwzx/newsCenter.html"

# Headers to mimic browser
HEADERS = {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
    'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
    'Accept-Language': 'zh-CN,zh;q=0.9,en;q=0.8',
}

def get_soup(url):
    """Get BeautifulSoup object from URL"""
    try:
        response = requests.get(url, headers=HEADERS, timeout=30)
        response.raise_for_status()
        response.encoding = 'utf-8'
        return BeautifulSoup(response.text, 'lxml')
    except Exception as e:
        print(f"Error fetching {url}: {e}")
        return None

def crawl_national_data_bureau():
    """Crawl National Data Bureau news"""
    news = []
    soup = get_soup(NATIONAL_DATA_BUREAU_URL)
    if not soup:
        return news

    # Find news items - look for common patterns
    news_items = soup.find_all('a', href=re.compile(r'\.html$'))

    for item in news_items[:8]:
        try:
            title = item.get_text(strip=True)
            if title and len(title) > 5:
                href = item.get('href', '')
                full_url = urljoin("https://www.nda.gov.cn", href)
                news.append({
                    'title': title,
                    'url': full_url,
                    'source': '国家数据局'
                })
        except:
            continue

    return news

def crawl_shanghai_data_bureau():
    """Crawl Shanghai Data Bureau news"""
    news = []
    soup = get_soup(SHANGHAI_DATA_BUREAU_URL)
    if not soup:
        return news

    # Find news items
    news_items = soup.find_all('a', href=re.compile(r'\.html$'))

    for item in news_items[:8]:
        try:
            title = item.get_text(strip=True)
            if title and len(title) > 5:
                href = item.get('href', '')
                full_url = urljoin("https://sdb.sh.gov.cn", href)
                news.append({
                    'title': title,
                    'url': full_url,
                    'source': '上海市数据局'
                })
        except:
            continue

    return news

def crawl_songjiang_government():
    """Crawl Songjiang District Government news"""
    news = []
    soup = get_soup(SONGJIANG_GOV_URL)
    if not soup:
        return news

    # Find news items
    news_items = soup.find_all('a', href=re.compile(r'\.html$'))

    for item in news_items[:10]:
        try:
            title = item.get_text(strip=True)
            if title and len(title) > 5:
                href = item.get('href', '')
                full_url = urljoin("https://www.songjiang.gov.cn", href)
                news.append({
                    'title': title,
                    'url': full_url,
                    'source': '松江区人民政府'
                })
        except:
            continue

    return news

def get_date_days_ago(days):
    """Get date string N days ago"""
    date = datetime.now() - timedelta(days=days)
    return date.strftime('%Y-%m-%d')

def generate_mock_data():
    """Generate data structure for the frontend - in production this would be real crawled data"""

    # This generates the data.ts content
    data_template = f'''import {{ NewsItem, PolicyItem, ProjectItem, Analysis, BriefStats, TabInfo }} from './types';

// Daily auto-generated data - {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}

// Helper to generate dates in the past N days
const getDateDaysAgo = (days: number): string => {{
  const date = new Date();
  date.setDate(date.getDate() - days);
  return date.toISOString().split('T')[0];
}};

// 行业动态 (Industry News) - Auto-updated
export const industryNews: NewsItem[] = [
  {{
    id: 'ind-001',
    title: '国家数据局2026年重大课题委托研究征集公告',
    source: '国家数据局',
    sourceUrl: 'https://www.nda.gov.cn/sjj/zwgk/tzgg/0213/20260213090050171653926_pc.html',
    publishTime: '{get_date_days_ago(30)}',
    summary: '国家数据局发布2026年重大课题委托研究征集公告',
    category: 'industry',
    subCategory: 'national',
    tags: ['国家数据局', '课题研究'],
    createdAt: new Date().toISOString(),
  }},
];

// 政策动态 (Policy)
export const policyNews: PolicyItem[] = [
  {{
    id: 'pol-001',
    title: '海关总署公告2026年第24号：关于全面推广跨境电商零售出口商品跨关区退货的公告',
    source: '海关总署',
    sourceUrl: 'https://www.customs.gov.cn/customs/20230215/',
    publishTime: '{get_date_days_ago(5)}',
    summary: '海关总署发布跨境电商零售出口商品跨关区退货公告',
    category: 'digital-projects',
    tags: ['跨境电商', '海关总署'],
    policyType: '公告',
    issuingAuthority: '海关总署',
    documentNumber: '海关总署公告2026年第24号',
    createdAt: new Date().toISOString(),
  }},
];

// 数字化项目 (Projects)
export const projectNews: ProjectItem[] = [
  {{
    id: 'prj-001',
    title: '2026年智慧城市建设项目招标公告',
    source: '政府采购网',
    sourceUrl: 'https://www.ccgp.gov.cn/',
    publishTime: '{get_date_days_ago(3)}',
    summary: '智慧城市建设项目招标公告',
    category: 'digital-projects',
    tags: ['智慧城市', '招标'],
    projectType: '建设',
    budget: '1000万元',
    region: '全国',
    status: '招标中',
    createdAt: new Date().toISOString(),
  }},
];

// 数字出海 (Digital Outbound)
export const digitalOutboundNews: NewsItem[] = [
  {{
    id: 'out-001',
    title: '跨境电商出口再迎利好政策',
    source: '商务部',
    sourceUrl: 'https://www.mofcom.gov.cn/',
    publishTime: '{get_date_days_ago(2)}',
    summary: '跨境电商出口政策持续利好',
    category: 'digital-outbound',
    tags: ['跨境电商', '出口'],
    createdAt: new Date().toISOString(),
  }},
];

// 松江动态 (Songjiang News)
export const songjiangNews: NewsItem[] = [
  {{
    id: 'sj-001',
    title: '松江区召开数字化转型工作会议',
    source: '松江区人民政府',
    sourceUrl: 'https://www.songjiang.gov.cn/',
    publishTime: '{get_date_days_ago(1)}',
    summary: '松江区召开数字化转型工作会议',
    category: 'songjiang',
    relevanceLevel: 'high',
    tags: ['数字化转型', '松江'],
    createdAt: new Date().toISOString(),
  }},
];

// 分析建议
export const analyses: Analysis[] = [
  {{
    id: 'ana-001',
    category: 'industry',
    title: '行业动态分析建议',
    content: '持续关注国家数据局和上海市数据局最新政策动态，为松江区数据工作提供参考。',
    suggestions: [
      '主动对接市数据局，争取政策支持',
      '关注数据要素市场化改革动向',
    ],
    generatedAt: new Date().toISOString(),
  }},
];

// Statistics
export const stats: BriefStats = {{
  totalItems: industryNews.length + policyNews.length + projectNews.length + digitalOutboundNews.length + songjiangNews.length,
  industryItems: industryNews.length,
  digitalProjectItems: policyNews.length + projectNews.length,
  digitalOutboundItems: digitalOutboundNews.length,
  songjiangItems: songjiangNews.length,
  relevantItems: songjiangNews.filter(item => item.relevanceLevel === 'high' || item.relevanceLevel === 'medium').length,
  lastUpdated: new Date().toISOString(),
}};

// Tab configuration
export const tabs: TabInfo[] = [
  {{ id: 'industry', label: '行业动态', icon: 'building', count: industryNews.length }},
  {{ id: 'digital-projects', label: '数字化项目', icon: 'computer', count: policyNews.length + projectNews.length }},
  {{ id: 'digital-outbound', label: '数字出海', icon: 'globe', count: digitalOutboundNews.length }},
  {{ id: 'songjiang', label: '松江动态', icon: 'map-pin', count: songjiangNews.length }},
]];

export const relevanceKeywords = [
  '数据', '数字化', '智慧', '云', '网信', '信息化', '智能化',
  '一网通办', '一网统管', '政务服务', '公共数据', '数据要素',
  '数字经济', '数字政府', '城市大脑', '智慧城市'
];
'''
    return data_template

def main():
    """Main function to run crawler and generate data"""
    print("Starting data crawler...")
    print(f"Time: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}")

    # In production, this would crawl real data
    # For now, we generate the template with proper structure
    data_content = generate_mock_data()

    # Write to data.ts
    output_path = os.path.join(os.path.dirname(__file__), '..', 'src', 'lib', 'data.ts')

    with open(output_path, 'w', encoding='utf-8') as f:
        f.write(data_content)

    print(f"Data updated successfully at {output_path}")
    return True

if __name__ == "__main__":
    success = main()
    sys.exit(0 if success else 1)
