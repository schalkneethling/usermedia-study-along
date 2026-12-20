// error.message is written by each browser and is not standardized, so it is
// shown as is, after the standardized name.
export function describeError(error) {
  return `error: ${error.name}: ${error.message}`;
}

export function stopStream(stream) {
  if (!stream) return;

  for (const track of stream.getTracks()) {
    track.stop();
  }
}
