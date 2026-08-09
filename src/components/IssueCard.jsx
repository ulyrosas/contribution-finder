import React from 'react';
import { ArrowTopRightOnSquareIcon, ChatBubbleLeftIcon, ClockIcon, CalendarIcon } from '@heroicons/react/20/solid';

export default function IssueCard({ issue }) {
  const { difficulty, html_url, title, body, comments, updated_at, repository_url, user } = issue;
  const repo = repository_url?.split('/').slice(-2).join('/');
  const updatedDate = new Date(updated_at).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  const difficultyColors = {
    'Beginner': { bg: 'bg-emerald-900/40', border: 'border-emerald-700', text: 'text-emerald-100', badge: 'bg-emerald-500 text-emerald-950' },
    'Easy': { bg: 'bg-blue-900/40', border: 'border-blue-700', text: 'text-blue-100', badge: 'bg-blue-500 text-blue-950' },
    'Medium': { bg: 'bg-amber-900/40', border: 'border-amber-700', text: 'text-amber-100', badge: 'bg-amber-500 text-amber-950' },
    'Hard': { bg: 'bg-orange-900/40', border: 'border-orange-700', text: 'text-orange-100', badge: 'bg-orange-500 text-orange-950' },
    'Expert': { bg: 'bg-red-900/40', border: 'border-red-700', text: 'text-red-100', badge: 'bg-red-500 text-red-950' },
  };

  const colors = difficultyColors[difficulty.level];

  return (
    <article className={`${colors.bg} border ${colors.border} rounded-xl p-5 sm:p-6 hover:border-green-600 transition-all duration-200 group hover:shadow-lg hover:shadow-green-500/10`}>
      <div className="flex flex-col sm:flex-row justify-between sm:items-start gap-4 mb-4">
        <div className="flex-1 min-w-0">
          <a
            href={html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-lg sm:text-xl font-bold text-green-400 hover:text-green-300 transition-colors focus:outline-none focus:ring-2 focus:ring-green-500 rounded break-words"
          >
            {title}
          </a>
          <p className="text-xs sm:text-sm text-slate-400 mt-2">
            <span className="text-slate-300 font-semibold">{repo}</span> by{' '}
            <span className="text-slate-300">{user?.login}</span>
          </p>
        </div>
        <span className={`${colors.badge} px-3 py-1 rounded-full text-xs sm:text-sm font-bold whitespace-nowrap flex-shrink-0`}>
          {difficulty.level}
        </span>
      </div>

      {body && (
        <p className="text-sm text-slate-300 mb-4 line-clamp-2 leading-relaxed">
          {body.substring(0, 200)}...
        </p>
      )}

      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-4 border-t border-slate-700">
        <div className="grid grid-cols-3 gap-3 sm:flex sm:gap-6 text-xs sm:text-sm">
          <div className="flex items-center gap-1 text-slate-300">
            <ChatBubbleLeftIcon className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
            <span>{comments}</span>
          </div>
          <div className="flex items-center gap-1 text-slate-300">
            <ClockIcon className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
            <span>{difficulty.timeEstimate}h</span>
          </div>
          <div className="flex items-center gap-1 text-slate-300">
            <CalendarIcon className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">{updatedDate}</span>
            <span className="sm:hidden">{new Date(updated_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
          </div>
        </div>
        <a
          href={html_url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View "${title}" on GitHub`}
          className="inline-flex items-center gap-2 px-4 py-2 sm:px-5 sm:py-2.5 bg-green-500 hover:bg-green-400 text-slate-950 font-semibold rounded-lg transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-green-300 focus:ring-offset-2 focus:ring-offset-slate-900 min-h-10 text-sm sm:text-base"
        >
          <span>View Issue</span>
          <ArrowTopRightOnSquareIcon className="w-4 h-4" aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}
