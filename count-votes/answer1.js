"use strict";

const assert = require("assert").strict;

const countVotes = votes => {
  const counts = new Map();
  for (const vote of votes) {
    if (counts.has(vote)) {
      counts.set(vote, counts.get(vote) + 1);
    }
    else {
      counts.set(vote, 1);
    }
  }
  return counts;
};

const votes = [
  "Alice",
  "Bob",
  "Alice",
  "Charlie",
  "Bob",
  "Alice",
  "Charlie"
];

// 1. Multiple candidates
assert.deepStrictEqual(
  countVotes(["Alice", "Bob", "Alice", "Charlie", "Bob"]),
  new Map([
    ["Alice", 2],
    ["Bob", 2],
    ["Charlie", 1]
  ])
);

// 2. Empty input
assert.deepStrictEqual(countVotes([]), new Map());

// 3. Single candidate
assert.deepStrictEqual(
  countVotes(["Alice", "Alice", "Alice"]),
  new Map([["Alice", 3]])
);

// 4. Case sensitivity
assert.deepStrictEqual(
  countVotes(["Alice", "alice", "Alice"]),
  new Map([
    ["Alice", 2],
    ["alice", 1]
  ])
);

// 5. Insertion order
assert.deepStrictEqual(
  [...countVotes(["Charlie", "Bob", "Alice", "Bob"]).keys()],
  ["Charlie", "Bob", "Alice"]
);

// 6. Original array unchanged
const testVotes = ["Alice", "Bob", "Alice"];
const original = [...testVotes];

countVotes(testVotes);

assert.deepStrictEqual(testVotes, original);

// 7. New Map on every call
assert.notStrictEqual(
  countVotes(testVotes),
  countVotes(testVotes)
);

console.log("All 7 tests passed!");