import { describe, expect, it } from 'vitest';
import { describeError, stopStream } from '../src/media.js';

describe('describeError', () => {
  it('shows the event, the error name, and the browser message', () => {
    const error = new DOMException('The permission element is disabled', 'InvalidStateError');
    expect(describeError(error)).toBe('error: InvalidStateError: The permission element is disabled');
  });
});

describe('stopStream', () => {
  it('stops every track in the stream', () => {
    const tracks = [{ readyState: 'live' }, { readyState: 'live' }].map((track) => ({
      ...track,
      stop() {
        this.readyState = 'ended';
      },
    }));
    stopStream({ getTracks: () => tracks });
    for (const track of tracks) expect(track.readyState).toBe('ended');
  });

  it('does nothing when there is no stream', () => {
    expect(() => stopStream(null)).not.toThrow();
  });
});
