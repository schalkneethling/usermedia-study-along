import { describe, expect, it, vi } from 'vitest';
import {
  constraintPresets,
  describeError,
  describeTrack,
  stopStream,
} from '../src/media.js';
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

describe('constraintPresets', () => {
  it('offers an unconstrained camera and microphone request', () => {
    expect(constraintPresets.any.constraints).toEqual({ video: true, audio: true });
  });

  it('offers an ideal width preference', () => {
    expect(constraintPresets.ideal.constraints).toEqual({
      video: { width: { ideal: 1280 } },
    });
  });

  it('offers an impossible requirement', () => {
    expect(constraintPresets.impossible.constraints).toEqual({
      video: { width: { min: 8000 } },
    });
  });
});

describe('describeError', () => {
  it('explains a blocked request', () => {
    const error = new DOMException('Permission denied', 'NotAllowedError');
    expect(describeError(error)).toBe(messages.notAllowed);
  });

  it('names the constraint that could not be met', () => {
    const error = { name: 'OverconstrainedError', constraint: 'width' };
    expect(describeError(error)).toBe(messages.constraintNotMet('width'));
  });

  it('omits a hidden constraint name', () => {
    const error = { name: 'OverconstrainedError', constraint: '' };
    expect(describeError(error)).toBe(messages.unnamedConstraintNotMet);
  });

  it('omits a missing constraint name', () => {
    const error = new DOMException('', 'OverconstrainedError');
    expect(describeError(error)).toBe(messages.unnamedConstraintNotMet);
  });

  it('explains a missing device', () => {
    const error = new DOMException('', 'NotFoundError');
    expect(describeError(error)).toBe(messages.notFound);
  });

  it('explains a busy device', () => {
    const error = new DOMException('', 'NotReadableError');
    expect(describeError(error)).toBe(messages.notReadable);
  });

  it('falls back to the name and message for anything else', () => {
    const error = new TypeError('At least one of audio and video must be requested');
    expect(describeError(error)).toBe(
      'TypeError: At least one of audio and video must be requested',
    );
  });
});

describe('describeTrack', () => {
  it('summarizes a live track', () => {
    expect(describeTrack(fakeTrack())).toBe(
      'video, "FaceTime HD Camera": live, enabled, not muted',
    );
  });

  it('reports a disabled, muted, ended track', () => {
    const track = fakeTrack({
      kind: 'audio',
      label: 'Built-in Microphone',
      readyState: 'ended',
      enabled: false,
      muted: true,
    });
    expect(describeTrack(track)).toBe(
      'audio, "Built-in Microphone": ended, disabled, muted',
    );
  });
});

describe('stopStream', () => {
  it('stops every track in the stream', () => {
    const tracks = [fakeTrack(), fakeTrack({ kind: 'audio' })];
    const stream = { getTracks: () => tracks };

    stopStream(stream);

    for (const track of tracks) {
      expect(track.stop).toHaveBeenCalledOnce();
      expect(track.readyState).toBe('ended');
    }
  });

  it('does nothing when there is no stream yet', () => {
    expect(() => stopStream(null)).not.toThrow();
  });
});
