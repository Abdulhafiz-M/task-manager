// import { useState} from 'react';

const hero = ({darkMode, setDarkMode}) => {
//   const [darkMode, setDarkMode] = useState(false); // 1. Dark mode state

  return (
     <div className="flex dark:bg-slate-800 rounded-2xl mb-3 py-1"> 
        {/* Dark Mode Toggle Button */}
        <button 
          onClick={() => setDarkMode(!darkMode)}
          className="mb-2 px-2 py-2 rounded-4xl bg-white dark:bg-slate-800 shadow-md text-sm font-bold text-slate-600 dark:text-slate-200 hover:scale-105 transition-all w-10 flex-none"
        >
          {darkMode ? '☀️' : '🌙'}
        </button>

          <h1 className="text-3xl font-extrabold text-slate-800 dark:text-white mb-6 text-center w-100 flex-auto">
            My Tasks
          </h1>
          </div>
      
  )
}
export default hero