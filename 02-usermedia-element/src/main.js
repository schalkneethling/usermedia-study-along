import { constraints } from './constraints.js';
import { describeError, describeTrack, stopStream } from './media.js';
import { messages } from './messages.js';

const capture = document.getElementById('capture');
const fallbackButton = document.getElementById('fallback');
const stopButton = document.getElementById('stop');
const statusOutput = document.getElementById('status');
const preview = document.getElementById('preview');
const trackList = document.getElementById('tracks');

let currentStream = null;

function renderTracks() {
  const tracks = currentStream?.getTracks() ?? [];
  const items = tracks.map((track) => {
    const item = document.createElement('li');
    item.textContent = describeTrack(track);
    return item;
  });
  trackList.replaceChildren(...items);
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

function showStream(stream) {
  currentStream = stream;

  for (const track of currentStream.getTracks()) {
    track.addEventListener('ended', renderTracks);
    track.addEventListener('mute', renderTracks);
    track.addEventListener('unmute', renderTracks);
  }

  statusOutput.value = messages.gotStream(currentStream.getTracks().length);
  showPreview(currentStream);
  renderTracks();
  stopButton.disabled = false;
}

if ('HTMLUserMediaElement' in window) {
  capture.setConstraints(constraints);

  capture.addEventListener('stream', () => {
    showStream(capture.stream);
  });

  capture.addEventListener('cancel', () => {
    statusOutput.value = messages.cancelled;
  });

  capture.addEventListener('error', () => {
    statusOutput.value = describeError(capture.error);
  });
} else {
  fallbackButton.addEventListener('click', async () => {
    statusOutput.value = messages.asking;

    try {
      showStream(await navigator.mediaDevices.getUserMedia(constraints));
    } catch (error) {
      statusOutput.value = describeError(error);
    }
  });
}

stopButton.addEventListener('click', () => {
  stopStream(currentStream);
  renderTracks();
  hidePreview();
  stopButton.disabled = true;
  statusOutput.value = messages.stopped;
});
