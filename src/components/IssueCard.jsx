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

  const difficultyBadge = {
    'Beginner': 'bg-emerald-100 text-emerald-800',
    'Easy': 'bg-blue-100 text-blue-800',
    'Medium': 'bg-amber-100 text-amber-800',
    'Hard': 'bg-orange-100 text-orange-800',
    'Expert': 'bg-red-100 text-red-800',
  };

  return (
    <article className="border border-slate-200 rounded-lg bg-white p-5 hover:border-slate-400 transition-colors">
      <div className="flex flex-col sm:flex-row justify-between sm:items-start gap-3 mb-3">
        <div className="flex-1 min-w-0">
          <a
            href={html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-base sm:text-lg font-semibold text-slate-900 hover:underline focus:outline-none focus:ring-2 focus:ring-slate-400 rounded break-words"
          >
            {title}
          </a>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            <span className="text-slate-600 font-medium">{repo}</span> by{' '}
            <span className="text-slate-600">{user?.login}</span>
          </p>
        </div>
        <span className={`${difficultyBadge[difficulty.level]} px-2.5 py-1 rounded-full text-xs font-semibold whitespace-nowrap flex-shrink-0`}>
          {difficulty.level}
        </span>
      </div>

      {body && (
        <p className="text-sm text-slate-600 mb-3 line-clamp-2 leading-relaxed">
          {body.substring(0, 200)}...
        </p>
      )}

      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pt-3 border-t border-slate-100">
        <div className="grid grid-cols-3 gap-3 sm:flex sm:gap-5 text-xs sm:text-sm text-slate-500">
          <div className="flex items-center gap-1.5">
            <ChatBubbleLeftIcon className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
            <span>{comments}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <ClockIcon className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
            <span>{difficulty.timeEstimate}h</span>
          </div>
          <div className="flex items-center gap-1.5">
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
          className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-white font-medium rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-1 text-sm"
        >
          <span>View Issue</span>
          <ArrowTopRightOnSquareIcon className="w-4 h-4" aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}
