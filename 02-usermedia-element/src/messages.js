export const messages = Object.freeze({
  asking: 'Asking…',
  stopped: 'Stopped.',
  cancelled: 'Cancelled: the prompt was closed or refused.',
  gotStream: (trackCount) => `Got a stream with ${trackCount} track(s).`,
  notAllowed: 'NotAllowedError: the person or the browser said no.',
  notFound: 'NotFoundError: there is no device of that kind.',
  notReadable: 'NotReadableError: permission was given, but the device could not start.',
  constraintNotMet: (constraint) =>
    `OverconstrainedError: no device can meet the "${constraint}" requirement.`,
  unnamedConstraintNotMet: 'OverconstrainedError: no device can meet one of the requirements.',
});
