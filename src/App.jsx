import { useState } from 'react';
import './App.css';
import SkillSelector from './components/SkillSelector';
import IssueList from './components/IssueList';
import Filters from './components/Filters';
import { searchIssues } from './services/github';

function App() {
  const [skills, setSkills] = useState([]);
  const [issues, setIssues] = useState([]);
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
      const results = await searchIssues(selectedSkills, filters);
      setIssues(results);
    } catch (err) {
      setError('Failed to fetch issues. Check your GitHub token or try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 p-8">
      <div className="max-w-4xl mx-auto">
        <header className="text-center mb-12">
          <h1 className="text-5xl font-bold text-slate-900 dark:text-white mb-4">
            Contribution Finder
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-300">
            Find open source issues that match your skills
          </p>
        </header>

        <div className="bg-white dark:bg-slate-800 rounded-lg shadow-lg p-8 mb-8">
          <SkillSelector onSearch={handleSearch} loading={loading} />
        </div>

        {skills.length > 0 && (
          <div className="bg-white dark:bg-slate-800 rounded-lg shadow-lg p-8 mb-8">
            <Filters filters={filters} onFilterChange={setFilters} />
          </div>
        )}

        {error && (
          <div className="bg-red-100 dark:bg-red-900 border border-red-400 dark:border-red-700 text-red-800 dark:text-red-200 px-4 py-3 rounded mb-8">
            {error}
          </div>
        )}

        {loading && (
          <div className="text-center py-12">
            <div className="inline-block">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
            </div>
            <p className="text-slate-600 dark:text-slate-400 mt-4">Searching for issues...</p>
          </div>
        )}

        {!loading && issues.length > 0 && (
          <IssueList issues={issues} filters={filters} />
        )}

        {!loading && skills.length > 0 && issues.length === 0 && !error && (
          <div className="text-center py-12">
            <p className="text-slate-600 dark:text-slate-400">
              No issues found. Try adjusting your filters or skills.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
