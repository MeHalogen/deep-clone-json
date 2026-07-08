import { describe, it, expect } from 'vitest';
import { deepClone } from '../src/index.js';

describe('deep-clone-json', () => {
  it('should deeply clone nested objects, dates, sets', () => {
    const obj = {
      num: 1,
      date: new Date(),
      arr: [1, { y: 2 }],
      set: new Set([1, 2])
    };

    const cloned = deepClone(obj);
    expect(cloned).toEqual(obj);
    expect(cloned).not.toBe(obj);
    expect(cloned.arr[1]).not.toBe(obj.arr[1]);
  });
});
