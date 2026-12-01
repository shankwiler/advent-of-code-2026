// part one
(() => {
  const text = document.querySelector("pre").innerText.trim();
  const values = text.split("\n");

  const counts = {};
  for (const value of values) {
    counts[value] ??= 0;
    counts[value]++;
  }

  const sorted = Object.entries(counts).sort(
    ([, countA], [, countB]) => countB - countA
  );

  return sorted.slice(0, 3).reduce((tot, [num]) => tot * parseInt(num), 1);
})();

// part two
(() => {
  const text = document.querySelector("pre").innerText.trim();
  const values = text.split("\n");

  const counts = {};
  for (const value of values) {
    counts[value] ??= 0;
    counts[value]++;
  }

  const sorted = Object.entries(counts).sort(
    ([, countA], [, countB]) => countA - countB
  );

  return sorted.slice(0, 3).reduce((tot, [num]) => tot * parseInt(num), 1);
})();
