/**
 * Merge Sort (iterative, bottom-up) — generator.
 * Yields { array, colorMap } after each merge step.
 */
export function* mergeSort(array) {
  const arr = [...array];
  const n = arr.length;

  for (let currSize = 1; currSize <= n - 1; currSize *= 2) {
    for (let l = 0; l < n - 1; l += 2 * currSize) {
      const m = Math.min(l + currSize - 1, n - 1);
      const r = Math.min(l + 2 * currSize - 1, n - 1);

      // Highlight the range being merged
      const rangeColorMap = {};
      for (let x = l; x <= r; x++) {
        rangeColorMap[x] = 'range';
      }
      yield { array: [...arr], colorMap: rangeColorMap };

      // Perform merge
      const n1 = m - l + 1;
      const n2 = r - m;
      const L = arr.slice(l, l + n1);
      const R = arr.slice(m + 1, m + 1 + n2);

      let i = 0, j = 0, k = l;

      while (i < n1 && j < n2) {
        const colorMap = {};
        for (let x = l; x <= r; x++) {
          colorMap[x] = 'range';
        }
        colorMap[k] = 'minimum';

        if (L[i] <= R[j]) {
          arr[k] = L[i];
          i++;
        } else {
          arr[k] = R[j];
          j++;
        }
        k++;

        yield { array: [...arr], colorMap };
      }

      while (i < n1) {
        const colorMap = {};
        for (let x = l; x <= r; x++) {
          colorMap[x] = 'range';
        }
        colorMap[k] = 'minimum';
        arr[k] = L[i];
        i++;
        k++;
        yield { array: [...arr], colorMap };
      }

      while (j < n2) {
        const colorMap = {};
        for (let x = l; x <= r; x++) {
          colorMap[x] = 'range';
        }
        colorMap[k] = 'minimum';
        arr[k] = R[j];
        j++;
        k++;
        yield { array: [...arr], colorMap };
      }
    }
  }

  // Final — all sorted
  const colorMap = {};
  for (let i = 0; i < n; i++) {
    colorMap[i] = 'sorted';
  }
  yield { array: [...arr], colorMap };
}

export const mergeSortLegend = [
  { color: 'var(--color-range)', label: 'Merge Range' },
  { color: 'var(--color-minimum)', label: 'Sorting Position' },
  { color: 'var(--color-sorted)', label: 'Sorted' },
];
