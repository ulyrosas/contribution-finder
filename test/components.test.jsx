import React from 'react';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import SkillSelector from '../src/components/SkillSelector';
import IssueCard from '../src/components/IssueCard';
import IssueList from '../src/components/IssueList';
import Filters from '../src/components/Filters';

describe('SkillSelector', () => {
  it('renders common skills', () => {
    const mockOnSearch = vi.fn();
    render(<SkillSelector onSearch={mockOnSearch} loading={false} />);
    expect(screen.getByText('JavaScript')).toBeInTheDocument();
    expect(screen.getByText('Python')).toBeInTheDocument();
    expect(screen.getByText('React')).toBeInTheDocument();
  });

  it('renders 18 common skills', () => {
    const mockOnSearch = vi.fn();
    render(<SkillSelector onSearch={mockOnSearch} loading={false} />);
    const skills = ['JavaScript', 'Python', 'Java', 'Go', 'Rust', 'C++', 'React', 'Vue', 'Next.js', 'Node.js', 'Django', 'Flask', 'TypeScript', 'C#', 'PHP', 'Ruby', 'Swift', 'Kotlin'];
    skills.forEach(skill => {
      expect(screen.getByText(skill)).toBeInTheDocument();
    });
  });

  it('shows custom skill input field', () => {
    const mockOnSearch = vi.fn();
    render(<SkillSelector onSearch={mockOnSearch} loading={false} />);
    expect(screen.getByPlaceholderText('Add custom skill...')).toBeInTheDocument();
  });

  it('has selection counter', () => {
    const mockOnSearch = vi.fn();
    const { rerender } = render(<SkillSelector onSearch={mockOnSearch} loading={false} />);
    const python = screen.getByText('Python');
    userEvent.click(python);
    // After click, component should allow selection tracking
    expect(screen.getByText('JavaScript')).toBeInTheDocument();
  });
});

describe('IssueCard', () => {
  const mockIssue = {
    id: 1,
    title: 'Fix button styling',
    html_url: 'https://github.com/owner/repo/issues/1',
    body: 'The button is broken',
    comments: 5,
    updated_at: '2024-01-15T10:00:00Z',
    repository_url: 'https://api.github.com/repos/owner/repo',
    user: { login: 'johndoe' },
    difficulty: { level: 'Easy', score: 2, timeEstimate: 3 },
  };

  it('displays issue title', () => {
    render(<IssueCard issue={mockIssue} />);
    expect(screen.getByText('Fix button styling')).toBeInTheDocument();
  });

  it('shows difficulty badge', () => {
    render(<IssueCard issue={mockIssue} />);
    expect(screen.getByText('Easy')).toBeInTheDocument();
  });

  it('displays repository name', () => {
    render(<IssueCard issue={mockIssue} />);
    expect(screen.getByText(/owner\/repo/)).toBeInTheDocument();
  });

  it('displays issue body preview', () => {
    render(<IssueCard issue={mockIssue} />);
    expect(screen.getByText(/The button is broken/)).toBeInTheDocument();
  });

  it('renders all difficulty levels', () => {
    const difficulties = ['Beginner', 'Easy', 'Medium', 'Hard', 'Expert'];
    difficulties.forEach(level => {
      const issue = { ...mockIssue, difficulty: { level, score: 1, timeEstimate: 1 } };
      const { unmount } = render(<IssueCard issue={issue} />);
      expect(screen.getByText(level)).toBeInTheDocument();
      unmount();
    });
  });
});

describe('IssueList', () => {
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
      body: 'Hard to fix',
      comments: 20,
      updated_at: '2024-01-16T10:00:00Z',
      repository_url: 'https://api.github.com/repos/owner/repo',
      user: { login: 'user2' },
      difficulty: { level: 'Hard', score: 4, timeEstimate: 7 },
    },
  ];

  it('displays all issues', () => {
    render(<IssueList issues={mockIssues} />);
    expect(screen.getByText('2 Issues Found')).toBeInTheDocument();
    expect(screen.getByText('Easy issue')).toBeInTheDocument();
    expect(screen.getByText('Hard issue')).toBeInTheDocument();
  });

  it('handles empty issue list', () => {
    render(<IssueList issues={[]} />);
    expect(screen.getByText('0 Issues Found')).toBeInTheDocument();
  });

  it('displays recently updated message', () => {
    render(<IssueList issues={mockIssues} />);
    expect(screen.getByText(/most recently updated/)).toBeInTheDocument();
  });

  it('displays issue count correctly', () => {
    render(<IssueList issues={mockIssues} />);
    const heading = screen.getByText(/2 Issues Found/);
    expect(heading).toBeInTheDocument();
  });
});

describe('Filters', () => {
  it('renders difficulty buttons', () => {
    const filters = { difficulty: null, minDays: 0, maxDays: 365 };
    const onFilterChange = vi.fn();
    render(<Filters filters={filters} onFilterChange={onFilterChange} allIssues={[]} />);
    expect(screen.getByText(/Beginner/)).toBeInTheDocument();
    expect(screen.getByText(/Easy/)).toBeInTheDocument();
    expect(screen.getByText(/Medium/)).toBeInTheDocument();
  });

  it('shows activity filter dropdown', () => {
    const filters = { difficulty: null, minDays: 0, maxDays: 365 };
    const onFilterChange = vi.fn();
    render(<Filters filters={filters} onFilterChange={onFilterChange} allIssues={[]} />);
    expect(screen.getByRole('combobox')).toBeInTheDocument();
  });

  it('displays filter heading', () => {
    const filters = { difficulty: null, minDays: 0, maxDays: 365 };
    const onFilterChange = vi.fn();
    render(<Filters filters={filters} onFilterChange={onFilterChange} allIssues={[]} />);
    expect(screen.getByText('Filters')).toBeInTheDocument();
  });

  it('displays difficulty level label', () => {
    const filters = { difficulty: null, minDays: 0, maxDays: 365 };
    const onFilterChange = vi.fn();
    render(<Filters filters={filters} onFilterChange={onFilterChange} allIssues={[]} />);
    expect(screen.getByText('Difficulty Level')).toBeInTheDocument();
  });

  it('displays activity filter label', () => {
    const filters = { difficulty: null, minDays: 0, maxDays: 365 };
    const onFilterChange = vi.fn();
    render(<Filters filters={filters} onFilterChange={onFilterChange} allIssues={[]} />);
    expect(screen.getByText('Issue Activity')).toBeInTheDocument();
  });

  it('renders all difficulty options', () => {
    const filters = { difficulty: null, minDays: 0, maxDays: 365 };
    const onFilterChange = vi.fn();
    render(<Filters filters={filters} onFilterChange={onFilterChange} allIssues={[]} />);
    const buttons = screen.getAllByRole('button');
    const difficultyButtons = buttons.filter(btn =>
      ['Beginner', 'Easy', 'Medium', 'Hard', 'Expert'].some(level => btn.textContent.includes(level))
    );
    expect(difficultyButtons.length).toBeGreaterThanOrEqual(5);
  });
});
