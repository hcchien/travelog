/** RFC 8252 §7.3/§8.4: loopback callbacks may choose an ephemeral port.
 * Compare every other character exactly; URL normalization must not broaden the match.
 * localhost is retained for compatibility with clients that explicitly register it.
 */
export function matchesRedirectUri(registered: string, requested: string): boolean {
  if (registered === requested) return true;

  function withoutLoopbackPort(raw: string): string | null {
    const match =
      /^http:\/\/(127\.0\.0\.1|\[::1\]|localhost)(?::([0-9]{1,5}))?([/?][^#\s\\]*)?$/.exec(raw);
    if (!match || match[0] !== raw) return null;
    if (match[2] && (Number(match[2]) < 1 || Number(match[2]) > 65535)) return null;
    return `http://${match[1]}${match[3] ?? ""}`;
  }

  const expected = withoutLoopbackPort(registered);
  return expected !== null && expected === withoutLoopbackPort(requested);
}
