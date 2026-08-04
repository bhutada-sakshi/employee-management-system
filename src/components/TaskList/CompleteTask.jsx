const CompleteTask = ({ data }) => {
  return (
    <div className='flex-shrink-0 h-full w-[300px] p-5 bg-blue-400 rounded-xl flex flex-col justify-between'>
      <div>
        <div className='flex justify-between items-center'>
          <h3 className='bg-red-600 px-3 py-1 text-sm rounded text-white font-medium'>{data?.category}</h3>
          <h4 className='text-sm text-gray-800 font-medium'>{data?.taskDate}</h4>
        </div> 
        <h2 className='mt-5 text-2xl font-semibold text-gray-900'>{data?.taskTitle}</h2>
        <p className='text-sm mt-2 text-gray-800'>
          {data?.taskDescription}
        </p>
      </div>
      <div className='mt-4'>
        <button disabled className='w-full bg-blue-700 text-white font-medium py-2 text-sm rounded opacity-90 cursor-default shadow-sm'>
          ✓ Completed
        </button>
      </div>
    </div>
  )
}

export default CompleteTask