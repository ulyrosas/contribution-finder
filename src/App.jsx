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
    <div className="min-h-dvh bg-gradient-to-b from-slate-950 via-slate-950 to-slate-900 text-slate-100 selection:bg-green-500 selection:text-slate-950 relative overflow-hidden">
      {/* Mesh gradient background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full mix-blend-screen filter blur-3xl animate-pulse" style={{animationDuration: '8s'}}></div>
        <div className="absolute bottom-32 right-1/3 w-96 h-96 bg-green-500/5 rounded-full mix-blend-screen filter blur-3xl" style={{animationDelay: '2s', animation: 'pulse 8s infinite'}}></div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-24 relative z-10">
        {/* Hero Section */}
        <header className="text-center mb-20 sm:mb-32 will-change-transform">
          <div className="inline-block mb-4 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 backdrop-blur-sm">
            <span className="text-xs sm:text-sm font-semibold tracking-widest text-emerald-300 uppercase">
              Open Source Discovery
            </span>
          </div>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-slate-50 mb-6 sm:mb-8 tracking-tight leading-tight opacity-0 animate-fade-up" style={{animationDelay: '100ms'}}>
            Contribution<br />Finder
          </h1>
          <p className="text-base sm:text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed opacity-0 animate-fade-up" style={{animationDelay: '200ms'}}>
            Discover issues matched to your expertise. Get difficulty estimates and start contributing to open source today.
          </p>
        </header>

        {/* Skill Selector Card - Double Bezel */}
        <div className="mb-12 opacity-0 animate-fade-up" style={{animationDelay: '300ms'}}>
          <div className="p-1.5 sm:p-2 rounded-[2rem] bg-gradient-to-br from-white/5 to-white/0 border border-white/10 backdrop-blur-xl shadow-2xl">
            <div className="p-6 sm:p-8 rounded-[calc(2rem-0.375rem)] bg-slate-900/80 backdrop-blur-2xl">
              <SkillSelector onSearch={handleSearch} loading={loading} />
            </div>
          </div>
        </div>

        {/* Filters Card - Double Bezel */}
        {skills.length > 0 && (
          <div className="mb-12 opacity-0 animate-fade-up" style={{animationDelay: '400ms'}}>
            <div className="p-1.5 sm:p-2 rounded-[2rem] bg-gradient-to-br from-white/5 to-white/0 border border-white/10 backdrop-blur-xl shadow-xl">
              <div className="p-6 sm:p-8 rounded-[calc(2rem-0.375rem)] bg-slate-900/60 backdrop-blur-2xl">
                <Filters filters={filters} onFilterChange={setFilters} allIssues={allIssues} />
              </div>
            </div>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div role="alert" aria-live="polite" className="mb-12 p-1 rounded-2xl bg-gradient-to-r from-red-500/20 to-orange-500/10 border border-red-500/30 backdrop-blur-xl">
            <div className="p-4 sm:p-6 rounded-[calc(2rem-0.25rem)] bg-red-950/40">
              <div className="flex items-start gap-3">
                <span className="text-2xl mt-0.5 animate-bounce">⚠️</span>
                <div>
                  <p className="font-semibold text-red-100">Error</p>
                  <p className="text-sm text-red-200 mt-1">{error}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Loading Spinner */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-24 sm:py-32">
            <div className="relative w-16 h-16 sm:w-20 sm:h-20 mb-6">
              <svg className="w-full h-full animate-spin" style={{animationDuration: '2.5s'}} viewBox="0 0 100 100">
                <defs>
                  <linearGradient id="spinner" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" style={{stopColor: '#10b981', stopOpacity: 1}} />
                    <stop offset="100%" style={{stopColor: '#06b6d4', stopOpacity: 0.3}} />
                  </linearGradient>
                </defs>
                <circle cx="50" cy="50" r="40" fill="none" stroke="url(#spinner)" strokeWidth="3" strokeDasharray="251" strokeDashoffset="0" />
              </svg>
            </div>
            <p className="text-slate-400 text-center text-base sm:text-lg font-medium">
              Searching for issues...
            </p>
          </div>
        )}

        {/* Results */}
        {!loading && filteredIssues.length > 0 && (
          <div className="opacity-0 animate-fade-up" style={{animationDelay: '300ms'}}>
            <IssueList issues={filteredIssues} />
          </div>
        )}

        {/* Empty State */}
        {!loading && skills.length > 0 && filteredIssues.length === 0 && !error && (
          <div className="text-center py-24 sm:py-32 opacity-0 animate-fade-up">
            <div className="inline-block p-1.5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl mb-6">
              <div className="p-6 rounded-[calc(2rem-0.375rem)]">
                <p className="text-slate-400 text-base sm:text-lg">
                  {allIssues.length === 0
                    ? 'No issues found. Try different skills.'
                    : 'No issues match your filters. Adjust and try again.'}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
