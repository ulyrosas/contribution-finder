import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../src/App';
import * as github from '../src/services/github';

vi.mock('../src/services/github');

describe('App Component', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should render header with title', () => {
    render(<App />);
    expect(screen.getByText('Contribution Finder')).toBeInTheDocument();
    expect(screen.getByText('Find open source issues that match your skills')).toBeInTheDocument();
  });

  it('should render SkillSelector component', () => {
    render(<App />);
    expect(screen.getByText('Select Your Skills')).toBeInTheDocument();
  });

  it('should not show Filters initially', () => {
    render(<App />);
    expect(screen.queryByText('Filters')).not.toBeInTheDocument();
  });

  it('should show Filters after selecting skills', async () => {
    render(<App />);

    await userEvent.click(screen.getByText('Python'));
    await waitFor(() => {
      expect(screen.getByText('Filters')).toBeInTheDocument();
    });
  });

  it('should show error when no skills selected', async () => {
    render(<App />);

    const findButton = screen.getByText('Find Issues');
    await userEvent.click(findButton);

    await waitFor(() => {
      expect(screen.getByText('Select at least one skill')).toBeInTheDocument();
    });
  });

  it('should call searchIssues on search', async () => {
    github.searchIssues.mockResolvedValue([]);

    render(<App />);

    await userEvent.click(screen.getByText('Python'));
    const findButton = screen.getByText('Find Issues');
    await userEvent.click(findButton);

    await waitFor(() => {
      expect(github.searchIssues).toHaveBeenCalled();
    });
  });

  it('should pass selected skills to searchIssues', async () => {
    github.searchIssues.mockResolvedValue([]);

    render(<App />);

    await userEvent.click(screen.getByText('JavaScript'));
    await userEvent.click(screen.getByText('Python'));

    const findButton = screen.getByText('Find Issues');
    await userEvent.click(findButton);

    await waitFor(() => {
      expect(github.searchIssues).toHaveBeenCalledWith(
        expect.arrayContaining(['JavaScript', 'Python']),
        expect.any(Object)
      );
    });
  });

  it('should show loading state during search', async () => {
    github.searchIssues.mockImplementation(
      () => new Promise(resolve => setTimeout(() => resolve([]), 100))
    );

    render(<App />);

    await userEvent.click(screen.getByText('Python'));
    const findButton = screen.getByText('Find Issues');
    await userEvent.click(findButton);

    expect(screen.getByText('Searching for issues...')).toBeInTheDocument();
    expect(screen.getByText('Searching...')).toBeInTheDocument();
  });

  it('should display issues after successful search', async () => {
    const mockIssues = [
      {
        id: 1,
        title: 'Test issue',
        html_url: 'https://github.com/owner/repo/issues/1',
        body: 'Test body',
        comments: 2,
        updated_at: '2024-01-15T10:00:00Z',
        repository_url: 'https://api.github.com/repos/owner/repo',
        user: { login: 'user1' },
        difficulty: { level: 'Easy', score: 2, timeEstimate: 2 },
      },
    ];

    github.searchIssues.mockResolvedValue(mockIssues);

    render(<App />);

    await userEvent.click(screen.getByText('Python'));
    await userEvent.click(screen.getByText('Find Issues'));

    await waitFor(() => {
      expect(screen.getByText('1 Issues Found')).toBeInTheDocument();
      expect(screen.getByText('Test issue')).toBeInTheDocument();
    });
  });

  it('should show error message on API failure', async () => {
    github.searchIssues.mockRejectedValue(new Error('API Error'));

    render(<App />);

    await userEvent.click(screen.getByText('Python'));
    await userEvent.click(screen.getByText('Find Issues'));

    await waitFor(() => {
      expect(
        screen.getByText('Failed to fetch issues. Check your GitHub token or try again.')
      ).toBeInTheDocument();
    });
  });

  it('should show no results message when search returns empty', async () => {
    github.searchIssues.mockResolvedValue([]);

    render(<App />);

    await userEvent.click(screen.getByText('Python'));
    await userEvent.click(screen.getByText('Find Issues'));

    await waitFor(() => {
      expect(
        screen.getByText('No issues found. Try adjusting your filters or skills.')
      ).toBeInTheDocument();
    });
  });

  it('should pass filters to searchIssues', async () => {
    github.searchIssues.mockResolvedValue([]);

    render(<App />);

    await userEvent.click(screen.getByText('Python'));
    await waitFor(() => {
      expect(screen.getByText('Filters')).toBeInTheDocument();
    });

    // Click difficulty filter
    await userEvent.click(screen.getByText('Medium'));

    const findButton = screen.getByText('Find Issues');
    await userEvent.click(findButton);

    await waitFor(() => {
      expect(github.searchIssues).toHaveBeenCalledWith(
        expect.any(Array),
        expect.objectContaining({ difficulty: 'Medium' })
      );
    });
  });

  it('should allow re-searching with different skills', async () => {
    github.searchIssues.mockResolvedValue([]);

    render(<App />);

    await userEvent.click(screen.getByText('Python'));
    let findButton = screen.getByText('Find Issues');
    await userEvent.click(findButton);

    await waitFor(() => {
      expect(github.searchIssues).toHaveBeenCalledTimes(1);
    });

    // Search again with different skill
    await userEvent.click(screen.getByText('Python')); // deselect
    await userEvent.click(screen.getByText('JavaScript'));

    findButton = screen.getByText('Find Issues');
    await userEvent.click(findButton);

    await waitFor(() => {
      expect(github.searchIssues).toHaveBeenCalledTimes(2);
    });
  });

  it('should clear issues when changing filters and search again', async () => {
    const mockIssues = [
      {
        id: 1,
        title: 'Test issue',
        html_url: 'https://github.com/owner/repo/issues/1',
        body: 'Test body',
        comments: 2,
        updated_at: '2024-01-15T10:00:00Z',
        repository_url: 'https://api.github.com/repos/owner/repo',
        user: { login: 'user1' },
        difficulty: { level: 'Easy', score: 2, timeEstimate: 2 },
      },
    ];

    github.searchIssues.mockResolvedValue(mockIssues);

    render(<App />);

    await userEvent.click(screen.getByText('Python'));
    await userEvent.click(screen.getByText('Find Issues'));

    await waitFor(() => {
      expect(screen.getByText('1 Issues Found')).toBeInTheDocument();
    });

    // Change filter and search again
    await userEvent.click(screen.getByText('Easy'));
    await userEvent.click(screen.getByText('Find Issues'));

    await waitFor(() => {
      expect(github.searchIssues).toHaveBeenCalledTimes(2);
    });
  });

  it('should have proper dark mode classes in layout', () => {
    const { container } = render(<App />);

    const mainDiv = container.firstChild;
    expect(mainDiv).toHaveClass('dark:from-slate-900');
    expect(mainDiv).toHaveClass('dark:to-slate-800');
  });

  it('should display gradient background', () => {
    const { container } = render(<App />);

    const mainDiv = container.firstChild;
    expect(mainDiv).toHaveClass('bg-gradient-to-br');
  });
});
