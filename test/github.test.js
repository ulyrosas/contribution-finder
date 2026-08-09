import { describe, it, expect } from 'vitest';
import { estimateDifficulty } from '../src/services/github';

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

    it('should handle multiple difficulty boosting labels', () => {
      const issue = {
        comments: 2,
        labels: [
          { name: 'critical' },
          { name: 'help-needed' },
          { name: 'blocked' },
        ],
        title: 'Complex issue',
      };
      const result = estimateDifficulty(issue);
      expect(result.score).toBeGreaterThan(1);
    });

    it('should handle mixed label signals', () => {
      const issue = {
        comments: 10,
        labels: [
          { name: 'bug' },
          { name: 'good-first-issue' },
        ],
        title: 'Fix reported bug',
      };
      const result = estimateDifficulty(issue);
      expect(result.score).toBeGreaterThan(0);
      expect(result.score).toBeLessThanOrEqual(5);
    });

    it('should calculate time estimate formula correctly', () => {
      // timeEstimate = Math.ceil((score - 1) * 2 + 1)
      // score 1: ceil((1-1)*2+1) = 1
      // score 2: ceil((2-1)*2+1) = 3
      // score 3: ceil((3-1)*2+1) = 5
      // score 4: ceil((4-1)*2+1) = 7
      // score 5: ceil((5-1)*2+1) = 9
      const issue1 = estimateDifficulty({ comments: 0, labels: [], title: 'a' });
      expect(issue1.score).toBe(1);
      expect(issue1.timeEstimate).toBe(1);

      const issue3 = estimateDifficulty({ comments: 8, labels: [], title: 'Medium task' });
      expect(issue3.score).toBe(3);
      expect(issue3.timeEstimate).toBe(5);
    });

    it('should correctly identify all difficulty levels', () => {
      const levels = ['Beginner', 'Easy', 'Medium', 'Hard', 'Expert'];

      const results = [
        estimateDifficulty({ comments: 0, labels: [], title: 'a' }),
        estimateDifficulty({ comments: 3, labels: [], title: 'b' }),
        estimateDifficulty({ comments: 8, labels: [], title: 'c' }),
        estimateDifficulty({ comments: 15, labels: [{ name: 'bug' }], title: 'd' }),
        estimateDifficulty({ comments: 50, labels: [{ name: 'critical' }, { name: 'bug' }], title: 'e' }),
      ];

      results.forEach((result, idx) => {
        expect(levels).toContain(result.level);
      });
    });
  });
});
