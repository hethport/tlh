const fragmentaryStringPattern = /^([-x [\]]|\(-\))*$/;

export function isFragmentaryString(s: string): boolean {
  return fragmentaryStringPattern.test(s);
}
