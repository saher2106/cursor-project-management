import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Paper from '@mui/material/Paper';
import { useNavigate } from 'react-router-dom';

export default function Landing() {
  const navigate = useNavigate();
  return (
    <Box sx={{ minHeight: 'calc(100vh - 64px)', backgroundImage: 'url(https://images.unsplash.com/photo-1529336953121-ad8324e6b7df?q=80&w=1600&auto=format&fit=crop)', backgroundSize: 'cover', backgroundPosition: 'center', display: 'flex', alignItems: 'center' }}>
      <Container maxWidth="md">
        <Paper elevation={6} sx={{ p: 6, textAlign: 'center', bgcolor: 'rgba(255,255,255,0.92)', borderRadius: 2 }}>
          <Typography variant="h3" gutterBottom>Welcome to ProjectZen</Typography>
          <Typography variant="h6" color="text.secondary" gutterBottom>
            Your all-in-one solution for stress-free Project Management
          </Typography>
          <Button size="large" onClick={() => navigate('/login')} sx={{ mt: 3 }}>
            LOGIN
          </Button>
        </Paper>
      </Container>
    </Box>
  );
}


