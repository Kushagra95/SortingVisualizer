import { useState, useRef, useCallback, useEffect } from 'react';

import Navbar from '../../Components/Navbar';
import BarContainer from './components/BarContainer';
import ColorLegend from './components/ColorLegend';
import StartButton from './components/StartButton';

import { sleep, generateRandomArray } from '../../utils/helpers';
import { bubbleSort, bubbleSortLegend } from '../../sorting/bubbleSort';
import { selectionSort, selectionSortLegend } from '../../sorting/selectionSort';
import { insertionSort, insertionSortLegend } from '../../sorting/insertionSort';
import { mergeSort, mergeSortLegend } from '../../sorting/mergeSort';
import { quickSort, quickSortLegend } from '../../sorting/quickSort';
import { heapSort, heapSortLegend } from '../../sorting/heapSort';

const MAX_HEIGHT = 500;

const ALGORITHMS = {
  bubbleSort: { fn: bubbleSort, legend: bubbleSortLegend },
  selectionSort: { fn: selectionSort, legend: selectionSortLegend },
  insertionSort: { fn: insertionSort, legend: insertionSortLegend },
  mergeSort: { fn: mergeSort, legend: mergeSortLegend },
  quickSort: { fn: quickSort, legend: quickSortLegend },
  heapSort: { fn: heapSort, legend: heapSortLegend },
};

/**
 * Homepage — main page component (previously Visualizer).
 * Owns all state: array, speed, size, selected algorithm, sorting status.
 * Drives the sorting animation loop via generator + sleep.
 */
export default function Homepage() {
  const [size, setSize] = useState(20);
  const [speed, setSpeed] = useState(500);
  const [selectedAlgorithm, setSelectedAlgorithm] = useState('bubbleSort');
  const [array, setArray] = useState(() => generateRandomArray(20, MAX_HEIGHT));
  const [colorMap, setColorMap] = useState({});
  const [isSorting, setIsSorting] = useState(false);

  // Ref for the stop flag — avoids stale closure issues in async loop
  const isStoppedRef = useRef(false);
  // Ref for speed — so the sorting loop always reads the latest value
  const speedRef = useRef(speed);

  // Keep speedRef in sync
  useEffect(() => {
    speedRef.current = speed;
  }, [speed]);

  /**
   * Generate a new random array and reset colors.
   */
  const handleGenerateArray = useCallback(
    (newSize) => {
      const s = newSize ?? size;
      const newArr = generateRandomArray(s, MAX_HEIGHT);
      setArray(newArr);
      setColorMap({});
    },
    [size]
  );

  /**
   * Handle size slider change — regenerate array at new size.
   */
  const handleSizeChange = useCallback(
    (newSize) => {
      setSize(newSize);
      handleGenerateArray(newSize);
    },
    [handleGenerateArray]
  );

  /**
   * Handle speed slider change.
   */
  const handleSpeedChange = useCallback((newSpeed) => {
    setSpeed(newSpeed);
  }, []);

  /**
   * Handle algorithm selection change.
   */
  const handleAlgorithmChange = useCallback((algo) => {
    setSelectedAlgorithm(algo);
  }, []);

  /**
   * Start sorting — runs the selected algorithm generator,
   * updating state per yielded step with a delay.
   */
  const handleStart = useCallback(async () => {
    isStoppedRef.current = false;
    setIsSorting(true);

    const algoConfig = ALGORITHMS[selectedAlgorithm];
    if (!algoConfig) return;

    // Generate a fresh array before sorting
    const freshArray = generateRandomArray(size, MAX_HEIGHT);
    setArray(freshArray);
    setColorMap({});

    // Small delay so the fresh array renders first
    await sleep(100);

    const generator = algoConfig.fn(freshArray);

    for (const step of generator) {
      if (isStoppedRef.current) {
        setColorMap({});
        setIsSorting(false);
        return;
      }

      setArray(step.array);
      setColorMap(step.colorMap);

      // Delay: invert speed so higher slider = faster
      const delay = Math.max(10, 1000 - speedRef.current);
      await sleep(delay);

      if (isStoppedRef.current) {
        setColorMap({});
        setIsSorting(false);
        return;
      }
    }

    // Sort complete — flash all bars then reset
    await sleep(300);
    setColorMap({});
    setIsSorting(false);
  }, [selectedAlgorithm, size]);

  /**
   * Stop sorting.
   */
  const handleStop = useCallback(() => {
    isStoppedRef.current = true;
  }, []);

  const currentLegend = ALGORITHMS[selectedAlgorithm]?.legend || [];

  return (
    <div className="flex flex-col gap-5 min-h-screen p-5 max-sm:p-3 max-sm:gap-3.5">
      <Navbar
        onGenerateArray={() => handleGenerateArray()}
        size={size}
        onSizeChange={handleSizeChange}
        speed={speed}
        onSpeedChange={handleSpeedChange}
        selectedAlgorithm={selectedAlgorithm}
        onAlgorithmChange={handleAlgorithmChange}
        isSorting={isSorting}
      />

      <main className="flex-1 flex items-end">
        <BarContainer
          array={array}
          colorMap={colorMap}
          maxHeight={MAX_HEIGHT}
        />
      </main>

      <footer className="flex items-center justify-center gap-5 flex-wrap pb-3 max-sm:flex-col">
        <ColorLegend legend={currentLegend} />
        <StartButton
          isSorting={isSorting}
          onStart={handleStart}
          onStop={handleStop}
        />
      </footer>
    </div>
  );
}
