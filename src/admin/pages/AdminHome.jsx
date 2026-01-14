import React from 'react'
import AdminHeader from '../components/AdminHeader'
import AdminSidebar from '../components/AdminSidebar'
import { Card } from "flowbite-react";
const AdminHome = () => {
  return (
    <>
    <AdminHeader/>
    <div className='grid grid-cols-[3fr_9fr]' >
        <AdminSidebar/>
        <div className='flex h-60'>
              <Card href="#" className="max-w-sm mt-10 ml-10">
     

    </Card>
     
     <Card href="#" className="max-w-sm mt-10 ml-10">
     
    
    </Card>


     <Card href="#" className="max-w-sm mt-10 ml-10">
     
    
    </Card>

     <Card href="#" className="max-w-sm mt-10 ml-10">
     
    
    </Card>
        </div>
    </div>
   



    </>
  )
}

export default AdminHome