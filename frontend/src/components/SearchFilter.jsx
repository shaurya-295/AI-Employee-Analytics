import { useState } from 'react';
import { Search, SlidersHorizontal, ArrowUpDown, X } from 'lucide-react';

const DEPARTMENTS = ['All', 'Development', 'Testing', 'Design', 'Marketing', 'HR', 'Finance', 'Operations', 'Sales'];

const SearchFilter = ({ onFilter }) => {
  const [department, setDepartment] = useState('');
  const [minScore, setMinScore] = useState('');
  const [maxScore, setMaxScore] = useState('');
  const [skill, setSkill] = useState('');
  const [sort, setSort] = useState('desc');

  const handleApply = () => {
    onFilter({ department: department === 'All' ? '' : department, minScore, maxScore, skill, sort });
  };

  const handleClear = () => {
    setDepartment('');
    setMinScore('');
    setMaxScore('');
    setSkill('');
    setSort('desc');
    onFilter({});
  };

  const hasFilters = department || minScore || maxScore || skill;

  return (
    <div className="glass-card-static p-4">
      <div className="flex flex-wrap gap-3 items-end">
        {/* Department */}
        <div className="flex-1 min-w-[140px]">
          <label className="input-label flex items-center gap-1.5">
            <SlidersHorizontal className="w-3 h-3" /> Department
          </label>
          <select
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            className="input-field"
          >
            {DEPARTMENTS.map((d) => (
              <option key={d} value={d === 'All' ? '' : d} style={{ background: '#ffffff' }}>
                {d}
              </option>
            ))}
          </select>
        </div>

        {/* Skill Search */}
        <div className="flex-1 min-w-[160px]">
          <label className="input-label flex items-center gap-1.5">
            <Search className="w-3 h-3" /> Skill
          </label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-surface-muted" />
            <input
              type="text"
              placeholder="e.g. React, Python..."
              value={skill}
              onChange={(e) => setSkill(e.target.value)}
              className="input-field pl-9"
            />
          </div>
        </div>

        {/* Score Range */}
        <div className="flex-1 min-w-[140px]">
          <label className="input-label">Min Score</label>
          <input
            type="number"
            placeholder="0"
            min="0"
            max="100"
            value={minScore}
            onChange={(e) => setMinScore(e.target.value)}
            className="input-field"
          />
        </div>

        <div className="flex-1 min-w-[140px]">
          <label className="input-label">Max Score</label>
          <input
            type="number"
            placeholder="100"
            min="0"
            max="100"
            value={maxScore}
            onChange={(e) => setMaxScore(e.target.value)}
            className="input-field"
          />
        </div>

        {/* Sort */}
        <div className="flex-1 min-w-[140px]">
          <label className="input-label flex items-center gap-1.5">
            <ArrowUpDown className="w-3 h-3" /> Sort
          </label>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="input-field"
          >
            <option value="desc" style={{ background: '#ffffff' }}>Highest First</option>
            <option value="asc" style={{ background: '#ffffff' }}>Lowest First</option>
          </select>
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <button onClick={handleApply} className="btn-primary">
            <Search className="w-4 h-4" />
            Search
          </button>
          {hasFilters && (
            <button onClick={handleClear} className="btn-secondary">
              <X className="w-4 h-4" />
              Clear
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default SearchFilter;
