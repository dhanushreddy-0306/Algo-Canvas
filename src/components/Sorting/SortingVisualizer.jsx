import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Controls from './Controls';
import { 
  getBubbleSortAnimations, 
  getInsertionSortAnimations, 
  getQuickSortAnimations, 
  getMergeSortAnimations 
} from './algorithms';

const randomInt = (min, max) => Math.floor(Math.random() * (max - min + 1) + min);
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export default function SortingVisualizer() {
  const [array, setArray] = useState([]);
  const [arraySize, setArraySize] = useState(40);
  const [speed, setSpeed] = useState(50);
  const [algorithm, setAlgorithm] = useState('bubble');
  const [isSorting, setIsSorting] = useState(false);

  const generateArray = () => {
    if (isSorting) return;
    const newArray = Array.from({ length: arraySize }, () => ({
      id: crypto.randomUUID(),
      value: randomInt(10, 100),
      state: 'default' 
    }));
    setArray(newArray);
  };

  useEffect(() => {
    generateArray();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [arraySize]);

  const startSorting = async () => {
    if (isSorting) return;
    setIsSorting(true);

    let currentArr = [...array];
    let animations = [];

    switch (algorithm) {
      case 'bubble':
        animations = getBubbleSortAnimations(currentArr);
        break;
      case 'insertion':
        animations = getInsertionSortAnimations(currentArr);
        break;
      case 'quick':
        animations = getQuickSortAnimations(currentArr);
        break;
      case 'merge':
        animations = getMergeSortAnimations(currentArr);
        break;
      default:
        animations = getBubbleSortAnimations(currentArr);
    }

    for (let i = 0; i < animations.length; i++) {
      const { type, indices, index, newHeight } = animations[i];
      currentArr = [...currentArr]; 

      if (type === 'compare') {
        if(currentArr[indices[0]]) currentArr[indices[0]] = { ...currentArr[indices[0]], state: 'comparing' };
        if(currentArr[indices[1]]) currentArr[indices[1]] = { ...currentArr[indices[1]], state: 'comparing' };
      } else if (type === 'swap') {
        if(currentArr[indices[0]]) currentArr[indices[0]] = { ...currentArr[indices[0]], state: 'swapping' };
        if(currentArr[indices[1]]) currentArr[indices[1]] = { ...currentArr[indices[1]], state: 'swapping' };
        
        let temp = currentArr[indices[0]];
        currentArr[indices[0]] = currentArr[indices[1]];
        currentArr[indices[1]] = temp;
      } else if (type === 'overwrite') {
        // Safely update height without breaking the unique ID!
        currentArr[index] = { 
          ...currentArr[index], 
          value: newHeight,
          state: 'swapping' 
        };
      } else if (type === 'default') {
        if(currentArr[indices[0]]) currentArr[indices[0]] = { ...currentArr[indices[0]], state: 'default' };
        if(currentArr[indices[1]]) currentArr[indices[1]] = { ...currentArr[indices[1]], state: 'default' };
      } else if (type === 'sorted') {
        if(currentArr[indices[0]]) currentArr[indices[0]] = { ...currentArr[indices[0]], state: 'sorted' };
      }

      setArray(currentArr);
      await sleep(speed); 
    }

    setIsSorting(false);
  };

  const getBarColor = (state) => {
    switch (state) {
      case 'comparing': return 'bg-yellow-400';
      case 'swapping': return 'bg-red-500';
      case 'sorted': return 'bg-green-500';
      default: return 'bg-blue-400';
    }
  };

  return (
    <div className="flex flex-col h-full w-full">
      <Controls 
        generateArray={generateArray}
        arraySize={arraySize}
        setArraySize={setArraySize}
        speed={speed}
        setSpeed={setSpeed}
        isSorting={isSorting}
        algorithm={algorithm}
        setAlgorithm={setAlgorithm}
        startSorting={startSorting} 
      />

      <div className="flex-1 bg-gray-800 rounded-xl border border-gray-700 p-4 flex items-end justify-center gap-[2px] overflow-hidden">
        {array.map((item) => (
          <motion.div
            key={item.id}
            layout 
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className={`w-full rounded-t-sm ${getBarColor(item.state)}`}
            style={{ height: `${item.value}%` }}
          />
        ))}
      </div>
    </div>
  );
}