import { Route, Routes } from 'react-router-dom'
import './App.css'


import Login from './Pages/Login'

import Dashborad from './Pages/Dashborad'
import Leads from './Pages/Leads'
import Companies from './Pages/Companies'
import Tasks from './Pages/Tasks'
import ProtectedRoute from './routes/ProtectedRoute'
import UserProfile from './Pages/UserProfile'

import AddLeadForm from './Pages/AddLeadForm'
import CompanieDetail from './Pages/CompanieDetail'
import LeadDetails from './Pages/LeadDetails'
import AddTasks from './Pages/AddTasks'
import TaskDetails from './Pages/TaskDetails'
import AdminManagement from './Pages/AdminManagement'

import MainLayout from './layout/MainLayout'
import AddCompanyForm from './Pages/AddCompanyForm'
import GoogleSuccess from './Pages/GoogleSuccess'
function App() {


  return (
    <>
      <Routes>
        <Route path="/" element={<Login />} />
        {/* <Route path="/signup" element={<Signup />} /> */}
        <Route
            path="/google-success"
            element={<GoogleSuccess />}
        />
        <Route element={<ProtectedRoute allowedRoles={["admin", "user"]} />}>
          <Route element={<MainLayout/>}>
            <Route path="/dashboard" element={<Dashborad />} />
            <Route path="/profile" element={<UserProfile />} />
            <Route path="/leads" element={<Leads />} />
            <Route path="/leads/details/:id" element={<LeadDetails />} />
            <Route path="/leads/addLead" element={<AddLeadForm/>} />
            <Route path="/companies" element={<Companies />} />
            <Route path="/companies/details/:id" element={<CompanieDetail/>} />
            <Route path="/companies/addCompany" element={<AddCompanyForm/>} />
            <Route path="/tasks" element={<Tasks />} />
            <Route path="/tasks/addTask" element={<AddTasks />} />
            <Route path="/tasks/details/:id" element={<TaskDetails />} />
            <Route path="/adminmanagement" element={<AdminManagement />} />
      
          </Route>

        </Route>
      </Routes>


    </>
  )
}

export default App
