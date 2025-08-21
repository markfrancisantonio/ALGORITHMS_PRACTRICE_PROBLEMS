
# Algorithm Practice Problems - String

## String Problems

### 1. **Longest Substring Without Repeating Characters**

#### Problem:
Given a string `s`, find the length of the longest substring without repeating characters.

#### Example:
```plaintext
Input: "abcabcbb"
Output: 3
Explanation: The answer is "abc", with the length of 3.
```

#### Explanation:
This is a sliding window problem, where we maintain a window (substring) of unique characters and try to expand or shrink it to find the longest possible substring. The key is to use a set or map to track characters and their last seen indices.

---

### 2. **Anagram Check**

#### Problem:
Given two strings `s` and `t`, return `true` if `t` is an anagram of `s` and `false` otherwise.
An anagram is a word or phrase that is formed by rearranging the letters of another word or phrase, using all the original letters exactly once.

#### Example:
```plaintext
Input: s = "anagram", t = "nagaram"
Output: true
```

```plaintext
Input: s = "rat", t = "car"
Output: false
```

#### Explanation:
To solve this, we need to check whether both strings have the same characters in the same frequency. A common approach is to use sorting or a hash map to count character frequencies and compare them.

