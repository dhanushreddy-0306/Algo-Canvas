import { useState } from 'react';
import { motion } from 'framer-motion';
import { Play, RotateCcw, Info, LayoutGrid, Zap, MousePointer2 } from 'lucide-react';

const ROWS = 16;
const COLS = 32;

export default function PathfindingVisualizer() {
  const [grid, setGrid] = useState(createInitialGrid());
  const [isVisualizing, setIsVisualizing] = useState(false);
  const [isMousePressed, setIsMousePressed] = useState(false);
  const [algorithm, setAlgorithm] = useState('bfs');

  function createInitialGrid() {
    const nodes = [];
    for (let row = 0; row < ROWS; row++) {
      const currentRow = [];
      for (let col = 0; col < COLS; col++) {
        currentRow.push({
          row, col,
          isStart: row === 8 && col === 6,
          isEnd: row === 8 && col === 25,
          isWall: false, isVisited: false, isPath: false, previousNode: null,
        });
      }
      nodes.push(currentRow);
    }
    return nodes;
  }

  const generateMaze = () => {
    if (isVisualizing) return;
    const newGrid = createInitialGrid();
    for (let row = 0; row < ROWS; row++) {
      for (let col = 0; col < COLS; col++) {
        if (!newGrid[row][col].isStart && !newGrid[row][col].isEnd && Math.random() < 0.28) {
          newGrid[row][col].isWall = true;
        }
      }
    }
    setGrid(newGrid);
  };

  const runAlgorithm = async () => {
    if (isVisualizing) return;
    
    const cleanGrid = grid.map(row => row.map(node => ({
      ...node, isVisited: false, isPath: false, previousNode: null
    })));
    setGrid(cleanGrid);
    setIsVisualizing(true);
    
    const startNode = cleanGrid[8][6];
    const endNode = cleanGrid[8][25];
    let visitedNodesInOrder = algorithm === 'bfs' 
      ? getBFS(startNode, endNode, cleanGrid) 
      : getDFS(startNode, endNode, cleanGrid);

    // 1. ANIMATE SEARCH (Teal/Pink expansion)
    for (let i = 0; i < visitedNodesInOrder.length; i++) {
      const node = visitedNodesInOrder[i];
      if (!node.isStart && !node.isEnd) {
        await new Promise(r => setTimeout(r, algorithm === 'bfs' ? 8 : 20));
        setGrid(prev => {
          const newGrid = [...prev];
          newGrid[node.row][node.col] = { ...newGrid[node.row][node.col], isVisited: true };
          return newGrid;
        });
      }
      if (node.row === endNode.row && node.col === endNode.col) break;
    }

    // 2. TRACE SINGLE PATH (The Yellow Line)
    const pathNodes = [];
    let current = cleanGrid[endNode.row][endNode.col].previousNode;
    while (current && !current.isStart) {
      pathNodes.unshift(current);
      current = current.previousNode;
    }

    // 3. ANIMATE PATH (Neon Glow)
    if (pathNodes.length > 0 || endNode.previousNode) {
      for (const node of pathNodes) {
        await new Promise(r => setTimeout(r, 35));
        setGrid(prev => {
          const newGrid = [...prev];
          newGrid[node.row][node.col] = { ...newGrid[node.row][node.col], isPath: true };
          return newGrid;
        });
      }
    }
    setIsVisualizing(false);
  };

  const getBFS = (start, end, g) => {
    const queue = [start];
    const visited = [];
    start.isVisited = true;
    while (queue.length) {
      const curr = queue.shift();
      visited.push(curr);
      if (curr.row === end.row && curr.col === end.col) return visited;
      for (const n of getNeighbors(curr, g)) {
        if (!n.isVisited && !n.isWall) {
          n.isVisited = true;
          n.previousNode = curr;
          queue.push(n);
        }
      }
    }
    return visited;
  };

  const getDFS = (start, end, g) => {
    const stack = [start];
    const visited = [];
    const internalVisited = new Set();
    while (stack.length) {
      const curr = stack.pop();
      const id = `${curr.row}-${curr.col}`;
      if (internalVisited.has(id) || curr.isWall) continue;
      internalVisited.add(id);
      visited.push(curr);
      if (curr.row === end.row && curr.col === end.col) return visited;
      for (const n of getNeighbors(curr, g)) {
        if (!internalVisited.has(`${n.row}-${n.col}`) && !n.isWall) {
          n.previousNode = curr;
          stack.push(n);
        }
      }
    }
    return visited;
  };

  const getNeighbors = (node, g) => {
    const n = [];
    const { row, col } = node;
    if (row > 0) n.push(g[row - 1][col]);
    if (col < COLS - 1) n.push(g[row][col + 1]);
    if (row < ROWS - 1) n.push(g[row + 1][col]);
    if (col > 0) n.push(g[row][col - 1]);
    return n;
  };

  return (
    <div className="flex flex-col h-full gap-4 text-slate-200 select-none">
      {/* Controls Bar */}
      <div className="flex flex-wrap gap-4 items-center justify-between p-4 bg-gray-800/60 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-500/20 rounded-lg text-blue-400"><Zap size={20} /></div>
          <div>
            <h2 className="text-sm font-bold uppercase tracking-tight">Pathfinding Engine</h2>
            <p className="text-[10px] text-gray-500 font-mono italic">{algorithm.toUpperCase()} Mode</p>
          </div>
        </div>

        <div className="flex items-center gap-3 bg-gray-900/50 p-1.5 rounded-xl border border-white/5">
          <select 
            value={algorithm} onChange={(e) => setAlgorithm(e.target.value)} disabled={isVisualizing}
            className="bg-transparent text-xs font-bold px-3 py-1 cursor-pointer outline-none text-white"
          >
            <option value="bfs" className="bg-gray-800">BFS (Shortest)</option>
            <option value="dfs" className="bg-gray-800">DFS (Exploration)</option>
          </select>
          <div className="w-[1px] h-4 bg-white/10 mx-1" />
          <button onClick={generateMaze} disabled={isVisualizing} className="p-2 hover:bg-white/5 rounded-lg text-purple-400"><LayoutGrid size={18} /></button>
          <button onClick={runAlgorithm} disabled={isVisualizing} className="p-2 bg-blue-600 hover:bg-blue-500 rounded-lg text-white shadow-lg active:scale-95 transition-all"><Play size={18} fill="currentColor"/></button>
          <button onClick={() => setGrid(createInitialGrid())} disabled={isVisualizing} className="p-2 hover:bg-white/5 rounded-lg text-slate-400 transition-colors"><RotateCcw size={18} /></button>
        </div>
      </div>

      {/* Grid Canvas */}
      <div className="flex-1 bg-gray-950 rounded-3xl border border-white/5 p-6 shadow-inner relative flex items-center justify-center overflow-hidden">
        <div 
          className="grid gap-[1px] bg-white/5 p-[1px] rounded-lg border border-white/10 overflow-hidden"
          onMouseLeave={() => setIsMousePressed(false)} onMouseUp={() => setIsMousePressed(false)}
          style={{ gridTemplateColumns: `repeat(${COLS}, 1fr)`, width: '100%', maxWidth: '1050px' }}
        >
          {grid.map((row, rIdx) => (
            row.map((node, cIdx) => (
              <div
                key={`${rIdx}-${cIdx}`}
                onMouseDown={() => {
                  if (isVisualizing || node.isStart || node.isEnd) return;
                  const newGrid = [...grid];
                  newGrid[rIdx][cIdx].isWall = !newGrid[rIdx][cIdx].isWall;
                  setGrid(newGrid);
                  setIsMousePressed(true);
                }}
                onMouseEnter={() => {
                  if (!isMousePressed || isVisualizing || node.isStart || node.isEnd) return;
                  const newGrid = [...grid];
                  newGrid[rIdx][cIdx].isWall = !newGrid[rIdx][cIdx].isWall;
                  setGrid(newGrid);
                }}
                className={`aspect-square relative transition-all duration-300
                  ${node.isStart ? 'bg-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.5)] z-10' : 
                    node.isEnd ? 'bg-red-500 shadow-[0_0_15px_rgba(239,68,68,0.5)] z-10' : 
                    node.isPath ? 'bg-yellow-400 shadow-[0_0_20px_rgba(250,204,21,1)] z-20 scale-105' : 
                    node.isWall ? 'bg-slate-800 scale-90' : 'bg-transparent hover:bg-white/5'}`}
              >
                {node.isVisited && !node.isPath && (
                  <motion.div 
                    initial={{ scale: 0 }} animate={{ scale: 1 }} 
                    className={`absolute inset-0 ${algorithm === 'bfs' ? 'bg-teal-500/30' : 'bg-pink-500/30'}`} 
                  />
                )}
              </div>
            ))
          ))}
        </div>
      </div>
    </div>
  );
}