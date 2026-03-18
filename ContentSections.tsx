import NewsCard from './NewsCard';
import AnalysisPanel from './AnalysisPanel';
import { NewsItem, PolicyItem, ProjectItem, Analysis } from '../lib/types';

interface ContentSectionProps {
  news?: NewsItem[];
  projects?: ProjectItem[];
  policies?: PolicyItem[];
  analysis?: Analysis;
}

export function IndustrySection({ news, analysis }: ContentSectionProps) {
  // Group news by sub-category
  const national = news.filter(n => n.subCategory === 'national');
  const shanghai = news.filter(n => n.subCategory === 'shanghai');
  const districts = news.filter(n => n.subCategory === 'districts');

  return (
    <div className="space-y-8">
      {/* National Section */}
      {national.length > 0 && (
        <section className="animate-fade-in">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-1 h-6 bg-primary-600 rounded"></div>
            <h2 className="text-lg font-semibold text-gray-900">国家数据局动态</h2>
            <span className="text-sm text-gray-500">({national.length})</span>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {national.map((item, index) => (
              <div key={item.id} className="animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <NewsCard item={item} type="news" />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Shanghai Section */}
      {shanghai.length > 0 && (
        <section className="animate-fade-in">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-1 h-6 bg-accent-500 rounded"></div>
            <h2 className="text-lg font-semibold text-gray-900">上海市数据局动态</h2>
            <span className="text-sm text-gray-500">({shanghai.length})</span>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {shanghai.map((item, index) => (
              <div key={item.id} className="animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <NewsCard item={item} type="news" />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Districts Section */}
      {districts.length > 0 && (
        <section className="animate-fade-in">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-1 h-6 bg-success-500 rounded"></div>
            <h2 className="text-lg font-semibold text-gray-900">上海各区数据局动态</h2>
            <span className="text-sm text-gray-500">({districts.length})</span>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {districts.map((item, index) => (
              <div key={item.id} className="animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <NewsCard item={item} type="news" />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Analysis Section */}
      {analysis && (
        <section className="mt-8 animate-fade-in">
          <AnalysisPanel analysis={analysis} />
        </section>
      )}
    </div>
  );
}

export function DigitalProjectsSection({ policies, projects, analysis }: ContentSectionProps) {
  return (
    <div className="space-y-8">
      {/* Policy Section */}
      {policies && policies.length > 0 && (
        <section className="animate-fade-in">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-1 h-6 bg-primary-600 rounded"></div>
            <h2 className="text-lg font-semibold text-gray-900">政策动态</h2>
            <span className="text-sm text-gray-500">({policies.length})</span>
            <span className="text-xs text-gray-400 ml-2">近30天</span>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {policies.map((item, index) => (
              <div key={item.id} className="animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <NewsCard item={item} type="policy" />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Projects Section */}
      {projects && projects.length > 0 && (
        <section className="animate-fade-in">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-1 h-6 bg-accent-500 rounded"></div>
            <h2 className="text-lg font-semibold text-gray-900">政务智能化项目</h2>
            <span className="text-sm text-gray-500">({projects.length})</span>
            <span className="text-xs text-gray-400 ml-2">全国范围</span>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {projects.map((item, index) => (
              <div key={item.id} className="animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <NewsCard item={item} type="project" />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Analysis Section */}
      {analysis && (
        <section className="mt-8 animate-fade-in">
          <AnalysisPanel analysis={analysis} />
        </section>
      )}
    </div>
  );
}

export function DigitalOutboundSection({ news, analysis }: ContentSectionProps) {
  return (
    <div className="space-y-8">
      {/* Main Content */}
      <section className="animate-fade-in">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {news.map((item, index) => (
            <div key={item.id} className="animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
              <NewsCard item={item} type="news" />
            </div>
          ))}
        </div>
      </section>

      {/* Analysis Section */}
      {analysis && (
        <section className="mt-8 animate-fade-in">
          <AnalysisPanel analysis={analysis} />
        </section>
      )}
    </div>
  );
}

export function SongjiangSection({ news, analysis }: ContentSectionProps) {
  // Group by relevance level
  const high = news.filter(n => n.relevanceLevel === 'high');
  const medium = news.filter(n => n.relevanceLevel === 'medium');
  const low = news.filter(n => !n.relevanceLevel || n.relevanceLevel === 'low');

  return (
    <div className="space-y-8">
      {/* High Relevance */}
      {high.length > 0 && (
        <section className="animate-fade-in">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-1 h-6 bg-destructive-500 rounded"></div>
            <h2 className="text-lg font-semibold text-gray-900">高度相关</h2>
            <span className="text-sm text-gray-500">({high.length})</span>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {high.map((item, index) => (
              <div key={item.id} className="animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <NewsCard item={item} type="news" />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Medium Relevance */}
      {medium.length > 0 && (
        <section className="animate-fade-in">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-1 h-6 bg-warning-500 rounded"></div>
            <h2 className="text-lg font-semibold text-gray-900">中度相关</h2>
            <span className="text-sm text-gray-500">({medium.length})</span>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {medium.map((item, index) => (
              <div key={item.id} className="animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <NewsCard item={item} type="news" />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Low Relevance */}
      {low.length > 0 && (
        <section className="animate-fade-in">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-1 h-6 bg-gray-400 rounded"></div>
            <h2 className="text-lg font-semibold text-gray-900">其他动态</h2>
            <span className="text-sm text-gray-500">({low.length})</span>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {low.map((item, index) => (
              <div key={item.id} className="animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <NewsCard item={item} type="news" />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Analysis Section */}
      {analysis && (
        <section className="mt-8 animate-fade-in">
          <AnalysisPanel analysis={analysis} />
        </section>
      )}
    </div>
  );
}
