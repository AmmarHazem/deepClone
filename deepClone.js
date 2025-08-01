/**
 * Creates a deep clone a value of nested objects and arrays of any depth
 *
 * Example usage:
 * const original = { a: 1, b: { c: 2 } };
 * const cloned = deepClone(original);
 * cloned.b.c = 3;
 * console.log(original.b.c); // 2 (original object remains unchanged)
 * console.log(cloned.b.c) //3 (cloned object is mutated)
 */

function deepClone(value) {
  return deepCloneObject(value);
}

function isPrimitive(value) {
  if (["string", "number", "boolean"].includes(typeof value)) {
    return true;
  }
  if (value === null) return true;
  return false;
}

function deepCloneObject(obj) {
  if (Array.isArray(obj)) {
    return obj.map((item) => {
      if (isPrimitive(item)) {
        return item;
      } else {
        return deepCloneObject(item);
      }
    });
  } else {
    const result = {};
    for (const [key, value] of Object.entries(obj)) {
      if (isPrimitive(value)) {
        result[key] = value;
      } else {
        result[key] = deepCloneObject(value);
      }
    }
    return result;
  }
}
