const insertionSortData = {
  name: 'Insertion Sort',
  description:
    'Insertion Sort builds the final sorted array one element at a time. It picks each element and inserts it into its correct position among the already-sorted elements to the left, shifting larger elements one position to the right to make room.',
  steps: [
    'Start from the second element (index 1) as the key.',
    'Compare the key with elements to its left.',
    'Shift all elements greater than the key one position to the right.',
    'Insert the key into the correct position.',
    'Move to the next element and repeat until the array is sorted.',
  ],
  complexity: {
    best: 'O(n)',
    average: 'O(n²)',
    worst: 'O(n²)',
    space: 'O(1)',
    stable: 'Yes',
  },
  code: {
    javascript: `function insertionSort(arr) {
  const n = arr.length;
  
  // Start from the second element (index 1)
  for (let i = 1; i < n; i++) {
    let key = arr[i];
    let j = i - 1;
    
    // Move elements of arr[0..i-1] that are greater than key
    // to one position ahead of their current position
    while (j >= 0 && arr[j] > key) {
      arr[j + 1] = arr[j];
      j--;
    }
    // Place key in its correct position
    arr[j + 1] = key;
  }
  return arr;
}`,
    python: `def insertion_sort(arr):
    n = len(arr)
    
    # Start from the second element (index 1)
    for i in range(1, n):
        key = arr[i]
        j = i - 1
        
        # Move elements of arr[0..i-1] that are greater than key
        # to one position ahead of their current position
        while j >= 0 and arr[j] > key:
            arr[j + 1] = arr[j]
            j -= 1
            
        # Place key in its correct position
        arr[j + 1] = key
    return arr`,
    cpp: `void insertionSort(int arr[], int n) {
    // Start from the second element (index 1)
    for (int i = 1; i < n; i++) {
        int key = arr[i];
        int j = i - 1;
        
        // Move elements of arr[0..i-1] that are greater than key
        // to one position ahead of their current position
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--;
        }
        // Place key in its correct position
        arr[j + 1] = key;
    }
}`,
    java: `public static void insertionSort(int[] arr) {
    int n = arr.length;
    
    // Start from the second element (index 1)
    for (int i = 1; i < n; i++) {
        int key = arr[i];
        int j = i - 1;
        
        // Move elements of arr[0..i-1] that are greater than key
        // to one position ahead of their current position
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--;
        }
        // Place key in its correct position
        arr[j + 1] = key;
    }
}`,
  },
};

export default insertionSortData;
