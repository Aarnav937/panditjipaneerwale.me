import { afterEach, describe, expect, it, vi } from 'vitest';
import { canShowTree, directMatches, hasLeftTree, isTreeDay, rememberTreeChoice } from './christmasTree';

describe('christmas tree day', () => {
  it('is only the 25th of December 2026', () => {
    expect(isTreeDay('2026-12-25', '')).toBe(true);
    expect(isTreeDay('2026-12-24', '')).toBe(false);
    expect(isTreeDay('2026-12-26', '')).toBe(false);
    expect(isTreeDay('2027-12-25', '')).toBe(false);
  });

  it('can be looked at on another day, or switched off, from the address', () => {
    expect(isTreeDay('2026-12-30', '?tree=1')).toBe(true);
    expect(isTreeDay('2026-12-25', '?tree=0')).toBe(false);
  });

  it('remembers who went to the regular shop', () => {
    expect(hasLeftTree()).toBe(false);
    rememberTreeChoice(true);
    expect(hasLeftTree()).toBe(true);
    rememberTreeChoice(false);
    expect(hasLeftTree()).toBe(false);
  });
});

describe('devices that cannot show it', () => {
  afterEach(() => vi.unstubAllGlobals());
  it('get the regular shop', () => {
    expect(canShowTree()).toBe(false);
    vi.stubGlobal('WebGL2RenderingContext', class {});
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null);
    expect(canShowTree()).toBe(false);
  });
});

describe('search on the tree', () => {
  const found = [
    { id: 1, name: 'Fresh Paneer (500g)', category: 'Milk Products', description: '' },
    { id: 2, name: 'Amul Butter', category: 'Amul', description: 'Goes well with paneer' },
    { id: 3, name: 'Pani Puri', category: 'Bikaji Bikaneri', description: '' },
  ];
  it('prefers names, then descriptions, then whatever the shop found', () => {
    expect(directMatches(found, 'paneer').map((p) => p.id)).toEqual([1]);
    expect(directMatches(found, 'goes well').map((p) => p.id)).toEqual([2]);
    expect(directMatches(found, 'panner').map((p) => p.id)).toEqual([1, 2, 3]);
    expect(directMatches(found, ' ')).toBe(found);
  });
});
