import React from 'react';
import { AdjustmentsHorizontalIcon } from '@heroicons/react/20/solid';

export default function Filters({ filters, onFilterChange, allIssues = [], compact = false }) {
  const difficulties = ['Beginner', 'Easy', 'Medium', 'Hard', 'Expert'];

  const handleDifficultyChange = (level) => {
    onFilterChange({
      ...filters,
      difficulty: filters.difficulty === level ? null : level,
    });
  };

  const handleDaysChange = (e) => {
    const value = e.target.value;
    const [min, max] = value.split('-').map(Number);
    onFilterChange({
      ...filters,
      minDays: min || 0,
      maxDays: max || 365,
    });
  };

  const getCountByDifficulty = (level) => {
    return allIssues.filter(issue => issue.difficulty.level === level).length;
  };

  const getCountByActivity = (min, max) => {
    const now = new Date();
    return allIssues.filter(issue => {
      const issueDate = new Date(issue.updated_at);
      const daysSinceUpdate = (now - issueDate) / (1000 * 60 * 60 * 24);
      return daysSinceUpdate >= min && daysSinceUpdate <= max;
    }).length;
  };

  return (
    <fieldset>
      <legend className={`flex items-center gap-2 ${compact ? 'text-sm sm:text-base' : 'text-lg'} font-semibold text-slate-900 ${compact ? 'mb-3' : 'mb-6'}`}>
        <AdjustmentsHorizontalIcon className={`${compact ? 'w-4 h-4' : 'w-5 h-5'} text-slate-500`} aria-hidden="true" />
        Filters
      </legend>

      <div className={`grid ${compact ? 'grid-cols-1 sm:grid-cols-2 gap-4' : 'grid-cols-1 lg:grid-cols-2 gap-6'}`}>
        <div>
          <div className="flex items-center justify-between mb-3">
            <label className="block text-sm font-medium text-slate-600">
              Difficulty Level
            </label>
            {filters.difficulty && (
              <button
                onClick={() => onFilterChange({ ...filters, difficulty: null })}
                className="text-xs text-slate-500 hover:text-slate-800 underline focus:outline-none focus:ring-1 focus:ring-slate-400 rounded px-1"
              >
                Clear
              </button>
            )}
          </div>
          <div className="flex flex-wrap gap-2">
            {difficulties.map((level) => {
              const count = getCountByDifficulty(level);
              const active = filters.difficulty === level;
              return (
                <button
                  key={level}
                  onClick={() => handleDifficultyChange(level)}
                  aria-pressed={active}
                  disabled={count === 0}
                  className={`px-3 py-1.5 rounded-md font-medium text-sm border transition-colors focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-1 ${
                    active
                      ? 'bg-slate-800 border-slate-800 text-white'
                      : count === 0
                        ? 'bg-white border-slate-200 text-slate-300 cursor-not-allowed'
                        : 'bg-white border-slate-200 text-slate-600 hover:border-slate-400'
                  }`}
                >
                  {level} {count > 0 && <span className="text-xs opacity-70 ml-1">({count})</span>}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-3">
            <label htmlFor="activity-filter" className="block text-sm font-medium text-slate-600">
              Issue Activity
            </label>
            {(filters.minDays !== 0 || filters.maxDays !== 365) && (
              <button
                onClick={() => onFilterChange({ ...filters, minDays: 0, maxDays: 365 })}
                className="text-xs text-slate-500 hover:text-slate-800 underline focus:outline-none focus:ring-1 focus:ring-slate-400 rounded px-1"
              >
                Clear
              </button>
            )}
          </div>
          <select
            id="activity-filter"
            onChange={handleDaysChange}
            value={`${filters.minDays}-${filters.maxDays}`}
            className="w-full px-3 py-2.5 border border-slate-300 rounded-md bg-white text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-slate-400 focus:border-slate-400"
          >
            <option value="0-365">Any time ({allIssues.length})</option>
            <option value="0-30">Updated in last month ({getCountByActivity(0, 30)})</option>
            <option value="0-7">Updated in last week ({getCountByActivity(0, 7)})</option>
            <option value="0-1">Updated today ({getCountByActivity(0, 1)})</option>
          </select>
        </div>
      </div>
    </fieldset>
  );
}
