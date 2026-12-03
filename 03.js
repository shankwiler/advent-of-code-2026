/**
 * I'm not particularly proud of the solution for part two -- not elegant but it works.
 *
 * The idea is that a rotated square is essentially:
 *   - a top left corner
 *   - a top right corner, which you get to by moving right R times and down D times
 *   - a bottom right corner, which you get to by moving from the top right corner down R times and left D times
 *   - a bottom left corner, which you get to by moving from the bottom right corner up D times and left R times
 *
 * It's easiest to imagine going from the top left to the top right corner, and then rotating your orientation
 * such that the "top right" now becomes the "top left" from your new orientation, and then repeating the
 * same steps you took before. Then repeat until you've found the 3 corners aside from your starting point.
 *
 * "Top left" and so on are arbitrary names, as if the corner had been the top left in a "normally" oriented
 * square from part one, and then the square was "spun around" to some degree.
 */

// part one
(() => {
  const text = document.querySelector("pre").innerText.trim();

  const grid = text.split("\n").map((line) => Array.from(line));

  if (grid.length !== grid[0].length) {
    throw new Error("bad grid");
  }

  let squares = 0;

  for (let row = 0; row < grid.length; row++) {
    for (let col = 0; col < grid.length; col++) {
      if (grid[row][col] !== "#") {
        continue;
      }
      // "size" is not a very good name -- when "size" is 1 the square is 2x2
      for (
        let size = 1;
        size + row < grid.length && size + col < grid.length;
        size++
      ) {
        const corners = [
          grid[row][col + size],
          grid[row + size][col],
          grid[row + size][col + size],
        ];

        if (corners.every((el) => el === "#")) {
          squares++;
        }
      }
    }
  }

  return squares;
})();

// part two
(() => {
  const text = document.querySelector("pre").innerText.trim();

  const grid = text.split("\n").map((line) => Array.from(line));

  if (grid.length !== grid[0].length) {
    throw new Error("bad grid");
  }

  let squares = 0;

  for (let row = 0; row < grid.length; row++) {
    for (let col = 0; col < grid.length; col++) {
      if (grid[row][col] !== "#") {
        continue;
      }
      // "manhattan" meaning the "manhattan distance" to get from one corner to another
      for (let manhattan = 1; manhattan < grid.length; manhattan++) {
        // "right" refers to the number of steps you take rightwards from the top left corner to the top right corner
        for (let right = 1; right <= manhattan; right++) {
          // "down" refers to the number of steps you take downwards from the top left corner to the top right corner
          const down = manhattan - right;

          const topRight = [row + down, col + right];
          const bottomRight = [topRight[0] + right, topRight[1] - down];
          const bottomLeft = [bottomRight[0] - down, bottomRight[1] - right];

          const corners = [
            grid[topRight[0]]?.[topRight[1]],
            grid[bottomRight[0]]?.[bottomRight[1]],
            grid[bottomLeft[0]]?.[bottomLeft[1]],
          ];

          if (corners.every((el) => el === "#")) {
            squares++;
          }
        }
      }
    }
  }

  return squares;
})();
