import { useState } from 'react'
import { getDatabase, ref, set, push } from "firebase/database";
import './App.css'


function App() {

  const database = getDatabase()
  const [task, setTask] = useState("")
  const [allTask, setAllTask] = useState([])
  const [error, setError] = useState("")


  const handleChange = (e) => {
    setTask(e.target.value)

  }

  const handleClick = (e) => {
    e.preventDefault()
    if (task == "") {
      setError("Please Enter Your Task in This List")
    } else {
      const db = getDatabase();
      set(push(ref(db, "todo/")), {
        todoName:task
      });
    }
  }

  return (
    <>
      <div className='bg-blue-400/10'>
        <h1 className='mx-auto text-center font-bold text-5xl py-10 bg-green-500/70 leading-20'>To-Do Application</h1>
        <form className="max-w-sm mx-auto py-20">
          <div className="mb-5">
            <label htmlFor="email" className="block mb-2.5 text-sm font-medium text-heading">Task</label>
            <input onChange={handleChange} type="text" id="email" className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body" placeholder="Type Your Task" required />
            <p className='text-red-800'>{error}</p>
          </div>
          {/* <div className="mb-5">
            <label htmlFor="password" className="block mb-2.5 text-sm font-medium text-heading">Your password</label>
            <input type="password" id="password" className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body" placeholder="••••••••" required />
          </div>
          <label htmlFor="remember" className="flex items-center mb-5">
            <input id="remember" type="checkbox" defaultValue className="w-4 h-4 border border-default-medium rounded-xs bg-neutral-secondary-medium focus:ring-2 focus:ring-brand-soft" required />
            <p className="ms-2 text-sm font-medium text-heading select-none">I agree with the <a href="#" className="text-fg-brand hover:underline">terms and conditions</a>.</p>
          </label> */}
          <button onClick={handleClick} type="submit" className="text-white bg-green-500 box-border border border-transparent hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none">Submit</button>
          <ul className=' justify-center'>
            <li>{allTask}</li>
          </ul>
        </form>
      </div>


    </>
  )
}

export default App
