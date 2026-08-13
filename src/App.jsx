import { useState } from 'react';
import './App.css';
import SkillSelector from './components/SkillSelector';
import IssueList from './components/IssueList';
import Filters from './components/Filters';
import { searchIssues } from './services/github';

function App() {
  const [skills, setSkills] = useState([]);
  const [allIssues, setAllIssues] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [filters, setFilters] = useState({ difficulty: null, minDays: 0, maxDays: 365 });
  const [compactMode, setCompactMode] = useState(false);

  const handleSearch = async (selectedSkills) => {
    if (!selectedSkills.length) {
      setError('Select at least one skill');
      return;
    }

    setSkills(selectedSkills);
    setLoading(true);
    setError('');

    try {
      const results = await searchIssues(selectedSkills, {});
      setAllIssues(results);
    } catch (err) {
      setError('Failed to fetch issues. Check your GitHub token or try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = (issues, filters) => {
    return issues.filter(issue => {
      if (filters.difficulty) {
        if (issue.difficulty.level !== filters.difficulty) return false;
      }

      const issueDate = new Date(issue.updated_at);
      const now = new Date();
      const daysSinceUpdate = (now - issueDate) / (1000 * 60 * 60 * 24);
      if (daysSinceUpdate < filters.minDays || daysSinceUpdate > filters.maxDays) {
        return false;
      }

      return true;
    });
  };

  const filteredIssues = applyFilters(allIssues, filters);

  return (
    <div className="min-h-dvh bg-slate-50 text-slate-800 selection:bg-slate-800 selection:text-white">
      <div className="absolute top-4 right-4 sm:top-6 sm:right-6">
        <button
          onClick={() => setCompactMode(!compactMode)}
          className="p-2 rounded-md border border-slate-300 text-slate-500 hover:text-slate-800 hover:border-slate-400 transition-colors focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2"
          title={compactMode ? 'Switch to expanded view' : 'Switch to compact view'}
          aria-label={compactMode ? 'Expanded view' : 'Compact view'}
        >
          {compactMode ? (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h12a2 2 0 012 2v12a2 2 0 01-2 2H6a2 2 0 01-2-2V6z" />
            </svg>
          ) : (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8a2 2 0 012-2h4a2 2 0 012 2v4a2 2 0 01-2 2H6a2 2 0 01-2-2V8zM12 8a2 2 0 012-2h4a2 2 0 012 2v4a2 2 0 01-2 2h-4a2 2 0 01-2-2V8zM4 16a2 2 0 012-2h4a2 2 0 012 2v4a2 2 0 01-2 2H6a2 2 0 01-2-2v-4zM12 16a2 2 0 012-2h4a2 2 0 012 2v4a2 2 0 01-2 2h-4a2 2 0 01-2-2v-4z" />
            </svg>
          )}
        </button>
      </div>

      <div className={`${compactMode ? 'max-w-7xl' : 'max-w-4xl'} mx-auto px-4 sm:px-6 lg:px-8 ${compactMode ? 'py-4 sm:py-6' : 'py-12 sm:py-16'}`}>
        {!compactMode && (
          <header className="text-center mb-16">
            <p className="text-xs font-semibold tracking-[0.15em] text-slate-500 uppercase mb-3">
              Open Source Discovery
            </p>
            <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 tracking-tight">
              Contribution Finder
            </h1>
          </header>
        )}

        <div className={`${compactMode ? 'mb-4' : 'mb-10'} rounded-lg border border-slate-200 bg-white ${compactMode ? 'p-4' : 'p-6 sm:p-8'}`}>
          <SkillSelector onSearch={handleSearch} loading={loading} compact={compactMode} />
        </div>

        {skills.length > 0 && (
          <div className={`${compactMode ? 'mb-4' : 'mb-10'} rounded-lg border border-slate-200 bg-white ${compactMode ? 'p-4' : 'p-6 sm:p-8'}`}>
            <Filters filters={filters} onFilterChange={setFilters} allIssues={allIssues} compact={compactMode} />
          </div>
        )}

        {error && (
          <div role="alert" aria-live="assertive" className="mb-8 p-4 sm:p-5 rounded-lg border border-red-200 bg-red-50">
            <div className="flex items-start gap-3">
              <svg className="w-5 h-5 text-red-500 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
              <div>
                <p className="font-semibold text-red-800 text-sm sm:text-base">Couldn't fetch issues</p>
                <p className="text-xs sm:text-sm text-red-700 mt-1">{error}</p>
              </div>
            </div>
          </div>
        )}

        {loading && (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="w-8 h-8 border-2 border-slate-300 border-t-slate-700 rounded-full animate-spin mb-4"></div>
            <p className="text-slate-600 text-sm sm:text-base font-medium">
              Searching for issues...
            </p>
            <p className="text-slate-400 text-xs sm:text-sm mt-1">
              Analyzing {skills.length} {skills.length === 1 ? 'skill' : 'skills'}
            </p>
          </div>
        )}

        {!loading && filteredIssues.length > 0 && (
          <IssueList issues={filteredIssues} compact={compactMode} />
        )}

        {!loading && skills.length > 0 && filteredIssues.length === 0 && !error && (
          <div className="text-center py-20 border border-dashed border-slate-300 rounded-lg">
            <p className="text-slate-700 text-base font-medium mb-1">
              {allIssues.length === 0 ? 'No issues found' : 'No matches'}
            </p>
            <p className="text-slate-500 text-sm">
              {allIssues.length === 0
                ? 'Try searching with different skills or broaden your search.'
                : 'Adjust your filters to see more results.'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
