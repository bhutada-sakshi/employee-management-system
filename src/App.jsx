import { useState, useContext } from 'react'
import Login from './components/Auth/Login'
import EmployeeDashboard from './components/Dashboard/EmployeeDashboard'
import AdminDashboard from './components/Dashboard/AdminDashboard'
import { AuthContext } from './context/AuthContext'

const App = () => {
  const [user, setUser] = useState(() => {
    const loggedInUser = localStorage.getItem('loggedInUser')
    if (loggedInUser) {
      try {
        const parsed = JSON.parse(loggedInUser)
        return parsed.role || null
      } catch {
        return null
      }
    }
    return null
  })

  const [loggedInUserData, setloggedInUserData] = useState(() => {
    const loggedInUser = localStorage.getItem('loggedInUser')
    if (loggedInUser) {
      try {
        const parsed = JSON.parse(loggedInUser)
        return parsed.data || null
      } catch {
        return null
      }
    }
    return null
  })

  const [userData] = useContext(AuthContext)

  // Derive current employee data from AuthContext to stay updated when tasks change
  const currentEmployee = user === 'employee' && loggedInUserData && userData
    ? (userData.find((e) => e.id === loggedInUserData.id || e.email === loggedInUserData.email) || loggedInUserData)
    : loggedInUserData

  const handleLogin = (email, password) => {
    if (email === 'admin@me.com' && password === '123') {
      setUser('admin')
      localStorage.setItem('loggedInUser', JSON.stringify({ role: 'admin' }))
    } else if (userData) {
      const employee = userData.find((e) => e.email === email && e.password === password)

      if (employee) {
        setUser('employee')
        setloggedInUserData(employee)
        localStorage.setItem('loggedInUser', JSON.stringify({ role: 'employee', data: employee }))
      } else {
        alert('Invalid Credentials')
      }
    }
  }

  return (
    <>
      {!user ? <Login handleLogin={handleLogin} /> : null}
      {user === 'admin' ? (
        <AdminDashboard changeUser={setUser} />
      ) : user === 'employee' ? (
        <EmployeeDashboard changeUser={setUser} data={currentEmployee} />
      ) : null}
    </>
  )
}

export default App