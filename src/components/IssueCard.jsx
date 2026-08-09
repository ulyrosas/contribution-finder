export default function IssueCard({ issue }) {
  const { difficulty, html_url, title, body, comments, updated_at, repository_url, user } = issue;
  const repo = repository_url?.split('/').slice(-2).join('/');
  const updatedDate = new Date(updated_at).toLocaleDateString();

  const difficultyColors = {
    'Beginner': 'bg-green-100 dark:bg-green-900 text-green-900 dark:text-green-100',
    'Easy': 'bg-blue-100 dark:bg-blue-900 text-blue-900 dark:text-blue-100',
    'Medium': 'bg-yellow-100 dark:bg-yellow-900 text-yellow-900 dark:text-yellow-100',
    'Hard': 'bg-orange-100 dark:bg-orange-900 text-orange-900 dark:text-orange-100',
    'Expert': 'bg-red-100 dark:bg-red-900 text-red-900 dark:text-red-100',
  };

  return (
    <div className="bg-white dark:bg-slate-700 rounded-lg shadow p-6 hover:shadow-lg transition-shadow">
      <div className="flex justify-between items-start mb-3">
        <div className="flex-1">
          <a
            href={html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-lg font-bold text-purple-600 dark:text-purple-400 hover:underline"
          >
            {title}
          </a>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            {repo} • {user?.login}
          </p>
        </div>
        <span className={`px-3 py-1 rounded-full text-sm font-semibold whitespace-nowrap ml-4 ${difficultyColors[difficulty.level]}`}>
          {difficulty.level}
        </span>
      </div>

      {body && (
        <p className="text-slate-700 dark:text-slate-300 mb-4 line-clamp-2">
          {body.substring(0, 200)}...
        </p>
      )}

      <div className="flex items-center justify-between text-sm text-slate-600 dark:text-slate-400">
        <div className="flex gap-4">
          <span>💬 {comments} comments</span>
          <span>⏱️ {difficulty.timeEstimate}h estimate</span>
          <span>📅 {updatedDate}</span>
        </div>
        <a
          href={html_url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded transition-colors"
        >
          View on GitHub
        </a>
      </div>
    </div>
  );
}
