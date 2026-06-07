import { swap } from '../utils/helpers';

/**
 * Selection Sort — generator.
 * Yields { array, colorMap } after each comparison.
 */
export function* selectionSort(array) {
  const arr = [...array];
  const n = arr.length;
  const sorted = new Set();

  for (let i = 0; i < n; i++) {
    let minIdx = i;

    for (let j = i + 1; j < n; j++) {
      const colorMap = {};

      // Mark sorted elements
      sorted.forEach((idx) => {
        colorMap[idx] = 'sorted';
      });

      colorMap[i] = 'comparing-a';
      colorMap[j] = 'comparing-b';
      colorMap[minIdx] = 'minimum';

      yield { array: [...arr], colorMap };

      if (arr[j] < arr[minIdx]) {
        minIdx = j;
      }
    }

    swap(arr, i, minIdx);
    sorted.add(i);
  }

  // Final — all sorted
  const colorMap = {};
  for (let i = 0; i < n; i++) {
    colorMap[i] = 'sorted';
  }
  yield { array: [...arr], colorMap };
}

export const selectionSortLegend = [
  { color: 'var(--color-comparing-a)', label: 'Current Position' },
  { color: 'var(--color-comparing-b)', label: 'Comparing Element' },
  { color: 'var(--color-minimum)', label: 'Minimum Element' },
  { color: 'var(--color-sorted)', label: 'Sorted' },
];
