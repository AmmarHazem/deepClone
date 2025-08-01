# Deep Clone

A JavaScript utility function that creates deep clones of nested objects and arrays of any depth.

## Description

The `deepClone` function creates a completely independent copy of a JavaScript value, including nested objects and arrays. Unlike shallow cloning methods like `Object.assign()` or the spread operator (`...`), this function recursively clones all nested structures, ensuring that modifications to the cloned object don't affect the original.

## Features

- ✅ Deep cloning of nested objects and arrays
- ✅ Handles primitive values (strings, numbers, booleans, null)
- ✅ Preserves object structure and data types
- ✅ No external dependencies
- ✅ Lightweight and efficient

## Installation

Simply copy the `deepClone.js` file into your project and import it:

```javascript
// CommonJS
const { deepClone } = require('./deepClone.js');

// ES6 Modules
import { deepClone } from './deepClone.js';
```

## Usage

### Basic Examples

```javascript
const original = { a: 1, b: { c: 2 } };
const cloned = deepClone(original);

// Modify the cloned object
cloned.b.c = 3;

console.log(original.b.c); // 2 (original object remains unchanged)
console.log(cloned.b.c);   // 3 (cloned object is mutated)
```

### Array Cloning

```javascript
const originalArray = [1, 2, { nested: 'value' }];
const clonedArray = deepClone(originalArray);

clonedArray[2].nested = 'modified';

console.log(originalArray[2].nested); // 'value' (original unchanged)
console.log(clonedArray[2].nested);   // 'modified' (cloned modified)
```

### Complex Nested Structures

```javascript
const complexObject = {
  name: 'John',
  age: 30,
  hobbies: ['reading', 'gaming'],
  address: {
    street: '123 Main St',
    city: 'New York',
    coordinates: {
      lat: 40.7128,
      lng: -74.0060
    }
  },
  preferences: {
    colors: ['blue', 'green'],
    settings: {
      theme: 'dark',
      notifications: true
    }
  }
};

const clonedComplex = deepClone(complexObject);

// Modify deeply nested properties
clonedComplex.address.coordinates.lat = 41.0;
clonedComplex.preferences.colors.push('red');

// Original object remains unchanged
console.log(complexObject.address.coordinates.lat); // 40.7128
console.log(complexObject.preferences.colors);      // ['blue', 'green']
```

## API Reference

### `deepClone(value)`

Creates a deep clone of the provided value.

**Parameters:**
- `value` (any): The value to clone. Can be a primitive, object, or array.

**Returns:**
- A deep clone of the input value with the same structure and data types.

**Supported Types:**
- Primitive values: strings, numbers, booleans, null
- Objects: plain objects with any nested structure
- Arrays: arrays containing any combination of primitives, objects, or nested arrays

## How It Works

The function uses a recursive approach:

1. **Primitive Check**: First checks if the value is a primitive (string, number, boolean, or null)
2. **Array Handling**: If the value is an array, it maps over each element and recursively clones non-primitive items
3. **Object Handling**: If the value is an object, it iterates through all properties and recursively clones non-primitive values
4. **Recursion**: The process continues until all nested structures are fully cloned

## Performance Considerations

- The function performs well for most use cases
- For very large objects with deep nesting, consider the memory usage
- The function creates new objects/arrays for all nested structures

## Browser Compatibility

This function works in all modern browsers and Node.js environments that support:
- ES6+ features (arrow functions, `Object.entries()`)
- Array methods (`map()`)

## License

This project is open source and available under the MIT License.

## Contributing

Feel free to submit issues and enhancement requests!
