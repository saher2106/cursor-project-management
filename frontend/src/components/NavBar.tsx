import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import { Link as RouterLink, useNavigate } from 'react-router-dom';

export default function NavBar() {
  const navigate = useNavigate();
  const token = typeof window !== 'undefined' ? localStorage.getItem('pz_token') : null;
  const role = typeof window !== 'undefined' ? localStorage.getItem('pz_role') : null;

  const handleLogout = () => {
    localStorage.removeItem('pz_token');
    localStorage.removeItem('pz_role');
    navigate('/login');
  };

  return (
    <AppBar position="static" color="primary">
      <Toolbar sx={{ display: 'flex', justifyContent: 'space-between' }}>
        <Typography component={RouterLink} to="/" variant="h6" color="inherit" sx={{ textDecoration: 'none' }}>
          ProjectZen
        </Typography>
        <Box sx={{ display: 'flex', gap: 1 }}>
          <Button component={RouterLink} to="/attend-projects" sx={{ bgcolor: 'rgba(255,255,255,0.12)', color: 'white', '&:hover': { bgcolor: 'rgba(255,255,255,0.2)' } }}>Projects</Button>
          {role === 'ADMIN' && (
            <Button component={RouterLink} to="/manage-projects" sx={{ bgcolor: 'rgba(255,255,255,0.12)', color: 'white', '&:hover': { bgcolor: 'rgba(255,255,255,0.2)' } }}>Manage</Button>
          )}
          {!token ? (
            <>
              <Button component={RouterLink} to="/login" sx={{ bgcolor: '#1f2a38', color: 'white', '&:hover': { bgcolor: '#253446' } }}>Login</Button>
              <Button component={RouterLink} to="/register" sx={{ bgcolor: '#1f2a38', color: 'white', '&:hover': { bgcolor: '#253446' } }}>Register</Button>
            </>
          ) : (
            <Button onClick={handleLogout} sx={{ bgcolor: '#1f2a38', color: 'white', '&:hover': { bgcolor: '#253446' } }}>Logout</Button>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
}


