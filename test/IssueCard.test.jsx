import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import IssueCard from '../src/components/IssueCard';

describe('IssueCard Component', () => {
  const mockIssue = {
    id: 1,
    title: 'Fix button styling',
    html_url: 'https://github.com/owner/repo/issues/1',
    body: 'The button styling is broken in dark mode',
    comments: 5,
    updated_at: '2024-01-15T10:00:00Z',
    repository_url: 'https://api.github.com/repos/owner/repo',
    user: { login: 'johndoe' },
    difficulty: {
      level: 'Easy',
      score: 2,
      timeEstimate: 3,
    },
  };

  it('should render issue title as a link', () => {
    render(<IssueCard issue={mockIssue} />);

    const link = screen.getByText('Fix button styling');
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute('href', mockIssue.html_url);
    expect(link).toHaveAttribute('target', '_blank');
  });

  it('should display repository and username', () => {
    render(<IssueCard issue={mockIssue} />);

    expect(screen.getByText(/owner\/repo/)).toBeInTheDocument();
    expect(screen.getByText(/johndoe/)).toBeInTheDocument();
  });

  it('should show difficulty badge with correct color', () => {
    render(<IssueCard issue={mockIssue} />);

    const badge = screen.getByText('Easy');
    expect(badge).toHaveClass('bg-blue-100');
  });

  it('should display issue body preview', () => {
    render(<IssueCard issue={mockIssue} />);

    expect(screen.getByText(/The button styling is broken/)).toBeInTheDocument();
  });

  it('should truncate long body text', () => {
    const longBody = 'x'.repeat(300);
    const issue = { ...mockIssue, body: longBody };

    render(<IssueCard issue={issue} />);

    const bodyText = screen.getByText(/^x+/);
    expect(bodyText.textContent.length).toBeLessThanOrEqual(203);
  });

  it('should display comment count', () => {
    render(<IssueCard issue={mockIssue} />);

    expect(screen.getByText('💬 5 comments')).toBeInTheDocument();
  });

  it('should display time estimate', () => {
    render(<IssueCard issue={mockIssue} />);

    expect(screen.getByText('⏱️ 3h estimate')).toBeInTheDocument();
  });

  it('should display updated date', () => {
    render(<IssueCard issue={mockIssue} />);

    expect(screen.getByText(/1\/15\/2024/)).toBeInTheDocument();
  });

  it('should have View on GitHub button with correct link', () => {
    render(<IssueCard issue={mockIssue} />);

    const buttons = screen.getAllByText('View on GitHub');
    buttons.forEach(btn => {
      expect(btn).toHaveAttribute('href', mockIssue.html_url);
      expect(btn).toHaveAttribute('target', '_blank');
    });
  });

  it('should display Beginner difficulty with green badge', () => {
    const issue = { ...mockIssue, difficulty: { level: 'Beginner', score: 1, timeEstimate: 1 } };
    render(<IssueCard issue={issue} />);

    const badge = screen.getByText('Beginner');
    expect(badge).toHaveClass('bg-green-100');
  });

  it('should display Medium difficulty with yellow badge', () => {
    const issue = { ...mockIssue, difficulty: { level: 'Medium', score: 3, timeEstimate: 5 } };
    render(<IssueCard issue={issue} />);

    const badge = screen.getByText('Medium');
    expect(badge).toHaveClass('bg-yellow-100');
  });

  it('should display Hard difficulty with orange badge', () => {
    const issue = { ...mockIssue, difficulty: { level: 'Hard', score: 4, timeEstimate: 7 } };
    render(<IssueCard issue={issue} />);

    const badge = screen.getByText('Hard');
    expect(badge).toHaveClass('bg-orange-100');
  });

  it('should display Expert difficulty with red badge', () => {
    const issue = { ...mockIssue, difficulty: { level: 'Expert', score: 5, timeEstimate: 9 } };
    render(<IssueCard issue={issue} />);

    const badge = screen.getByText('Expert');
    expect(badge).toHaveClass('bg-red-100');
  });

  it('should handle missing body gracefully', () => {
    const issue = { ...mockIssue, body: null };
    render(<IssueCard issue={issue} />);

    expect(screen.getByText('Fix button styling')).toBeInTheDocument();
  });

  it('should parse repository URL correctly', () => {
    const issue = {
      ...mockIssue,
      repository_url: 'https://api.github.com/repos/facebook/react',
    };
    render(<IssueCard issue={issue} />);

    expect(screen.getByText(/facebook\/react/)).toBeInTheDocument();
  });

  it('should handle zero comments', () => {
    const issue = { ...mockIssue, comments: 0 };
    render(<IssueCard issue={issue} />);

    expect(screen.getByText('💬 0 comments')).toBeInTheDocument();
  });

  it('should format date correctly for different dates', () => {
    const issue = { ...mockIssue, updated_at: '2024-12-25T10:00:00Z' };
    render(<IssueCard issue={issue} />);

    expect(screen.getByText(/12\/25\/2024/)).toBeInTheDocument();
  });
});
