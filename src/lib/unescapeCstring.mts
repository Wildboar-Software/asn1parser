/**
 * @summary Unescape the escape sequences in a `cstring`
 * @param {string} str The `cstring` to be unescaped
 * @returns {string} The unescaped `cstring`
 * @function
 */
export default function unescapeCstring(str: string): string {
  return str
    .slice(1, -1)
    .replace(/""/gu, '"')
    // X.680 12.14.1: discard a run of spacing characters only if it contains a newline.
    .replace(/[ \t\u00a0\r\n\v\f]+/gu, (run) => /[\r\n\v\f]/u.test(run) ? '' : run);
}
