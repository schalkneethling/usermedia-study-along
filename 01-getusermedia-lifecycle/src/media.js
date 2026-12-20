import { messages } from './messages.js';

export const constraintPresets = {
  any: {
    label: 'Camera and microphone, no preferences',
    constraints: { video: true, audio: true },
  },
  ideal: {
    label: 'Camera, ideally 1280 pixels wide',
    constraints: { video: { width: { ideal: 1280 } } },
  },
  impossible: {
    label: 'Camera, at least 8000 pixels wide',
    constraints: { video: { width: { min: 8000 } } },
  },
};

const errorMessages = {
  NotAllowedError: messages.notAllowed,
  NotFoundError: messages.notFound,
  NotReadableError: messages.notReadable,
};

export function describeError(error) {
  if (error.name === 'OverconstrainedError') {
    // The spec requires the name to be "" until the page may see device
    // information. Some engines throw a plain DOMException with no constraint
    // property at all.
    if (!error.constraint) {
      return messages.unnamedConstraintNotMet;
    }
    return messages.constraintNotMet(error.constraint);
  }

  // error.message is written by each browser, so only unknown errors use it.
  return errorMessages[error.name] ?? `${error.name}: ${error.message}`;
}

export function describeTrack(track) {
  const enabled = track.enabled ? 'enabled' : 'disabled';
  const muted = track.muted ? 'muted' : 'not muted';
  return `${track.kind}, "${track.label}": ${track.readyState}, ${enabled}, ${muted}`;
}

export function stopStream(stream) {
  if (!stream) return;

  for (const track of stream.getTracks()) {
    track.stop();
  }
}
