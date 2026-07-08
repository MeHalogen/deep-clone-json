export function deepClone<T>(obj: T): T {
  if (obj === null || typeof obj !== 'object') return obj;

  if (obj instanceof Date) {
    return new Date(obj.getTime()) as any;
  }

  if (obj instanceof RegExp) {
    return new RegExp(obj.source, obj.flags) as any;
  }

  if (obj instanceof Map) {
    const copy = new Map();
    for (const [k, v] of obj.entries()) {
      copy.set(deepClone(k), deepClone(v));
    }
    return copy as any;
  }

  if (obj instanceof Set) {
    const copy = new Set();
    for (const v of obj.values()) {
      copy.add(deepClone(v));
    }
    return copy as any;
  }

  if (Array.isArray(obj)) {
    const copy = new Array(obj.length);
    for (let i = 0; i < obj.length; i++) {
      copy[i] = deepClone(obj[i]);
    }
    return copy as any;
  }

  const copy = Object.create(Object.getPrototypeOf(obj));
  for (const key of Object.keys(obj)) {
    copy[key] = deepClone((obj as any)[key]);
  }
  return copy;
}
