import React from 'react'

const AdminHeader = () => {
  return (
    <div className='flex justify-between items-center bg-cyan-900 h-20'>
     
     <div className='flex items-center '>
         <img className='h-20' src="https://img.freepik.com/free-vector/gradient-bookstore-logo_23-2149332421.jpg" alt="" />
        <h1 className='text-indigo-100' >Bookstore</h1>
       
     </div>
      <h1 className='text-3xl font-bold text-indigo-100'>Welcome Admin</h1>

      <button className=' cursor-pointer bg-white text-black font-bold p-2 rounded border hover:bg-black hover:text-white  me-4' >Logout</button>

    </div>
  )
}

export default AdminHeader