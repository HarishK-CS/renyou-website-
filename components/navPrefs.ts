// The navigation bar styles you can switch between from the debug bubble.
export const NAV_STYLES = [
  { id: "pill", name: "Floating pill", note: "Rounded glass bar that floats under the top edge" },
  { id: "bar", name: "Full-width glass", note: "Edge-to-edge bar with blur and a hairline" },
  { id: "island", name: "Dark island", note: "Small, centred, inverted colours" },
  { id: "dock", name: "Bottom dock", note: "Drops to the bottom of the screen on scroll" },
] as const;

export type NavPrefs = { style: (typeof NAV_STYLES)[number]["id"]; autoHide: boolean; progress: boolean };
export const NAV_DEFAULT: NavPrefs = { style: "pill", autoHide: true, progress: true };
const KEY = "navPrefs", EVENT = "navprefs";

export function readNavPrefs(): NavPrefs {
  try {
    const p = JSON.parse(localStorage.getItem(KEY) || "{}");
    return { ...NAV_DEFAULT, ...p, style: NAV_STYLES.some((s) => s.id === p.style) ? p.style : NAV_DEFAULT.style };
  } catch { return NAV_DEFAULT; }
}
export function writeNavPrefs(p: NavPrefs) {
  try { localStorage.setItem(KEY, JSON.stringify(p)); } catch {}
  window.dispatchEvent(new CustomEvent(EVENT, { detail: p }));
}
export function onNavPrefs(fn: (p: NavPrefs) => void) {
  const h = (e: Event) => fn((e as CustomEvent<NavPrefs>).detail);
  window.addEventListener(EVENT, h);
  return () => window.removeEventListener(EVENT, h);
}
