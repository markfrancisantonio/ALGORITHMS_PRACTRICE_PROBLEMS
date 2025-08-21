# ALGORITHMS\_PRACTRICE\_PROBLEMS

This repository contains solutions to common **Array** and **String** problems in JavaScript. The goal is to practice problem-solving, loops, string/array manipulation, and using data structures like `Map` and `Set`.

---

## Array Problems

### 1. Two Sum

**Goal:** Return indices of two numbers that add up to a target.\
**Approach:** Use a `Map` to track numbers and their indices.

### 2. Move Zeroes

**Goal:** Move all zeros to the end while keeping the order of non-zero numbers.\
**Approach:** Track the position for the next non-zero number and shift elements accordingly.

### 3. Second Largest Element

**Goal:** Find the second largest number in an array.\
**Approach:** Sort array in descending order and loop to find the first number smaller than the largest.

### 4. Contains Duplicate

**Goal:** Check if the array contains any duplicates.\
**Approach:** Use a `Set` to track seen numbers.

---

## String Problems

### 1. Longest Substring Without Repeating Characters

**Goal:** Find the length of the longest substring with unique characters.\
**Approach:** Sliding window with a `Set` to track characters.

### 2. Anagram Check

**Goal:** Check if one string is an anagram of another.\
**Approach:** Count character frequencies using a `Map` and compare.

---

## Installation / Usage

1. Clone this repository:

```bash
git clone https://github.com/markfrancisantonio/ALGORITHMS_PRACTRICE_PROBLEMS.git
```

2. Navigate to the project folder:

```bash
cd ALGORITHMS_PRACTRICE_PROBLEMS
```

3. Run the JavaScript files using Node.js:

```bash
node array_practice_problems.js
node string_algorithm_practice_problems.js
```

4. You should see the output of the test examples in the terminal.

---

## Test Examples

```javascript
// Array examples
console.log(twoSum([2, 7, 11, 15], 9));       // [0, 1]
console.log(moveZeroes([0, 1, 0, 3, 12]));    // [1, 3, 12, 0, 0]
console.log(secondLargest([3, 5, 2, 8, 6]));  // 6
console.log(containsDuplicate([1, 2, 3, 1])); // true

// String examples
console.log(lengthOfLongestSubstring("abcabcbb")); // 3
console.log(isAnagram("anagram", "nagaram"));     // true
```

---

## Project Summary

This project allowed me to practice solving algorithm problems in JavaScript for both arrays and strings.

**Challenges:**

- Two Sum: Efficient lookup without nested loops.
- Move Zeroes: Careful index tracking.
- Second Largest: Handling duplicates.
- Longest Substring: Sliding window logic.
- Anagram Check: Counting character frequencies.

**Wins:**

- Improved understanding of `Map`, `Set`, `sort`, and loops.
- Learned to write efficient and clean code.
- Successfully handled edge cases.

