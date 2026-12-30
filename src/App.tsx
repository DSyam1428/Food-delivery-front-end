import './App.css'
import Navbar from './components/layout/Navbar';
import { Outlet } from 'react-router';
import { ToastContainer } from 'react-toastify'; 

function App() {
  return (
    <>
      <Navbar />
      <ToastContainer position="top-right" autoClose={3000}/>
      <Outlet />
    </>
  )
}

export default App
