/**
 * Promise-based delay utility.
 * @param {number} ms - Milliseconds to wait
 * @returns {Promise<void>}
 */
export function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Generate an array of random integers.
 * @param {number} size - Number of elements
 * @param {number} maxHeight - Maximum bar height value
 * @returns {number[]}
 */
export function generateRandomArray(size, maxHeight) {
  return Array.from({ length: size }, () =>
    Math.floor(Math.random() * (maxHeight - 10) + 10)
  );
}

/**
 * Swap two elements in an array (mutates in place).
 * @param {number[]} arr
 * @param {number} i
 * @param {number} j
 */
export function swap(arr, i, j) {
  [arr[i], arr[j]] = [arr[j], arr[i]];
}
