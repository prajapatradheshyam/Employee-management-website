import React, { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";

export const AllTask = () => {
  const [userData] = useContext(AuthContext);

  return (
    <div className="backdrop-blur-md bg-white/5 border border-white/10 p-8 rounded-3xl shadow-xl mt-8">
      <div className="grid grid-cols-5 gap-4 px-6 py-4 border-b border-white/10 mb-4 items-center">
        <h2 className="text-sm font-bold text-white/50 uppercase tracking-widest">Employee</h2>
        <h3 className="text-sm font-bold text-white/50 uppercase tracking-widest">New</h3>
        <h3 className="text-sm font-bold uppercase tracking-widest text-yellow-300/80">Active</h3>
        <h3 className="text-sm font-bold uppercase tracking-widest text-emerald-400/80">Done</h3>
        <h3 className="text-sm font-bold uppercase tracking-widest text-rose-500/80">Failed</h3>
      </div>
      
      <div id="All_t" className="space-y-3 max-h-[400px] overflow-auto pr-2">
        {(userData?.employees || []).map(function (el, idx) {
          return (
            <div 
              key={idx} 
              className="grid grid-cols-5 gap-4 px-6 py-5 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-all items-center"
            >
              <h2 className="text-lg font-bold text-white">{el.firstName}</h2>
              <h3 className="text-xl font-bold text-orange-400">{el.taskSummary.newTask}</h3>
              <h3 className="text-xl font-bold text-yellow-300">{el.taskSummary.active}</h3>
              <h3 className="text-xl font-bold text-emerald-400">{el.taskSummary.completed}</h3>
              <h3 className="text-xl font-bold text-rose-500">{el.taskSummary.failed}</h3>
            </div>
          );
        })}
      </div>
    </div>
  );
};
