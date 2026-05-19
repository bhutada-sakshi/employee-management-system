import React from 'react'

const TaskList = ({data}) => {
  return (
    <div id='tasklist' className=' flex h-[55%] overflow-x-auto items-center justify-start gap-5 flex-nowrap w-full py-5 mt-10'>
       <div className='flex-shrink-0 h-full w-[300px] p-5 bg-red-400 rounded-xl'>
          <div className='flex justify-between items-center'>
            <h3 className='bg-red-600 px-3 py-1'>High</h3>
            <h4>20 feb 2024</h4>
          </div> 
          <h2 className='mt-5 text-2xl font semibold'>Make a youtube video</h2>
          <p className='text-sm mt-2'>
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Mollitia nisi sunt, cupiditate numquam explicabo architecto.
          </p>
       </div>
       <div className='flex-shrink-0 h-full w-[300px] p-5 bg-green-400 rounded-xl'>
          <div className='flex justify-between items-center'>
            <h3 className='bg-red-600 px-3 py-1'>High</h3>
            <h4>20 feb 2024</h4>
          </div> 
          <h2 className='mt-5 text-2xl font semibold'>Make a youtube video</h2>
          <p className='text-sm mt-2'>
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Mollitia nisi sunt, cupiditate numquam explicabo architecto.
          </p>
       </div>
       <div className='flex-shrink-0 h-full w-[300px] p-5 bg-blue-400 rounded-xl'>
          <div className='flex justify-between items-center'>
            <h3 className='bg-red-600 px-3 py-1'>High</h3>
            <h4>20 feb 2024</h4>
          </div> 
          <h2 className='mt-5 text-2xl font semibold'>Make a youtube video</h2>
          <p className='text-sm mt-2'>
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Mollitia nisi sunt, cupiditate numquam explicabo architecto.
          </p>
       </div>
       <div className='flex-shrink-0 h-full w-[300px] p-5 bg-yellow-400 rounded-xl'>
          <div className='flex justify-between items-center'>
            <h3 className='bg-red-600 px-3 py-1'>High</h3>
            <h4>20 feb 2024</h4>
          </div> 
          <h2 className='mt-5 text-2xl font semibold'>Make a youtube video</h2>
          <p className='text-sm mt-2'>
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Mollitia nisi sunt, cupiditate numquam explicabo architecto.
          </p>
       </div>
    </div>
  )
}

export default TaskList
