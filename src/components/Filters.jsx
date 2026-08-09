import { AdjustmentsHorizontalIcon } from '@heroicons/react/20/solid';

export default function Filters({ filters, onFilterChange }) {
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
          <label className="block text-sm font-semibold text-slate-300 mb-4">
            Maximum Difficulty Level
          </label>
          <div className="flex flex-wrap gap-2">
            {difficulties.map(level => (
              <button
                key={level}
                onClick={() => handleDifficultyChange(level)}
                aria-pressed={filters.difficulty === level}
                className={`px-3 py-2 rounded-lg font-medium text-sm transition-all duration-150 border focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 focus:ring-offset-slate-900 ${
                  filters.difficulty === level
                    ? 'bg-green-500 border-green-400 text-slate-950 font-bold'
                    : `${difficultyBadgeColors[level]} border`
                }`}
              >
                {level}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label htmlFor="activity-filter" className="block text-sm font-semibold text-slate-300 mb-4">
            Issue Activity
          </label>
          <select
            id="activity-filter"
            onChange={handleDaysChange}
            defaultValue="0-365"
            className="w-full px-4 py-2.5 border border-slate-700 rounded-lg bg-slate-800 text-slate-50 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all text-sm sm:text-base"
          >
            <option value="0-365">Any time</option>
            <option value="0-30">Updated in last month</option>
            <option value="0-7">Updated in last week</option>
            <option value="0-1">Updated today</option>
          </select>
        </div>
      </div>
    </fieldset>
  );
}
