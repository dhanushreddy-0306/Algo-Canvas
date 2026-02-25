import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp, RotateCcw, ArrowLeftRight, Box } from 'lucide-react';

export default function PointerVisualizer() {
  const [dataString, setDataString] = useState("racecar");
  const [mode, setMode] = useState('window'); // 'window' or 'middle'
  const data = dataString.split('');
  
  const [left, setLeft] = useState(0);
  const [right, setRight] = useState(mode === 'window' ? 0 : data.length - 1);

  // Reset pointers when mode or string changes
  useEffect(() => {
    setLeft(0);
    setRight(mode === 'window' ? 0 : dataString.length - 1);
  }, [mode, dataString]);

  const moveLeft = () => { if (left < right) setLeft(left + 1); };
  const moveRight = () => { if (right > left) setRight(right - 1); };
  const expandRight = () => { if (right < data.length - 1) setRight(right + 1); };

  const reset = () => {
    setLeft(0);
    setRight(mode === 'window' ? 0 : data.length - 1);
  };

  return (
    <div className="flex flex-col h-full w-full gap-6">
      {/* Top Controls Panel */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 bg-gray-800 rounded-xl border border-gray-700 shadow-lg">
        <div className="flex items-center gap-6">
          <div className="flex bg-gray-900 p-1 rounded-lg border border-gray-700">
            <button 
              onClick={() => setMode('window')}
              className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${mode === 'window' ? 'bg-teal-600 text-white' : 'text-gray-400 hover:text-white'}`}
            >
              Sliding Window
            </button>
            <button 
              onClick={() => setMode('middle')}
              className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${mode === 'middle' ? 'bg-teal-600 text-white' : 'text-gray-400 hover:text-white'}`}
            >
              Two Pointers
            </button>
          </div>
          <input
            type="text"
            value={dataString}
            onChange={(e) => setDataString(e.target.value.substring(0, 12))}
            className="bg-gray-700 text-white px-4 py-2 rounded-lg border border-gray-600 focus:outline-none focus:ring-2 focus:ring-teal-500 w-40 font-mono tracking-widest"
          />
        </div>

        <div className="flex gap-3">
          {mode === 'window' ? (
            <>
              <button onClick={expandRight} disabled={right >= data.length - 1} className="px-6 py-2 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white font-semibold rounded-lg transition-colors">Expand (R++)</button>
              <button onClick={moveLeft} disabled={left >= right} className="px-6 py-2 bg-red-600 hover:bg-red-500 disabled:opacity-50 text-white font-semibold rounded-lg transition-colors">Shrink (L++)</button>
            </>
          ) : (
            <>
              <button onClick={moveLeft} disabled={left >= right} className="px-6 py-2 bg-red-600 hover:bg-red-500 disabled:opacity-50 text-white font-semibold rounded-lg transition-colors">Move Left (L→)</button>
              <button onClick={moveRight} disabled={right <= left} className="px-6 py-2 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white font-semibold rounded-lg transition-colors">Move Right (←R)</button>
            </>
          )}
          <button onClick={reset} className="p-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-colors border border-gray-600"><RotateCcw className="w-5 h-5" /></button>
        </div>
      </div>

      {/* Main Canvas */}
      <div className="flex-1 bg-gray-900 rounded-xl border border-gray-700 p-8 flex flex-col items-center justify-center shadow-inner relative overflow-hidden">
        
        <div className="flex gap-3 relative">
          {data.map((char, index) => {
            const isActive = index === left || index === right;
            const isBetween = mode === 'window' && index >= left && index <= right;
            
            return (
              <div key={index} className="flex flex-col items-center relative">
                <motion.div 
                  animate={{ 
                    scale: isActive ? 1.1 : 1,
                    backgroundColor: isActive ? "#0d9488" : "#1f2937",
                    borderColor: isActive ? "#2dd4bf" : "#374151"
                  }}
                  className={`w-14 h-14 flex items-center justify-center text-2xl font-bold rounded-lg border-2 transition-colors duration-300 text-white shadow-xl`}
                >
                  {char}
                </motion.div>
                
                <span className="text-gray-500 text-xs mt-2 font-mono">{index}</span>

                {/* Left Pointer (L) */}
                {index === left && (
                  <motion.div layoutId="ptr-l" className="absolute -bottom-16 flex flex-col items-center text-red-500 z-10">
                    <ArrowUp className="w-6 h-6 animate-bounce" />
                    <span className="font-bold text-lg bg-gray-900 px-2 rounded-md border border-red-900/50">L</span>
                  </motion.div>
                )}

                {/* Right Pointer (R) */}
                {index === right && (
                  <motion.div 
                    layoutId="ptr-r" 
                    className={`absolute flex flex-col items-center text-blue-500 z-10 ${left === right ? '-bottom-28' : '-bottom-16'}`}
                  >
                    <ArrowUp className="w-6 h-6 animate-bounce" />
                    <span className="font-bold text-lg bg-gray-900 px-2 rounded-md border border-blue-900/50">R</span>
                  </motion.div>
                )}
              </div>
            );
          })}
        </div>

        {/* Algorithm Insight Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          key={mode}
          className="absolute bottom-10 left-10 right-10 flex justify-center"
        >
          <div className="bg-gray-800 border border-gray-700 rounded-2xl p-4 flex items-center gap-6 shadow-2xl">
             <div className="flex flex-col">
                <span className="text-xs text-teal-400 font-bold uppercase tracking-widest">Algorithm Pattern</span>
                <span className="text-lg text-white font-semibold">
                  {mode === 'window' ? 'Sliding Window (O(n))' : 'Two Pointers (O(n))'}
                </span>
             </div>
             <div className="h-10 w-[1px] bg-gray-700" />
             <p className="text-gray-400 text-sm max-w-sm">
                {mode === 'window' 
                  ? "Useful for finding the longest/shortest subarray, string matching, or max sum of K elements."
                  : "Commonly used for searching in sorted arrays, reversing strings, or detecting palindromes."}
             </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}