import React, { useState } from 'react';
import { ChevronDownIcon, PlusIcon, XMarkIcon } from '@heroicons/react/20/solid';

const COMMON_SKILLS = [
  'JavaScript', 'Python', 'Java', 'Go', 'Rust', 'C++',
  'React', 'Vue', 'Next.js', 'Node.js', 'Django', 'Flask',
  'TypeScript', 'C#', 'PHP', 'Ruby', 'Swift', 'Kotlin',
];

const SKILL_COLORS = {
  'JavaScript': { bg: '#EAB308', glow: '#EAB30866' },
  'Python': { bg: '#3B82F6', glow: '#3B82F666' },
  'Java': { bg: '#F97316', glow: '#F9731666' },
  'Go': { bg: '#06B6D4', glow: '#06B6D466' },
  'Rust': { bg: '#DC2626', glow: '#DC262666' },
  'C++': { bg: '#2563EB', glow: '#2563EB66' },
  'React': { bg: '#22D3EE', glow: '#22D3EE66' },
  'Vue': { bg: '#16A34A', glow: '#16A34A66' },
  'Next.js': { bg: '#475569', glow: '#47556966' },
  'Node.js': { bg: '#22C55E', glow: '#22C55E66' },
  'Django': { bg: '#15803D', glow: '#15803D66' },
  'Flask': { bg: '#64748B', glow: '#64748B66' },
  'TypeScript': { bg: '#2563EB', glow: '#2563EB66' },
  'C#': { bg: '#9333EA', glow: '#933EA66' },
  'PHP': { bg: '#4F46E5', glow: '#4F46E566' },
  'Ruby': { bg: '#B91C1C', glow: '#B91C1C66' },
  'Swift': { bg: '#EA580C', glow: '#EA580C66' },
  'Kotlin': { bg: '#A855F7', glow: '#A855F766' },
};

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
    <fieldset>
      <legend className="text-lg sm:text-2xl font-bold text-slate-50 mb-6">
        Select Your Skills
      </legend>

      <div className="mb-8">
        <label htmlFor="skill-buttons" className="sr-only">Popular skills</label>
        <div id="skill-buttons" className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-3">
          {COMMON_SKILLS.map(skill => {
            const colors = SKILL_COLORS[skill] || SKILL_COLORS['JavaScript'];
            const isSelected = selected.includes(skill);
            return (
              <button
                key={skill}
                onClick={() => handleToggle(skill)}
                aria-pressed={isSelected}
                className="px-3 sm:px-4 py-2 sm:py-3 rounded-lg font-medium transition-all duration-150 text-sm sm:text-base outline-none"
                onFocus={(e) => {
                  if (!isSelected) {
                    e.target.style.outline = '2px solid #22C55E';
                    e.target.style.outlineOffset = '2px';
                  }
                }}
                onBlur={(e) => {
                  e.target.style.outline = 'none';
                }}
                style={isSelected ? {
                  backgroundColor: colors.bg,
                  color: '#0F172A',
                  boxShadow: `0 0 20px ${colors.glow}`,
                  fontWeight: 'bold',
                  outline: 'none',
                } : {
                  backgroundColor: '#1E293B',
                  color: '#F1F5F9',
                }}
              >
                {skill}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mb-8">
        <label htmlFor="custom-skill" className="block text-sm font-semibold text-slate-300 mb-2">
          Add Custom Skill
        </label>
        <div className="flex gap-2">
          <input
            id="custom-skill"
            type="text"
            value={custom}
            onChange={(e) => setCustom(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleAddCustom()}
            placeholder="e.g., Elixir, Kubernetes..."
            aria-describedby="custom-help"
            className="flex-1 px-3 sm:px-4 py-2 sm:py-3 border border-slate-700 rounded-lg bg-slate-800 text-slate-50 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all text-sm sm:text-base"
          />
          <button
            onClick={handleAddCustom}
            aria-label="Add custom skill"
            className="px-3 sm:px-4 py-2 sm:py-3 bg-green-600 hover:bg-green-500 text-slate-950 font-semibold rounded-lg transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 focus:ring-offset-slate-900 flex items-center gap-1 text-sm sm:text-base"
          >
            <PlusIcon className="w-4 h-4 sm:w-5 sm:h-5" />
            <span className="hidden sm:inline">Add</span>
          </button>
        </div>
        <p id="custom-help" className="text-xs sm:text-sm text-slate-400 mt-1">
          Press Enter or click Add to add custom skills
        </p>
      </div>

      {selected.length > 0 && (
        <div className="mb-8 p-4 bg-slate-800 border border-slate-700 rounded-lg">
          <p className="text-xs sm:text-sm font-semibold text-slate-300 mb-3">
            Selected Skills ({selected.length})
          </p>
          <div className="flex flex-wrap gap-2">
            {selected.map(skill => (
              <div
                key={skill}
                className="inline-flex items-center gap-2 bg-green-900 text-green-100 px-3 py-1.5 rounded-full text-sm border border-green-700"
              >
                <span>{skill}</span>
                <button
                  onClick={() => handleRemove(skill)}
                  aria-label={`Remove ${skill}`}
                  className="hover:text-green-50 focus:outline-none focus:ring-1 focus:ring-green-300 rounded"
                >
                  <XMarkIcon className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      <button
        onClick={() => onSearch(selected)}
        disabled={!selected.length || loading}
        className="w-full px-6 py-3 sm:py-4 bg-green-500 hover:bg-green-400 disabled:bg-slate-700 disabled:text-slate-400 disabled:cursor-not-allowed text-slate-950 font-bold rounded-lg transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-green-300 focus:ring-offset-2 focus:ring-offset-slate-900 text-base sm:text-lg min-h-12 flex items-center justify-center"
      >
        {loading ? (
          <>
            <span className="inline-block w-4 h-4 mr-2 animate-spin border-2 border-slate-950 border-t-transparent rounded-full"></span>
            Searching...
          </>
        ) : (
          <>
            <ChevronDownIcon className="w-5 h-5 mr-2" />
            Find Issues ({selected.length})
          </>
        )}
      </button>
    </fieldset>
  );
}
