Problem statement
Write a function that counts the number of votes received by each candidate using a Map. Each occurrence of a candidate's name represents one vote.
Function signature
const countVotes = (votes) => {
  // Your implementation
};


Input and function call
const votes = [
  "Alice",
  "Bob",
  "Alice",
  "Charlie",
  "Bob",
  "Alice",
  "Charlie"
];

console.log(countVotes(votes));


Expected console output
Map(3) { 'Alice' => 3, 'Bob' => 2, 'Charlie' => 2 }


Expected DOM output
Candidate	Votes
Alice	3
Bob	2
Charlie	2

Restrictions
- Use new Map(), for...of, .has(), .get(), and .set().
- Assume all input elements are strings.
- Candidate names are case-sensitive.
- Preserve the order in which candidates first appear.
- Do not modify the input array.
- Always return a new Map, including for empty input.
- Perform any DOM data conversion outside the function.