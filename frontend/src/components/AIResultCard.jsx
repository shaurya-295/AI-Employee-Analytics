import { TrendingUp, BookOpen, MessageSquare, Lightbulb, ChevronDown, ChevronUp, Award } from 'lucide-react';
import { useState } from 'react';

const BADGE_CONFIG = {
  Excellent: { cls: 'badge-excellent', bg: 'rgba(16,185,129,0.1)', border: 'rgba(16,185,129,0.3)' },
  Good: { cls: 'badge-good', bg: 'rgba(6,182,212,0.1)', border: 'rgba(6,182,212,0.3)' },
  Average: { cls: 'badge-average', bg: 'rgba(245,158,11,0.1)', border: 'rgba(245,158,11,0.3)' },
  'Needs Improvement': { cls: 'badge-needs', bg: 'rgba(244,63,94,0.1)', border: 'rgba(244,63,94,0.3)' },
};

const AIResultCard = ({ recommendation, index }) => {
  const [expanded, setExpanded] = useState(false);
  const {
    name,
    performanceScore,
    category,
    promotionEligible,
    promotionReason,
    trainingPrograms = [],
    feedback,
    skillGaps = [],
    nextSteps,
    rank,
  } = recommendation;

  const badge = BADGE_CONFIG[category] || BADGE_CONFIG['Needs Improvement'];

  return (
    <div
      className="ai-card animate-enter"
      style={{ animationDelay: `${index * 80}ms` }}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-4 mb-4">
        <div className="flex items-center gap-3">
          <div
            className="w-12 h-12 rounded-2xl flex items-center justify-center font-bold font-display text-xl flex-shrink-0"
            style={{
              background: 'linear-gradient(135deg, rgba(20,184,166,0.1), rgba(16,185,129,0.2))',
              border: '1px solid rgba(20,184,166,0.1)',
              color: '#5eead4',
            }}
          >
            {name?.charAt(0).toUpperCase()}
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="font-display font-bold text-surface-text text-base">{name}</h3>
              {rank && <span className="text-sm">{rank === 1 ? '🥇' : rank === 2 ? '🥈' : rank === 3 ? '🥉' : `#${rank}`}</span>}
            </div>
            <div className="flex items-center gap-2 mt-1 flex-wrap">
              <span className={`badge ${badge.cls}`}>{category}</span>
              <span className="text-xs text-surface-muted">Score: <span className="text-surface-muted font-semibold">{performanceScore}/100</span></span>
            </div>
          </div>
        </div>

        {/* Promotion Badge */}
        <div
          className="flex-shrink-0 px-3 py-1.5 rounded-xl text-xs font-semibold"
          style={{
            background: promotionEligible ? 'rgba(16,185,129,0.15)' : 'rgba(244,63,94,0.1)',
            border: `1px solid ${promotionEligible ? 'rgba(16,185,129,0.3)' : 'rgba(244,63,94,0.25)'}`,
            color: promotionEligible ? '#ea580c' : '#f43f5e',
          }}
        >
          {promotionEligible ? '✓ Promotion Ready' : '○ Not Yet'}
        </div>
      </div>

      {/* Promotion Reason */}
      <div className="flex items-start gap-2.5 mb-3">
        <TrendingUp className="w-4 h-4 text-brand-400 mt-0.5 flex-shrink-0" />
        <p className="text-sm text-surface-muted">{promotionReason}</p>
      </div>

      {/* Training Programs */}
      {trainingPrograms.length > 0 && (
        <div className="mb-3">
          <div className="flex items-center gap-2 mb-2">
            <BookOpen className="w-4 h-4 text-accent-cyan" />
            <span className="text-xs font-semibold text-accent-cyan uppercase tracking-wider">Training Programs</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {trainingPrograms.map((program, i) => (
              <span
                key={i}
                className="px-2.5 py-1 rounded-lg text-xs font-medium"
                style={{
                  background: 'rgba(6,182,212,0.1)',
                  border: '1px solid rgba(6,182,212,0.25)',
                  color: '#67e8f9',
                }}
              >
                {program}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Expandable Details */}
      <button
        onClick={() => setExpanded(!expanded)}
        className="flex items-center gap-2 text-xs text-surface-muted hover:text-surface-muted transition-colors mt-2 mb-1"
      >
        {expanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        {expanded ? 'Show Less' : 'Show Detailed Analysis'}
      </button>

      {expanded && (
        <div className="space-y-3 animate-fade-in pt-2" style={{ borderTop: '1px solid rgba(0,0,0,0.05)' }}>
          {/* Feedback */}
          {feedback && (
            <div className="flex items-start gap-2.5">
              <MessageSquare className="w-4 h-4 text-accent-violet mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-xs font-semibold text-accent-violet uppercase tracking-wider mb-1">AI Feedback</p>
                <p className="text-sm text-surface-muted">{feedback}</p>
              </div>
            </div>
          )}

          {/* Skill Gaps */}
          {skillGaps.length > 0 && (
            <div>
              <p className="text-xs font-semibold text-amber-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <Award className="w-3.5 h-3.5" /> Skill Gaps
              </p>
              <div className="flex flex-wrap gap-1.5">
                {skillGaps.map((gap, i) => (
                  <span
                    key={i}
                    className="px-2 py-1 rounded-lg text-xs"
                    style={{
                      background: 'rgba(245,158,11,0.1)',
                      border: '1px solid rgba(245,158,11,0.25)',
                      color: '#fcd34d',
                    }}
                  >
                    {gap}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Next Steps */}
          {nextSteps && (
            <div className="flex items-start gap-2.5">
              <Lightbulb className="w-4 h-4 text-amber-400 mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-xs font-semibold text-amber-400 uppercase tracking-wider mb-1">Next Steps</p>
                <p className="text-sm text-surface-muted">{nextSteps}</p>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default AIResultCard;
