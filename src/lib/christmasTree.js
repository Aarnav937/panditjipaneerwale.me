/** The shop hangs on a Christmas tree for this one day, Abu Dhabi time. */
export const TREE_DAY = '2026-12-25';
const LEFT_KEY = 'christmas_tree_left';

/** `?tree=1` shows it on any day, for a look beforehand; `?tree=0` never shows it. */
export function isTreeDay(day, search = window.location.search) {
  const asked = new URLSearchParams(search).get('tree');
  if (asked === '0') return false;
  return asked === '1' || day === TREE_DAY;
}

/** Old phones and data savers get the regular shop straight away. */
export function canShowTree() {
  if (typeof window === 'undefined' || typeof window.WebGL2RenderingContext === 'undefined') return false;
  if (navigator.connection?.saveData) return false;
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
    return Boolean(gl);
  } catch {
    return false;
  }
}

export function hasLeftTree() {
  try { return sessionStorage.getItem(LEFT_KEY) === '1'; } catch { return false; }
}
export function rememberTreeChoice(left) {
  try {
    if (left) sessionStorage.setItem(LEFT_KEY, '1');
    else sessionStorage.removeItem(LEFT_KEY);
  } catch { /* Private browsing: the choice lasts until the next page load. */ }
}

/** Built from christmas-tree/shop, served as it is from public/christmas. */
export async function loadTreeModule() {
  // A full address, so the dev server hands the file over untouched, as the live site does.
  const url = new URL(`${import.meta.env.BASE_URL}christmas/tree.js`, window.location.origin).href;
  return import(/* @vite-ignore */ url);
}
export const treeThumb = (id) => `${import.meta.env.BASE_URL}christmas/data/t/${id}.webp`;

/** Products that really contain every word, names first; everything the shop found when there are none. */
export function directMatches(found, query) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return found;
  const inside = (text) => words.every((word) => (text || '').toLowerCase().includes(word));
  const named = found.filter((p) => inside(p.name));
  if (named.length) return named;
  const described = found.filter((p) => inside(`${p.name} ${p.category} ${p.description || ''}`));
  return described.length ? described : found;
}
