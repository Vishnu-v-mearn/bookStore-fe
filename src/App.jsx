
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './pages/Home'
import Books from './pages/Books'
import Contact from './pages/Contact'
import Auth from './pages/Auth'
import PNF from './pages/PNF'
import { useState } from 'react'
import Loader from './components/Loader'
import { ToastContainer, Zoom } from 'react-toastify'
import Profile from './pages/Profile'
import SingleBook from './pages/SingleBook'
import AdminHome from './admin/pages/AdminHome'
import AdminBooks from './admin/pages/AdminBooks'
import AdminCareers from './admin/pages/AdminCareers'
import AdminSettings from './admin/pages/AdminSettings'
import Career from './pages/Career'
import PaymentSuccess from './components/PaymentSuccess'
import Paymentfailure from './components/Paymentfailure'




function App() {

  const [showHome, setShowHome]=useState(false)
  

  setTimeout(()=>{
    setShowHome(true)
  }, 5000)

  return (
    <>
     <Routes>
      <Route path='/' element={showHome?<Home/> : <Loader/>} />
      <Route path='/books' element={<Books/>} />
      <Route path='/contact' element={<Contact/>} />
      <Route path='/login' element={<Auth/>} />
     <Route path='/register' element={<Auth insideRegister={true} />} />
     <Route path='/career' element={<Career/>} />
     <Route path='/profile' element={<Profile/>} />
     <Route path='/view/:id/book' element={<SingleBook/>} />
     <Route path='/admin-home' element={<AdminHome/>} />
     <Route path='/admin-books' element={<AdminBooks/>} />
      <Route path='/admin-careers' element={<AdminCareers/>} />
       <Route path='/admin-settings' element={<AdminSettings/>} />
       <Route path='/payement-success' element={<PaymentSuccess/>} />
       <Route path='/payment-failure' element={<Paymentfailure/>} />


     <Route path='/*' element={<PNF/>} />
     </Routes>


     <ToastContainer
position="top-right"
autoClose={1200}
hideProgressBar={false}
newestOnTop={false}
closeOnClick={false}
rtl={false}
pauseOnFocusLoss={false}
draggable
pauseOnHover
theme="dark"
transition={Zoom}
/>

     



    </>
  )
}

export default App
