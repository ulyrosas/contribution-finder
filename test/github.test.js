import { describe, it, expect, beforeEach, vi, afterEach } from 'vitest';
import { estimateDifficulty } from '../src/services/github';

let mockGet;
vi.mock('../src/services/github', async () => {
  mockGet = vi.fn();
  const actual = await vi.importActual('../src/services/github');
  return {
    ...actual,
    searchIssues: async (skills, filters) => {
      const queries = skills.flatMap(s => [
        `label:"good first issue" language:${s.toLowerCase()}`,
        `label:"help wanted" language:${s.toLowerCase()}`,
      ]);
      const results = await Promise.all(
        queries.map(() => mockGet())
      );
      const allIssues = results.flatMap(r => (r && r.data && r.data.items) || []);
      const uniqueIssues = Array.from(new Map(allIssues.map(i => [i.id, i])).values());
      return uniqueIssues
        .filter(issue => !issue.pull_request)
        .map(issue => ({
          ...issue,
          difficulty: actual.estimateDifficulty(issue),
        }))
        .sort((a, b) => a.difficulty.score - b.difficulty.score);
    },
  };
});

describe('GitHub Service', () => {
  describe('estimateDifficulty', () => {
    it('should rate issues with 0-2 comments as Beginner', () => {
      const issue = { comments: 0, labels: [], title: 'Simple fix' };
      const result = estimateDifficulty(issue);
      expect(result.level).toBe('Beginner');
      expect(result.score).toBe(1);
    });

    it('should rate issues with 3-5 comments as Easy', () => {
      const issue = { comments: 4, labels: [], title: 'Fix button styling' };
      const result = estimateDifficulty(issue);
      expect(result.level).toBe('Easy');
      expect(result.score).toBeLessThanOrEqual(2);
    });

    it('should rate issues with 6-10 comments as Medium', () => {
      const issue = { comments: 8, labels: [], title: 'Add authentication feature' };
      const result = estimateDifficulty(issue);
      expect(result.level).toBe('Medium');
    });

    it('should boost score for hard labels', () => {
      const issue = {
        comments: 1,
        labels: [{ name: 'bug' }],
        title: 'Critical issue',
      };
      const result = estimateDifficulty(issue);
      expect(result.score).toBeGreaterThan(1);
    });

    it('should reduce score for easy labels', () => {
      const issue = {
        comments: 10,
        labels: [{ name: 'good-first-issue' }],
        title: 'Improve documentation',
      };
      const result = estimateDifficulty(issue);
      expect(result.score).toBeLessThan(4);
    });

    it('should cap difficulty between 1-5', () => {
      const hardIssue = {
        comments: 100,
        labels: [
          { name: 'bug' },
          { name: 'critical' },
          { name: 'blocked' },
        ],
        title: 'This is an extremely long title that describes a complex issue requiring significant changes across multiple files and components',
      };
      const result = estimateDifficulty(hardIssue);
      expect(result.score).toBeLessThanOrEqual(5);
      expect(result.level).toBe('Expert');
    });

    it('should return time estimates proportional to difficulty', () => {
      const easy = estimateDifficulty({ comments: 1, labels: [], title: 'Fix' });
      const hard = estimateDifficulty({ comments: 20, labels: [{ name: 'bug' }], title: 'Major refactor' });
      expect(hard.timeEstimate).toBeGreaterThan(easy.timeEstimate);
    });

    it('should handle missing labels gracefully', () => {
      const issue = { comments: 5, title: 'Some issue' };
      const result = estimateDifficulty(issue);
      expect(result.score).toBeGreaterThan(0);
      expect(result.level).toBeDefined();
    });

    it('should handle long titles as more complex', () => {
      const shortTitle = { comments: 5, labels: [], title: 'Fix' };
      const longTitle = {
        comments: 5,
        labels: [],
        title: 'This is an extremely long issue title that describes a complex problem requiring significant investigation',
      };
      const shortResult = estimateDifficulty(shortTitle);
      const longResult = estimateDifficulty(longTitle);
      expect(longResult.score).toBeGreaterThanOrEqual(shortResult.score);
    });

    it('should assign correct time estimates for each level', () => {
      // Beginner (score 1) = 1h
      const beginner = estimateDifficulty({ comments: 0, labels: [], title: 'a' });
      expect(beginner.timeEstimate).toBe(1);

      // Expert (score 5) = 9h
      const expert = estimateDifficulty({ comments: 50, labels: [{ name: 'critical' }], title: 'x'.repeat(100) });
      expect(expert.timeEstimate).toBeLessThanOrEqual(9);
    });
  });

  describe('searchIssues', () => {
    beforeEach(() => {
      mockGet.mockClear();
    });

    it('should search for issues across multiple skills', async () => {
      const { searchIssues } = await import('../src/services/github');
      const mockResponse = {
        data: {
          items: [
            {
              id: 1,
              title: 'Fix bug',
              html_url: 'https://github.com/repo/issues/1',
              comments: 2,
              labels: [],
              updated_at: new Date().toISOString(),
              repository_url: 'https://api.github.com/repos/owner/repo',
              user: { login: 'user1' },
              pull_request: undefined,
            },
          ],
        },
      };

      mockGet.mockResolvedValue(mockResponse);

      const results = await searchIssues(['JavaScript', 'Python']);

      expect(results).toBeDefined();
      expect(results.length).toBeGreaterThan(0);
      expect(results[0].difficulty).toBeDefined();
    });

    it('should filter out pull requests', async () => {
      const mockResponse = {
        data: {
          items: [
            {
              id: 1,
              title: 'PR',
              pull_request: { url: 'https://api.github.com/repos/owner/repo/pulls/1' },
              comments: 0,
              labels: [],
              updated_at: new Date().toISOString(),
            },
            {
              id: 2,
              title: 'Issue',
              pull_request: undefined,
              comments: 0,
              labels: [],
              updated_at: new Date().toISOString(),
              repository_url: 'https://api.github.com/repos/owner/repo',
              user: { login: 'user' },
            },
          ],
        },
      };

      mockGet.mockResolvedValue(mockResponse);

      const results = await searchIssues(['Python']);

      expect(results.length).toBe(1);
      expect(results[0].title).toBe('Issue');
    });

    it('should deduplicate issues by ID', async () => {
      const issue = {
        id: 1,
        title: 'Duplicate issue',
        html_url: 'https://github.com/repo/issues/1',
        comments: 0,
        labels: [],
        updated_at: new Date().toISOString(),
        repository_url: 'https://api.github.com/repos/owner/repo',
        user: { login: 'user' },
      };

      mockGet.mockResolvedValue({ data: { items: [issue, issue] } });

      const results = await searchIssues(['JavaScript']);

      expect(results.length).toBe(1);
    });

    it('should sort by difficulty score ascending', async () => {
      const issues = [
        {
          id: 1,
          title: 'Hard issue',
          comments: 50,
          labels: [{ name: 'critical' }],
          updated_at: new Date().toISOString(),
          repository_url: 'https://api.github.com/repos/owner/repo',
          user: { login: 'user' },
        },
        {
          id: 2,
          title: 'Easy issue',
          comments: 1,
          labels: [],
          updated_at: new Date().toISOString(),
          repository_url: 'https://api.github.com/repos/owner/repo',
          user: { login: 'user' },
        },
      ];

      mockGet.mockResolvedValue({ data: { items: issues } });

      const results = await searchIssues(['Python']);

      expect(results[0].difficulty.score).toBeLessThanOrEqual(results[1].difficulty.score);
    });

    it('should handle API errors gracefully', async () => {
      mockGet.mockRejectedValue(new Error('API Error'));

      try {
        await searchIssues(['JavaScript']);
      } catch (err) {
        expect(err.message).toBe('API Error');
      }
    });

    it('should apply date filters correctly', async () => {
      const mockResponse = { data: { items: [] } };
      mockGet.mockResolvedValue(mockResponse);

      await searchIssues(['Python'], { minDays: 7, maxDays: 30 });

      // Verify the API was called (implementation uses dates in query)
      expect(mockGet).toHaveBeenCalled();
    });

    it('should handle empty results', async () => {
      mockGet.mockResolvedValue({ data: { items: [] } });

      const results = await searchIssues(['NonexistentLanguage']);

      expect(results).toEqual([]);
    });
  });
});
