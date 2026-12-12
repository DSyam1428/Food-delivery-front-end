import { useEffect } from 'react';
import './App.css'
import Navbar from './components/layout/Navbar';
import { Outlet } from 'react-router';
import useAuthQueries from './api/queries/useAuthQueries'

function App() {
  const { initialToken } = useAuthQueries();

  useEffect( () => {
   const storeToken = async () => {
     try {
       const token = await initialToken();
       localStorage.setItem('guestToken', token.requestToken);
     } catch (error) {
       console.error("❌ Failed to fetch token:", error);
     }
   };
   void storeToken();
  }, [initialToken])

  return (
    <>
      <Navbar />
      <Outlet />
    </>
  )
}

export default App
