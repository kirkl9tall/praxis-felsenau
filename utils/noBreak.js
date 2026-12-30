/* Keeps phone numbers and "z. B." on one line. For visible text only, never for schema. */
export const noBreak = (text) =>
  text?.replace(/\b0\d{2,3}(?: \d{2,3}){3}\b|z\. B\./g, (m) => m.replaceAll(' ', '\u00a0'));
