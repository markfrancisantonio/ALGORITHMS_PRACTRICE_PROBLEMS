// STRING PROBLEMS //

// LONGEST SUBSTRING WITHOUT REPEATING CHARACTERS
// Steps:
// 1- use a sliding window approach with two pointers (start and end).
// 2- use a Set to track unique characters in the current window.
// 3- expand the window if the character is new; shrink it if there's a duplicate.
// 4- keep track of the maximum length found.

function lengthOfLongestSubstring(s) {
  let set = new Set(); // store unique chars in current window
  let left = 0; // start of window
  let maxLength = 0; // store max substring length

  for (let right = 0; right < s.length; right++) {
    // if current char is already in the set, remove chars from the start until it's unique
    while (set.has(s[right])) {
      set.delete(s[left]);
      left++;
    }
    set.add(s[right]); // add current char to the set
    maxLength = Math.max(maxLength, right - left + 1); // update max length
  }

  return maxLength;
}

// Test examples
console.log(lengthOfLongestSubstring("abcabcbb")); // Output: 3
console.log(lengthOfLongestSubstring("bbbbb")); // Output: 1
console.log(lengthOfLongestSubstring("pwwkew")); // Output: 3

//  ANAGRAM CHECK
// Steps:
// 1- check if lengths are different, return false immediately.
// 2- use a Map to count character frequencies of the first string.
// 3- loop through the second string and decrement counts.
// 4- if any count goes negative or leftover counts exist, return false.
// 5- otherwise, return true.

function isAnagram(s, t) {
  if (s.length !== t.length) return false;

  const count = new Map();

  // count chars in first string
  for (let char of s) count.set(char, (count.get(char) || 0) + 1);

  // check chars in second string
  for (let char of t) {
    if (!count.has(char)) return false;
    count.set(char, count.get(char) - 1);
    if (count.get(char) < 0) return false;
  }

  return true;
}

// Test examples
console.log(isAnagram("anagram", "nagaram")); // Output: true
console.log(isAnagram("rat", "car")); // Output: false
console.log(isAnagram("listen", "silent")); // Output: true
