/**
 * Builds an object whose keys and values are the same string.
 *
 * Replaces the `keymirror` micro-package (unmaintained since 2015):
 *
 * ```ts
 * const State = keyMirror({idle: null, busy: null});
 * // -> {idle: 'idle', busy: 'busy'}
 * ```
 */
const keyMirror = <const T extends Record<string, unknown>>(object: T): {[K in keyof T]: K} => {
  const out: Record<string, string> = {};
  for (const key of Object.keys(object)) {
    out[key] = key;
  }
  // The shape is exactly one key per input key, so this assertion is safe.
  return out as {[K in keyof T]: K};
};

export default keyMirror;
export {keyMirror};
