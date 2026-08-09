import React from 'react';
import IssueCard from './IssueCard';
import { SparklesIcon } from '@heroicons/react/20/solid';

export default function IssueList({ issues }) {

  return (
    <section aria-labelledby="issues-heading">
      <div className="mb-8">
        <h2 id="issues-heading" className="flex items-center gap-3 text-3xl sm:text-4xl font-bold text-slate-50 mb-2">
          <SparklesIcon className="w-8 h-8 text-green-400" aria-hidden="true" />
          {issues.length} Issues Found
        </h2>
        <p className="text-slate-400 text-sm sm:text-base">
          Sorted by most recently updated • Estimated time to fix based on complexity
        </p>
      </div>

      {issues.length === 0 ? (
        <div className="text-center py-12 bg-slate-800/50 border border-slate-700 rounded-xl">
          <p className="text-slate-400 text-base sm:text-lg">
            No issues match your criteria.
          </p>
        </div>
      ) : (
        <div className="grid gap-4 sm:gap-5">
          {issues.map(issue => (
            <IssueCard key={issue.id} issue={issue} />
          ))}
        </div>
      )}
    </section>
  );
}
