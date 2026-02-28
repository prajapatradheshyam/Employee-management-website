import React, { useContext } from 'react'
import { AuthContext } from '../../context/AuthContext'

const AcceptTask = ({employeeData, data}) => {

  const [userData, setUserData] = useContext(AuthContext)

  const handleComplete = () => {
    const updatedEmployees = userData.employees.map((emp) => {
      if (emp.email === employeeData.email) {
        emp.tasks = emp.tasks.map((task) => {
          if (task.title === data.title) {
            return { ...task, active: false, completed: true }
          }
          return task
        })
        emp.taskSummary.active -= 1
        emp.taskSummary.completed += 1
      }
      return emp
    })

    setUserData({ employees: updatedEmployees })
    localStorage.setItem('employees', JSON.stringify(updatedEmployees))
  }

  const handleFailed = () => {
    const updatedEmployees = userData.employees.map((emp) => {
      if (emp.email === employeeData.email) {
        emp.tasks = emp.tasks.map((task) => {
          if (task.title === data.title) {
            return { ...task, active: false, failed: true }
          }
          return task
        })
        emp.taskSummary.active -= 1
        emp.taskSummary.failed += 1
      }
      return emp
    })

    setUserData({ employees: updatedEmployees })
    localStorage.setItem('employees', JSON.stringify(updatedEmployees))
  }

  return (
    <div className="h-full w-[300px] p-6 shrink-0 backdrop-blur-md bg-white/10 border border-white/20 rounded-3xl shadow-xl hover:bg-white/15 transition-all">
      <div className="flex justify-between items-center mb-6">
        <span className="px-4 py-1.5 rounded-xl text-xs font-bold uppercase tracking-wider bg-orange-500/30 text-orange-200 border border-orange-500/30">
          {data.category}
        </span>
        <span className="text-sm font-medium text-white/60">{data.date}</span>
      </div>
      <h2 className="text-2xl font-bold text-white mb-3 line-clamp-1">{data.title}</h2>
      <p className="text-white/70 text-sm leading-relaxed mb-8 line-clamp-3">
        {data.description}
      </p>
      <div className="flex gap-3 mt-auto">
        <button 
          onClick={handleComplete} 
          className="flex-1 py-2.5 bg-linear-to-r from-green-500 to-emerald-600 text-white text-sm font-bold rounded-xl shadow-lg hover:brightness-110 active:scale-95 cursor-pointer transition-all"
        >
          Complete
        </button>
        <button 
          onClick={handleFailed} 
          className="flex-1 py-2.5 bg-linear-to-r from-rose-500 to-red-600 text-white text-sm font-bold rounded-xl shadow-lg hover:brightness-110 active:scale-95 cursor-pointer transition-all"
        >
          Failed
        </button>
      </div>
    </div>
  );
}

export default AcceptTask
