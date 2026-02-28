import React from 'react'

const TaskReport = ({data}) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 mt-10 gap-5">
      <div className="backdrop-blur-lg bg-blue-500/20 border border-blue-500/30 rounded-2xl p-8 shadow-lg hover:bg-blue-500/30 transition-all">
        <h2 className="text-5xl font-bold text-blue-300">{data?.taskSummary?.newTask ?? 0}</h2>
        <h3 className="text-2xl mt-2 font-medium text-blue-100">New Tasks</h3>
      </div>
      <div className="backdrop-blur-lg bg-orange-500/20 border border-orange-500/30 rounded-2xl p-8 shadow-lg hover:bg-orange-500/30 transition-all">
        <h2 className="text-5xl font-bold text-orange-300">{data?.taskSummary?.active ?? 0}</h2>
        <h3 className="text-2xl mt-2 font-medium text-orange-100">Active Tasks</h3>
      </div>
      <div className="backdrop-blur-lg bg-green-500/20 border border-green-500/30 rounded-2xl p-8 shadow-lg hover:bg-green-500/30 transition-all">
        <h2 className="text-5xl font-bold text-green-300">{data?.taskSummary?.completed ?? 0}</h2>
        <h3 className="text-2xl mt-2 font-medium text-green-100">Completed</h3>
      </div>
      <div className="backdrop-blur-lg bg-red-500/20 border border-red-500/30 rounded-2xl p-8 shadow-lg hover:bg-red-500/30 transition-all">
        <h2 className="text-5xl font-bold text-red-300">{data?.taskSummary?.failed ?? 0}</h2>
        <h3 className="text-2xl mt-2 font-medium text-red-100">Failed</h3>
      </div>
    </div>
  );
}

export default TaskReport
