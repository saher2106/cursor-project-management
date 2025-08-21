import { ThemeProvider } from '@mui/material/styles'
import { theme } from './theme'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import CssBaseline from '@mui/material/CssBaseline'
import NavBar from './components/NavBar'
import Landing from './pages/Landing'
import Register from './pages/Register'
import Login from './pages/Login'
import AttendProjects from './pages/AttendProjects'
import ManageProjects from './pages/ManageProjects'
import ProtectedRoute from './components/ProtectedRoute'

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <NavBar />
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/attend-projects" element={<ProtectedRoute><AttendProjects /></ProtectedRoute>} />
          <Route path="/manage-projects" element={<ProtectedRoute adminOnly><ManageProjects /></ProtectedRoute>} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  )
}

export default App
