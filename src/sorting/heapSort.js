import { swap } from '../utils/helpers';

/**
 * Heap Sort — generator.
 * Builds a max-heap then extracts elements one by one.
 * Yields { array, colorMap } after each comparison/swap.
 */
export function* heapSort(array) {
  const arr = [...array];
  const n = arr.length;

  // Build max heap (heapify from last non-leaf up to root)
  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    yield* heapify(arr, n, i, new Set());
  }

  // Extract elements from heap one by one
  const sorted = new Set();
  for (let i = n - 1; i > 0; i--) {
    // Show swap of root with end
    const colorMap = {};
    colorMap[0] = 'comparing-a';
    colorMap[i] = 'comparing-b';
    sorted.forEach((idx) => { colorMap[idx] = 'sorted'; });
    yield { array: [...arr], colorMap };

    swap(arr, 0, i);
    sorted.add(i);

    // Heapify the reduced heap
    yield* heapify(arr, i, 0, sorted);
  }
  sorted.add(0);

  // Final — all sorted
  const colorMap = {};
  for (let i = 0; i < n; i++) {
    colorMap[i] = 'sorted';
  }
  yield { array: [...arr], colorMap };
}

/**
 * Heapify sub-generator — sifts down element at index i.
 */
function* heapify(arr, heapSize, i, sorted) {
  let largest = i;
  const left = 2 * i + 1;
  const right = 2 * i + 2;

  if (left < heapSize && arr[left] > arr[largest]) {
    largest = left;
  }
  if (right < heapSize && arr[right] > arr[largest]) {
    largest = right;
  }

  if (largest !== i) {
    // Highlight parent vs largest child
    const colorMap = {};
    colorMap[i] = 'comparing-a';
    colorMap[largest] = 'minimum';
    sorted.forEach((idx) => { colorMap[idx] = 'sorted'; });
    yield { array: [...arr], colorMap };

    swap(arr, i, largest);

    const colorMap2 = {};
    colorMap2[i] = 'comparing-b';
    colorMap2[largest] = 'comparing-a';
    sorted.forEach((idx) => { colorMap2[idx] = 'sorted'; });
    yield { array: [...arr], colorMap: colorMap2 };

    // Recurse on the affected subtree
    yield* heapify(arr, heapSize, largest, sorted);
  }
}

export const heapSortLegend = [
  { color: 'var(--color-comparing-a)', label: 'Parent / Root' },
  { color: 'var(--color-comparing-b)', label: 'Swap Position' },
  { color: 'var(--color-minimum)', label: 'Largest Child' },
  { color: 'var(--color-sorted)', label: 'Sorted' },
];
