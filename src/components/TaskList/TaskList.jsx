import { useContext } from 'react'
import { AuthContext } from '../../context/AuthContext'
import AcceptTask from './AcceptTask'
import NewTask from './NewTask'
import CompleteTask from './CompleteTask'
import FailedTask from './FailedTask'

const TaskList = ({ data }) => {
  const [userData, setUserData] = useContext(AuthContext)

  const updateTaskStatus = (taskIdx, action) => {
    if (!data || !userData) return

    const updatedUserData = userData.map((employee) => {
      if (employee.id === data.id || employee.email === data.email) {
        const updatedTasks = [...employee.tasks]
        const task = { ...updatedTasks[taskIdx] }
        const taskNumbers = { ...employee.taskNumbers }

        if (action === 'accept' && task.newTask) {
          task.newTask = false
          task.active = true
          taskNumbers.newTask = Math.max(0, (taskNumbers.newTask || 0) - 1)
          taskNumbers.active = (taskNumbers.active || 0) + 1
        } else if (action === 'reject' && task.newTask) {
          task.newTask = false
          task.failed = true
          taskNumbers.newTask = Math.max(0, (taskNumbers.newTask || 0) - 1)
          taskNumbers.failed = (taskNumbers.failed || 0) + 1
        } else if (action === 'complete' && task.active) {
          task.active = false
          task.completed = true
          taskNumbers.active = Math.max(0, (taskNumbers.active || 0) - 1)
          taskNumbers.completed = (taskNumbers.completed || 0) + 1
        } else if (action === 'fail' && task.active) {
          task.active = false
          task.failed = true
          taskNumbers.active = Math.max(0, (taskNumbers.active || 0) - 1)
          taskNumbers.failed = (taskNumbers.failed || 0) + 1
        }

        updatedTasks[taskIdx] = task

        const updatedEmployee = {
          ...employee,
          tasks: updatedTasks,
          taskNumbers
        }

        // Sync loggedInUser in localStorage
        const loggedInUserStr = localStorage.getItem('loggedInUser')
        if (loggedInUserStr) {
          try {
            const loggedInUser = JSON.parse(loggedInUserStr)
            if (loggedInUser.role === 'employee') {
              localStorage.setItem(
                'loggedInUser',
                JSON.stringify({ role: 'employee', data: updatedEmployee })
              )
            }
          } catch (e) {
            console.error(e)
          }
        }

        return updatedEmployee
      }
      return employee
    })

    setUserData(updatedUserData)
    localStorage.setItem('employees', JSON.stringify(updatedUserData))
  }

  return (
    <div id='tasklist' className='flex h-[55%] overflow-x-auto items-center justify-start gap-5 flex-nowrap w-full py-5 mt-10'>
      {data?.tasks?.map((elem, idx) => {
        if (elem.newTask) {
          return (
            <NewTask
              key={idx}
              data={elem}
              onAccept={() => updateTaskStatus(idx, 'accept')}
              onReject={() => updateTaskStatus(idx, 'reject')}
            />
          )
        }
        if (elem.active) {
          return (
            <AcceptTask
              key={idx}
              data={elem}
              onComplete={() => updateTaskStatus(idx, 'complete')}
              onFail={() => updateTaskStatus(idx, 'fail')}
            />
          )
        }
        if (elem.completed) {
          return <CompleteTask key={idx} data={elem} />
        }
        if (elem.failed) {
          return <FailedTask key={idx} data={elem} />
        }
        return null
      })}
    </div>
  )
}

export default TaskList