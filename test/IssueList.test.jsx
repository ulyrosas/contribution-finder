import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import IssueList from '../src/components/IssueList';

describe('IssueList Component', () => {
  const mockIssues = [
    {
      id: 1,
      title: 'Easy issue',
      html_url: 'https://github.com/owner/repo/issues/1',
      body: 'Easy to fix',
      comments: 2,
      updated_at: '2024-01-15T10:00:00Z',
      repository_url: 'https://api.github.com/repos/owner/repo',
      user: { login: 'user1' },
      difficulty: { level: 'Easy', score: 2, timeEstimate: 2 },
    },
    {
      id: 2,
      title: 'Hard issue',
      html_url: 'https://github.com/owner/repo/issues/2',
      body: 'Difficult to fix',
      comments: 20,
      updated_at: '2024-01-16T10:00:00Z',
      repository_url: 'https://api.github.com/repos/owner/repo',
      user: { login: 'user2' },
      difficulty: { level: 'Hard', score: 4, timeEstimate: 7 },
    },
    {
      id: 3,
      title: 'Medium issue',
      html_url: 'https://github.com/owner/repo/issues/3',
      body: 'Moderate difficulty',
      comments: 10,
      updated_at: '2024-01-17T10:00:00Z',
      repository_url: 'https://api.github.com/repos/owner/repo',
      user: { login: 'user3' },
      difficulty: { level: 'Medium', score: 3, timeEstimate: 4 },
    },
  ];

  it('should render all issues when no difficulty filter applied', () => {
    const filters = { difficulty: null };
    render(<IssueList issues={mockIssues} filters={filters} />);

    expect(screen.getByText('3 Issues Found')).toBeInTheDocument();
    expect(screen.getByText('Easy issue')).toBeInTheDocument();
    expect(screen.getByText('Hard issue')).toBeInTheDocument();
    expect(screen.getByText('Medium issue')).toBeInTheDocument();
  });

  it('should filter issues by difficulty level (Beginner)', () => {
    const filters = { difficulty: 'Easy' };
    const beginnerIssue = {
      ...mockIssues[0],
      difficulty: { level: 'Beginner', score: 1, timeEstimate: 1 },
    };
    const issueList = [beginnerIssue, ...mockIssues];

    render(<IssueList issues={issueList} filters={filters} />);

    expect(screen.getByText('Beginner issue')).toBeInTheDocument();
    expect(screen.getByText('Easy issue')).toBeInTheDocument();
    expect(screen.queryByText('Hard issue')).not.toBeInTheDocument();
  });

  it('should filter issues by difficulty level (Medium)', () => {
    const filters = { difficulty: 'Medium' };
    render(<IssueList issues={mockIssues} filters={filters} />);

    expect(screen.getByText('Easy issue')).toBeInTheDocument();
    expect(screen.getByText('Medium issue')).toBeInTheDocument();
    expect(screen.queryByText('Hard issue')).not.toBeInTheDocument();
  });

  it('should show all issues when difficulty is Expert', () => {
    const filters = { difficulty: 'Expert' };
    render(<IssueList issues={mockIssues} filters={filters} />);

    expect(screen.getByText('3 Issues Found')).toBeInTheDocument();
  });

  it('should display correct issue count after filtering', () => {
    const filters = { difficulty: 'Easy' };
    render(<IssueList issues={mockIssues} filters={filters} />);

    expect(screen.getByText('2 Issues Found')).toBeInTheDocument();
  });

  it('should render IssueCard for each filtered issue', () => {
    const filters = { difficulty: null };
    render(<IssueList issues={mockIssues} filters={filters} />);

    mockIssues.forEach(issue => {
      expect(screen.getByText(issue.title)).toBeInTheDocument();
    });
  });

  it('should show "recently updated" message', () => {
    const filters = { difficulty: null };
    render(<IssueList issues={mockIssues} filters={filters} />);

    expect(screen.getByText(/most recently updated/)).toBeInTheDocument();
  });

  it('should handle empty issue list', () => {
    const filters = { difficulty: null };
    render(<IssueList issues={[]} filters={filters} />);

    expect(screen.getByText('0 Issues Found')).toBeInTheDocument();
  });

  it('should filter by Beginner difficulty', () => {
    const beginnerIssues = [
      {
        id: 1,
        title: 'Simple fix',
        difficulty: { level: 'Beginner', score: 1, timeEstimate: 1 },
        html_url: 'https://github.com/owner/repo/issues/1',
        body: 'Easy',
        comments: 0,
        updated_at: '2024-01-15T10:00:00Z',
        repository_url: 'https://api.github.com/repos/owner/repo',
        user: { login: 'user1' },
      },
    ];
    const filters = { difficulty: 'Beginner' };
    render(<IssueList issues={beginnerIssues} filters={filters} />);

    expect(screen.getByText('1 Issues Found')).toBeInTheDocument();
  });

  it('should apply filters independently (ignores other filter fields)', () => {
    const filters = { difficulty: 'Easy', minDays: 7, maxDays: 30 };
    render(<IssueList issues={mockIssues} filters={filters} />);

    // Should only filter by difficulty, ignore day ranges
    expect(screen.getByText('2 Issues Found')).toBeInTheDocument();
  });

  it('should use grid layout for issues', () => {
    const filters = { difficulty: null };
    const { container } = render(<IssueList issues={mockIssues} filters={filters} />);

    const gridContainer = container.querySelector('.grid.gap-4');
    expect(gridContainer).toBeInTheDocument();
  });
});
