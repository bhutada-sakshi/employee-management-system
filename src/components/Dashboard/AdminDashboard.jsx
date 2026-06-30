import React from 'react'
import Header from '../other/Header'
import CreateTask from '../other/CreateTask'
import ALLTask from '../other/ALLTask'

const AdminDashboard = (props) => {
  return (
    <div className='h-screen w-full p-7'>
        <Header changeUser={props.changeUser}/>
        <CreateTask/>
        <ALLTask/>
    </div>
  )
}

export default AdminDashboard