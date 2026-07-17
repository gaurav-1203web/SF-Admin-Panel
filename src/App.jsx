import './App.css';
import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom';
import Dashboard from './Pages/Dashboard/Dashboard';
import Login from './Pages/Login/Login';
import Header from './Components/Header/Header';
import Sidebar from './Components/Sidebar/Sidebar';
import React, { createContext, useState, useEffect } from 'react';

const MyContext = createContext();

// Protected Route component
const ProtectedRoute = ({ children }) => {
  const { isLogin } = React.useContext(MyContext);
  return isLogin ? children : <Navigate to="/login" replace />;
};

// Public Route component
const PublicRoute = ({ children }) => {
  const { isLogin } = React.useContext(MyContext);
  return !isLogin ? children : <Navigate to="/" replace />;
};

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isLogin, setIslogin] = useState(() => {
    // Check if user is logged in from localStorage on initial load
    return localStorage.getItem('isLoggedIn') === 'true';
  });

  // Update localStorage when isLogin changes
  useEffect(() => {
    localStorage.setItem('isLoggedIn', isLogin);
  }, [isLogin]);

  const router = createBrowserRouter([
    {
      path: '/',
      element: (
        <ProtectedRoute>
          <section className='main'>
            <Header />
            <div className='contentMain flex'>
              <div className={`overflow-hidden sidebarWrapper ${isSidebarOpen===true ? 'w-[18%]' : 'w-[0px] opacity-0 transition-all'}`}>
                <Sidebar />
              </div>
              <div className={`contentRight py-4 px-5 ${isSidebarOpen===false ? 'w-[100%]' : 'w-[82%]'} transition-all`}>
                <Dashboard />
              </div>
            </div>
          </section>
        </ProtectedRoute>
      ),
    },
    {
      path: '/login',
      element: (
        <PublicRoute>
          <Login />
        </PublicRoute>
      ),
    },
  ]);

  const values = {
    isSidebarOpen,
    setIsSidebarOpen,
    isLogin,
    setIslogin,
  };

  return (
    <MyContext.Provider value={values}>
      <RouterProvider router={router} />
    </MyContext.Provider>
  );
}

export default App;
export { MyContext };
