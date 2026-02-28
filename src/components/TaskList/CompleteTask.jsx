import React, { useContext } from 'react'
import { AuthContext } from '../../context/AuthContext'

const CompleteTask = ({employeeData, data}) => {

  const [userData, setUserData] = useContext(AuthContext)

  const handleDelete = () => {
    const updatedEmployees = userData.employees.map((emp) => {
      if (emp.email === employeeData.email) {
        emp.tasks = emp.tasks.filter((task) => task.title !== data.title)
        emp.taskSummary.completed -= 1
      }
      return emp
    })

    setUserData({ employees: updatedEmployees })
    localStorage.setItem('employees', JSON.stringify(updatedEmployees))
  }

  return (
    <div className="h-full w-[300px] p-6 shrink-0 backdrop-blur-md bg-green-500/10 border border-green-500/20 rounded-3xl shadow-xl transition-all">
      <div className="flex justify-between items-center mb-6">
        <span className="px-4 py-1.5 rounded-xl text-xs font-bold uppercase tracking-wider bg-green-500/30 text-green-200 border border-green-500/30">
          {data.category}
        </span>
        <span className="text-sm font-medium text-white/60">{data.date}</span>
      </div>
      <div className="flex items-center gap-2 mb-3">
        <h2 className="text-2xl font-bold text-white line-clamp-1">{data.title}</h2>
        <span className="text-green-400">✓</span>
      </div>
      <p className="text-white/70 text-sm leading-relaxed mb-8 line-clamp-3">
        {data.description}
      </p>
      <div className="mt-auto">
        <button 
          onClick={handleDelete} 
          className="w-full py-3 bg-linear-to-r from-gray-700 to-gray-800 text-white/90 font-bold rounded-2xl border border-white/10 hover:bg-red-500/80 hover:border-red-500 transition-all cursor-pointer shadow-lg"
        >
          Remove Record
        </button>
      </div>
    </div>
  );
}

export default CompleteTask
