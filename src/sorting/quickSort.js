import { swap } from '../utils/helpers';

/**
 * Quick Sort (iterative with stack) — generator.
 * Yields { array, colorMap } after each comparison/swap.
 */
export function* quickSort(array) {
  const arr = [...array];
  const n = arr.length;

  const stack = [];
  stack.push(0);
  stack.push(n - 1);

  while (stack.length > 0) {
    const h = stack.pop();
    const l = stack.pop();

    if (l >= h) continue;

    // Highlight range
    const rangeColorMap = {};
    for (let x = l; x <= h; x++) {
      rangeColorMap[x] = 'range';
    }
    yield { array: [...arr], colorMap: rangeColorMap };

    // Partition
    const pivot = arr[h];
    let t = l - 1;

    for (let j = l; j < h; j++) {
      const colorMap = {};
      for (let x = l; x <= h; x++) {
        colorMap[x] = 'range';
      }
      colorMap[h] = 'minimum'; // pivot
      colorMap[j] = 'comparing-a';
      if (t >= l) colorMap[t] = 'comparing-b';

      yield { array: [...arr], colorMap };

      if (arr[j] <= pivot) {
        t++;
        swap(arr, t, j);

        const swapColorMap = {};
        for (let x = l; x <= h; x++) {
          swapColorMap[x] = 'range';
        }
        swapColorMap[h] = 'minimum';
        swapColorMap[t] = 'comparing-b';

        yield { array: [...arr], colorMap: swapColorMap };
      }
    }

    swap(arr, t + 1, h);
    const p = t + 1;

    // Show pivot placed
    const pivotColorMap = {};
    pivotColorMap[p] = 'sorted';
    yield { array: [...arr], colorMap: pivotColorMap };

    if (p - 1 > l) {
      stack.push(l);
      stack.push(p - 1);
    }
    if (p + 1 < h) {
      stack.push(p + 1);
      stack.push(h);
    }
  }

  // Final — all sorted
  const colorMap = {};
  for (let i = 0; i < n; i++) {
    colorMap[i] = 'sorted';
  }
  yield { array: [...arr], colorMap };
}

export const quickSortLegend = [
  { color: 'var(--color-minimum)', label: 'Pivot Element' },
  { color: 'var(--color-range)', label: 'Partition Range' },
  { color: 'var(--color-comparing-a)', label: 'Comparing Element' },
  { color: 'var(--color-comparing-b)', label: 'Swap Position' },
  { color: 'var(--color-sorted)', label: 'Sorted' },
];
