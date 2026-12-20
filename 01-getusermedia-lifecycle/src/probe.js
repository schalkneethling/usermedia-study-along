const results = document.getElementById('results');

function report(label, value) {
  const term = document.createElement('dt');
  term.textContent = label;
  const description = document.createElement('dd');
  description.textContent = value;
  results.append(term, description);
}

report('User agent', navigator.userAgent);
report('Secure context', String(window.isSecureContext));
report('OverconstrainedError interface exists', String('OverconstrainedError' in window));

if (!navigator.permissions) {
  report('Camera permission state', 'navigator.permissions is not available');
} else {
  try {
    const { state } = await navigator.permissions.query({ name: 'camera' });
    report('Camera permission state', state);
  } catch (error) {
    report('Camera permission state', `${error.name}: ${error.message}`);
  }
}

if (!navigator.mediaDevices?.getUserMedia) {
  report('getUserMedia()', 'not available');
} else {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ video: { width: { min: 8000 } } });
    for (const track of stream.getTracks()) track.stop();
    report('getUserMedia() result', 'resolved, which was not expected');
  } catch (error) {
    report('Error name', error.name);
    report('Error constructor', error.constructor.name);
    report('Is a DOMException', String(error instanceof DOMException));
    report('error.constraint', 'constraint' in error ? JSON.stringify(error.constraint) : 'no constraint property');
  }
}
