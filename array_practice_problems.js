// ARRAY PROBLEMS //

// TWO SUM
//Steps
// 1- use a Map to store numbers and their indices.
// 2- loop thru the array and check if the complement (target - current number) exists in the Map.
// 3- Return the index of the numbers as soon as the pair is found.

function twoSum(nums, target) {
  const map = new Map(); // store numbers as keys and their index as values

  // loop thru each number in the array
  for (let i = 0; i < nums.length; i++) {
    let complement = target - nums[i]; // calculate the number needed to reach the target

    // if the complement already exists in the Map, return both indices
    if (map.has(complement)) {
      return [map.get(complement), i]; // Found the pair
    }

    // if not found, add the current number and its index to the Map
    map.set(nums[i], i);
  }

  // if no pair is found
  return [];
}

// Test examples
console.log(twoSum([2, 7, 11, 15], 9)); // Output: [0, 1]
console.log(twoSum([2, 7, 11, 15], 18)); // Output: [1, 2]

// MOVE ZEROES
// Steps:
// 1- use a variable `lastNonZeroFoundAt` to track the position to place the next non-zero number.
// 2- loop thru the array:
//    - If the current number is non-zero, place it at `lastNonZeroFoundAt` and increment `lastNonZeroFoundAt`.
// 3- after the loop, fill the remaining positions in the array with 0's.

function moveZeroes(nums) {
  let lastNonZeroFoundAt = 0; // position to place the next non-zero number

  // move all non-zero elements to the front
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] !== 0) {
      nums[lastNonZeroFoundAt] = nums[i];
      lastNonZeroFoundAt++;
    }
  }

  // fill remaining positions with zeroes
  for (let i = lastNonZeroFoundAt; i < nums.length; i++) {
    nums[i] = 0;
  }

  return nums;
}

// Test example
console.log(moveZeroes([0, 1, 0, 3, 12])); // Output: [1, 3, 12, 0, 0]
console.log(moveZeroes([0, 5, 7, 13, 3, 0])); // Output: [5, 7, 13, 3, 0, 0]

// FIND THE SECOND LARGEST ELEMENT IN AN ARRAY
// Steps
// 1 - sort the array in descending order
// 2 - loop thru the sorted array and find first number smaller than the largest

function secondLargest(nums) {
  if (nums.length < 2) return -1; //checks if not enough elements

  //sort array in descending order
  nums.sort((a, b) => b - a);

  //largest number is at index 0
  let largest = nums[0];

  //loop to find the first number smaller than the largest
  for (let i = 1; i < nums.length; i++) {
    if (nums[i] < largest) {
      return nums[i]; //found second largest
    }
  }

  // if no smaller number found, return -1
  return -1;
}

//example
console.log(secondLargest([3, 5, 2, 8, 6])); //Output: 6
console.log(secondLargest([15, 1, 5, 2, 8, 6, 12])); //Output: 12
console.log(secondLargest([4, 4, 4])); // Output: -1

//CONTAINS DUPLICATE
// Steps
// 1- create new empty Set
// 2- loop thru the array
// -- if the number is already in the Set, return true
// -- if not add the number into the Set
// 3- if loop finishes w/o finding duplicate return false

function containsDuplicate(nums) {
  const seen = new Set(); //create a new empty set

  for (let i = 0; i < nums.length; i++) {
    if (seen.has(nums[i])) {
      return true;
    }
    seen.add(nums[i]); //otherwise, add number in the set
  }
  return false;
}

// Examples
console.log(containsDuplicate([1, 2, 3, 1])); // Output: true
console.log(containsDuplicate([1, 2, 3, 4])); // Output: false
console.log(containsDuplicate([5, 5, 5, 5])); // Output: true
console.log(containsDuplicate([])); // Output: false
