import { Play, RotateCcw, Shuffle } from 'lucide-react';

export default function Controls({ 
  generateArray, 
  arraySize, 
  setArraySize, 
  speed, 
  setSpeed, 
  isSorting,
  algorithm,
  setAlgorithm,
  startSorting // We added this prop
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 p-4 bg-gray-800 rounded-xl mb-6 border border-gray-700 shadow-lg">
      
      {/* Left side: Generate & Algorithm Select */}
      <div className="flex items-center gap-4">
        <button 
          onClick={generateArray} 
          disabled={isSorting}
          className="flex items-center px-4 py-2 bg-gray-700 hover:bg-gray-600 disabled:opacity-50 text-white rounded-lg transition-colors"
        >
          <Shuffle className="w-4 h-4 mr-2" />
          New Array
        </button>

        <select 
          value={algorithm}
          onChange={(e) => setAlgorithm(e.target.value)}
          disabled={isSorting}
          className="bg-gray-700 text-white px-4 py-2 rounded-lg border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="bubble">Bubble Sort</option>
          <option value="insertion">Insertion Sort</option>
          <option value="merge">Merge Sort</option>
          <option value="quick">Quick Sort</option>
        </select>
      </div>

      {/* Middle: Sliders for Size and Speed */}
      <div className="flex items-center gap-6">
        <div className="flex flex-col w-32">
          <label className="text-xs text-gray-400 mb-1">Array Size: {arraySize}</label>
          <input 
            type="range" min="10" max="100" 
            value={arraySize} 
            onChange={(e) => setArraySize(Number(e.target.value))}
            disabled={isSorting}
            className="accent-blue-500"
          />
        </div>

        <div className="flex flex-col w-32">
          <label className="text-xs text-gray-400 mb-1">Speed: {speed}ms</label>
          <input 
            type="range" min="10" max="500" step="10"
            value={speed} 
            onChange={(e) => setSpeed(Number(e.target.value))}
            disabled={isSorting}
            className="accent-purple-500"
            dir="rtl" // Reverses slider so moving right = faster (lower ms)
          />
        </div>
      </div>

      {/* Right side: Action Buttons */}
      <div className="flex gap-2">
        <button 
          onClick={startSorting} // We wired the Sort button here
          disabled={isSorting}
          className="flex items-center px-6 py-2 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white rounded-lg font-semibold transition-colors shadow-md"
        >
          <Play className="w-4 h-4 mr-2" />
          Sort
        </button>
        <button 
          onClick={generateArray} // Using generateArray to act as our Reset for now
          disabled={isSorting}
          className="flex items-center px-4 py-2 bg-red-600 hover:bg-red-500 disabled:opacity-50 text-white rounded-lg transition-colors shadow-md"
        >
          <RotateCcw className="w-4 h-4 mr-2" />
          Reset
        </button>
      </div>
    </div>
  );
}