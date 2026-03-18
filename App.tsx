import { useState, useEffect } from 'react';
import Header from './components/Header';
import Navigation from './components/Navigation';
import StatsCards from './components/StatsCards';
import AnalysisPanel from './components/AnalysisPanel';
import {
  IndustrySection,
  DigitalProjectsSection,
  DigitalOutboundSection,
  SongjiangSection,
} from './components/ContentSections';
import {
  industryNews,
  policyNews,
  projectNews,
  digitalOutboundNews,
  songjiangNews,
  analyses,
  stats,
  tabs,
} from './lib/data';
import { Category } from './lib/types';

function App() {
  const [activeTab, setActiveTab] = useState<Category>('industry');
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(new Date().toISOString());

  const handleRefresh = async () => {
    setIsRefreshing(true);
    // Simulate data refresh (in production, this would call the API)
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setLastUpdated(new Date().toISOString());
    setIsRefreshing(false);
  };

  // Get current analysis based on active tab
  const currentAnalysis = analyses.find((a) => a.category === activeTab);

  // Render content based on active tab (without analysis panel - it's now in sidebar)
  const renderContent = () => {
    switch (activeTab) {
      case 'industry':
        return <IndustrySection news={industryNews} analysis={undefined} />;
      case 'digital-projects':
        return (
          <DigitalProjectsSection
            policies={policyNews}
            projects={projectNews}
            analysis={undefined}
          />
        );
      case 'digital-outbound':
        return <DigitalOutboundSection news={digitalOutboundNews} analysis={undefined} />;
      case 'songjiang':
        return <SongjiangSection news={songjiangNews} analysis={undefined} />;
      default:
        return null;
    }
  };

  // Update stats with current counts
  const currentStats = {
    ...stats,
    lastUpdated,
    industryItems: industryNews.length,
    digitalProjectItems: policyNews.length + projectNews.length,
    digitalOutboundItems: digitalOutboundNews.length,
    songjiangItems: songjiangNews.length,
    relevantItems: songjiangNews.filter(
      (item) => item.relevanceLevel === 'high' || item.relevanceLevel === 'medium'
    ).length,
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <Header
        onRefresh={handleRefresh}
        isRefreshing={isRefreshing}
        lastUpdated={lastUpdated}
      />

      {/* Navigation Tabs */}
      <Navigation
        tabs={tabs}
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Stats Overview */}
        <StatsCards stats={currentStats} />

        {/* Two Column Layout: Left Sidebar + Right Content */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Left Sidebar - Analysis Panel */}
          <div className="lg:col-span-1">
            <div className="lg:sticky lg:top-6">
              {currentAnalysis && <AnalysisPanel analysis={currentAnalysis} />}
            </div>
          </div>

          {/* Right Content Area */}
          <div className="lg:col-span-3">
            <div className="animate-fade-in">
              {renderContent()}
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-sm text-gray-600">
              <span className="font-medium">松江数智简报平台</span>
              <span className="mx-2">|</span>
              <span>每日自动更新</span>
            </div>
            <div className="flex items-center gap-4 text-sm text-gray-500">
              <span>数据来源：各政府官方网站</span>
              <span className="hidden sm:inline">|</span>
              <span className="hidden sm:inline">更新时间为每日 7:00</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
