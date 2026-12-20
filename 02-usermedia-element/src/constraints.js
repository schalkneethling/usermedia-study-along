// One object for both paths: setConstraints() on <usermedia> only accepts
// constraint sets, and getUserMedia() accepts the same shape.
export const constraints = Object.freeze({
  video: { width: { ideal: 1280 } },
  audio: { echoCancellation: true },
});
