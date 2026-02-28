import React from 'react'
import Header from '../DeshbordUI/Header'
import { CreateTask } from '../DeshbordUI/CreateTask';
import { AllTask } from '../DeshbordUI/AllTask';

const AdminDashbord = (props) => {
  return (
    <div className="min-h-screen p-10 w-full animate-in fade-in duration-700 bg-cover bg-center relative" style={{backgroundImage: "linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('/img2.jpg')"}}>
      <Header changeUser={props.changeUser} />
      <CreateTask />
      <AllTask />
    </div>
  );
}

export default AdminDashbord
