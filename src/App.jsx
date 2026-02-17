import { useState} from 'react';

import HomePage from './pages/HomePage';

function App() {
  const [darkMode, setDarkMode] = useState(false); // 1. Dark mode state

  return (
    
    <HomePage darkMode={darkMode}
    setDarkMode={setDarkMode} />
    
    
  );
}


  // return (
//     // 2. Wrap everything in a div that applies the 'dark' class
//     <div className={darkMode ? 'dark' : ''}>
      
//       {/* Background Container */}
//       <div className="min-h-screen min-w-min bg-slate-100 dark:bg-slate-900 flex flex-col items-center py-10 px-4 transition-colors duration-300">
//        <div className="flex dark:bg-slate-800 rounded-2xl mb-3 py-1"> 
//         {/* Dark Mode Toggle Button */}
//         <button 
//           onClick={() => setDarkMode(!darkMode)}
//           className="mb-2 px-2 py-2 rounded-4xl bg-white dark:bg-slate-800 shadow-md text-sm font-bold text-slate-600 dark:text-slate-200 hover:scale-105 transition-all w-10 flex-none"
//         >
//           {darkMode ? '☀️' : '🌙'}
//         </button>

//           <h1 className="text-3xl font-extrabold text-slate-800 dark:text-white mb-6 text-center w-100 flex-auto">
//             My Tasks
//           </h1>
//           </div>
//         {/* Main Card */}
//         <div className="max-w-300 w-full bg-white dark:bg-slate-800 shadow-xl rounded-2xl p-6 border border-slate-200 dark:border-slate-700">

//           {/* Input Area */}
//           <form 
//             onSubmit={(e) => {
//               e.preventDefault();
//               addTask();
//             }}
//             className="flex flex-col gap-2 mb-8"
//           >
//             <input 
//               type="text" 
//               value={titleInput}
//               onChange={(e) => setTitleInput(e.target.value)}
//               placeholder="Title"
//               ref={input1Ref}
//               onKeyDown={(e) => handleKeyDown(e, 0)}
//               className="flex-1 px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 dark:bg-slate-700 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all bold"
//             />
//             <input 
//               type="text" 
//               value={taskInput}
//               onChange={(e) => setTaskInput(e.target.value)}
//               placeholder="Description"
//               ref={input2Ref}
//               onKeyDown={(e) => handleKeyDown(e, 1)}
//               className="flex-1 px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 dark:bg-slate-700 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all"
//             />
//             <button 
              
//               className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-4 py-2 rounded-lg transition-colors"
//             >
//               Add
//             </button>
//           </form>

//           {/* List Area */}
//           <ul className="space-y-3">
//             {tasks.map((task) => (
//               <li 
//                 key={task.id} 
//                 className="flex justify-between p-4 bg-slate-50 dark:bg-slate-700/50 rounded-xl border border-slate-100 dark:border-slate-600 hover:shadow-md transition-shadow"
//               >
//                 <span className={`${ task.completed 
//                   ? "line-through text-gray-400 opacity-50 text-wrap" 
//                   : "text-gray-700 dark:text-slate-200 font-medium text-wrap"
//                 }`  }>
//                   <h2 className="font-extrabold">

//                   {task.title}<br />
//                   </h2>
//                   {task.text}
//                 </span>

//                 <div className="flex gap-4">
//                   <button 
//                     onClick={() => toggleComplete(task.id)} 
//                     className="text-green-500 hover:text-green-400 transition-colors text-xl"
//                   >✓</button>
//                   <button 
//                     onClick={() => deleteTask(task.id)} 
//                     className="text-slate-400 dark:text-slate-500 hover:text-red-500 transition-colors"
//                   >✕</button>
//                 </div>
//               </li>
//             ))}
//           </ul>

//           {/* Clear All Section */}
// {tasks.length > 0 && (
//             <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-700 flex justify-end">
//               <button 
//                 onClick={clearAll}
//                 className="text-sm font-semibold text-slate-500 dark:text-slate-400 hover:text-red-600 transition-colors"
//               >
//                 Clear All Tasks
//               </button>
//             </div>
//           )}

//           {tasks.length === 0 && (
//             <p className="mt-6 text-center text-slate-400 dark:text-slate-500 text-sm italic">
//               You haven't any task. Relax! ☕️
//             </p>
//           )}

//         </div>
//       </div>
//       <article className="text-ptetty mb-15">mmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmm</article>
//     </div>
  


export default App;
// import { useState } from 'react';
// import initialTasks from './tasks.json';

// function App() {
//   const [tasks, setTasks] = useState(initialTasks);
//   const [taskInput, setTaskInput] = useState('');

//   const addTask = () => {
//     if (taskInput.trim() === '') return;
//     const newTask = { id: Date.now(), text: taskInput, completed: false };
//     setTasks([newTask, ...tasks]);
//     setTaskInput('');
//   };
// const toggleComplete = (id) => {
//   setTasks(tasks.map(task => 
//     // If the ID matches, create a new object with the 'completed' value flipped
//     task.id === id ? { ...task, completed: !task.completed } : task
//   ));
// };

//   const deleteTask = (id) => {
//   // We use .filter to keep every task EXCEPT the one we clicked
//   const updatedTasks = tasks.filter(task => task.id !== id);
//   setTasks(updatedTasks);
// };

// const clearAll = () => {
//   // To clear everything, we just set the state to an empty array
//   setTasks([]);
// };

//   return (
//     // This div creates the gray background and centers the card
//     <div className="min-h-screen bg-slate-100 flex flex-col items-center py-10 px-4">
      
//       <div className="min-w-md max-w-max w-full bg-white shadow-xl rounded-2xl p-6 border border-slate-200 ">
//         <h1 className="text-3xl font-extrabold text-slate-800 mb-6 text-center">
//           My Tasks
//         </h1>

//         {/* Input Area */}
//         <form 
//         onSubmit={(e) => {
//           e.preventDefault();
//           addTask();
//         }}
//         className="flex gap-2 mb-8">
//           <input 
//             type="text" 
//             value={taskInput}
//             onChange={(e) => setTaskInput(e.target.value)}
//             placeholder="What needs to be done?"
//             className="flex-1 px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
//           />
//           <button 
//             type="submit"
//             className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-4 py-2 rounded-lg transition-colors"
//           >
//             Add
//           </button>
//         </form>

//         {/* List Area */}
//         <ul className="space-y-3">
//           {tasks.map((task) => (
//             <li key={task.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-100 hover:shadow-md transition-shadow">

//                   <span className={ task.completed ? "line-through text-gray-400" : "text-gray-700  break-word flex-1"}>
//                 {task.text}
//               </span>
//                 <div className="flex gap-4">
//              <button 
//   onClick={() => toggleComplete(task.id)} 
//   className=" text-green-500 hover:text-green-300 transition-colors"
// >✓
//   </button>
//              <button 
//   onClick={() => deleteTask(task.id)} 
//   className=" text-slate-400 hover:text-red-500 transition-colors"
// >
//   ✕
// </button>
//   </div>
//             </li>
//              ))}
//         </ul>

//         {/* --- THE CLEAR ALL SECTION --- */}
//         {tasks.length > 0 && (
//           <div className="mt-6 pt-4 border-t border-slate-100 flex justify-end">
//             <button 
//               onClick={clearAll}
//               className="text-sm font-semibold text-slate-500 hover:text-red-600 transition-colors flex items-center gap-1"
//             >
//               Clear All Tasks
//             </button>
//           </div>
//         )}

//         {tasks.length === 0 && (
//           <p className="mt-6 text-center text-slate-400 text-sm italic">
//             Your haven't any task. Relax! ☕
//           </p>
//         )}

//         </div>
//       </div>
//   );
// }

// export default App;