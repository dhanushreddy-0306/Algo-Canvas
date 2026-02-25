export default function DSControls({
  dsType,
  setDsType,
  inputValue,
  setInputValue,
  handlePush,
  handlePop,
  handleEnqueue,
  handleDequeue,
  handleInsert, // NEW
  handleDelete  // NEW
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 p-4 bg-gray-800 rounded-xl mb-6 border border-gray-700 shadow-lg">
      
      {/* Data Structure Selector */}
      <div className="flex items-center gap-4">
        <select
          value={dsType}
          onChange={(e) => setDsType(e.target.value)}
          className="bg-gray-700 text-white px-4 py-2 rounded-lg border border-gray-600 focus:outline-none focus:ring-2 focus:ring-purple-500"
        >
          <option value="stack">Stack (LIFO)</option>
          <option value="queue">Queue (FIFO)</option>
          <option value="linkedlist">Linked List</option>
        </select>
      </div>

      {/* Input Field & Action Buttons */}
      <div className="flex items-center gap-3">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              if (dsType === 'stack') handlePush();
              if (dsType === 'queue') handleEnqueue();
              if (dsType === 'linkedlist') handleInsert();
            }
          }}
          placeholder="Enter a value..."
          maxLength="4"
          className="bg-gray-700 text-white px-4 py-2 rounded-lg border border-gray-600 focus:outline-none focus:ring-2 focus:ring-purple-500 w-36"
        />

        {/* Stack Buttons */}
        {dsType === 'stack' && (
          <>
            <button onClick={handlePush} className="px-6 py-2 bg-purple-600 hover:bg-purple-500 text-white font-semibold rounded-lg transition-colors shadow-md">Push</button>
            <button onClick={handlePop} className="px-6 py-2 bg-red-600 hover:bg-red-500 text-white font-semibold rounded-lg transition-colors shadow-md">Pop</button>
          </>
        )}

        {/* Queue Buttons */}
        {dsType === 'queue' && (
          <>
            <button onClick={handleEnqueue} className="px-6 py-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-lg transition-colors shadow-md">Enqueue</button>
            <button onClick={handleDequeue} className="px-6 py-2 bg-red-600 hover:bg-red-500 text-white font-semibold rounded-lg transition-colors shadow-md">Dequeue</button>
          </>
        )}
        
        {/* Linked List Buttons */}
        {dsType === 'linkedlist' && (
          <>
            <button onClick={handleInsert} className="px-6 py-2 bg-green-600 hover:bg-green-500 text-white font-semibold rounded-lg transition-colors shadow-md">Insert</button>
            <button onClick={handleDelete} className="px-6 py-2 bg-red-600 hover:bg-red-500 text-white font-semibold rounded-lg transition-colors shadow-md">Delete</button>
          </>
        )}
      </div>
    </div>
  );
}