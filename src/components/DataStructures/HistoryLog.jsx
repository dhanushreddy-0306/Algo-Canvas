export default function HistoryLog({ history }) {
  return (
    <div className="w-64 bg-gray-800 border border-gray-700 rounded-xl p-4 flex flex-col h-full shadow-lg overflow-hidden">
      <h3 className="text-lg font-semibold mb-4 text-purple-400 border-b border-gray-700 pb-2">
        Operation History
      </h3>
      <div className="flex-1 overflow-y-auto pr-2 space-y-2 custom-scrollbar">
        {history.length === 0 && (
          <p className="text-gray-500 text-sm text-center mt-4">No operations yet.</p>
        )}
        {history.map((log, idx) => (
          <div 
            key={idx} 
            className="text-sm bg-gray-700 px-3 py-2 rounded-lg text-gray-300 border-l-2 border-purple-500"
          >
            {log}
          </div>
        ))}
      </div>
    </div>
  );
}