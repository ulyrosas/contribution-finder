import { useState } from 'react';

const COMMON_SKILLS = [
  'JavaScript', 'Python', 'Java', 'Go', 'Rust', 'C++',
  'React', 'Vue', 'Next.js', 'Node.js', 'Django', 'Flask',
  'TypeScript', 'C#', 'PHP', 'Ruby', 'Swift', 'Kotlin',
];

export default function SkillSelector({ onSearch, loading }) {
  const [selected, setSelected] = useState([]);
  const [custom, setCustom] = useState('');

  const handleToggle = (skill) => {
    setSelected(prev =>
      prev.includes(skill)
        ? prev.filter(s => s !== skill)
        : [...prev, skill]
    );
  };

  const handleAddCustom = () => {
    if (custom.trim()) {
      const skill = custom.trim();
      if (!selected.includes(skill)) {
        setSelected([...selected, skill]);
      }
      setCustom('');
    }
  };

  const handleRemove = (skill) => {
    setSelected(prev => prev.filter(s => s !== skill));
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">
        Select Your Skills
      </h2>

      <div className="mb-6 flex flex-wrap gap-3">
        {COMMON_SKILLS.map(skill => (
          <button
            key={skill}
            onClick={() => handleToggle(skill)}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              selected.includes(skill)
                ? 'bg-purple-600 text-white shadow-lg'
                : 'bg-slate-200 dark:bg-slate-700 text-slate-900 dark:text-white hover:bg-slate-300 dark:hover:bg-slate-600'
            }`}
          >
            {skill}
          </button>
        ))}
      </div>

      <div className="mb-6 flex gap-2">
        <input
          type="text"
          value={custom}
          onChange={(e) => setCustom(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleAddCustom()}
          placeholder="Add custom skill..."
          className="flex-1 px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-slate-900 dark:text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500"
        />
        <button
          onClick={handleAddCustom}
          className="px-4 py-2 bg-slate-300 dark:bg-slate-600 text-slate-900 dark:text-white rounded-lg hover:bg-slate-400 dark:hover:bg-slate-500 font-medium"
        >
          Add
        </button>
      </div>

      {selected.length > 0 && (
        <div className="mb-6">
          <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">Selected: {selected.length}</p>
          <div className="flex flex-wrap gap-2">
            {selected.map(skill => (
              <span
                key={skill}
                className="inline-flex items-center gap-2 bg-purple-100 dark:bg-purple-900 text-purple-900 dark:text-purple-100 px-3 py-1 rounded-full text-sm"
              >
                {skill}
                <button
                  onClick={() => handleRemove(skill)}
                  className="font-bold hover:text-purple-700 dark:hover:text-purple-300"
                >
                  ×
                </button>
              </span>
            ))}
          </div>
        </div>
      )}

      <button
        onClick={() => onSearch(selected)}
        disabled={!selected.length || loading}
        className="w-full px-6 py-3 bg-purple-600 hover:bg-purple-700 disabled:bg-slate-400 text-white font-bold rounded-lg transition-colors"
      >
        {loading ? 'Searching...' : 'Find Issues'}
      </button>
    </div>
  );
}
