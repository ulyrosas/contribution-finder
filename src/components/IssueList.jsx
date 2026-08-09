import IssueCard from './IssueCard';
import { SparklesIcon } from '@heroicons/react/20/solid';

export default function IssueList({ issues, filters }) {
  const filtered = issues.filter(issue => {
    if (filters.difficulty) {
      const difficulties = ['Beginner', 'Easy', 'Medium', 'Hard', 'Expert'];
      const issueIndex = difficulties.indexOf(issue.difficulty.level);
      const filterIndex = difficulties.indexOf(filters.difficulty);
      return issueIndex <= filterIndex;
    }
    return true;
  });

  return (
    <section aria-labelledby="issues-heading">
      <div className="mb-8">
        <h2 id="issues-heading" className="flex items-center gap-3 text-3xl sm:text-4xl font-bold text-slate-50 mb-2">
          <SparklesIcon className="w-8 h-8 text-green-400" aria-hidden="true" />
          {filtered.length} Issues Found
        </h2>
        <p className="text-slate-400 text-sm sm:text-base">
          Sorted by most recently updated • Estimated time to fix based on complexity
        </p>
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-12 bg-slate-800/50 border border-slate-700 rounded-xl">
          <p className="text-slate-400 text-base sm:text-lg">
            No issues match your criteria.
          </p>
        </div>
      ) : (
        <div className="grid gap-4 sm:gap-5">
          {filtered.map((issue, idx) => (
            <IssueCard key={issue.id} issue={issue} />
          ))}
        </div>
      )}
    </section>
  );
}
