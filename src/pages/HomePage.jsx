
import InputTask from '../components/inputTask';
import Hero from '../components/hero';

const HomePage = ({darkMode, setDarkMode}) => {

  return (
    <>
    <div className={darkMode ? 'dark' : ''}>
        <div className="min-h-screen min-w-min bg-slate-100 dark:bg-slate-900 flex flex-col items-center py-10 px-4 transition-colors duration-300">
    <Hero 
    darkMode={darkMode}
    setDarkMode={setDarkMode}
    />
    <InputTask />
    </div>
    </div>
    </>
  )
}
export default HomePage