# 01: getUserMedia lifecycle

Run it:

```sh
npm ci
npm start          # then open http://localhost:5173 in each browser
```

Tests:

```sh
npm test                               # Vitest, unit tests
npm exec --no -- playwright install chromium firefox webkit   # once, with this project's Playwright
npm run test:e2e                       # Playwright in Chromium, Firefox, and WebKit, with fake devices
```

## Checks only a person can do

Use your real camera, in Chrome, Firefox, Safari, and Ladybird.

1. Start the camera, then press "Hide preview." Look at the camera light and the browser's camera indicator. Then press "Stop camera" and look again.
2. Reset the site's camera permission. Press "Start camera," and close the prompt without choosing. Note what the status line says in each browser, or whether it says anything at all.
3. Press "Start camera" again and choose Block. Reload the page and press "Start camera" once more. Note whether you see a prompt.
4. Choose "Camera, at least 8000 pixels wide" with the permission reset. Note whether you see a prompt before the status line changes.
