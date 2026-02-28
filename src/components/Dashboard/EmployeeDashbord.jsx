import React from 'react'
import Header from '../DeshbordUI/Header'
import TaskReport from '../DeshbordUI/TaskReport'
import TaskList from '../TaskList/TaskList';

const EmployeeDashbord = (props) => {

  return (
    <div className="min-h-screen p-10 animate-in fade-in slide-in-from-bottom-4 duration-700 bg-cover bg-center bg-fixed" style={{backgroundImage: "linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('/img3.jpg')"}}>
      <Header changeUser={props.changeUser} data={props.data}/>
      <TaskReport data={props.data}/>
      <TaskList data={props.data}/>
    </div>
  );
}

export default EmployeeDashbord
