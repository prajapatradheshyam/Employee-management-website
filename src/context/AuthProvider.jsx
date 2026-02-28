import React, { useEffect, useState } from 'react'
import { getLocalStorage, setLocalStorage } from '../utils/localStorage'
import { AuthContext } from './AuthContext'

const AuthProvider = ({children}) => {

  const [userData, setUserData] = useState(null)

  useEffect(()=>{
    if (!localStorage.getItem('employees') || !localStorage.getItem('admin')) {
      setLocalStorage()
    }
    const { employees } = getLocalStorage();
    setUserData({ employees });
  },[])

  return (
    <div>
      <AuthContext.Provider value={[userData,setUserData]}>
        {children}
      </AuthContext.Provider>
    </div>
  );
}

export default AuthProvider
