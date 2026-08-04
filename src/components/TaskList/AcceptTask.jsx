const AcceptTask = ({ data, onComplete, onFail }) => {
  return (
    <div className='flex-shrink-0 h-full w-[300px] p-5 bg-red-400 rounded-xl flex flex-col justify-between'>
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
      <div className='flex justify-between gap-2 mt-4'>
        <button
          onClick={onComplete}
          className='bg-green-600 hover:bg-green-700 text-white font-medium py-1.5 px-2 text-sm rounded cursor-pointer transition-colors w-1/2 shadow-sm'
        >
          Completed
        </button>
        <button
          onClick={onFail}
          className='bg-red-600 hover:bg-red-700 text-white font-medium py-1.5 px-2 text-sm rounded cursor-pointer transition-colors w-1/2 shadow-sm'
        >
          Failed
        </button>
      </div>
    </div>
  )
}

export default AcceptTask