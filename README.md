# Studying the usermedia element

Three small projects from a study session on camera and microphone access in the browser: first `getUserMedia()`, then the `<usermedia>` element that Chrome added in version 151, then the rules Chrome applies when you style that element. Each folder stands on its own, with its own server, unit tests (Vitest), end-to-end tests (Playwright), and a short list of checks that only a person with a real camera can do.

| Folder | What it covers | Browsers |
| --- | --- | --- |
| [01-getusermedia-lifecycle](01-getusermedia-lifecycle) | Asking for the camera with `getUserMedia()`, showing and stopping tracks, and the errors each engine reports. `probe.html` prints what `OverconstrainedError` looks like in the browser you open it in. | Chrome, Firefox, Safari, Ladybird |
| [02-usermedia-element](02-usermedia-element) | The `<usermedia>` element with a `getUserMedia()` fallback, and its `stream`, `cancel`, and `error` events. | Chrome or Edge 151 and later; others show the fallback |
| [03-styling-rules](03-styling-rules) | One `<usermedia>` element and a list of CSS declarations to apply to it, to see which ones Chrome ignores, limits, or answers by disabling the element. | Chrome or Edge 151 and later |

## Running a project

You need Node.js 20.11 or later.

```sh
cd 02-usermedia-element
npm ci
npm start   # then open http://localhost:5173
```

Each project's README has its test commands and its manual checks.

## Related posts

The posts that come out of this study link here. Links follow once they are published.

## License

[MIT](LICENSE)
