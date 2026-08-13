import React from 'react';
import IssueCard from './IssueCard';
import CompactIssueCard from './CompactIssueCard';

export default function IssueList({ issues, compact = false }) {

  return (
    <section aria-labelledby="issues-heading">
      <div className={compact ? 'mb-3' : 'mb-6'}>
        <h2 id="issues-heading" className={`${compact ? 'text-lg' : 'text-2xl'} font-semibold text-slate-900`}>
          {issues.length} Issues
        </h2>
      </div>

      {issues.length === 0 ? (
        <div className={`text-center ${compact ? 'py-8' : 'py-16'} border border-dashed border-slate-300 rounded-lg`}>
          <p className={`text-slate-500 ${compact ? 'text-sm' : 'text-base'}`}>
            No issues match your criteria.
          </p>
        </div>
      ) : (
        <div className={compact ? 'grid gap-2' : 'grid gap-3'}>
          {issues.map((issue) => (
            compact ? (
              <CompactIssueCard key={issue.id} issue={issue} />
            ) : (
              <IssueCard key={issue.id} issue={issue} />
            )
          ))}
        </div>
      )}
    </section>
  );
}
