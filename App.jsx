import React, { useContext, useEffect, useState } from 'react'
import Penal from './components/Auth/Penal'
import AdminDashboard from './components/Dashboard/AdminDashboard'
import EmployeeDashboard from './components/Dashboard/EmployeeDashboard'
import { AuthContext } from './context/AuthProvider'

function App() {

  const [user, setUser] = useState(null)
  const [loggedInUserData, setLogged] = useState(null)
  const authData = useContext(AuthContext)

  // ✅ Auto login
  useEffect(() => {
    const loggedInUser = localStorage.getItem('loggedInUser')

    if (loggedInUser) {
      const userData = JSON.parse(loggedInUser)
      setUser(userData)
    }
  }, [])

  // ✅ SYNC employee data with context (MOST IMPORTANT)
  useEffect(() => {
    if (user?.role === 'employee' && authData?.employees) {
      const updatedEmp = authData.employees.find(
        (e) => e.email === user.data.email
      )
      setLogged(updatedEmp)
    }
  }, [authData, user])

  // ✅ Login
  const handleLogin = (email, password) => {

    const admin = authData?.admin?.find(
      (a) => a.email === email && a.password === password
    )

    if (admin) {
      const adminData = { role: 'admin', data: admin }

      setUser(adminData)
      setLogged(null)

      localStorage.setItem('loggedInUser', JSON.stringify(adminData))
      return
    }

    const employee = authData?.employees?.find(
      (e) =>
        e.email?.toLowerCase() === email.toLowerCase() &&
        e.password === password
    )

    if (employee) {
      const empData = { role: 'employee', data: employee }

      setUser(empData)
      setLogged(employee)

      localStorage.setItem('loggedInUser', JSON.stringify(empData))
    } else {
      alert("Invalid Credentials")
    }
  }

  const handleLogout = () => {
    setUser(null)
    setLogged(null)
    localStorage.removeItem('loggedInUser')
  }

  return (
    <>
      {!user && <Penal handleLogin={handleLogin} />}

      {user?.role === 'admin' && (
        <AdminDashboard handleLogout={handleLogout} />
      )}

      {user?.role === 'employee' && (
        <EmployeeDashboard
          data={loggedInUserData}
          handleLogout={handleLogout}
        />
      )}
    </>
  )
}

export default App