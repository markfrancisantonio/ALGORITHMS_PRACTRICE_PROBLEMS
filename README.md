# JavaScript Array Practice Problems

This repository contains solutions to common array problems in JavaScript. The goal of this project is to practice problem-solving, loops, array manipulation, and using data structures like `Map` and `Set`.

## Problems Solved

1. **Two Sum**

   - Given an array of numbers and a target, returns the indices of two numbers that add up to the target.
   - Demonstrates efficient lookup using a `Map`.

2. **Move Zeroes**

   - Moves all zeros in an array to the end while keeping the order of non-zero elements.
   - Uses a single-pass algorithm with a tracking index for non-zero numbers.

3. **Second Largest Element**

   - Finds the second largest number in an array.
   - Handles duplicates and edge cases where a second largest number does not exist.

4. **Contains Duplicate**

   - Checks if an array contains any duplicate numbers.
   - Uses a `Set` to efficiently track seen numbers.

## Installation / Usage

1. Clone this repository:
   ```bash
   git clone <your-repo-link>
   ```
2. Navigate to the project folder:
   ```bash
   cd <project-folder>
   ```
3. Run the JavaScript file using Node.js:
   ```bash
   node array_practice_problems.js
   ```

## Examples

```javascript
console.log(twoSum([2, 7, 11, 15], 9));       // Output: [0, 1]
console.log(moveZeroes([0, 1, 0, 3, 12]));    // Output: [1, 3, 12, 0, 0]
console.log(secondLargest([3, 5, 2, 8, 6]));  // Output: 6
console.log(containsDuplicate([1, 2, 3, 1])); // Output: true
```

## Project Summary

For this project, I tackled several common array problems in JavaScript to improve my skills in loops, array manipulation, and using `Map` and `Set`. Each problem offered a chance to think critically about how to handle different edge cases and write efficient code.

**Challenges:**

- `Two Sum` required efficient lookup without using nested loops, which made `Map` essential.
- `Move Zeroes` involved careful index tracking to reposition non-zero numbers while keeping zeros at the end.
- `Second Largest Element` needed attention to duplicates and edge cases.

**Wins and Learnings:**

- Got more comfortable with JavaScript `Map`, `Set`, and `sort`.
- Writing clear steps and comments improved my planning and debugging process.
- Successfully solved all problems and handled edge cases through testing.

Overall, this project boosted my confidence in problem-solving and deepened my understanding of array manipulation in JavaScript.

## License

This project is for learning purposes and is open for personal use.

