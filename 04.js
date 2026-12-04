/**
 * Solely the first line changed between part one and part two.
 *
 * If we consider the "inner" algorithm -- the one for just one line, it is
 * O(N^2) I believe. We take an N long string, and try slicing it into chunks
 * 1...N long, checking if each of the chunks are compatible with each other.
 *
 * I'm not sure there's a faster algorithm... maybe some kind of sliding window.
 */

// part one
(() => {
  const text = document.querySelector("pre").innerText.trim();

  const barcodes = text.split("\n");

  let total = 0;

  for (const barcode of barcodes) {
    let size = 1;

    for (; size <= barcode.length; size++) {
      const pieces = [];
      for (let start = 0; start < barcode.length; start += size) {
        pieces.push(barcode.slice(start, start + size));
      }

      let good = true;

      for (let index = 0; index < size; index++) {
        const colorsAtIndex = new Set(
          pieces.map((piece) => piece[index] ?? "?"),
        );
        const isValid =
          colorsAtIndex.size === 1 ||
          (colorsAtIndex.size === 2 && colorsAtIndex.has("?"));
        if (!isValid) {
          good = false;
          break;
        }
      }

      if (good) {
        break;
      }
    }

    total += size;
  }

  return total;
})();

// part two
(() => {
  const text = document
    .querySelector("pre")
    .innerText.trim()
    .replaceAll("\n", "");

  const barcodes = text.split("\n");

  let total = 0;

  for (const barcode of barcodes) {
    let size = 1;

    for (; size <= barcode.length; size++) {
      const pieces = [];
      for (let start = 0; start < barcode.length; start += size) {
        pieces.push(barcode.slice(start, start + size));
      }

      let good = true;

      for (let index = 0; index < size; index++) {
        const colorsAtIndex = new Set(
          pieces.map((piece) => piece[index] ?? "?"),
        );
        const isValid =
          colorsAtIndex.size === 1 ||
          (colorsAtIndex.size === 2 && colorsAtIndex.has("?"));
        if (!isValid) {
          good = false;
          break;
        }
      }

      if (good) {
        break;
      }
    }

    total += size;
  }

  return total;
})();
