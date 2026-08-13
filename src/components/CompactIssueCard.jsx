import React from 'react';
import { ArrowTopRightOnSquareIcon } from '@heroicons/react/20/solid';

export default function CompactIssueCard({ issue }) {
  const { difficulty, html_url, title, repository_url, comments, updated_at } = issue;
  const repo = repository_url?.split('/').slice(-2).join('/');
  const updatedDate = new Date(updated_at).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });

  const difficultyBadge = {
    'Beginner': 'bg-emerald-100 text-emerald-800',
    'Easy': 'bg-blue-100 text-blue-800',
    'Medium': 'bg-amber-100 text-amber-800',
    'Hard': 'bg-orange-100 text-orange-800',
    'Expert': 'bg-red-100 text-red-800',
  };

  const badge = difficultyBadge[difficulty.level] || difficultyBadge['Medium'];

  return (
    <div className="flex items-center gap-3 p-3 rounded-md border border-slate-200 bg-white hover:border-slate-400 transition-colors">
      <div className={`flex-shrink-0 px-2 py-1 rounded text-xs font-semibold whitespace-nowrap ${badge}`}>
        {difficulty.level}
      </div>

      <div className="flex-1 min-w-0">
        <a
          href={html_url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-medium text-slate-900 hover:underline truncate"
        >
          {title}
        </a>
        <div className="flex items-center gap-2 text-xs text-slate-500 mt-0.5">
          <span className="truncate">{repo}</span>
          <span className="flex-shrink-0">{comments} comments</span>
          <span className="text-slate-300">•</span>
          <span className="flex-shrink-0">{updatedDate}</span>
        </div>
      </div>

      <a
        href={html_url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`View "${title}" on GitHub`}
        className="flex-shrink-0 p-2 rounded-md text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-1"
      >
        <ArrowTopRightOnSquareIcon className="w-4 h-4" aria-hidden="true" />
      </a>
    </div>
  );
}
