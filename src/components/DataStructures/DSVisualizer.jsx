import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react'; // Added this for our Linked List arrows
import DSControls from './DSControls';
import HistoryLog from './HistoryLog';

export default function DSVisualizer() {
  const [dsType, setDsType] = useState('stack');
  const [elements, setElements] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [history, setHistory] = useState([]);

  useEffect(() => {
    setElements([]);
    setHistory([]);
    setInputValue('');
  }, [dsType]);

  const addHistory = (msg) => {
    setHistory((prev) => [msg, ...prev]);
  };

  // --- STACK LOGIC ---
  const handlePush = () => {
    if (!inputValue.trim()) return addHistory("⚠️ Cannot push empty value.");
    if (elements.length >= 8) return addHistory("❌ Stack Overflow!");
    setElements((prev) => [...prev, { id: crypto.randomUUID(), value: inputValue.trim() }]);
    addHistory(`✅ Pushed '${inputValue.trim()}' onto the Stack.`);
    setInputValue('');
  };

  const handlePop = () => {
    if (elements.length === 0) return addHistory("❌ Stack Underflow!");
    const popped = elements[elements.length - 1];
    setElements((prev) => prev.slice(0, -1));
    addHistory(`🗑️ Popped '${popped.value}' from the Stack.`);
  };

  // --- QUEUE LOGIC ---
  const handleEnqueue = () => {
    if (!inputValue.trim()) return addHistory("⚠️ Cannot enqueue empty value.");
    if (elements.length >= 8) return addHistory("❌ Queue is Full!");
    setElements((prev) => [...prev, { id: crypto.randomUUID(), value: inputValue.trim() }]);
    addHistory(`✅ Enqueued '${inputValue.trim()}' to the Rear.`);
    setInputValue('');
  };

  const handleDequeue = () => {
    if (elements.length === 0) return addHistory("❌ Queue is Empty!");
    const dequeued = elements[0];
    setElements((prev) => prev.slice(1));
    addHistory(`🗑️ Dequeued '${dequeued.value}' from the Front.`);
  };

  // --- LINKED LIST LOGIC ---
  const handleInsert = () => {
    if (!inputValue.trim()) return addHistory("⚠️ Cannot insert empty value.");
    if (elements.length >= 7) return addHistory("❌ List is too long for screen!");
    setElements((prev) => [...prev, { id: crypto.randomUUID(), value: inputValue.trim() }]);
    addHistory(`🔗 Inserted '${inputValue.trim()}' into the Linked List.`);
    setInputValue('');
  };

  const handleDelete = () => {
    if (elements.length === 0) return addHistory("❌ Linked List is Empty!");
    const deleted = elements[elements.length - 1];
    setElements((prev) => prev.slice(0, -1)); // Deleting from the end for simplicity
    addHistory(`✂️ Deleted '${deleted.value}' from the Linked List.`);
  };

  // --- RENDERING CANVAS ---
  const renderStack = () => (
    <div className="flex flex-col-reverse items-center justify-start h-[400px] w-64 border-x-4 border-b-4 border-gray-500 rounded-b-xl bg-gray-800/80 p-4 gap-2 relative">
      <AnimatePresence>
        {elements.map((el, index) => (
          <motion.div
            key={el.id}
            initial={{ opacity: 0, y: -50, scale: 0.8 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -50, scale: 0.5 }}
            layout transition={{ type: "spring", stiffness: 400, damping: 25 }}
            className="w-full py-3 bg-purple-600 text-white text-center rounded-lg shadow-[0_0_15px_rgba(168,85,247,0.4)] font-bold border-2 border-purple-400 relative"
          >
            {el.value}
            {index === elements.length - 1 && <motion.span className="absolute left-[110%] top-1/2 -translate-y-1/2 text-purple-400 text-sm whitespace-nowrap flex items-center"><span className="mr-2 text-xl">←</span> TOP</motion.span>}
          </motion.div>
        ))}
      </AnimatePresence>
      {elements.length === 0 && <div className="text-gray-500 absolute top-1/2 -translate-y-1/2 text-lg font-semibold tracking-widest opacity-50">EMPTY STACK</div>}
    </div>
  );

  const renderQueue = () => (
    <div className="flex flex-row items-center justify-start w-full max-w-3xl h-48 border-y-4 border-r-4 border-gray-500 rounded-r-xl bg-gray-800/80 p-4 gap-4 relative overflow-hidden">
      <div className="absolute -left-10 top-1/2 -translate-y-1/2 text-gray-500 font-bold rotate-[-90deg] tracking-widest">OUT</div>
      <AnimatePresence mode="popLayout">
        {elements.map((el, index) => (
          <motion.div
            key={el.id}
            initial={{ opacity: 0, x: 50, scale: 0.8 }} animate={{ opacity: 1, x: 0, scale: 1 }} exit={{ opacity: 0, x: -50, scale: 0.5 }}
            layout transition={{ type: "spring", stiffness: 400, damping: 25 }}
            className="h-full min-w-[5rem] px-4 flex items-center justify-center bg-blue-600 text-white rounded-lg shadow-[0_0_15px_rgba(37,99,235,0.4)] font-bold border-2 border-blue-400 relative"
          >
            {el.value}
            {index === 0 && <span className="absolute -top-8 left-1/2 -translate-x-1/2 text-blue-400 text-xs font-bold whitespace-nowrap">FRONT ↓</span>}
            {index === elements.length - 1 && <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-blue-400 text-xs font-bold whitespace-nowrap">↑ REAR</span>}
          </motion.div>
        ))}
      </AnimatePresence>
      {elements.length === 0 && <div className="absolute left-1/2 -translate-x-1/2 text-gray-500 text-lg font-semibold tracking-widest opacity-50">EMPTY QUEUE</div>}
    </div>
  );

  const renderLinkedList = () => (
    <div className="flex flex-row items-center justify-start w-full max-w-4xl h-48 p-4 gap-2 relative overflow-x-auto custom-scrollbar">
      <AnimatePresence mode="popLayout">
        {elements.map((el, index) => (
          <motion.div
            key={el.id}
            initial={{ opacity: 0, scale: 0.5, x: 20 }} animate={{ opacity: 1, scale: 1, x: 0 }} exit={{ opacity: 0, scale: 0.5, y: 20 }}
            layout transition={{ type: "spring", stiffness: 400, damping: 25 }}
            className="flex items-center"
          >
            {/* The Node */}
            <div className="flex flex-col items-center relative">
              {index === 0 && <span className="absolute -top-8 text-green-400 text-xs font-bold whitespace-nowrap">HEAD ↓</span>}
              <div className="flex flex-row border-2 border-green-500 rounded-lg overflow-hidden bg-gray-800 shadow-[0_0_15px_rgba(34,197,94,0.4)]">
                <div className="px-4 py-3 bg-green-600 text-white font-bold min-w-[3rem] text-center border-r border-green-700">
                  {el.value}
                </div>
                {/* The Pointer Section of the Node */}
                <div className="px-2 py-3 bg-gray-700 flex items-center justify-center">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                </div>
              </div>
            </div>

            {/* The Arrow connecting nodes */}
            {index < elements.length - 1 ? (
              <ArrowRight className="w-8 h-8 text-green-400 mx-2 flex-shrink-0" />
            ) : (
              <div className="flex items-center ml-2 text-gray-500 font-mono text-sm font-bold opacity-75">
                <ArrowRight className="w-8 h-8 text-gray-600 mx-2 flex-shrink-0" />
                NULL
              </div>
            )}
          </motion.div>
        ))}
      </AnimatePresence>
      {elements.length === 0 && <div className="absolute left-1/2 -translate-x-1/2 text-gray-500 text-lg font-semibold tracking-widest opacity-50">EMPTY LINKED LIST</div>}
    </div>
  );

  return (
    <div className="flex h-full w-full gap-6">
      <div className="flex-1 flex flex-col h-full">
        <DSControls
          dsType={dsType} setDsType={setDsType}
          inputValue={inputValue} setInputValue={setInputValue}
          handlePush={handlePush} handlePop={handlePop}
          handleEnqueue={handleEnqueue} handleDequeue={handleDequeue}
          handleInsert={handleInsert} handleDelete={handleDelete}
        />
        
        <div className="flex-1 bg-gray-900 rounded-xl border border-gray-700 p-8 flex items-center justify-center overflow-hidden shadow-inner relative">
          {dsType === 'stack' && renderStack()}
          {dsType === 'queue' && renderQueue()}
          {dsType === 'linkedlist' && renderLinkedList()}
        </div>
      </div>
      <HistoryLog history={history} />
    </div>
  );
}