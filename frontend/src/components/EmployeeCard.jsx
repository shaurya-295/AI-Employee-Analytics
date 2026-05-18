import { Pencil, Trash2, Award, Briefcase, Star } from 'lucide-react';

const BADGE_CONFIG = {
  Excellent: { cls: 'badge-excellent', dot: '#ea580c' },
  Good: { cls: 'badge-good', dot: '#06b6d4' },
  Average: { cls: 'badge-average', dot: '#fb923c' },
  'Needs Improvement': { cls: 'badge-needs', dot: '#f43f5e' },
};

const EmployeeCard = ({ employee, onEdit, onDelete }) => {
  const { name, email, department, skills = [], performanceScore, experience, category, rank, strengths = [], missingSkills = [] } = employee;
  const badge = BADGE_CONFIG[category] || BADGE_CONFIG['Needs Improvement'];

  const scoreColor =
    performanceScore >= 85 ? '#ea580c' :
    performanceScore >= 70 ? '#06b6d4' :
    performanceScore >= 50 ? '#fb923c' : '#f43f5e';

  return (
    <div className="glass-card p-5 flex flex-col gap-4 animate-enter">
      {/* Header Row */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          {/* Avatar */}
          <div
            className="w-11 h-11 rounded-xl flex-shrink-0 flex items-center justify-center font-bold font-display text-lg"
            style={{
              background: 'linear-gradient(135deg, rgba(20,184,166,0.1), rgba(16,185,129,0.2))',
              border: '1px solid rgba(20,184,166,0.1)',
              color: '#5eead4',
            }}
          >
            {name.charAt(0).toUpperCase()}
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h3 className="font-semibold text-surface-text truncate">{name}</h3>
              {rank && rank <= 3 && (
                <span className="text-amber-400 text-xs">
                  {rank === 1 ? '🥇' : rank === 2 ? '🥈' : '🥉'}
                </span>
              )}
            </div>
            <p className="text-xs text-surface-muted truncate">{email}</p>
          </div>
        </div>
        <span className={`badge ${badge.cls} flex-shrink-0`}>
          <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: badge.dot }} />
          {category}
        </span>
      </div>

      {/* Department & Experience */}
      <div className="flex flex-wrap gap-3">
        <div className="flex items-center gap-1.5 text-xs text-surface-muted">
          <Award className="w-3.5 h-3.5 text-brand-400" />
          {department}
        </div>
        <div className="flex items-center gap-1.5 text-xs text-surface-muted">
          <Briefcase className="w-3.5 h-3.5 text-brand-400" />
          {experience} yr{experience !== 1 ? 's' : ''} exp.
        </div>
        {rank && (
          <div className="flex items-center gap-1.5 text-xs text-surface-muted">
            <Star className="w-3.5 h-3.5 text-amber-400" />
            Rank #{rank}
          </div>
        )}
      </div>

      {/* Performance Score */}
      <div>
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-xs text-surface-muted">Performance Score</span>
          <span className="text-sm font-bold" style={{ color: scoreColor }}>{performanceScore}/100</span>
        </div>
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{
              width: `${performanceScore}%`,
              background: `linear-gradient(90deg, ${scoreColor}80, ${scoreColor})`,
            }}
          />
        </div>
      </div>

      {/* Skills */}
      {skills.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {skills.slice(0, 4).map((skill, i) => (
            <span key={i} className="skill-chip">{skill}</span>
          ))}
          {skills.length > 4 && (
            <span className="skill-chip" style={{ opacity: 0.6 }}>+{skills.length - 4}</span>
          )}
        </div>
      )}

      {/* Strengths */}
      {strengths.length > 0 && (
        <div className="text-xs">
          <span className="text-surface-muted">Strengths: </span>
          <span className="text-emerald-400">{strengths.slice(0, 2).join(' · ')}</span>
        </div>
      )}

      {/* Actions */}
      <div className="flex gap-2 pt-1" style={{ borderTop: '1px solid rgba(0,0,0,0.05)' }}>
        <button
          onClick={() => onEdit(employee)}
          className="btn-secondary flex-1 justify-center text-xs"
        >
          <Pencil className="w-3.5 h-3.5" />
          Edit
        </button>
        <button
          onClick={() => onDelete(employee._id)}
          className="btn-danger flex-1 justify-center text-xs"
        >
          <Trash2 className="w-3.5 h-3.5" />
          Delete
        </button>
      </div>
    </div>
  );
};

export default EmployeeCard;
