import React, { useContext, useState } from 'react'
import { AuthContext } from "../../context/AuthContext";

export const CreateTask = () => {

  const [userData,setUserData] = useContext(AuthContext);
  

  const [taskTitle, setTaskTitle] = useState("")
  const [taskDescription, setTaskDescription] = useState("")
  const [taskDate, setTaskDate] = useState("")
  const [taskCategory, setTaskCategory] = useState("")
  const [taskAssignTo, setTaskAssignTo] = useState("")



  const handleSubmit = (e) => {
    e.preventDefault();

    const task = {
      title: taskTitle,
      description: taskDescription,
      date: taskDate,
      category: taskCategory,
      active: false,
      newTask: true,
      failed: false,
      completed: false,
    }

    const data = [...userData.employees]

    data.forEach(function (el) {
      if (taskAssignTo == el.firstName) {
        el.tasks.push(task)
        el.taskSummary.newTask = el.taskSummary.newTask + 1
      }
    })

    setUserData({ employees: data })
    localStorage.setItem('employees', JSON.stringify(data))

    setTaskTitle("");
    setTaskDescription("");
    setTaskDate("");
    setTaskCategory("");
    setTaskAssignTo("");
  }

  return (
    <div className="backdrop-blur-md bg-white/5 border border-white/10 p-8 rounded-3xl shadow-xl mt-8">
      <form onSubmit={handleSubmit}>
        <div className="flex flex-col lg:flex-row gap-10">
          <div className="flex-1 space-y-6">
            <div>
              <label className="text-sm font-bold text-white/60 uppercase tracking-widest mb-2 block">Task Title</label>
              <input 
                value={taskTitle} 
                onChange={(e) => setTaskTitle(e.target.value)}
                className="w-full h-12 px-5 bg-white/10 border border-white/20 rounded-2xl outline-none text-white focus:bg-white/20 focus:border-emerald-500 transition-all placeholder-white/30"
                type="text"
                placeholder="Finish project documentation"
              />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="text-sm font-bold text-white/60 uppercase tracking-widest mb-2 block">Date</label>
                <input 
                  value={taskDate} 
                  onChange={(e) => setTaskDate(e.target.value)}
                  className="w-full h-12 px-5 bg-white/10 border border-white/20 rounded-2xl outline-none text-white focus:bg-white/20 focus:border-emerald-500 transition-all"
                  type="date"
                />
              </div>
              <div>
                <label className="text-sm font-bold text-white/60 uppercase tracking-widest mb-2 block">Assign To</label>
                <input 
                  value={taskAssignTo} 
                  onChange={(e) => setTaskAssignTo(e.target.value)}
                  className="w-full h-12 px-5 bg-white/10 border border-white/20 rounded-2xl outline-none text-white focus:bg-white/20 focus:border-emerald-500 transition-all placeholder-white/30"
                  type="text"
                  placeholder="Employee Name"
                />
              </div>
            </div>

            <div>
              <label className="text-sm font-bold text-white/60 uppercase tracking-widest mb-2 block">Category</label>
              <input 
                value={taskCategory} 
                onChange={(e) => setTaskCategory(e.target.value)}
                className="w-full h-12 px-5 bg-white/10 border border-white/20 rounded-2xl outline-none text-white focus:bg-white/20 focus:border-emerald-500 transition-all placeholder-white/30"
                type="text"
                placeholder="Development, Design, etc."
              />
            </div>

            <button className="w-full py-4 bg-linear-to-r from-emerald-500 to-teal-600 text-white font-bold text-lg rounded-2xl shadow-lg shadow-emerald-500/20 hover:brightness-110 active:scale-95 transition-all cursor-pointer">
              Create New Task
            </button>
          </div>

          <div className="flex-1">
            <label className="text-sm font-bold text-white/60 uppercase tracking-widest mb-2 block">Description</label>
            <textarea 
              value={taskDescription} 
              onChange={(e) => setTaskDescription(e.target.value)}
              className="w-full min-h-[300px] p-5 bg-white/10 border border-white/20 rounded-3xl outline-none text-white focus:bg-white/20 focus:border-emerald-500 transition-all placeholder-white/30 resize-none"
              placeholder="Provide detailed instructions for the task..."
            ></textarea>
          </div>
        </div>
      </form>
    </div>
  )
}
