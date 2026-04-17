import React from 'react'

function App() {
  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 via-white to-indigo-100 flex items-center justify-center p-4">
      <div className="text-center animate-in fade-in zoom-in duration-1000">
        <h1 className="text-6xl md:text-9xl font-black text-blue-700 tracking-tighter mb-6 drop-shadow-xl" translate="no">
          <span className="bg-clip-text text-transparent bg-linear-to-r from-blue-600 to-indigo-800">
            내 첫번째 아이디어 연습
          </span>
        </h1>
        <div className="h-2 w-32 bg-blue-500 mx-auto rounded-full shadow-sm"></div>
        <p className="mt-8 text-blue-600/70 text-xl font-semibold tracking-wide uppercase">
          Your First Brilliant Step
        </p>
      </div>
    </div>
  )
}

export default App
