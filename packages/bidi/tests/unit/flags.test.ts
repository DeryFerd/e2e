import { describe, expect, it } from 'vitest';
import { chromiumArgs } from '../../src/launch/flags.ts';

describe('chromiumArgs', () => {
  it('carries --no-sandbox only where the sandbox is off', () => {
    expect(chromiumArgs('/tmp/profile', false, [], true)).not.toContain('--no-sandbox');
    expect(chromiumArgs('/tmp/profile', false, [], false)).toContain('--no-sandbox');
  });

  it('keeps the endpoint and the profile it owns whatever the sandbox says', () => {
    for (const sandbox of [true, false]) {
      const args = chromiumArgs('/tmp/profile', false, [], sandbox);
      expect(args).toContain('--remote-debugging-port=0');
      expect(args).toContain('--user-data-dir=/tmp/profile');
    }
  });
});
