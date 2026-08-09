import axios from 'axios';

const GITHUB_API = 'https://api.github.com';
const token = import.meta.env.VITE_GITHUB_TOKEN;

const client = axios.create({
  baseURL: GITHUB_API,
  headers: token ? { Authorization: `token ${token}` } : {},
});

export const searchIssues = async (skills, filters = {}) => {
  const { difficulty, minDays = 0, maxDays = 365 } = filters;
  const languages = skills.map(s => s.toLowerCase());

  const minDate = new Date();
  minDate.setDate(minDate.getDate() - maxDays);
  const maxDate = new Date();
  maxDate.setDate(maxDate.getDate() - minDays);

  const queries = languages.flatMap(lang => [
    `label:"good first issue" language:${lang} updated:>${minDate.toISOString().split('T')[0]}`,
    `label:"help wanted" language:${lang} type:issue updated:>${minDate.toISOString().split('T')[0]}`,
  ]);

  try {
    const results = await Promise.all(
      queries.map(q =>
        client.get('/search/issues', {
          params: {
            q,
            sort: 'updated',
            order: 'desc',
            per_page: 10,
          }
        })
      )
    );

    const allIssues = results.flatMap(r => r.data.items || []);
    const uniqueIssues = Array.from(new Map(allIssues.map(i => [i.id, i])).values());

    return uniqueIssues
      .filter(issue => !issue.pull_request)
      .map(issue => ({
        ...issue,
        difficulty: estimateDifficulty(issue),
      }))
      .sort((a, b) => a.difficulty.score - b.difficulty.score);
  } catch (error) {
    console.error('GitHub API error:', error);
    throw error;
  }
};

export const estimateDifficulty = (issue) => {
  const commentCount = issue.comments || 0;
  const labels = issue.labels || [];

  let score = 0;
  let level = 'Beginner';

  // Comment count indicates complexity
  if (commentCount <= 2) score += 1;
  else if (commentCount <= 5) score += 2;
  else if (commentCount <= 10) score += 3;
  else score += 4;

  // Label analysis
  const labelNames = labels.map(l => l.name.toLowerCase());
  const hardLabels = ['bug', 'critical', 'help-needed', 'blocked'];
  const easyLabels = ['good-first-issue', 'documentation', 'beginner', 'easy'];

  hardLabels.forEach(hard => {
    if (labelNames.some(l => l.includes(hard))) score += 2;
  });

  easyLabels.forEach(easy => {
    if (labelNames.some(l => l.includes(easy))) score -= 1;
  });

  // Title length hints at scope
  if (issue.title.length > 80) score += 1;

  score = Math.max(1, Math.min(5, score));

  if (score <= 1) level = 'Beginner';
  else if (score <= 2) level = 'Easy';
  else if (score <= 3) level = 'Medium';
  else if (score <= 4) level = 'Hard';
  else level = 'Expert';

  // Estimate time in hours (naive heuristic)
  const timeEstimate = Math.ceil((score - 1) * 2 + 1);

  return { score, level, timeEstimate };
};
