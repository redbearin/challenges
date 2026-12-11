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
  return [...counts];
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

document.getElementById('ans').textContent = JSON.stringify(countVotes(votes))