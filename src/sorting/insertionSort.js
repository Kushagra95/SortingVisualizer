import { swap } from '../utils/helpers';

/**
 * Insertion Sort — generator.
 * Yields { array, colorMap } after each shift.
 */
export function* insertionSort(array) {
  const arr = [...array];
  const n = arr.length;

  for (let i = 1; i < n; i++) {
    let j = i;

    // Highlight the key being inserted
    const colorMap = {};
    colorMap[i] = 'comparing-a';
    yield { array: [...arr], colorMap };

    while (j > 0 && arr[j] < arr[j - 1]) {
      swap(arr, j, j - 1);

      const colorMap = {};
      colorMap[j - 1] = 'comparing-a';
      colorMap[j] = 'minimum';

      yield { array: [...arr], colorMap };

      j--;
    }
  }

  // Final — all sorted
  const finalColorMap = {};
  for (let i = 0; i < n; i++) {
    finalColorMap[i] = 'sorted';
  }
  yield { array: [...arr], colorMap: finalColorMap };
}

export const insertionSortLegend = [
  { color: 'var(--color-comparing-a)', label: 'Key Element' },
  { color: 'var(--color-minimum)', label: 'Compared Element' },
  { color: 'var(--color-sorted)', label: 'Sorted' },
];
