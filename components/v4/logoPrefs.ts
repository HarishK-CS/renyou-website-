// The size of the logo in V4's header, as a percentage of its normal size. Set with the slider in
// the debug bubble and saved on this device. The header reads it as the --logo-scale CSS variable.
export const LOGO_SIZE = { min: 60, max: 220, step: 5, normal: 170 };
const KEY = "v4LogoSize";

export function readLogoSize() {
  try {
    const v = Number(localStorage.getItem(KEY));
    return v >= LOGO_SIZE.min && v <= LOGO_SIZE.max ? v : LOGO_SIZE.normal;
  } catch { return LOGO_SIZE.normal; }
}
export function applyLogoSize(v: number) {
  document.querySelector<HTMLElement>(".v4")?.style.setProperty("--logo-scale", String(v / 100));
}
export function writeLogoSize(v: number) {
  try { localStorage.setItem(KEY, String(v)); } catch {}
  applyLogoSize(v);
}
