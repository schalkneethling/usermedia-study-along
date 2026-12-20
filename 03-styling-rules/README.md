# 03: styling the usermedia element

Run it:

```sh
npm ci
npm start          # then open http://localhost:5173 in Chrome
```

Tests:

```sh
npm test                                         # Vitest, unit tests
npm exec --no -- playwright install chromium     # once, with this project's Playwright
npm run test:e2e                                 # Chromium only, with fake devices
```

The page is for Chrome 151 or later. Other browsers show the fallback text.

## Checks only a person can do

Use Chrome with your real camera and microphone.

1. Go through every declaration in the list. For each one, wait a second, press the element, and note two things: how the element looks and the "Last press" line. Compare each with your prediction.
2. With "No author styles" picked, open DevTools, select the element, and look at the Computed tab. Then pick "opacity: 0.5" and look again.
3. Reload the page, then press the element as fast as you can. Then wait a second and press it again.
4. Pick "No author styles." Make the window short enough that the element is out of view, then make it tall again and press the element at once. Then wait a second and press it again.
5. In the Elements panel, duplicate the element three times, so the page has four. Press the newest one.
