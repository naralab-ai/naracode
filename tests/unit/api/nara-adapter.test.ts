import { describe, it, expect } from 'vitest';
import { NaraAdapter } from '../../../src/services/api/adapters/nara.js';

describe('NaraAdapter', () => {
  it('supports mimo-* models', () => {
    const adapter = new NaraAdapter('https://api.test.com', 'key');
    expect(adapter.supports('nara-v2.5-pro')).toBe(true);
    expect(adapter.supports('nara-v2.5')).toBe(true);
    expect(adapter.supports('gpt-4')).toBe(false);
    expect(adapter.supports('claude-3')).toBe(false);
  });

  it('returns correct context window for known models', () => {
    const adapter = new NaraAdapter('https://api.test.com', 'key');
    expect(adapter.getContextWindow('nara-v2.5-pro')).toBe(1000000);
    expect(adapter.getContextWindow('nara-v2.5')).toBe(1000000);
  });

  it('returns 256000 for unknown mimo models', () => {
    const adapter = new NaraAdapter('https://api.test.com', 'key');
    expect(adapter.getContextWindow('mimo-unknown')).toBe(256000);
  });

  it('has name "nara"', () => {
    const adapter = new NaraAdapter('https://api.test.com', 'key');
    expect(adapter.name).toBe('nara');
  });

  it('countTokens returns positive number', () => {
    const adapter = new NaraAdapter('https://api.test.com', 'key');
    const count = adapter.countTokens([{ role: 'user', content: 'hello' }]);
    expect(count).toBeGreaterThan(0);
  });
});
