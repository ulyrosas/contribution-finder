import React, { useState } from 'react';
import { ChevronDownIcon, PlusIcon, XMarkIcon } from '@heroicons/react/20/solid';

const COMMON_SKILLS = [
  'JavaScript', 'Python', 'Java', 'Go', 'Rust', 'C++',
  'React', 'Vue', 'Next.js', 'Node.js', 'Django', 'Flask',
  'TypeScript', 'C#', 'PHP', 'Ruby', 'Swift', 'Kotlin',
];

export default function SkillSelector({ onSearch, loading, compact = false }) {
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
    <fieldset>
      <legend className={`${compact ? 'text-sm sm:text-base' : 'text-lg sm:text-xl'} font-semibold text-slate-900 ${compact ? 'mb-3' : 'mb-6'}`}>
        {compact ? 'Skills' : 'Select Your Skills'}
      </legend>

      <div className={compact ? 'mb-3' : 'mb-6'}>
        <label htmlFor="skill-buttons" className="sr-only">Popular skills</label>
        <div id="skill-buttons" className={`grid ${compact ? 'grid-cols-3 sm:grid-cols-4 md:grid-cols-6' : 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4'} gap-2`}>
          {COMMON_SKILLS.map((skill) => {
            const isSelected = selected.includes(skill);
            return (
              <button
                key={skill}
                onClick={() => handleToggle(skill)}
                aria-pressed={isSelected}
                className={`${compact ? 'px-2 py-1 text-xs sm:text-sm rounded-md' : 'px-3 py-2 rounded-md text-sm'} font-medium border transition-colors focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-1 ${
                  isSelected
                    ? 'bg-slate-800 border-slate-800 text-white'
                    : 'bg-white border-slate-200 text-slate-600 hover:border-slate-400'
                }`}
              >
                {skill}
              </button>
            );
          })}
        </div>
      </div>

      <div className={compact ? 'mb-3' : 'mb-6'}>
        {!compact && (
          <label htmlFor="custom-skill" className="block text-sm font-medium text-slate-600 mb-2">
            Add Custom Skill
          </label>
        )}
        <div className="flex gap-2">
          <input
            id="custom-skill"
            type="text"
            value={custom}
            onChange={(e) => setCustom(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleAddCustom()}
            placeholder={compact ? "Add skill..." : "e.g., Elixir, Kubernetes..."}
            aria-describedby={!compact ? "custom-help" : undefined}
            className={`flex-1 px-3 ${compact ? 'py-2 text-xs sm:text-sm' : 'py-2.5 text-sm'} border border-slate-300 rounded-md bg-white text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-400 focus:border-slate-400`}
          />
          <button
            onClick={handleAddCustom}
            aria-label="Add custom skill"
            className={`px-4 ${compact ? 'py-2 text-xs sm:text-sm' : 'py-2.5 text-sm'} bg-slate-800 hover:bg-slate-700 text-white font-medium rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-1 flex items-center gap-1.5`}
          >
            <PlusIcon className="w-4 h-4" />
            {!compact && <span className="hidden sm:inline">Add</span>}
          </button>
        </div>
        {!compact && (
          <p id="custom-help" className="text-xs text-slate-400 mt-1.5">
            Press Enter or click Add
          </p>
        )}
      </div>

      {selected.length > 0 && !compact && (
        <div className="mb-6 p-4 rounded-md border border-slate-200 bg-slate-50">
          <p className="text-xs sm:text-sm font-medium text-slate-600 mb-2">
            Selected Skills ({selected.length})
          </p>
          <div className="flex flex-wrap gap-2">
            {selected.map((skill) => (
              <div
                key={skill}
                className="inline-flex items-center gap-1.5 bg-white text-slate-700 px-2.5 py-1 rounded-full text-sm border border-slate-300"
              >
                <span>{skill}</span>
                <button
                  onClick={() => handleRemove(skill)}
                  aria-label={`Remove ${skill}`}
                  className="hover:text-slate-900 focus:outline-none focus:ring-1 focus:ring-slate-400 rounded"
                >
                  <XMarkIcon className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      <button
        onClick={() => onSearch(selected)}
        disabled={!selected.length || loading}
        className={`w-full bg-slate-800 hover:bg-slate-700 disabled:bg-slate-200 disabled:text-slate-400 disabled:cursor-not-allowed text-white font-semibold rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 flex items-center justify-center ${compact ? 'px-3 py-2 text-sm min-h-10' : 'px-6 py-3 text-base min-h-12'}`}
      >
        {loading ? (
          <>
            <span className="inline-block w-4 h-4 mr-2 animate-spin border-2 border-white border-t-transparent rounded-full"></span>
            Searching...
          </>
        ) : (
          <>
            <ChevronDownIcon className="w-5 h-5 mr-1.5" />
            Find Issues ({selected.length})
          </>
        )}
      </button>
    </fieldset>
  );
}
