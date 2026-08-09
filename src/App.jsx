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
        const difficulties = ['Beginner', 'Easy', 'Medium', 'Hard', 'Expert'];
        const issueIndex = difficulties.indexOf(issue.difficulty.level);
        const filterIndex = difficulties.indexOf(filters.difficulty);
        if (issueIndex > filterIndex) return false;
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
    <div className="min-h-dvh bg-slate-950 text-slate-100 selection:bg-green-500 selection:text-slate-950">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <header className="text-center mb-12 sm:mb-16">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-50 mb-3 sm:mb-4 tracking-tight">
            Contribution Finder
          </h1>
          <p className="text-base sm:text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Discover open source issues matched to your skills. Get difficulty estimates and start contributing today.
          </p>
        </header>

        <div className="bg-slate-900 border border-slate-800 rounded-xl shadow-2xl p-6 sm:p-8 mb-8 focus-within:ring-2 focus-within:ring-green-500 focus-within:ring-offset-2 focus-within:ring-offset-slate-950 transition-all">
          <SkillSelector onSearch={handleSearch} loading={loading} />
        </div>

        {skills.length > 0 && (
          <div className="bg-slate-900 border border-slate-800 rounded-xl shadow-2xl p-6 sm:p-8 mb-8">
            <Filters filters={filters} onFilterChange={setFilters} allIssues={allIssues} />
          </div>
        )}

        {error && (
          <div role="alert" aria-live="polite" className="bg-red-950 border-l-4 border-red-500 text-red-100 px-4 sm:px-6 py-4 rounded-lg mb-8 flex items-start gap-3">
            <span className="text-xl mt-0.5">⚠️</span>
            <div>
              <p className="font-semibold">Error</p>
              <p className="text-sm text-red-200 mt-1">{error}</p>
            </div>
          </div>
        )}

        {loading && (
          <div className="flex flex-col items-center justify-center py-16 sm:py-20">
            <div className="relative w-12 h-12 sm:w-16 sm:h-16 mb-4">
              <div className="absolute inset-0 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full animate-spin"
                   style={{ maskImage: 'radial-gradient(circle at center, transparent 40%, black 60%)' }}>
              </div>
            </div>
            <p className="text-slate-400 text-center text-sm sm:text-base">
              Searching for issues that match your skills...
            </p>
          </div>
        )}

        {!loading && filteredIssues.length > 0 && (
          <IssueList issues={filteredIssues} />
        )}

        {!loading && skills.length > 0 && filteredIssues.length === 0 && !error && (
          <div className="text-center py-16 sm:py-20">
            <p className="text-slate-400 text-sm sm:text-base">
              {allIssues.length === 0
                ? 'No issues found. Try adjusting your filters or selecting different skills.'
                : 'No issues match your current filters. Try adjusting them.'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
