import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SortingVisualizer from './components/Sorting/SortingVisualizer';
import DSVisualizer from './components/DataStructures/DSVisualizer';
import PointerVisualizer from './components/Pointers/PointerVisualizer';
import PathfindingVisualizer from './components/Pathfinding/PathfindingVisualizer';
import { BarChart3, Layers, MoveHorizontal, Map, Github, LayoutDashboard } from 'lucide-react';

function App() {
  const [activeTab, setActiveTab] = useState('sorting');

  const tabs = [
    { id: 'sorting', label: 'Sorting', icon: <BarChart3 className="w-4 h-4" />, color: 'blue' },
    { id: 'ds', label: 'Data Structures', icon: <Layers className="w-4 h-4" />, color: 'purple' },
    { id: 'pointers', label: 'Pointers', icon: <MoveHorizontal className="w-4 h-4" />, color: 'teal' },
    { id: 'pathfinding', label: 'Pathfinding', icon: <Map className="w-4 h-4" />, color: 'orange' },
  ];

  const getColorClass = (id, active) => {
    const colors = {
      sorting: active ? 'bg-blue-600 shadow-[0_0_15px_rgba(37,99,235,0.5)]' : 'hover:bg-blue-900/30',
      ds: active ? 'bg-purple-600 shadow-[0_0_15px_rgba(147,51,234,0.5)]' : 'hover:bg-purple-900/30',
      pointers: active ? 'bg-teal-600 shadow-[0_0_15px_rgba(13,148,136,0.5)]' : 'hover:bg-teal-900/30',
      pathfinding: active ? 'bg-orange-600 shadow-[0_0_15px_rgba(234,88,12,0.5)]' : 'hover:bg-orange-900/30',
    };
    return colors[id];
  };

  return (
    <div className="min-h-screen bg-[#0b0f1a] text-slate-200 font-sans selection:bg-blue-500/30">
      {/* Premium Header */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-[#0b0f1a]/80 border-b border-white/10 px-8 py-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg shadow-lg">
            <LayoutDashboard className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-2xl font-black tracking-tighter text-white uppercase italic">
            Algo<span className="text-blue-500">Canvas</span>
          </h1>
        </div>
        
        {/* Glassmorphic Nav */}
        <nav className="flex items-center bg-white/5 border border-white/10 p-1 rounded-xl backdrop-blur-xl">
          {tabs.map((tab) => (
            <button 
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center px-5 py-2.5 rounded-lg font-bold text-sm transition-all duration-300 gap-2 ${activeTab === tab.id ? `${getColorClass(tab.id, true)} text-white` : `text-slate-400 ${getColorClass(tab.id, false)}`}`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-4">
           <a href="#" className="p-2 hover:bg-white/5 rounded-full transition-colors border border-transparent hover:border-white/10">
             <Github className="w-5 h-5 text-slate-400 hover:text-white" />
           </a>
        </div>
      </header>

      {/* Main Content with Page Transitions */}
      <main className="p-8 max-w-[1600px] mx-auto h-[calc(100vh-88px)]">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10, filter: 'blur(10px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -10, filter: 'blur(10px)' }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="h-full"
          >
            {activeTab === 'sorting' && <SortingVisualizer />}
            {activeTab === 'ds' && <DSVisualizer />}
            {activeTab === 'pointers' && <PointerVisualizer />}
            {activeTab === 'pathfinding' && <PathfindingVisualizer />}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}

export default App;