const Header = (props) => {
  const username = props.data?.firstName || 'Admin'

  const logOutUser = () => {
    localStorage.setItem('loggedInUser', '')
    if (props.changeUser) {
      props.changeUser('')
    }
  }

  return (
    <div className='flex items-end justify-between'>
      <h1 className='text-2xl font-medium'>
        Hello <br /> <span className='text-3xl font-semibold'>{username} 👋</span>
      </h1>
      <button onClick={logOutUser} className='bg-red-600 text-lg font-medium text-white px-5 py-2 rounded-sm cursor-pointer hover:bg-red-700 transition-colors'>
        Log Out
      </button>
    </div>
  )
}

export default Header