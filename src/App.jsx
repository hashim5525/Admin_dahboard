import { Route, Routes } from 'react-router-dom'
import './App.css'
import Sidebar from './components/Sidebar'
import Dashboard from './Pages/Dashboard'
import Users from './Pages/Users'
import Products from './Pages/Products'
import Settings from './Pages/Settings'
import Navbar from './components/Navbar'

import Orders from "./Pages/Orders";

function App() {
 

  return (
    <>
    <div className="app">
       <Sidebar/> 

       <div className="content">

<Navbar/>

        <Routes>
          <Route path="/Orders" element={<Orders />} />
         <Route  path='/' element={<Dashboard/>} 
          />
           <Route  path='/Users' element={<Users/>} 
          />
            <Route  path='/Products' element={<Products/>} 
          />
            <Route  path='/Settings' element={<Settings/>} 
          />
         </Routes>
       </div>
    </div>
    </>
  )
}

export default App
