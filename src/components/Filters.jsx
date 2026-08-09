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

  return (
    <div>
      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
        Filters
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-3">
            Max Difficulty
          </label>
          <div className="flex flex-wrap gap-2">
            {difficulties.map(level => (
              <button
                key={level}
                onClick={() => handleDifficultyChange(level)}
                className={`px-3 py-2 rounded font-medium text-sm transition-all ${
                  filters.difficulty === level
                    ? 'bg-purple-600 text-white'
                    : 'bg-slate-200 dark:bg-slate-600 text-slate-900 dark:text-white hover:bg-slate-300 dark:hover:bg-slate-500'
                }`}
              >
                {level}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label htmlFor="days" className="block text-sm font-semibold text-slate-900 dark:text-white mb-3">
            Activity (days)
          </label>
          <select
            id="days"
            onChange={handleDaysChange}
            className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
          >
            <option value="0-365">Any time</option>
            <option value="0-30">Updated in last month</option>
            <option value="0-7">Updated in last week</option>
            <option value="0-1">Updated today</option>
          </select>
        </div>
      </div>
    </div>
  );
}
