const selectionSortData = {
  name: 'Selection Sort',
  description:
    'Selection Sort works by dividing the array into a sorted and an unsorted region. It repeatedly finds the minimum element from the unsorted region and swaps it with the first unsorted element, expanding the sorted region by one element each time.',
  steps: [
    'Start with the first position as the current position.',
    'Find the minimum element in the unsorted portion of the array.',
    'Swap the minimum element with the element at the current position.',
    'Move the boundary of the sorted region one element to the right.',
    'Repeat until the entire array is sorted.',
  ],
  complexity: {
    best: 'O(n²)',
    average: 'O(n²)',
    worst: 'O(n²)',
    space: 'O(1)',
    stable: 'No',
  },
  code: {
    javascript: `function selectionSort(arr) {
  const n = arr.length;
  
  // One by one move boundary of unsorted subarray
  for (let i = 0; i < n; i++) {
    // Find the minimum element in unsorted array
    let minIdx = i;
    for (let j = i + 1; j < n; j++) {
      if (arr[j] < arr[minIdx]) {
        minIdx = j;
      }
    }
    // Swap the found minimum element with the first element
    [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
  }
  return arr;
}`,
    python: `def selection_sort(arr):
    n = len(arr)
    
    # One by one move boundary of unsorted subarray
    for i in range(n):
        # Find the minimum element in unsorted array
        min_idx = i
        for j in range(i + 1, n):
            if arr[j] < arr[min_idx]:
                min_idx = j
                
        # Swap the found minimum element with the first element
        arr[i], arr[min_idx] = arr[min_idx], arr[i]
    return arr`,
    cpp: `void selectionSort(int arr[], int n) {
    // One by one move boundary of unsorted subarray
    for (int i = 0; i < n; i++) {
        // Find the minimum element in unsorted array
        int minIdx = i;
        for (int j = i + 1; j < n; j++) {
            if (arr[j] < arr[minIdx]) {
                minIdx = j;
            }
        }
        // Swap the found minimum element with the first element
        swap(arr[i], arr[minIdx]);
    }
}`,
    java: `public static void selectionSort(int[] arr) {
    int n = arr.length;
    
    // One by one move boundary of unsorted subarray
    for (int i = 0; i < n; i++) {
        // Find the minimum element in unsorted array
        int minIdx = i;
        for (int j = i + 1; j < n; j++) {
            if (arr[j] < arr[minIdx]) {
                minIdx = j;
            }
        }
        // Swap the found minimum element with the first element
        int temp = arr[i];
        arr[i] = arr[minIdx];
        arr[minIdx] = temp;
    }
}`,
  },
};

export default selectionSortData;
