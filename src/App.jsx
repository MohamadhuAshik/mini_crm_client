import { Route, Routes } from 'react-router-dom'
import './App.css'
import Sidebar from "./Components/Sidebar"
import Topbar from './Components/Topbar'
import MainLayout from './layout/Mainlayout'

function App() {
  

  return (
   <> 
   <Routes>
    <Route element={<MainLayout/>}>
      <Route path="/" element={<h2>Dashboard</h2>} />
          
        </Route>
   </Routes>

 
   </>
  )
}

export default App
