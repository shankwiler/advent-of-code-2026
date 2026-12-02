/**
 * Part one is mechanical.
 *
 * Part two is greedy. In the `roygbv` pattern, it's always best to greedily pick
 * the character that will take you as far as possible.
 *
 * If you're at `r`, that's `r`. If you're at `r` and you run out of `r`, then `v`
 * is the next best thing. Otherwise `b` is the next best thing, and so on.
 */

// part one
(() => {
  const text = Array.from(document.querySelector("pre").innerText.trim());
  const CHARS = Array.from("roygbv");

  let distance = 0;
  let curr = "r";

  for (const char of text) {
    const currIndex = CHARS.indexOf(curr);
    const nextIndex = CHARS.indexOf(char);

    if (nextIndex > currIndex) {
      distance += nextIndex - currIndex;
    } else {
      distance += CHARS.length - (currIndex - nextIndex);
    }

    curr = char;
  }

  return distance;
})();

// part two
(() => {
  const text = Array.from(document.querySelector("pre").innerText.trim());
  const CHARS = Array.from("roygbv");

  const counts = {};
  for (const char of text) {
    counts[char] ??= 0;
    counts[char]++;
  }

  let distance = 0;
  let lastChar = "r";
  // Greedy: first choose r (since you're at r), then next choose v, then b, then i.
  for (const char of [CHARS.at(0), ...CHARS.slice(1).reverse()]) {
    if (counts[char]) {
      const currIndex = CHARS.indexOf(lastChar);
      const nextIndex = CHARS.indexOf(char);

      // add the distance to get to the character
      if (nextIndex > currIndex) {
        distance += nextIndex - currIndex;
      } else {
        distance += CHARS.length - (currIndex - nextIndex);
      }

      // add the number of "full cycles" that you'll do after reaching that character
      distance += CHARS.length * (counts[char] - 1);
      lastChar = char;
    }
  }

  return distance;
})();
