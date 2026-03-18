import { Lightbulb, ChevronRight, User } from 'lucide-react';
import { Analysis } from '../lib/types';

interface AnalysisPanelProps {
  analysis: Analysis;
}

export default function AnalysisPanel({ analysis }: AnalysisPanelProps) {
  return (
    <div className="bg-gradient-to-br from-warning-50 to-warning-100 rounded-xl border border-warning-200 overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-warning-400 to-warning-500 px-5 py-3">
        <div className="flex items-center gap-2 text-white">
          <Lightbulb className="w-5 h-5" />
          <h3 className="font-semibold text-lg">建议分析</h3>
        </div>
        <p className="text-warning-100 text-sm mt-1">站在松江区数据局角度的分析与建议</p>
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Analysis Content */}
        <div className="mb-5">
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 mt-1">
              <div className="w-8 h-8 bg-warning-200 rounded-full flex items-center justify-center">
                <User className="w-4 h-4 text-warning-700" />
              </div>
            </div>
            <div className="flex-1">
              <p className="text-gray-700 text-sm leading-relaxed">
                {analysis.content}
              </p>
            </div>
          </div>
        </div>

        {/* Suggestions */}
        <div className="border-t border-warning-200 pt-4">
          <h4 className="text-sm font-semibold text-gray-800 mb-3 flex items-center gap-2">
            <ChevronRight className="w-4 h-4 text-warning-600" />
            工作建议
          </h4>
          <ul className="space-y-2">
            {analysis.suggestions.map((suggestion, index) => (
              <li key={index} className="flex items-start gap-2 text-sm text-gray-700">
                <span className="flex-shrink-0 w-5 h-5 bg-warning-200 rounded-full flex items-center justify-center text-xs font-medium text-warning-700">
                  {index + 1}
                </span>
                <span className="leading-relaxed">{suggestion}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Footer */}
        <div className="mt-4 pt-3 border-t border-warning-200 flex items-center justify-between text-xs text-gray-500">
          <span>生成时间: {new Date(analysis.generatedAt).toLocaleString('zh-CN')}</span>
          <span className="text-warning-600 font-medium">AI 智能分析</span>
        </div>
      </div>
    </div>
  );
}
