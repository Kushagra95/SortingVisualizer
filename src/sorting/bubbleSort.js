import { swap } from '../utils/helpers';

/**
 * Bubble Sort — async generator.
 * Yields { array, colorMap } after each comparison/swap.
 * colorMap is an object mapping index → color string.
 */
export function* bubbleSort(array) {
  const arr = [...array];
  const n = arr.length;
  const sorted = new Set();

  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      const colorMap = {};

      // Mark sorted elements
      sorted.forEach((idx) => {
        colorMap[idx] = 'sorted';
      });

      // Mark comparing elements
      colorMap[j] = 'comparing-a';
      colorMap[j + 1] = 'comparing-b';

      if (arr[j] > arr[j + 1]) {
        swap(arr, j, j + 1);
      }

      yield { array: [...arr], colorMap };
    }
    sorted.add(n - i - 1);
  }
  sorted.add(0);

  // Final pass — all sorted
  const colorMap = {};
  sorted.forEach((idx) => {
    colorMap[idx] = 'sorted';
  });
  yield { array: [...arr], colorMap };
}

export const bubbleSortLegend = [
  { color: 'var(--color-comparing-a)', label: 'Comparing Element' },
  { color: 'var(--color-comparing-b)', label: 'Comparing Element' },
  { color: 'var(--color-sorted)', label: 'Sorted' },
];
