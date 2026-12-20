import { constraintPresets, describeError, describeTrack, stopStream } from './media.js';
import { messages } from './messages.js';

const requestForm = document.getElementById('request');
const presetSelect = document.getElementById('preset');
const hideButton = document.getElementById('hide');
const stopButton = document.getElementById('stop');
const statusOutput = document.getElementById('status');
const preview = document.getElementById('preview');
const trackList = document.getElementById('tracks');

let currentStream = null;

for (const [value, preset] of Object.entries(constraintPresets)) {
  presetSelect.append(new Option(preset.label, value));
}

function renderTracks() {
  const tracks = currentStream?.getTracks() ?? [];
  const items = tracks.map((track) => {
    const item = document.createElement('li');
    item.textContent = describeTrack(track);
    return item;
  });
  trackList.replaceChildren(...items);
}

function clearTracks() {
  trackList.replaceChildren();
}

function setStreamControlsEnabled(enabled) {
  hideButton.disabled = !enabled;
  stopButton.disabled = !enabled;
}

function showPreview(stream) {
  const video = document.createElement('video');
  video.muted = true;
  video.playsInline = true;
  video.autoplay = true;
  video.srcObject = stream;
  preview.querySelector('video')?.remove();
  preview.append(video);
}

function hidePreview() {
  const video = preview.querySelector('video');
  if (!video) return;

  video.srcObject = null;
  video.remove();
}

function resetViewState(statusMessage) {
  hidePreview();
  setStreamControlsEnabled(false);
  statusOutput.value = statusMessage;
}

requestForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  stopStream(currentStream);
  hidePreview();

  const { constraints } = constraintPresets[presetSelect.value];
  statusOutput.value = messages.asking;

  try {
    currentStream = await navigator.mediaDevices.getUserMedia(constraints);
  } catch (error) {
    currentStream = null;
    clearTracks();
    resetViewState(describeError(error));
    return;
  }

  for (const track of currentStream.getTracks()) {
    track.addEventListener('ended', renderTracks);
    track.addEventListener('mute', renderTracks);
    track.addEventListener('unmute', renderTracks);
  }

  statusOutput.value = messages.gotStream(currentStream.getTracks().length);
  showPreview(currentStream);
  renderTracks();
  setStreamControlsEnabled(true);
});

hideButton.addEventListener('click', () => {
  hidePreview();
  renderTracks();
});

stopButton.addEventListener('click', () => {
  stopStream(currentStream);
  renderTracks();
  resetViewState(messages.stopped);
});
