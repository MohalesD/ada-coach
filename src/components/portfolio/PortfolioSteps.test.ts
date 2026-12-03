import { describe, expect, it } from 'vitest';
import { portfolioStepIndex } from './PortfolioSteps';

describe('portfolioStepIndex', () => {
  const base = { grounded: false, hasIdeas: false, chosen: false, complete: false };
  it('walks the five steps in order', () => {
    expect(portfolioStepIndex(base)).toBe(0);
    expect(portfolioStepIndex({ ...base, grounded: true })).toBe(1);
    expect(portfolioStepIndex({ ...base, grounded: true, hasIdeas: true })).toBe(2);
    expect(portfolioStepIndex({ ...base, grounded: true, hasIdeas: true, chosen: true })).toBe(3);
    expect(
      portfolioStepIndex({ grounded: true, hasIdeas: true, chosen: true, complete: true })
    ).toBe(4);
  });
});
