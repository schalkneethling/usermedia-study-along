# 02: the usermedia element

Run it:

```sh
npm ci
npm start          # then open http://localhost:5173 in each browser
```

Tests:

```sh
npm test                                              # Vitest, unit tests
npm exec --no -- playwright install chromium firefox webkit   # once, with this project's Playwright
npm run test:e2e                                      # Chromium (two projects), Firefox, and WebKit
```

The Chromium projects use `CHROME_PATH` when it is set, and Playwright's own Chromium otherwise. The `<usermedia>` element needs Chromium 151 or later.

## Checks only a person can do

Use your real camera and microphone, in Chrome, Firefox, Safari, and Ladybird.

1. Load the page and note which control you see in each browser, and what it says.
2. In Chrome, open the DevTools Accessibility pane and select the capture control. Note its role and name. Then add `lang="de"` to the `html` element in the Elements panel and look again.
3. In Chrome, reset the site's camera and microphone permission. Press the capture control and close the prompt without choosing. Note the status line.
4. In Chrome, allow capture. While the camera is on, press the capture control a second time. Then press "Stop camera" and press the capture control once more. Note what changes each time, in the status line and in the track list.
5. In Chrome, reload the page and press the capture control as fast as you can after the page appears. Note whether the first press counts.
