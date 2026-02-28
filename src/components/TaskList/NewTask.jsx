import React, { useContext } from 'react'
import { AuthContext } from '../../context/AuthContext'

const NewTask = ({employeeData, data}) => {

  const [userData, setUserData] = useContext(AuthContext)

  const handleAccept = () => {
    const updatedEmployees = userData.employees.map((emp) => {
      if (emp.email === employeeData.email) {
        emp.tasks = emp.tasks.map((task) => {
          if (task.title === data.title) {
            return { ...task, newTask: false, active: true }
          }
          return task
        })
        emp.taskSummary.newTask -= 1
        emp.taskSummary.active += 1
      }
      return emp
    })

    setUserData({ employees: updatedEmployees })
    localStorage.setItem('employees', JSON.stringify(updatedEmployees))
  }

  return (
    <div className="h-full w-[300px] p-6 shrink-0 backdrop-blur-md bg-white/10 border border-white/20 rounded-3xl shadow-xl hover:bg-white/15 transition-all">
      <div className="flex justify-between items-center mb-6">
        <span className="px-4 py-1.5 rounded-xl text-xs font-bold uppercase tracking-wider bg-violet-500/30 text-violet-200 border border-violet-500/30">
          {data.category}
        </span>
        <span className="text-sm font-medium text-white/60">{data.date}</span>
      </div>
      <h2 className="text-2xl font-bold text-white mb-3 line-clamp-1">{data.title}</h2>
      <p className="text-white/70 text-sm leading-relaxed mb-8 line-clamp-3">
        {data.description}
      </p>
      <div className="mt-auto">
        <button 
          onClick={handleAccept} 
          className="w-full py-3 bg-linear-to-r from-emerald-500 to-teal-500 text-white font-bold rounded-2xl shadow-lg shadow-emerald-500/20 hover:brightness-110 active:scale-95 cursor-pointer transition-all"
        >
          Accept Task
        </button>
      </div>
    </div>
  );
}

export default NewTask
