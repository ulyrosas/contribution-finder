import { beforeAll, afterEach, vi } from 'vitest';
import '@testing-library/jest-dom/vitest';

// Mock axios globally
vi.mock('axios', () => {
  const actual = vi.importActual('axios');
  return {
    default: {
      create: () => ({
        get: vi.fn(),
      }),
      ...actual.default,
    },
  };
});

// Mock window.matchMedia
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: vi.fn().mockImplementation(query => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })),
});
