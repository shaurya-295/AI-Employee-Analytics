import { useState } from 'react';
import api from '../services/api';
import AIResultCard from '../components/AIResultCard';
import LoadingSpinner from '../components/LoadingSpinner';
import toast from 'react-hot-toast';
import {
  Sparkles, Brain, TrendingUp, Users, Award, AlertCircle, ChevronRight, RefreshCw
} from 'lucide-react';

const AIRecommendationsPage = () => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const generateRecommendations = async () => {
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const res = await api.post('/ai/recommend');
      setResult(res.data);
      toast.success('AI analysis complete! 🤖');
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to generate recommendations';
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="font-display font-bold text-3xl text-surface-text flex items-center gap-3">
            <Sparkles className="w-8 h-8 text-brand-400" />
            AI Recommendations
          </h1>
          <p className="text-surface-muted text-sm mt-2">
            Powered by OpenRouter AI — Analyze performance, get promotion/training suggestions
          </p>
        </div>

        <button
          onClick={generateRecommendations}
          disabled={loading}
          className="btn-primary text-base px-6 py-3"
          style={{ boxShadow: '0 0 24px rgba(20,184,166,0.1)' }}
        >
          {loading ? (
            <>
              <LoadingSpinner size="sm" />
              <span>Analyzing...</span>
            </>
          ) : (
            <>
              <Brain className="w-5 h-5" />
              Generate AI Analysis
            </>
          )}
        </button>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="glass-card-static p-16 text-center">
          <div className="flex flex-col items-center gap-6">
            <div className="relative">
              <div className="w-20 h-20 rounded-full flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, rgba(20,184,166,0.1), rgba(16,185,129,0.15))' }}>
                <Brain className="w-10 h-10 text-brand-400 animate-pulse" />
              </div>
              <div className="absolute inset-0 rounded-full border-2 border-brand-500/30 animate-ping" />
            </div>
            <div>
              <h3 className="font-display font-semibold text-surface-text text-lg mb-2">AI is analyzing your team...</h3>
              <p className="text-surface-muted text-sm">Processing employee data and generating personalized insights</p>
            </div>
            <div className="flex gap-2">
              {['Fetching data', 'Building prompt', 'Calling AI', 'Parsing results'].map((step, i) => (
                <span key={i} className="text-xs px-2.5 py-1 rounded-lg text-surface-muted"
                  style={{ background: 'rgba(0,0,0,0.05)', border: '1px solid rgba(0,0,0,0.05)' }}>
                  {step}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Error State */}
      {error && (
        <div className="glass-card-static p-6 flex items-start gap-4"
          style={{ borderColor: 'rgba(244,63,94,0.3)', background: 'rgba(244,63,94,0.05)' }}>
          <AlertCircle className="w-6 h-6 text-red-400 flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold text-red-400 mb-1">Analysis Failed</h3>
            <p className="text-sm text-surface-muted">{error}</p>
            <button onClick={generateRecommendations} className="btn-secondary mt-3 text-xs">
              <RefreshCw className="w-3.5 h-3.5" /> Try Again
            </button>
          </div>
        </div>
      )}

      {/* Initial Prompt */}
      {!loading && !result && !error && (
        <div className="glass-card-static p-12 text-center">
          <div className="w-24 h-24 rounded-3xl flex items-center justify-center mx-auto mb-6"
            style={{ background: 'linear-gradient(135deg, rgba(20,184,166,0.1), rgba(16,185,129,0.1))', border: '1px solid rgba(20,184,166,0.1)' }}>
            <Brain className="w-12 h-12 text-brand-400" />
          </div>
          <h2 className="font-display font-bold text-surface-text text-2xl mb-3">Ready to Analyze</h2>
          <p className="text-surface-muted text-sm max-w-md mx-auto mb-8">
            Click "Generate AI Analysis" to get personalized promotion recommendations, training suggestions, and performance insights for your entire team.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto">
            {[
              { icon: TrendingUp, label: 'Promotion Eligibility', desc: 'AI assesses who is ready' },
              { icon: Award, label: 'Training Plans', desc: 'Personalized programs' },
              { icon: Users, label: 'Team Rankings', desc: 'Intelligent employee ranking' },
            ].map(({ icon: Icon, label, desc }) => (
              <div key={label} className="p-4 rounded-2xl text-center"
                style={{ background: 'rgba(20,184,166,0.1)', border: '1px solid rgba(20,184,166,0.1)' }}>
                <Icon className="w-6 h-6 text-brand-400 mx-auto mb-2" />
                <p className="text-sm font-semibold text-surface-text mb-1">{label}</p>
                <p className="text-xs text-surface-muted">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Results */}
      {result && !loading && (
        <div className="space-y-6 animate-slide-up">
          {/* Source indicator */}
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs text-surface-muted">
              {result.source === 'openrouter-ai' ? 'Powered by OpenRouter AI' : 'Local Performance Analysis'}
            </span>
          </div>

          {/* Summary Card */}
          {result.data?.summary && (
            <div className="glass-card-static p-6"
              style={{ borderColor: 'rgba(20,184,166,0.1)', background: 'rgba(20,184,166,0.1)' }}>
              <div className="flex items-start gap-3">
                <Brain className="w-5 h-5 text-brand-400 flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-display font-semibold text-surface-text mb-2 flex items-center gap-2">
                    AI Summary
                    {result.data.topPerformer && (
                      <span className="text-xs px-2 py-0.5 rounded-full text-amber-400"
                        style={{ background: 'rgba(245,158,11,0.15)', border: '1px solid rgba(245,158,11,0.3)' }}>
                        🏆 Top: {result.data.topPerformer}
                      </span>
                    )}
                  </h3>
                  <p className="text-surface-muted text-sm leading-relaxed">{result.data.summary}</p>
                </div>
              </div>
            </div>
          )}

          {/* Workforce Insights */}
          {result.data?.workforceInsights && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { label: 'Avg Performance', value: `${result.data.workforceInsights.avgPerformance}%`, color: '#14b8a6' },
                { label: 'Promotion Ready', value: result.data.workforceInsights.promotionReadyCount, color: '#ea580c' },
                { label: 'Needs Training', value: result.data.workforceInsights.trainingRequiredCount, color: '#fb923c' },
                { label: 'Total Analyzed', value: result.data.recommendations?.length || 0, color: '#06b6d4' },
              ].map(({ label, value, color }) => (
                <div key={label} className="glass-card-static p-4 text-center">
                  <div className="font-display font-bold text-2xl mb-1" style={{ color }}>{value}</div>
                  <div className="text-xs text-surface-muted">{label}</div>
                </div>
              ))}
            </div>
          )}

          {/* Critical Concerns */}
          {result.data?.workforceInsights?.criticalConcerns && result.data.workforceInsights.criticalConcerns !== 'No critical concerns.' && (
            <div className="p-4 rounded-xl flex items-start gap-3"
              style={{ background: 'rgba(244,63,94,0.08)', border: '1px solid rgba(244,63,94,0.2)' }}>
              <AlertCircle className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-red-300/80">{result.data.workforceInsights.criticalConcerns}</p>
            </div>
          )}

          {/* Individual Recommendations */}
          {result.data?.recommendations?.length > 0 && (
            <div>
              <h2 className="font-display font-semibold text-surface-text text-xl mb-4 flex items-center gap-2">
                <ChevronRight className="w-5 h-5 text-brand-400" />
                Individual Recommendations ({result.data.recommendations.length})
              </h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {result.data.recommendations.map((rec, i) => (
                  <AIResultCard key={i} recommendation={rec} index={i} />
                ))}
              </div>
            </div>
          )}

          {/* Regenerate */}
          <div className="text-center pt-4">
            <button onClick={generateRecommendations} className="btn-secondary">
              <RefreshCw className="w-4 h-4" />
              Regenerate Analysis
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AIRecommendationsPage;
