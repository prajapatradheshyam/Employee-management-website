import React, { useContext, useState, useEffect } from 'react'
import Login from './components/Auth/Login'
import EmployeeDashbord from './components/Dashboard/EmployeeDashbord'
import AdminDashbord from './components/Dashboard/AdminDashbord'
import { AuthContext } from './context/AuthContext'
  


const App = () => {
  // localStorage.clear()

  const [user, setUser] = useState(null)
  const [loggedInUserData, setLoggedInUserData] = useState(null)
  const [userData] = useContext(AuthContext)

    useEffect(() => {
    const storedUser = localStorage.getItem('loggedInUser');
    if(storedUser){
      const userObj = JSON.parse(storedUser)
      setUser(userObj.role)
      setLoggedInUserData(userObj.data)
    } 
  }, [])

  useEffect(() => {
    if (user === 'employee' && loggedInUserData && userData) {
      const updatedEmployee = userData.employees.find(e => e.email === loggedInUserData.email)
      if (updatedEmployee && JSON.stringify(updatedEmployee) !== JSON.stringify(loggedInUserData)) {
        setLoggedInUserData(updatedEmployee)
      }
    }
  }, [userData, user, loggedInUserData])

  const handleLogin = (email,password)=>{
    if(email=='admin@me.com' && password=='123'){
      setUser('admin')
      localStorage.setItem('loggedInUser', JSON.stringify({ role:'admin'}))
    }else if(userData){
      const employee = userData.employees.find((e)=>email == e.email && e.password == password)
      if(employee){
      setUser('employee')
      setLoggedInUserData(employee)
      localStorage.setItem('loggedInUser', JSON.stringify({ role:'employee', data:employee}))
      }
    }
    else{
      alert(" Invalid ")
    }
  }

  return (
    <div className="min-h-screen text-white">
      {!user ? <Login handleLogin={handleLogin} /> : ""}
      {user == "admin" ? (
        <AdminDashbord changeUser={setUser} />
      ) : user == "employee" ? (
        <EmployeeDashbord changeUser={setUser} data={loggedInUserData} />
      ) : null}
    </div>
  );
}

export default App
