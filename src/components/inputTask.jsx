import { useState, useEffect, useRef } from 'react';
import Spinner from './spinner';

const inputTask = () => {

  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [titleInput, setTitleInput] = useState('');
  const [taskInput, setTaskInput] = useState('');
  const [dateTime, setDateTime] = useState('');
//   const [darkMode, setDarkMode] = useState(false); // 1. Dark mode state

  const addTask = () => {
    if (taskInput.trim() === '') return;
    if (titleInput.trim() === '') return;
    if (dateTime.trim() === '') return;
    const newTask = { id: Date.now(),title: titleInput, text: taskInput, dateTime: dateTime, completed: false };
    setTasks([newTask, ...tasks]);
    setTaskInput('');
    setTitleInput('');
  };
  
  const toggleComplete = (id) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };
  
  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };
  
  const clearAll = () => {
    setTasks([]);
  };
  
  // const ArrowNavigationForm = () => {
  // 1. Create refs for the input elements
  const input1Ref = useRef(null);
  const input2Ref = useRef(null);


    // Store refs in an array for easier indexing
  const inputs = [input1Ref, input2Ref];

  const handleKeyDown = (event, index) => {
    // Prevent default browser behavior for arrow keys
    if (event.key.startsWith('Arrow')) {
      event.preventDefault();
    }

      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      const nextIndex = index + 1;
      if (nextIndex < inputs.length) {
        inputs[nextIndex].current.focus(); // Move focus to the next input
      }
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      const prevIndex = index - 1;
      if (prevIndex >= 0) {
        inputs[prevIndex].current.focus(); // Move focus to the previous input
      }
    }
    // }
  };

  useEffect(() => {
    const fetchTasks = async () => {
        const apiUrl = '/api/tasks'
try{
    const res = await fetch(apiUrl);
    const data = await res.json();
    setTasks(data);
}catch(error){
console.log("Error fetching data", error);
}finally {
    setLoading(false);
}

    }
    fetchTasks();
  }, [])

  return (
    
      <div className="max-w-300 w-full bg-white dark:bg-slate-800 shadow-xl rounded-2xl p-6 border border-slate-200 dark:border-slate-700">
        

          {/* Input Area */}
          <form 
            onSubmit={(e) => {
              e.preventDefault();
              addTask();
            }}
            className="flex flex-col gap-2 mb-8"
          >
            <input 
             id="input1"
              type="text" 
              value={titleInput}
              onChange={(e) => setTitleInput(e.target.value)}
              placeholder="Title"
              ref={input1Ref}
              onKeyDown={(e) => handleKeyDown(e, 0)}
              required
              className="flex-1 px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 dark:bg-slate-700 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all bold"
            />
            <input 
             id="input2"
              type="text" 
              value={taskInput}
              onChange={(e) => setTaskInput(e.target.value)}
              placeholder="Description"
              ref={input2Ref}
              onKeyDown={(e) => handleKeyDown(e, 1)}
              required
              className="flex-1 px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 dark:bg-slate-700 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all"
            />
              <input
        type="datetime-local"
        id="input3"
        // name="todo-datetime"
        value={dateTime}
        onChange={(e) => setDateTime(e.target.value)}
        className="block w-full rounded-md border border-gray-300 p-2.5 text-gray-900 shadow-sm 
        dark:bg-slate-700 dark:text-white
        focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
      />
            <button 
              
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-4 py-2 rounded-lg transition-colors">
              Add
            </button>
          </form>
          {loading? (
            <Spinner loading={loading} />
          ) : (
        <>
         
          {/* List Area */}
          <ul className="space-y-3">
            {tasks.map((task) => (
              <li 
                key={task.id} 
                className="flex justify-between p-4 bg-slate-50 dark:bg-slate-700/50 rounded-xl border border-slate-100 dark:border-slate-600 hover:shadow-md transition-shadow"
              >
                <span className={`${ task.completed 
                  ? "line-through text-gray-400 opacity-50 text-wrap" 
                  : "text-gray-700 dark:text-slate-200 font-medium text-wrap"
                }`  }>
                  <h2 className="font-extrabold">

                  {task.title}<br />
                  </h2>
                  <p>{task.text}</p>
                  <p>{task.dateTime}</p>
                </span>

                <div className="flex gap-4">
                  <button 
                    onClick={() => toggleComplete(task.id)} 
                    className="text-green-500 hover:text-green-400 transition-colors text-xl"
                  >✓</button>
                  <button 
                    onClick={() => deleteTask(task.id)} 
                    className="text-slate-400 dark:text-slate-500 hover:text-red-500 transition-colors"
                  >✕</button>
                </div>
              </li>
            ))}
          </ul>

          {/* Clear All Section */}
{tasks.length > 0 && (
            <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-700 flex justify-end">
              <button 
                onClick={clearAll}
                className="text-sm font-semibold text-slate-500 dark:text-slate-400 hover:text-red-600 transition-colors"
              >
                Clear All Tasks
              </button>
            </div>
          )}

          {tasks.length === 0 && (
            <p className="mt-6 text-center text-slate-400 dark:text-slate-500 text-sm italic">
              You haven't any task. Relax! ☕️
            </p>
          )}
        </>
        )}
        </div>
      
      
  )
}
export default inputTask