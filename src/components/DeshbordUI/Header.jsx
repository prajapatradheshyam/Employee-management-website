import React from 'react'
import TaskReport from './TaskReport';

const Header = (props) => {



  const logOutUser = () => {
    localStorage.setItem('loggedInUser', '');
    props.changeUser('')
    // window.location.reload(); 
    
  }


  return (
    <div className="backdrop-blur-md bg-white/5 border border-white/10 p-6 rounded-3xl shadow-xl">
      <div className="flex justify-between items-center">
        <h1 className="text-xl font-medium text-white/80">
          Welcome back,
          <br />
          <span className="text-4xl font-bold text-white tracking-tight">
            {props.data?.firstName || 'Admin'} <span className="animate-pulse">👋</span>
          </span>
        </h1>
        <button 
          onClick={logOutUser} 
          className="px-8 py-3 bg-linear-to-r from-red-500 to-rose-600 text-white font-bold rounded-2xl shadow-lg shadow-red-500/20 hover:brightness-110 active:scale-95 cursor-pointer transition-all"
        >
          Logout
        </button>
      </div>
    </div>
  );
}

export default Header
