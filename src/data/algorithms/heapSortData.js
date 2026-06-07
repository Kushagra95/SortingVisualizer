const heapSortData = {
  name: 'Heap Sort',
  description:
    'Heap Sort uses a binary heap data structure to sort elements. It first builds a max-heap from the input array, then repeatedly extracts the maximum element (root of the heap) and places it at the end of the sorted region, reducing the heap size each time and re-heapifying to maintain the heap property.',
  steps: [
    'Build a max-heap from the input array.',
    'The root of the heap is the maximum element.',
    'Swap the root with the last element of the heap.',
    'Reduce the heap size by one (the last element is now sorted).',
    'Heapify the root to restore the max-heap property.',
    'Repeat steps 2–5 until the heap size is 1.',
  ],
  complexity: {
    best: 'O(n log n)',
    average: 'O(n log n)',
    worst: 'O(n log n)',
    space: 'O(1)',
    stable: 'No',
  },
  code: {
    javascript: `function heapSort(arr) {
  const n = arr.length;

  // Build max heap from input array
  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    heapify(arr, n, i);
  }

  // Extract elements from heap one by one
  for (let i = n - 1; i > 0; i--) {
    // Swap current root to the end of array
    [arr[0], arr[i]] = [arr[i], arr[0]];
    // Heapify root element to restore max heap property
    heapify(arr, i, 0);
  }
  return arr;
}

function heapify(arr, n, i) {
  let largest = i; // Initialize largest as root
  const left = 2 * i + 1; // Left child index
  const right = 2 * i + 2; // Right child index

  // If left child is larger than root
  if (left < n && arr[left] > arr[largest]) largest = left;
  
  // If right child is larger than largest so far
  if (right < n && arr[right] > arr[largest]) largest = right;

  // If largest is not root, swap and recursively heapify
  if (largest !== i) {
    [arr[i], arr[largest]] = [arr[largest], arr[i]];
    heapify(arr, n, largest);
  }
}`,
    python: `def heap_sort(arr):
    n = len(arr)

    # Build max heap from input array
    for i in range(n // 2 - 1, -1, -1):
        heapify(arr, n, i)

    # Extract elements from heap one by one
    for i in range(n - 1, 0, -1):
        # Swap current root to the end of array
        arr[0], arr[i] = arr[i], arr[0]
        # Heapify root element to restore max heap property
        heapify(arr, i, 0)
    return arr

def heapify(arr, n, i):
    largest = i # Initialize largest as root
    left = 2 * i + 1 # Left child index
    right = 2 * i + 2 # Right child index

    # If left child is larger than root
    if left < n and arr[left] > arr[largest]:
        largest = left
        
    # If right child is larger than largest so far
    if right < n and arr[right] > arr[largest]:
        largest = right

    # If largest is not root, swap and recursively heapify
    if largest != i:
        arr[i], arr[largest] = arr[largest], arr[i]
        heapify(arr, n, largest)`,
    cpp: `void heapify(int arr[], int n, int i) {
    int largest = i; // Initialize largest as root
    int left = 2 * i + 1; // Left child index
    int right = 2 * i + 2; // Right child index

    // If left child is larger than root
    if (left < n && arr[left] > arr[largest])
        largest = left;
        
    // If right child is larger than largest so far
    if (right < n && arr[right] > arr[largest])
        largest = right;

    // If largest is not root, swap and recursively heapify
    if (largest != i) {
        swap(arr[i], arr[largest]);
        heapify(arr, n, largest);
    }
}

void heapSort(int arr[], int n) {
    // Build max heap from input array
    for (int i = n / 2 - 1; i >= 0; i--)
        heapify(arr, n, i);

    // Extract elements from heap one by one
    for (int i = n - 1; i > 0; i--) {
        // Swap current root to the end of array
        swap(arr[0], arr[i]);
        // Heapify root element to restore max heap property
        heapify(arr, i, 0);
    }
}`,
    java: `public static void heapSort(int[] arr) {
    int n = arr.length;

    // Build max heap from input array
    for (int i = n / 2 - 1; i >= 0; i--)
        heapify(arr, n, i);

    // Extract elements from heap one by one
    for (int i = n - 1; i > 0; i--) {
        // Swap current root to the end of array
        int temp = arr[0];
        arr[0] = arr[i];
        arr[i] = temp;
        // Heapify root element to restore max heap property
        heapify(arr, i, 0);
    }
}

public static void heapify(int[] arr, int n, int i) {
    int largest = i; // Initialize largest as root
    int left = 2 * i + 1; // Left child index
    int right = 2 * i + 2; // Right child index

    // If left child is larger than root
    if (left < n && arr[left] > arr[largest]) largest = left;
    
    // If right child is larger than largest so far
    if (right < n && arr[right] > arr[largest]) largest = right;

    // If largest is not root, swap and recursively heapify
    if (largest != i) {
        int swap = arr[i];
        arr[i] = arr[largest];
        arr[largest] = swap;
        heapify(arr, n, largest);
    }
}`,
  },
};

export default heapSortData;
