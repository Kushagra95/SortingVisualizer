const bubbleSortData = {
  name: 'Bubble Sort',
  description:
    'Bubble Sort is the simplest sorting algorithm that works by repeatedly swapping adjacent elements if they are in the wrong order. In each pass, the largest unsorted element "bubbles up" to its correct position at the end of the array. The algorithm repeats this process until no swaps are needed, indicating the array is sorted.',
  steps: [
    'Start from the first element and compare adjacent pairs.',
    'If the current element is greater than the next, swap them.',
    'Move to the next pair and repeat.',
    'After each full pass, the largest unsorted element is placed at the end.',
    'Repeat until no swaps occur in a complete pass.',
  ],
  complexity: {
    best: 'O(n)',
    average: 'O(n²)',
    worst: 'O(n²)',
    space: 'O(1)',
    stable: 'Yes',
  },
  code: {
    javascript: `function bubbleSort(arr) {
  const n = arr.length;
  
  // Traverse through all array elements
  for (let i = 0; i < n - 1; i++) {
    let swapped = false;
    
    // Compare adjacent elements and swap if in the wrong order
    for (let j = 0; j < n - i - 1; j++) {
      if (arr[j] > arr[j + 1]) {
        // Swap adjacent elements
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        swapped = true;
      }
    }
    
    // If no elements were swapped, array is already sorted
    if (!swapped) break;
  }
  return arr;
}`,
    python: `def bubble_sort(arr):
    n = len(arr)
    
    # Traverse through all array elements
    for i in range(n - 1):
        swapped = False
        
        # Compare adjacent elements and swap if in the wrong order
        for j in range(n - i - 1):
            if arr[j] > arr[j + 1]:
                # Swap adjacent elements
                arr[j], arr[j + 1] = arr[j + 1], arr[j]
                swapped = True
                
        # If no elements were swapped, array is already sorted
        if not swapped:
            break
    return arr`,
    cpp: `void bubbleSort(int arr[], int n) {
    // Traverse through all array elements
    for (int i = 0; i < n - 1; i++) {
        bool swapped = false;
        
        // Compare adjacent elements and swap if in the wrong order
        for (int j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                // Swap adjacent elements
                swap(arr[j], arr[j + 1]);
                swapped = true;
            }
        }
        
        // If no elements were swapped, array is already sorted
        if (!swapped) break;
    }
}`,
    java: `public static void bubbleSort(int[] arr) {
    int n = arr.length;
    
    // Traverse through all array elements
    for (int i = 0; i < n - 1; i++) {
        boolean swapped = false;
        
        // Compare adjacent elements and swap if in the wrong order
        for (int j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                // Swap adjacent elements
                int temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
                swapped = true;
            }
        }
        
        // If no elements were swapped, array is already sorted
        if (!swapped) break;
    }
}`,
  },
};

export default bubbleSortData;
