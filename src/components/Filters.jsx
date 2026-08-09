import React from 'react';
import { AdjustmentsHorizontalIcon } from '@heroicons/react/20/solid';

export default function Filters({ filters, onFilterChange, allIssues = [] }) {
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

  const difficultyBadgeColors = {
    'Beginner': 'bg-emerald-900/50 border-emerald-700 text-emerald-100 hover:bg-emerald-800/50',
    'Easy': 'bg-blue-900/50 border-blue-700 text-blue-100 hover:bg-blue-800/50',
    'Medium': 'bg-amber-900/50 border-amber-700 text-amber-100 hover:bg-amber-800/50',
    'Hard': 'bg-orange-900/50 border-orange-700 text-orange-100 hover:bg-orange-800/50',
    'Expert': 'bg-red-900/50 border-red-700 text-red-100 hover:bg-red-800/50',
  };

  return (
    <fieldset>
      <legend className="flex items-center gap-2 text-lg sm:text-xl font-bold text-slate-50 mb-6">
        <AdjustmentsHorizontalIcon className="w-5 h-5" aria-hidden="true" />
        Filters
      </legend>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div>
          <div className="flex items-center justify-between mb-4">
            <label className="block text-sm font-semibold text-slate-300">
              Difficulty Level
            </label>
            {filters.difficulty && (
              <button
                onClick={() => onFilterChange({ ...filters, difficulty: null })}
                className="text-xs text-green-400 hover:text-green-300 underline focus:outline-none focus:ring-1 focus:ring-green-500 rounded px-2 py-1"
              >
                Clear
              </button>
            )}
          </div>
          <div className="flex flex-wrap gap-2">
            {difficulties.map(level => {
              const count = getCountByDifficulty(level);
              return (
                <button
                  key={level}
                  onClick={() => handleDifficultyChange(level)}
                  aria-pressed={filters.difficulty === level}
                  className={`px-4 py-2 rounded-lg font-medium text-sm transition-all duration-150 border focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 focus:ring-offset-slate-900 ${
                    filters.difficulty === level
                      ? 'bg-green-500 border-green-400 text-slate-950 font-bold shadow-lg shadow-green-500/50'
                      : `${difficultyBadgeColors[level]} border opacity-60 hover:opacity-100 ${count === 0 ? 'cursor-not-allowed opacity-30' : ''}`
                  }`}
                  disabled={count === 0}
                >
                  {level} {count > 0 && <span className="text-xs opacity-75">({count})</span>}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-4">
            <label htmlFor="activity-filter" className="block text-sm font-semibold text-slate-300">
              Issue Activity
            </label>
            {(filters.minDays !== 0 || filters.maxDays !== 365) && (
              <button
                onClick={() => onFilterChange({ ...filters, minDays: 0, maxDays: 365 })}
                className="text-xs text-green-400 hover:text-green-300 underline focus:outline-none focus:ring-1 focus:ring-green-500 rounded px-2 py-1"
              >
                Clear
              </button>
            )}
          </div>
          <select
            id="activity-filter"
            onChange={handleDaysChange}
            value={`${filters.minDays}-${filters.maxDays}`}
            className="w-full px-4 py-2.5 border border-slate-700 rounded-lg bg-slate-800 text-slate-50 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all text-sm sm:text-base"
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
