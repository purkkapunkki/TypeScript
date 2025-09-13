export {};

function reverseArray<Type>(array: Type[]): Type[] {
  array.reverse();
  return array;
}

// Test the function with arrays of different types
const numberArray: number[] = [1, 2, 3, 4, 5];
const stringArray: string[] = ["apple", "banana", "cherry", "date"];
const mixedArray: (string | number | boolean)[] = [true, 42, "hello", false];

// Use console log to print the result. Desired result:
// Reversed Array of Numbers: [ 5, 4, 3, 2, 1 ]
// Reversed Array of Strings: [ 'date', 'cherry', 'banana', 'apple' ]
// Reversed Mixed Array: [ false, 'hello', 42, true ]

const reversedNumberArray = reverseArray(numberArray);
const reversedStringArray = reverseArray(stringArray);
const reversedMixedArray = reverseArray(mixedArray);
console.log(`Reversed Array of Numbers: ${reversedNumberArray}`);
console.log(`Reversed Array of Strings: ${reversedStringArray}`);
console.log(`Reversed Array of Mixed Array: ${reversedMixedArray}`);
