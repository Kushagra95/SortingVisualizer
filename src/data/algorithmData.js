/**
 * Algorithm data barrel — imports from per-algorithm modules
 * and re-exports as a single object.
 */
import bubbleSortData from './algorithms/bubbleSortData';
import selectionSortData from './algorithms/selectionSortData';
import insertionSortData from './algorithms/insertionSortData';
import mergeSortData from './algorithms/mergeSortData';
import quickSortData from './algorithms/quickSortData';
import heapSortData from './algorithms/heapSortData';

const algorithmData = {
  bubbleSort: bubbleSortData,
  selectionSort: selectionSortData,
  insertionSort: insertionSortData,
  mergeSort: mergeSortData,
  quickSort: quickSortData,
  heapSort: heapSortData,
};

export default algorithmData;
