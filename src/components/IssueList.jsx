import IssueCard from './IssueCard';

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
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
          {filtered.length} Issues Found
        </h2>
        <p className="text-slate-600 dark:text-slate-400">
          Showing issues from most recently updated
        </p>
      </div>

      <div className="grid gap-4">
        {filtered.map(issue => (
          <IssueCard key={issue.id} issue={issue} />
        ))}
      </div>
    </div>
  );
}
