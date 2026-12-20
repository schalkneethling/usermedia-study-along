import { describeError, stopStream } from './media.js';
import { messages } from './messages.js';

const capture = document.getElementById('capture');
const declarationSelect = document.getElementById('declaration');
const scriptButton = document.getElementById('press-by-script');
const lastPress = document.getElementById('last-press');

if ('HTMLUserMediaElement' in window) {
  capture.addEventListener('stream', () => {
    const trackCount = capture.stream.getTracks().length;
    // Only the outcome matters here, so the camera is turned off at once.
    stopStream(capture.stream);
    lastPress.value = messages.gotStream(trackCount);
  });

  capture.addEventListener('cancel', () => {
    lastPress.value = messages.cancelled;
  });

  capture.addEventListener('error', () => {
    lastPress.value = describeError(capture.error);
  });

  declarationSelect.addEventListener('change', () => {
    capture.className = declarationSelect.value;
    lastPress.value = messages.notPressed;
  });

  scriptButton.addEventListener('click', () => {
    capture.click();
  });
}
