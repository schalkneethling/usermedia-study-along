import { describe, expect, it, vi } from 'vitest';
import { describeError, describeTrack, stopStream } from '../src/media.js';
import { messages } from '../src/messages.js';

function fakeTrack(overrides = {}) {
  return {
    kind: 'video',
    label: 'FaceTime HD Camera',
    readyState: 'live',
    enabled: true,
    muted: false,
    stop: vi.fn(function stop() {
      this.readyState = 'ended';
    }),
    ...overrides,
  };
}

describe('describeError', () => {
  it('explains a blocked request', () => {
    expect(describeError(new DOMException('', 'NotAllowedError'))).toBe(messages.notAllowed);
  });

  it('falls back to the name and message for anything else', () => {
    const error = new DOMException('The permission element is disabled', 'InvalidStateError');
    expect(describeError(error)).toBe('InvalidStateError: The permission element is disabled');
  });
});

describe('describeTrack', () => {
  it('summarizes a live track', () => {
    expect(describeTrack(fakeTrack())).toBe('video, "FaceTime HD Camera": live, enabled, not muted');
  });
});

describe('stopStream', () => {
  it('stops every track in the stream', () => {
    const tracks = [fakeTrack(), fakeTrack({ kind: 'audio' })];
    stopStream({ getTracks: () => tracks });
    for (const track of tracks) expect(track.readyState).toBe('ended');
  });

  it('does nothing when there is no stream yet', () => {
    expect(() => stopStream(null)).not.toThrow();
  });
});
