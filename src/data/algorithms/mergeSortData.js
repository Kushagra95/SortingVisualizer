const mergeSortData = {
  name: 'Merge Sort',
  description:
    'Merge Sort is a divide-and-conquer algorithm that recursively divides the array into two halves, sorts each half, and then merges the sorted halves back together. It guarantees O(n log n) performance in all cases, making it one of the most efficient general-purpose sorting algorithms.',
  steps: [
    'Divide the array into two halves.',
    'Recursively sort each half.',
    'Create temporary arrays for the left and right halves.',
    'Merge the two halves by comparing elements and placing the smaller one first.',
    'Copy any remaining elements from either half.',
  ],
  complexity: {
    best: 'O(n log n)',
    average: 'O(n log n)',
    worst: 'O(n log n)',
    space: 'O(n)',
    stable: 'Yes',
  },
  code: {
    javascript: `function mergeSort(arr) {
  // Base case: arrays of size 0 or 1 are already sorted
  if (arr.length <= 1) return arr;

  // Find the middle point to divide the array
  const mid = Math.floor(arr.length / 2);
  
  // Recursively sort the left and right halves
  const left = mergeSort(arr.slice(0, mid));
  const right = mergeSort(arr.slice(mid));
  
  // Merge the sorted halves
  return merge(left, right);
}

function merge(left, right) {
  const result = [];
  let i = 0, j = 0;
  
  // Compare elements and merge them in sorted order
  while (i < left.length && j < right.length) {
    if (left[i] <= right[j]) {
      result.push(left[i++]);
    } else {
      result.push(right[j++]);
    }
  }
  
  // Append remaining elements from both arrays
  return result.concat(left.slice(i), right.slice(j));
}`,
    python: `def merge_sort(arr):
    # Base case: arrays of size 0 or 1 are already sorted
    if len(arr) <= 1:
        return arr

    # Find the middle point to divide the array
    mid = len(arr) // 2
    
    # Recursively sort the left and right halves
    left = merge_sort(arr[:mid])
    right = merge_sort(arr[mid:])
    
    # Merge the sorted halves
    return merge(left, right)

def merge(left, right):
    result = []
    i = j = 0
    
    # Compare elements and merge them in sorted order
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            result.append(left[i])
            i += 1
        else:
            result.append(right[j])
            j += 1
            
    # Append remaining elements from both arrays
    result.extend(left[i:])
    result.extend(right[j:])
    return result`,
    cpp: `void merge(int arr[], int l, int m, int r) {
    int n1 = m - l + 1, n2 = r - m;
    int L[n1], R[n2];
    
    // Copy data to temp arrays L[] and R[]
    for (int i = 0; i < n1; i++) L[i] = arr[l + i];
    for (int j = 0; j < n2; j++) R[j] = arr[m + 1 + j];

    int i = 0, j = 0, k = l;
    
    // Merge the temp arrays back into arr[l..r]
    while (i < n1 && j < n2) {
        if (L[i] <= R[j]) arr[k++] = L[i++];
        else arr[k++] = R[j++];
    }
    
    // Copy remaining elements of L[], if any
    while (i < n1) arr[k++] = L[i++];
    
    // Copy remaining elements of R[], if any
    while (j < n2) arr[k++] = R[j++];
}

void mergeSort(int arr[], int l, int r) {
    if (l < r) {
        // Find the middle point
        int m = l + (r - l) / 2;
        
        // Sort first and second halves recursively
        mergeSort(arr, l, m);
        mergeSort(arr, m + 1, r);
        
        // Merge the sorted halves
        merge(arr, l, m, r);
    }
}`,
    java: `public static void mergeSort(int[] arr, int l, int r) {
    if (l < r) {
        // Find the middle point
        int m = l + (r - l) / 2;
        
        // Sort first and second halves recursively
        mergeSort(arr, l, m);
        mergeSort(arr, m + 1, r);
        
        // Merge the sorted halves
        merge(arr, l, m, r);
    }
}

public static void merge(int[] arr, int l, int m, int r) {
    int n1 = m - l + 1, n2 = r - m;
    int[] L = new int[n1], R = new int[n2];
    
    // Copy data to temp arrays L[] and R[]
    for (int i = 0; i < n1; i++) L[i] = arr[l + i];
    for (int j = 0; j < n2; j++) R[j] = arr[m + 1 + j];

    int i = 0, j = 0, k = l;
    
    // Merge the temp arrays back into arr[l..r]
    while (i < n1 && j < n2) {
        if (L[i] <= R[j]) arr[k++] = L[i++];
        else arr[k++] = R[j++];
    }
    
    // Copy remaining elements of L[], if any
    while (i < n1) arr[k++] = L[i++];
    
    // Copy remaining elements of R[], if any
    while (j < n2) arr[k++] = R[j++];
}`,
  },
};

export default mergeSortData;
